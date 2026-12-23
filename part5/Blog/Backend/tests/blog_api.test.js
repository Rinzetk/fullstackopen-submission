const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const helper = require('./test_helper')
const bcrypt = require('bcrypt')

const api = supertest(app)

let token

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('secret', 10)
  const user = new User({ username: 'userblog', passwordHash })
  await user.save()

  const blogItems = helper.initialBlogItems.map(b => ({ ...b, user: user._id }))
  await Blog.insertMany(blogItems)

  const response = await api.post('/api/login').send({ username: 'userblog', password: 'secret'  })
  token = response.body.token
})

test('correct amount of blog items are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
    .expect(res => assert.strictEqual(res.body.length, helper.initialBlogItems.length))
})

test.only('verifies that the unique identifier property of the blog posts is named id', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body[0]['id'] !== undefined, true)
})

test('verify that the total number of blogs in the system is increased by one', async () => {
  const newBlogItem = {
    title: 'async/await simplifies making async calls',
    author: 'Rinze',
    url: 'https://example.com',
    likes: 12,
  }

  await api
    .post('/api/blogs')
    .send(newBlogItem)
    .set({ Authorization: `Bearer ${token}` })
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogItems.length + 1)
  assert(blogsAtEnd.map(b => b.title).includes(newBlogItem.title))
})

test('adding a blog without a token', async () => {
  const newBlogItem = {
    title: 'async/await simplifies making async calls',
    author: 'Rinze',
    url: 'https://example.com',
    likes: 12,
  }

  await api
    .post('/api/blogs')
    .send(newBlogItem)
    .expect(401)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogItems.length)
})


test('Added blog item is missing likes, default to 0', async () => {
  const newBlogItem = {
    title: 'async/await simplifies making async calls',
    author: 'Rinze',
    url: 'https://example.com',
  }

  await api
    .post('/api/blogs')
    .send(newBlogItem)
    .set({ Authorization: `Bearer ${token}` })
    .expect(201)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd[blogsAtEnd.length - 1].likes, 0)
})

describe('verify that if the title or url properties are missing', () => {
  const newBlogItems = [
    {
      title: 'Missing url',
      author: 'Rinze',
      likes: 11,
    },
    {
      url: 'missing-title.com',
      author: 'Rinze',
      likes: 14,
    },
  ]

  test('verify that if the url is missing', async () => {
    await api
      .post('/api/blogs')
      .send(newBlogItems[0])
      .set({ Authorization: `Bearer ${token}` })
      .expect(400)
  })

  test('verify that if the title is missing', async () => {
    await api
      .post('/api/blogs')
      .send(newBlogItems[1])
      .set({ Authorization: `Bearer ${token}` })
      .expect(400)
  })
})

test('verify that if blog item is deleted', async () => {
  const blogsAtStart = await helper.blogsInDb()
  await api
    .delete(`/api/blogs/${blogsAtStart[1].id}`)
    .set({ Authorization: `Bearer ${token}` })
    .expect(204)
  const blogsAtEnd = await helper.blogsInDb()

  assert.strictEqual(blogsAtEnd.length, (blogsAtStart.length - 1))
  assert(!blogsAtEnd.map(b => b.id).includes(blogsAtStart[1].id))
})

after(async () => {
  await mongoose.connection.close()
})
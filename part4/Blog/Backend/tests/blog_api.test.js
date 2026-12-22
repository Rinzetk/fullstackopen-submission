const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(helper.initialBlogItems)
})

test('correct amount of blog items are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
    .expect(res => assert.strictEqual(res.body.length, helper.initialBlogItems.length))
})

test('verifies that the unique identifier property of the blog posts is named id', async () => {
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
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogItems.length + 1)
  assert(blogsAtEnd.map(b => b.title).includes(newBlogItem.title))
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
    .expect(201)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd[blogsAtEnd.length - 1].likes, 0)
})

describe('verify that if the title or url properties are missing', () => {
  const newBlogItems = [
    {
      title: 'Missing url',
      author: 'Rinze',
      likes: 11
    },
    {
      url: 'missing-title.com',
      author: 'Rinze',
      likes: 14
    },
  ]

  test('verify that if the url is missing', async () => {
    await api
      .post('/api/blogs')
      .send(newBlogItems[0])
      .expect(400)
  })

  test('verify that if the title is missing', async () => {
    await api
      .post('/api/blogs')
      .send(newBlogItems[1])
      .expect(400)
  })
})

test('verify that if blog item is deleted', async () => {
  const response = helper.blogsInDb()
  await api
    .delete(`/api/blogs/${response.body[1].id}`)
    .expect(204)
  const newResponse = helper.blogsInDb()

  assert.strictEqual(newResponse.body.length, (response.body.length - 1))
  assert(!newResponse.body.map(b => b.id).includes(response.body[1].id))
})


after(async () => {
  await mongoose.connection.close()
})
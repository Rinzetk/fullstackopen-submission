const { test, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')
const logger = require('../utils/logger')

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
})

test.only('Blog item is missing likes', async () => {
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

test('a specific blogItem can be viewed', async () => {
  const blogsAtStart = await helper.blogsInDb()
  const blogItemToView = blogsAtStart[0]

  const resultBlog = await api
    .get(`/api/blog/${blogItemToView.id}`)
    .expect(200)
    .expect('Content-Type', /application\/json/)
  assert.deepStrictEqual(resultBlog.body, blogItemToView)
})

after(async () => {
  await mongoose.connection.close()
})
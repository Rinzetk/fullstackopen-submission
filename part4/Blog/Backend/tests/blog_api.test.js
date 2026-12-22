const { test, after, beforeEach } = require('node:test')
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

test('blog items are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

after(async () => {
  await mongoose.connection.close()
})

test('all blog items are returned', async () => {
  const response = await api.get('/api/blogs')

  assert.strictEqual(response.body.length, helper.initialBlogItems.length)
})

test('a specific blog is within the returned blog items', async () => {
  const response = await api.get('/api/blogs')

  const contents = response.body.map(e => e.title)
  assert.strictEqual(contents.includes('My Full Stack Open Node app'), true)
})

test('a valid blog item can be added ', async () => {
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

  const response = await api.get('/api/blogs')
  const contents = blogsAtEnd.map(n => n.title)

  assert.strictEqual(response.body.length, helper.initialBlogItems.length + 1)
  assert(contents.includes('async/await simplifies making async calls'))
})

test('Blog item is missing content (title, author, url and/or likes)', async () => {
  const newBlogItem = {
    likes: 5
  }

  await api
    .post('/api/blogs')
    .send(newBlogItem)
    .expect(400)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogItems.length)
})

test.only('a specific blogItem can be viewed', async () => {
  const blogsAtStart = await helper.blogsInDb()
  const blogItemToView = blogsAtStart[0]

  const resultBlog = await api
    .get(`/api/blog/${blogItemToView.id}`)
    .expect(200)
    .expect('Content-Type', /application\/json/)
  assert.deepStrictEqual(resultBlog.body, blogItemToView)
})
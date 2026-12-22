const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')

blogsRouter.get('/', async (request, response) => {
  return response.json(await Blog.find({})
    .populate('user', { username: 1, name: 1 }))
})

blogsRouter.post('/', async (request, response) => {
  const body = request.body
  const user = await User.findById(body.userId)

  if (!user) {
    return response.status(400).json({ error: 'userId missing or not valid' })
  }

  const blogItem = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes || 0,
    user: user._id
  })
  const savedBlogItem = await blogItem.save()
  user.blogs = user.blogs.concat(savedBlogItem._id)

  await user.save()
  return response.status(201).json(savedBlogItem)
})

blogsRouter.get('/:id', async (request, response) => {
  const blogItem = await Blog.findById(request.params.id)
  if (blogItem) {
    return response.json(blogItem)
  } else {
    return response.status(404).end()
  }
})

blogsRouter.delete('/:id', async (request, response) => {
  await Blog.findByIdAndDelete(request.params.id)
  return response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
  const { content, important } = request.body
  const updateItem = await Blog.findById(request.params.id)
  if (!updateItem) {
    return response.status(404).end()
  }

  updateItem.content = content
  updateItem.important = important

  return updateItem.save().then((updatedBlog) => {
    response.json(updatedBlog)
  })
})

module.exports = blogsRouter
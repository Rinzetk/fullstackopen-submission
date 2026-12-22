const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const { userExtractor } = require('../utils/middleware')

blogsRouter.get('/', async (request, response) => {
  return response.json(await Blog.find({})
    .populate('user', { username: 1, name: 1 }))
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  const user = request.user
  if (!user) {
    return response.status(401).json({ error: 'token invalid' })
  }

  const body = request.body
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

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  const user = request.user
  if (!user) {
    return response.status(401).json({ error: 'token invalid' })
  }

  const blog = await Blog.findById(request.params.id)
  if (!blog) return response.status(404).json({ error: `Blog with id ${request.params.id} not found` })
  if(user.id === blog.user.toString()) {
    await Blog.findByIdAndDelete(request.params.id)
    return response.status(204).end()
  }
  return response.status(403).json({ 'error': 'User and blog item don\'t match' })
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
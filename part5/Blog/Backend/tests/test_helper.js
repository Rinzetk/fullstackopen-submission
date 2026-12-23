const Blog = require('../models/blog')
const User = require('../models/user')

const initialBlogItems = [
  {
    title: 'My Full Stack Open Node app',
    author: 'Dani',
    url: 'https://example.com',
    likes: 10,
  },
  {
    title: 'My Full Stack Open Node tests',
    author: 'Rinze',
    url: 'https://example.com',
    likes: 12,
  },
]

const nonExistingId = async () => {
  const blogItem = new Blog({ content: 'willremovethissoon' })
  await blogItem.save()
  await blogItem.deleteOne()

  return blogItem._id.toString()
}

const blogsInDb = async () => {
  const blogItems = await Blog.find({})
  return blogItems.map(blogItem => blogItem.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map(u => u.toJSON())
}

module.exports = {
  initialBlogItems,
  nonExistingId,
  blogsInDb,
  usersInDb
}
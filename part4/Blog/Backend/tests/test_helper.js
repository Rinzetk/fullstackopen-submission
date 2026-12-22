const Blog = require('../models/blog')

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

module.exports = {
  initialBlogItems, nonExistingId, blogsInDb
}
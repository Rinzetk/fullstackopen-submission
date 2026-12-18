const _ = require('lodash')

const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => {
    return sum + blog.likes
  }, 0)
}

const favouriteBlog = (blogs) => {
  return blogs.reduce((favourite, blog) => blog.likes > favourite.likes ? blog : favourite, blogs[0])
}

const mostBlogsByAuthor = (blogs) => {
  const counts = _.countBy(blogs, 'author')
  const [author, count] = _.maxBy(Object.entries(counts), ([, n]) => n)
  return { author, blogs: count }
}

module.exports = {
  dummy,
  totalLikes,
  favouriteBlog,
  mostBlogsByAuthor
}
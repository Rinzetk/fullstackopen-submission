const _ = require('lodash')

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

const mostLikesByAuthor = (blogs) => {
  const groups = _.groupBy(blogs, 'author')
  const likesByAuthor = _.map(groups, (authorBlogs, author) => ({
    author: author,
    likes: _.sumBy(authorBlogs, 'likes')
  }))
  return _.maxBy(likesByAuthor, 'likes')
}

module.exports = {
  totalLikes,
  favouriteBlog,
  mostBlogsByAuthor,
  mostLikesByAuthor
}
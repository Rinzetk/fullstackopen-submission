const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })
})

const blogs = [
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 5,
    __v: 0
  },
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful 2',
    author: 'Edsger W. Dijkstra',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 8,
    __v: 0
  },
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful',
    author: 'Isaac Newton',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 9,
    __v: 0
  },
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful 2',
    author: 'Isaac Newton',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 3,
    __v: 0
  },
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful',
    author: 'Giant Jack',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 19,
    __v: 0
  },
]

describe('most blogs', () => {
  test('Most blogs written by an author', (x) => {
    const result = listHelper.mostBlogsByAuthor(blogs)
    x.diagnostic(`result: ${JSON.stringify(result)}`)
    assert.deepStrictEqual(Object.keys(result), ['author', 'blogs'])
  })
})

describe('favourite blog', () => {
  test('Get favourite blog', (x) => {
    const result = listHelper.favouriteBlog(blogs)
    const maxLikes = Math.max(...blogs.map(blog => blog.likes))
    x.diagnostic(`result: ${JSON.stringify(result.title)}`)
    assert.strictEqual(result.likes, maxLikes)
  })
})

describe('Most likes', () => {
  test('Most liked author', (x) => {
    const result = listHelper.mostLikesByAuthor(blogs)
    x.diagnostic(`result: ${JSON.stringify(result)}`)
    assert.deepStrictEqual(Object.keys(result), ['author', 'likes'])
  })
})
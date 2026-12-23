const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const User = require('../models/user')
const supertest = require('supertest')
const app = require('../app')
const helper = require('./test_helper')

const api = supertest(app)

describe('User creation check & errors', () => {
  beforeEach(async () => {
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = new User({ username: 'userapi', passwordHash })

    await user.save()
  })

  test('creation succeeds with a fresh username', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      password: 'salainen',
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })

  test('Message if username already taken && user not created', async () => {
    const usersAtStart = await helper.usersInDb()
    const newUser = {
      username: 'userapi',
      name: 'Superuser',
      password: 'salainen',
    }

    const result = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    assert(result.body.error.includes('expected `username` to be unique'))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test('Username or password too short', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUsershorts = [
      {
        username: 'ro',
        password: 'shortusername',
      },
      {
        username: 'shortpassword',
        password: 'ro',
      }
    ]

    for (const newUsershort of newUsershorts) {
      const result = await api
        .post('/api/users')
        .send(newUsershort)
        .expect(400)
        .expect('Content-Type', /application\/json/)

      assert.strictEqual(result.body.error, 'Both username and password must be at least 3 characters')
    }

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test('Username or password not entered', async () => {
    const usersAtStart = await helper.usersInDb()
    const newNoPasswordUsers = [
      {
        username: 'nopassword',
        password: '',
      },
      {
        username: '',
        password: 'nousername',
      }
    ]

    for (const newNoPasswordUser of newNoPasswordUsers) {
      const result = await api
        .post('/api/users')
        .send(newNoPasswordUser)
        .expect(400)
        .expect('Content-Type', /application\/json/)

      assert.strictEqual(result.body.error,'Missing username and/or password')
    }

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

})

after(async () => {
  await mongoose.connection.close()
})
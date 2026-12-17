const express = require('express')
const morgan = require('morgan')
// const mongoose = require('mongoose')
const app = express()
const Person = require('./models/person')

morgan.token('body', req => JSON.stringify(req.body))

app.use(express.json())
app.use(express.static('dist'))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let persons = [];

app.get('/info', (request, response, next) => {
    Person.find({}).then(result => {
      persons = result;
      var content = `<p>Phonebook has info for ${persons.length} people</p>`;
      content += `<p> ${new Date} </p>`;
      response.send(content)
  }).catch(error => next(error))
  .finally(() => {
      // mongoose.connection.close()
  })

})

app.get('/api/persons', (request, response, next) => {
  Person.find({}).then(result => {
      persons = result;
      response.send(result).status(200).end()
  }).catch(error => next(error))
  .finally(() => {
      // mongoose.connection.close()
  })
})

app.get('/api/persons/:id', (request, response, next) => {
    Person.findById(request.params.id)
    .then(person => {
      if (person) {
        response.status(200).json(person)
      } else {
        response.status(404).end()
      }
    }).catch(error => next(error))
    .finally(() => {
      // mongoose.connection.close()
  })
})

app.delete('/api/persons/:id', (request, response, next) => {
  Person.findByIdAndDelete(request.params.id)
    .then(result => {
      response.status(204).end()
    })
    .catch(error => next(error))
})

app.post('/api/persons', (request, response, next) => {
  const body = request.body
  if (!body.name || !body.number) {
    return response.status(400).json({ 
      error: 'The name or number is missing'
    })
  }

  const userExists = persons.some(person => person.name.toLowerCase() === body.name.toLowerCase());
  if(userExists) {
    return response.status(400).json({ 
      error: 'Name must be unique'
    })
  }

  const person = new Person({
    name: body.name,
    number: body.number,
  })

  person.save().then(savePerson => {
      console.log(`added ${body.name} number ${body.number} to phonebook`)
      response.json(savePerson).status(200).end()
  }).catch(error => next(error))
  .finally(() => {
      // mongoose.connection.close()
  })

  persons = persons.concat(person)
})

app.put('/api/persons/:id', (request, response, next) => {
  const { name, number } = request.body

  Person.findById(request.params.id)
    .then(person => {
      if (!person) {
        return response.status(404).end()
      }

      person.name = name
      person.number = number

      return person.save().then((updatedPerson) => {
        response.json(updatedPerson)
      })
    })
    .catch(error => next(error))
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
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

// app.get('/info', (request, response) => {
//   const phoneBookTotal = persons.length;
//   var content = `<p>Phonebook has info for ${phoneBookTotal} people</p>`;
//   content += `<p> ${new Date} </p>`;
//   response.send(content)
// })

app.get('/api/persons', (request, response) => {
  Person.find({}).then(result => {
      persons = result;
      console.log(persons)
      persons.forEach(person => {
          console.log(person.name, person.number)
      })
      response.send(result).status(200).end()
  }).catch(e => {
    console.error(e)
    response.status(400).json(e).end()
  }).finally(() => {
      // mongoose.connection.close()
  })
})

app.get('/api/persons/:id', (request, response) => {
    Person.findById(request.params.id).then(person => {
      response.json(person)
    }).catch(e => {
      response.statusMessage = "Current ID not found";
      response.status(404).end()
    }).finally(() => {
      // mongoose.connection.close()
  })
})

// app.delete('/api/persons/:id', (request, response) => {
//   const id = request.params.id
//   persons = persons.filter(person => person.id !== id)
//   response.status(204).end()
// })

app.post('/api/persons', (request, response) => {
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
  }).catch(e => {
      response.status(400).json(e).end()  
  }).finally(() => {
      // mongoose.connection.close()
  })

  persons = persons.concat(person)
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
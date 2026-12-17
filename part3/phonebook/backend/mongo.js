const mongoose = require('mongoose')

// node --env-file=.env mongo.js {name} {number}

if (!process.env.db_password || !process.env.db_user) {
  console.log('no password or user as argument')
  process.exit(1)
}

const url = `mongodb+srv://${process.env.db_user}:${process.env.db_password}@cluster0.w1zc2hj.mongodb.net/personApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery',false)
mongoose.connect(url, { family: 4 })

const personsSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personsSchema)

const person = new Person({
  name: process.argv[2],
  number: process.argv[3],
})

if(process.argv[2] && process.argv[3]) {
    person.save().then(result => {
        console.log(`added ${process.argv[2]} number ${process.argv[3]} to phonebook`)
        mongoose.connection.close()
    })
} else {
    Person.find({}).then(result => {
        console.log('Phonebook:')
        result.forEach(person => {
            console.log(person.name, person.number)
        })
        mongoose.connection.close()
    })
}
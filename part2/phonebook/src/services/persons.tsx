import axios from 'axios'
const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
  return axios.get(baseUrl)
}

const create = (newObject: { name: string; number: string }) => {
  return axios.post(baseUrl, newObject)
}

const update = (id: string, newObject: { name: string; number: string }) => {
  return axios.put(`${baseUrl}/${id}`, newObject)
}

const remove = (id: string) => {
  return axios.delete(`${baseUrl}/${id}`)
}

export default { 
  getAll: getAll, 
  create: create, 
  update: update,
  remove: remove
}
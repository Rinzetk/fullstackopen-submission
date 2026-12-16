import axios from 'axios'
import type { Person } from '../types/person'
const baseUrl = 'http://localhost:3001/api/persons'

const getAll = () => {
  const request = axios.get<Person[]>(baseUrl)
  return request.then(response => response.data)
}

const create = (newObject: { name: string; number: string }) => {
  const request = axios.post<Person>(baseUrl, newObject)
  return request.then(response => response.data)
}

const update = (id: string, newObject: { name: string; number: string }) => {
  const request = axios.put<Person>(`${baseUrl}/${id}`, newObject)
  return request.then(response => response.data)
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
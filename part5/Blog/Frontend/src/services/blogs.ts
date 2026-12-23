import axios from 'axios'
import type { Blog as BlogType, NewBlog } from '../types/blog'
const baseUrl = '/api/blogs'

let token: string | null = null
const setToken = (newToken: string | null) => {
  token = newToken ? `Bearer ${newToken}` : null
}

const getAll = async () => {
  const response = await axios.get<BlogType[]>(baseUrl)
  return response.data
}

const create = async (newBlog: NewBlog) => {
  const config = {
    headers: { Authorization: token }
  }
  const response = await axios.post<BlogType>(baseUrl, newBlog, config)  
return response.data
}

const update = (id: string, blogObject: BlogType) => {
  const request = axios.put(`${ baseUrl }/${id}`, blogObject)
  return request.then(response => response.data)
}

export default { getAll, create, update, setToken }
import axios from 'axios'
import type { Blog } from '../types/blog'
const baseUrl = '/api/blogs'

const getAll = async () => {
  const response = await axios.get<Blog[]>(baseUrl)
  return response.data
}

export default { getAll }
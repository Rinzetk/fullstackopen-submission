import type { Blog as BlogType } from '../types/blog'

const Blog = ({ blog }: { blog: BlogType }) => (
  <li>
    {blog.title} {blog.author}
  </li>  
)

export default Blog
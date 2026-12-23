import type { Blog as BlogType } from '../types/blog'

const Blog = ({ blog }: { blog: BlogType }) => (
  <div>
    {blog.title} {blog.author}
  </div>  
)

export default Blog
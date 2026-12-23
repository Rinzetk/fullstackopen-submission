export type Blog = {
  id: string
  author: string
  title: string
  url: string
  likes: number
  user: object
}

export type NewBlog = Pick<Blog, 'title' | 'author' | 'url'>
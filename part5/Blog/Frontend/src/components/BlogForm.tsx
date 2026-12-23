import type { FormEvent } from 'react'
import type { NewBlog } from '../types/blog'

const BlogForm = ({
    newBlogItem,
    setBlogItem,
    addBlogItem,
}:
{
    newBlogItem: NewBlog
    setBlogItem: (blog: NewBlog) => void
    addBlogItem: (event: FormEvent<HTMLFormElement>) => void,
}
) => {

    return (
        <>
        <form className='flex-col-5' onSubmit={addBlogItem}>
            <div>
                <label>
                    title
                    <input value={newBlogItem.title} onChange={({ target }) => setBlogItem({ ...newBlogItem, title: target.value })} />
                </label>
            </div>
            <div>
                <label>
                    author
                    <input value={newBlogItem.author} onChange={({ target }) => setBlogItem({ ...newBlogItem, author: target.value })} />
                </label>
            </div>
            <div>
                <label>
                    url
                    <input value={newBlogItem.url} onChange={({ target }) => setBlogItem({ ...newBlogItem, url: target.value })} />
                </label>
            </div>
            <button type="submit">save</button>
        </form>
        </> 
    )
}

export default BlogForm
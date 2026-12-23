import { useState, useEffect } from 'react'
import loginService from './services/login'
import Blog from './components/Blog'
import blogService from './services/blogs'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import type { loginUser as loginUserType } from './types/user'
import type { FormEvent } from 'react'
import type { Blog as BlogType, NewBlog } from './types/blog'

const App = () => {
  const [blogItems, setBlogItems] = useState<BlogType[]>([])
  const [newBlogItem, setBlogItem] = useState<NewBlog>({ title: '', author: '', url: '' })
  // const [showAll, setShowAll] = useState(true)
  const [noticationMessage, setnoticationMessage] = useState<string | null>(null)
  const [noticationMessageType, setnoticationMessageType] = useState<'error' | 'success' | null>(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState<loginUserType | null>(null)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogItems(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    try {
      event.preventDefault()
      const loginUser = await loginService.userLogin(username, password)
      setUser(loginUser)
      setUsername('')
      setPassword('')
      blogService.setToken(loginUser.token)
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(loginUser)
      )
    } catch {
      setnoticationMessage('wrong username or password')
      setnoticationMessageType('error')
      setTimeout(() => {
        setnoticationMessageType(null)
        setnoticationMessage(null)
      }, 5000)      
    }
  }

  const addBlogItem = async (event: FormEvent<HTMLFormElement>) => {
    try {
      event.preventDefault()
      const createdBlog = await blogService.create(newBlogItem)
      setBlogItems(blogItems => blogItems.concat(createdBlog))
      setnoticationMessage(`a new blog "${createdBlog.title}" by ${createdBlog.author} is added`)
      setnoticationMessageType('success')
      setBlogItem({ title: '', author: '', url: '' })
    } catch {
      setnoticationMessage(`error, blog could not be added`)
      setnoticationMessageType('error')
    } finally {
        setTimeout(() => {
          setnoticationMessageType(null)
          setnoticationMessage(null)
      }, 5000)      
    }
  }

  const handleLogout = () => {
    setUser(null)
    blogService.setToken(null)
    window.localStorage.removeItem('loggedBlogappUser')
  }

  return (
    <div className='flex-col-20'>
      <h2>blogs</h2>
      <Notification noticationMessage={noticationMessage} noticationMessageType={noticationMessageType} />
      {!user && (
        <LoginForm
          username={username}
          password={password}
          setUsername={setUsername}
          setPassword={setPassword}
          handleLogin={handleLogin}
        />
      )}
      {user && (
        <>
        <div className='flex-col-5'>
            <p>{user.name} logged in</p>
            <button type="button" onClick={() => handleLogout()}>logout</button>
              <BlogForm
                setBlogItem={setBlogItem}
                addBlogItem={addBlogItem}
                newBlogItem={newBlogItem}
              />
        </div>
        <ul>
          {blogItems.map(blog =>
            <Blog key={blog.id} blog={blog} />
          )}
        </ul>
        </>
      )}      
    </div>
  )
}

export default App
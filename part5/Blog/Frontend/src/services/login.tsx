import axios from 'axios'
import type { loginUser } from '../types/user'
const loginUrl = '/api/login'

const userLogin = async (
    username: string, 
    password: string
) => {
    const response = (
        await axios.post<loginUser>(
            loginUrl,
            {
                username: username,
                password: password
            }
        )
    )    
    return response.data
}

export default { userLogin }
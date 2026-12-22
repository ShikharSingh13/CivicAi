
import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:3333',
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')

        console.log('API REQUEST:', config.method, config.url)
        console.log('TOKEN AVAILABLE:', Boolean(token))

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api

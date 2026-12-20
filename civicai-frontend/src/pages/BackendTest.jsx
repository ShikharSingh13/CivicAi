
import { useState } from 'react'
import api from '../services/api'

function BackendTest() {

    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const checkBackend = async () => {
        try {
            setLoading(true)

            const response = await api.get('/api/health')

            setMessage(response.data)
        } catch (error) {
            setMessage('Backend connection failed!')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ padding: '30px' }}>
            <h2>CivicAi Backend Connection Test</h2>

            <button onClick={checkBackend} disabled={loading}>
                {loading ? 'Checking...' : 'Check Backend'}
            </button>

            <p>{message}</p>
        </div>
    )
}

export default BackendTest

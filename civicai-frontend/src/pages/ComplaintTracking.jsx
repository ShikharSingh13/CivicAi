import { Link } from 'react-router-dom'
import { Building2, ArrowLeft, Search } from 'lucide-react'
import { useState } from 'react'
import api from '../services/api'

function ComplaintTracking() {
    const [complaintId, setComplaintId] = useState('')
    const [complaint, setComplaint] = useState(null)
    const [error, setError] = useState('')

    const handleTrackComplaint = async () => {
        if (!complaintId.trim()) {
            setError('Please enter your Complaint ID.')
            setComplaint(null)
            return
        }

        try {
            setError('')
            setComplaint(null)

            const response = await api.get(`/api/complaints/${complaintId}`)

            setComplaint(response.data)

        } catch (error) {
            setComplaint(null)

            if (error.response?.status === 404) {
                setError('Complaint not found. Please check your Complaint ID.')
            } else {
                setError('Unable to fetch complaint. Please try again.')
            }
        }
    }
    return (
        <div className="tracking-page">

            <nav className="complaint-navbar">
                <div className="container complaint-nav-inner">
                    <Link to="/" className="brand">
                        <Building2 size={26} />
                        <span>Civic<span>Ai</span></span>
                    </Link>

                    <Link to="/" className="complaint-back">
                        <ArrowLeft size={17} /> Back to Home
                    </Link>
                </div>
            </nav>

            <section className="tracking-content">
                <div className="container">
                    <h1>Track Your Complaint</h1>
                    <p>
                        Enter your Complaint ID to check the latest
                        status of your complaint.
                    </p>

                    <div className="tracking-card">
                        <label>Complaint ID</label>

                        <input
                            type="text"
                            placeholder="Enter your Complaint ID"
                            value={complaintId}
                            onChange={(event) => {
                                setComplaintId(event.target.value)
                                setError('')
                                setComplaint(null)
                            }}
                        />

                        <button type="button" onClick={handleTrackComplaint}>
                            <Search size={18} />
                            Track Complaint
                        </button>
                        {error && <p className="tracking-error">{error}</p>}
                    </div>
                    {complaint && (
                        <div className="tracking-result">
                            <h2>Complaint Details</h2>

                            <p><strong>Complaint ID:</strong> {complaint.id}</p>
                            <p><strong>Category:</strong> {complaint.category}</p>
                            <p><strong>Title:</strong> {complaint.title}</p>
                            <p><strong>Description:</strong> {complaint.description}</p>
                            <p><strong>State:</strong> {complaint.state}</p>
                            <p><strong>City:</strong> {complaint.city}</p>
                            <p><strong>PIN Code:</strong> {complaint.pinCode}</p>
                            <p><strong>Location:</strong> {complaint.locationDetails}</p>
                            <p><strong>Status:</strong> {complaint.status}</p>
                            <p><strong>Submitted At:</strong> {complaint.createdAt}</p>

                            {complaint.photoPath && (
                                <div>
                                    <h3>Attached Photo</h3>
                                    <img
                                        src={`http://localhost:3333/${complaint.photoPath}`}
                                        alt="Complaint"
                                        style={{
                                            width: '200px',
                                            height: '150px',
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            marginTop: '10px'
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>

            </section>

        </div>
    )
}

export default ComplaintTracking
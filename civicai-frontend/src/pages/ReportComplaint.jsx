
import { Link } from 'react-router-dom'
import api from '../services/api'
import {
    Building2,
    ArrowLeft,
    MapPin,
    Camera,
    FileText,
    Send,
    AlertCircle
} from 'lucide-react'

import { useEffect, useState } from 'react'
import {
    getStatesOfCountry,
    getCitiesOfState
} from '@countrystatecity/countries-browser'

function ReportComplaint() {
    const [photoPreview, setPhotoPreview] = useState('')

    const [states, setStates] = useState([])
    const [cities, setCities] = useState([])
    const [selectedState, setSelectedState] = useState('')
    const [selectedCity, setSelectedCity] = useState('')

    const [formData, setFormData] = useState({
        category: '',
        title: '',
        description: '',
        state: '',
        city: '',
        locationDetails: '',
        pinCode: ''
    })

    const [photo, setPhoto] = useState(null)

    useEffect(() => {
        const loadStates = async () => {
            try {
                const stateList = await getStatesOfCountry('IN')
                setStates(stateList)
            } catch (error) {
                console.error('Error loading states:', error)
            }
        }

        loadStates()
    }, [])

    const handleInputChange = (event) => {
        const { name, value } = event.target

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }))
    }

    const handleStateChange = async (event) => {
        const stateCode = event.target.value

        setSelectedState(stateCode)
        setFormData((previousData) => ({
            ...previousData,
            state: states.find((state) => state.iso2 === stateCode)?.name || ''
        }))
        setSelectedCity('')
        setFormData((previousData) => ({
            ...previousData,
            city: ''
        }))
        setCities([])

        if (stateCode) {
            try {
                const cityList = await getCitiesOfState('IN', stateCode)
                setCities(cityList)
            } catch (error) {
                console.error('Error loading cities:', error)
            }
        }
    }

    const handlePhotoChange = (event) => {
        const file = event.target.files[0]

        if (!file) return

        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']

        if (!allowedTypes.includes(file.type)) {
            alert('Only JPG and PNG images are allowed!')
            event.target.value = ''
            setPhotoPreview('')
            setPhoto(null)
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5 MB!')
            event.target.value = ''
            setPhotoPreview('')
            setPhoto(null)
            return
        }

        setPhoto(file)
        setPhotoPreview(URL.createObjectURL(file))
    }


    const handleSubmit = async (event) => {
        event.preventDefault()

        try {
            const complaintData = new FormData()

            complaintData.append('category', formData.category)
            complaintData.append('title', formData.title)
            complaintData.append('description', formData.description)
            complaintData.append('state', formData.state)
            complaintData.append('city', formData.city)
            complaintData.append('pinCode', formData.pinCode)
            complaintData.append('locationDetails', formData.locationDetails)

            if (photo) {
                complaintData.append('photo', photo)
            }

            const response = await api.post(
                '/api/complaints',
                complaintData
            )

            alert(
                `Complaint submitted successfully! Your Complaint ID is: ${response.data.id}`
            )

        } catch (error) {
            console.error('Complaint submission error:', error)
            alert('Complaint submission failed. Please try again.')
        }
    }
    return (
        <div className="complaint-page">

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

            <section className="complaint-hero">
                <div className="container">
                    <span className="section-label">CITIZEN SERVICES</span>
                    <h1>Report a Civic Issue</h1>
                    <p>
                        Help us make your community better. Share the details
                        of the problem you are facing.
                    </p>
                </div>
            </section>

            <section className="complaint-content">
                <div className="container">

                    <div className="complaint-form-card">

                        <div className="complaint-form-heading">
                            <div>
                                <h2>Complaint Details</h2>
                                <p>Please provide accurate information about the issue.</p>
                            </div>
                            <FileText size={30} />
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="complaint-field">
                                <label>Complaint Category *</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="" disabled>Select issue category</option>
                                    <option value="road">Road Damage</option>
                                    <option value="garbage">Garbage and Waste</option>
                                    <option value="water">Water Leakage</option>
                                    <option value="electricity">Electricity Problem</option>
                                    <option value="streetlight">Streetlight Issue</option>
                                    <option value="drainage">Drainage Problem</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="complaint-field">
                                <label>Complaint Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Enter a short title for your complaint"
                                    required
                                />
                            </div>

                            <div className="complaint-field">
                                <label>Describe the Problem *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="5"
                                    placeholder="Explain the problem in detail..."
                                    required
                                />
                            </div>

                            <div className="complaint-section-divider">
                                <MapPin size={20} />
                                <h3>Location Details</h3>
                            </div>

                            <div className="complaint-two-columns">

                                <div className="complaint-field">
                                    <label>State *</label>
                                    <select
                                        value={selectedState}
                                        onChange={handleStateChange}
                                        required
                                    >
                                        <option value="">Select State</option>

                                        {states.map((state) => (
                                            <option key={state.iso2} value={state.iso2}>
                                                {state.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="complaint-field">
                                    <label>City / District *</label>
                                    <select
                                        value={selectedCity}
                                        onChange={(event) => {
                                            setSelectedCity(event.target.value)
                                            setFormData((previousData) => ({
                                                ...previousData,
                                                city: event.target.value
                                            }))
                                        }}
                                        disabled={!selectedState}
                                        required
                                    >
                                        <option value="">Select City</option>

                                        {cities.map((city) => (
                                            <option key={city.id} value={city.name}>
                                                {city.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                            </div>

                            <div className="complaint-field">
                                <label>Complete Address *</label>
                                <textarea
                                    name="locationDetails"
                                    value={formData.locationDetails}
                                    onChange={handleInputChange}
                                    rows="3"
                                    placeholder="Enter street, area, landmark and PIN code"
                                    required
                                />
                            </div>

                            <div className="complaint-field">
                                <label>PIN Code *</label>
                                <input
                                    type="text"
                                    name="pinCode"
                                    value={formData.pinCode}
                                    onChange={handleInputChange}
                                    placeholder="Enter 6-digit PIN code"
                                    maxLength="6"
                                    pattern="[0-9]{6}"
                                    inputMode="numeric"
                                    required
                                />
                            </div>

                            <div className="complaint-section-divider">
                                <Camera size={20} />
                                <h3>Upload Supporting Photo</h3>
                            </div>

                            <div className="complaint-upload">
                                <Camera size={30} />
                                <label htmlFor="complaint-photo">
                                    Choose an image of the problem
                                </label>
                                <input
                                    id="complaint-photo"
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                />
                                {photoPreview && (
                                    <div className="photo-preview">
                                        <p>Selected Photo Preview:</p>
                                        <img
                                            src={photoPreview}
                                            alt="Complaint Preview"
                                            style={{
                                                width: '200px',
                                                height: '150px',
                                                objectFit: 'cover',
                                                borderRadius: '10px'
                                            }}
                                        />
                                    </div>
                                )}
                                <small>Upload a photo to help explain the issue.</small>
                            </div>

                            <div className="complaint-notice">
                                <AlertCircle size={19} />
                                <p>
                                    Please ensure that the information provided is
                                    correct. Your complaint will be reviewed by the
                                    concerned department.
                                </p>
                            </div>

                            <button type="submit" className="complaint-submit">
                                Submit Complaint <Send size={18} />
                            </button>

                        </form>

                    </div>
                </div>
            </section>

        </div>
    )
}

export default ReportComplaint

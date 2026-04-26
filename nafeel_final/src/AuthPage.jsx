import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './AuthPage.css'

const AuthPage = ({ onSwitchToHome, initialIsLogin = true, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setIsLogin(initialIsLogin)
  }, [initialIsLogin])

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.email.trim()) {
      return 'Please enter your email address.'
    }
    if (!emailRegex.test(formData.email)) {
      return 'Please enter a valid email address.'
    }
    if (!formData.password) {
      return 'Please enter your password.'
    }
    if (formData.password.length < 8) {
      return 'Password must be at least 8 characters long.'
    }
    if (!isLogin && !formData.name.trim()) {
      return 'Please enter your full name.'
    }
    if (!isLogin) {
      const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/
      if (!strongPasswordRegex.test(formData.password)) {
        return 'Password should include uppercase, lowercase, number, and special character.'
      }
    }
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup'
      const payload = isLogin 
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password }

      const response = await axios.post(`http://localhost:5001${endpoint}`, payload)

      if (isLogin) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem("lastLogin", new Date().toISOString())
        onLoginSuccess(response.data.user)
      } else {
        setSuccess('Signup successful. Please login.')
        setIsLogin(true)
        setFormData({ ...formData, password: '' })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p>{isLogin ? 'Enter your details to login' : 'Get started with your free account'}</p>
        </div>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="John Doe" 
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="john@example.com" 
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign Up' : 'Login'}
            </span>
          </p>
          <p className="back-to-home">
            <span onClick={onSwitchToHome}>Back to Home</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
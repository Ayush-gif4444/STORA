import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (password !== confirmation) {
      setMessage('Passwords do not match. Please check and try again.')
      return
    }

    setMessage('Account creation is not connected yet. Please contact your university administrator.')
  }

  return (
    <main className="login-page">
      <section className="login-intro" aria-label="About UniStock">
        <img
          className="login-warehouse"
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85"
          alt=""
          aria-hidden="true"
        />
        <div className="intro-shade" />

        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m2 9 10-5 10 5-10 5L2 9Z" />
              <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
            </svg>
          </span>
          <span>
            <strong>UniStock</strong>
            <small>University Inventory Management System</small>
          </span>
        </div>

        <div className="intro-copy">
          <span className="intro-accent" />
          <h1>Smart Inventory Management for Modern Universities.</h1>
          

          <ul className="feature-list">
            <li>
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="4" y="4" width="6" height="6" rx="1" />
                  <rect x="14" y="4" width="6" height="6" rx="1" />
                  <rect x="4" y="14" width="6" height="6" rx="1" />
                  <rect x="14" y="14" width="6" height="6" rx="1" />
                </svg>
              </span>
              Centralized Asset Management
            </li>
            <li>
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              Real-Time Inventory Tracking
            </li>
            <li>
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h6v6H4zM14 13h6v6h-6zM14 4h6v6h-6zM7 11v5h7M14 7h-4" />
                </svg>
              </span>
              Efficient Resource Allocation
            </li>
          </ul>
        </div>

        <div className="intro-footer">
         <p>
            A centralized platform to manage university assets, equipment, furniture, and resources
            efficiently.
          </p>
        </div>
      </section>

      <section className="login-panel signup-panel" aria-label="Create your account">
        <div className="support">
          <span>Need assistance?</span>
          <button
            className="link-button"
            type="button"
            onClick={() => setMessage('Please contact your university administrator for support.')}
          >
            Contact support
          </button>
        </div>

        <div className="signup-content">
          <p className="eyebrow">YOUR CAMPUS. CONNECTED.</p>
          <h2>Create your account</h2>
          <p className="signup-subtitle">
            Join UniStock to manage your university’s resources.
          </p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label className="login-field" htmlFor="signup-name">
              Full Name
              <span className="input-wrap">
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </span>
            </label>

            <label className="login-field" htmlFor="signup-email">
              Email Address
              <span className="input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  placeholder="Enter your university email address"
                  autoComplete="email"
                  required
                />
              </span>
            </label>

            <label className="login-field" htmlFor="signup-password">
              Password
              <span className="input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                </svg>
                <input
                  id="signup-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2.5 12s3.2-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.2 5.5-9.5 5.5S2.5 12 2.5 12Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </button>
              </span>
            </label>

            <label className="login-field" htmlFor="signup-confirm-password">
              Confirm Password
              <span className="input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                </svg>
                <input
                  id="signup-confirm-password"
                  name="confirmPassword"
                  type={showConfirmation ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showConfirmation ? 'Hide confirmation password' : 'Show confirmation password'}
                  aria-pressed={showConfirmation}
                  onClick={() => setShowConfirmation((visible) => !visible)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2.5 12s3.2-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.2 5.5-9.5 5.5S2.5 12 2.5 12Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </button>
              </span>
            </label>

            <label className="terms-option">
              <input type="checkbox" name="terms" required />
              <span>
                I agree to the <button type="button" className="link-button">Terms of Service</button>
                {' '}and <button type="button" className="link-button">Privacy Policy</button>.
              </span>
            </label>

            <button className="sign-in-button" type="submit">
              <span>Create account</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </form>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <p className="request-access">
            Already have an account?
            <Link className="link-button" to="/login">Sign in</Link>
          </p>
        </div>

        <footer className="login-footer">
          <p>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Secure access for authorized university staff
          </p>
          <span>© 2026 UniStock. All rights reserved.</span>
        </footer>
      </section>
    </main>
  )
}

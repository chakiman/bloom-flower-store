import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

function Signup() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSignup(event) {
    event.preventDefault()

    setError("")

    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.")
      return
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone
        }
      }
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setLoading(false)

    navigate("/")
  }

  return (
    <section className="auth-page">

      <div className="auth-card">

        <div className="auth-header">

          <p>
            WELCOME TO BLOOM
          </p>

          <h1>
            Create an Account
          </h1>

          <span>
            Create your Bloom account to manage
            your orders and saved addresses.
          </span>

        </div>


        <form onSubmit={handleSignup}>

          {/* NAME */}

          <label>
            Full Name
          </label>

          <input
            type="text"
            placeholder="Your name"
            value={fullName}
            onChange={(event) =>
              setFullName(event.target.value)
            }
            required
          />


          {/* EMAIL */}

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />


          {/* PHONE */}

          <label>
            Phone Number
          </label>

          <input
            type="tel"
            placeholder="10-digit phone number"
            value={phone}
            onChange={(event) =>
              setPhone(
                event.target.value.replace(/\D/g, "")
              )
            }
            maxLength="10"
            required
          />


          {/* PASSWORD */}

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
          />


          {/* CONFIRM PASSWORD */}

          <label>
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(event) =>
              setConfirmPassword(event.target.value)
            }
            required
          />


          {/* ERROR */}

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}


          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>


        <p className="auth-switch">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </section>
  )
}

export default Signup
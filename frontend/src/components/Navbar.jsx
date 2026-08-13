import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../lib/supabase"


function Navbar({ cartCount }) {

  const [user, setUser] = useState(null)


  useEffect(() => {

    // Get current logged-in user

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })


    // Listen for login / logout

    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
      }
    )


    return () => {
      subscription.unsubscribe()
    }

  }, [])


  return (
    <nav className="navbar">


      {/* LOGO */}

      <div className="logo">

        <Link to="/">

          <img
            src="/images/logo.png"
            alt="Bloom logo"
          />

          <span>
            Bloom
          </span>

        </Link>

      </div>


      {/* NAVIGATION */}

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/shop">
          Shop
        </Link>

        <Link to="/about">
          About
        </Link>

      </div>


      {/* ACTIONS */}

      <div className="nav-actions">

        <Link
          to={user ? "/account" : "/login"}
          className="account-link"
        >
          My Account
        </Link>


        <Link
          to="/cart"
          className="cart-link"
        >
          Cart ({cartCount})
        </Link>

      </div>

    </nav>
  )
}


export default Navbar
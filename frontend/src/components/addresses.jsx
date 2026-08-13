import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

function Addresses() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [addresses, setAddresses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  const [label, setLabel] = useState("Home")
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [addressLine1, setAddressLine1] = useState("")
  const [addressLine2, setAddressLine2] = useState("")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")
  const [pincode, setPincode] = useState("")

  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)


  useEffect(() => {
    loadAddresses()
  }, [])


  async function loadAddresses() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      navigate("/login")
      return
    }

    setUser(user)

    const { data, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false
      })

    if (!error) {
      setAddresses(data || [])
    }

    setLoading(false)
  }


  async function handleAddAddress(event) {
    event.preventDefault()

    setError("")

    if (
      !label ||
      !fullName ||
      !phone ||
      !addressLine1 ||
      !city ||
      !state ||
      !pincode
    ) {
      setError("Please fill in all required fields.")
      return
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.")
      return
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      setError("Please enter a valid 6-digit PIN code.")
      return
    }

    setSaving(true)

    const { error } = await supabase
      .from("addresses")
      .insert({
        user_id: user.id,
        label,
        full_name: fullName,
        phone,
        address_line1: addressLine1,
        address_line2: addressLine2 || null,
        city,
        state,
        pincode
      })

    if (error) {
      setError(error.message)
      setSaving(false)
      return
    }

    setSaving(false)

    setLabel("Home")
    setFullName("")
    setPhone("")
    setAddressLine1("")
    setAddressLine2("")
    setCity("")
    setState("")
    setPincode("")

    setShowForm(false)

    loadAddresses()
  }


  async function handleDeleteAddress(addressId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    )

    if (!confirmed) {
      return
    }

    const { error } = await supabase
      .from("addresses")
      .delete()
      .eq("id", addressId)

    if (!error) {
      setAddresses((currentAddresses) =>
        currentAddresses.filter(
          (address) => address.id !== addressId
        )
      )
    }
  }


  if (loading) {
    return (
      <section className="addresses-page">
        <div className="account-loading">
          Loading your addresses...
        </div>
      </section>
    )
  }


  return (
    <section className="addresses-page">

      <div className="addresses-header">

        <p>
          YOUR DELIVERY DETAILS
        </p>

        <h1>
          Saved Addresses
        </h1>

        <span>
          Manage the addresses you use for your Bloom deliveries.
        </span>

      </div>


      <div className="addresses-container">

        <div className="addresses-top">

          <Link
            to="/account"
            className="back-link"
          >
            ← Back to Account
          </Link>

          <button
            className="add-address-button"
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            {showForm
              ? "Cancel"
              : "+ Add Address"}
          </button>

        </div>


        {showForm && (
          <div className="address-form-card">

            <h2>
              Add New Address
            </h2>

            <form onSubmit={handleAddAddress}>

              <label>
                Address Label
              </label>

              <div className="address-labels">

                <button
                  type="button"
                  className={
                    label === "Home"
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setLabel("Home")
                  }
                >
                  Home
                </button>

                <button
                  type="button"
                  className={
                    label === "Work"
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setLabel("Work")
                  }
                >
                  Work
                </button>

                <button
                  type="button"
                  className={
                    label === "Other"
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setLabel("Other")
                  }
                >
                  Other
                </button>

              </div>


              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Name of recipient"
                value={fullName}
                onChange={(event) =>
                  setFullName(event.target.value)
                }
                required
              />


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


              <label>
                Address Line 1
              </label>

              <input
                type="text"
                placeholder="House / Flat / Building"
                value={addressLine1}
                onChange={(event) =>
                  setAddressLine1(event.target.value)
                }
                required
              />


              <label>
                Address Line 2
              </label>

              <input
                type="text"
                placeholder="Street / Area / Landmark"
                value={addressLine2}
                onChange={(event) =>
                  setAddressLine2(event.target.value)
                }
              />


              <div className="address-row">

                <div>
                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(event) =>
                      setCity(event.target.value)
                    }
                    required
                  />
                </div>


                <div>
                  <label>
                    State
                  </label>

                  <input
                    type="text"
                    placeholder="State"
                    value={state}
                    onChange={(event) =>
                      setState(event.target.value)
                    }
                    required
                  />
                </div>

              </div>


              <label>
                PIN Code
              </label>

              <input
                type="text"
                placeholder="6-digit PIN code"
                value={pincode}
                onChange={(event) =>
                  setPincode(
                    event.target.value.replace(/\D/g, "")
                  )
                }
                maxLength="6"
                required
              />


              {error && (
                <p className="auth-error">
                  {error}
                </p>
              )}


              <button
                type="submit"
                className="save-address-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : "Save Address"}
              </button>

            </form>

          </div>
        )}


        {addresses.length === 0 && !showForm && (
          <div className="no-addresses">

            <h2>
              No saved addresses
            </h2>

            <p>
              Add an address so you can check out faster.
            </p>

            <button
              onClick={() =>
                setShowForm(true)
              }
            >
              Add Your First Address
            </button>

          </div>
        )}


        {addresses.length > 0 && (
          <div className="address-list">

            {addresses.map((address) => (

              <div
                className="address-card"
                key={address.id}
              >

                <div className="address-card-header">

                  <div>
                    <span className="address-label">
                      {address.label}
                    </span>

                    <h2>
                      {address.full_name}
                    </h2>
                  </div>

                  <button
                    className="delete-address-button"
                    onClick={() =>
                      handleDeleteAddress(address.id)
                    }
                  >
                    Delete
                  </button>

                </div>


                <p>
                  {address.address_line1}
                </p>

                {address.address_line2 && (
                  <p>
                    {address.address_line2}
                  </p>
                )}

                <p>
                  {address.city}, {address.state} -{" "}
                  {address.pincode}
                </p>

                <p>
                  Phone: {address.phone}
                </p>

              </div>

            ))}

          </div>
        )}

      </div>

    </section>
  )
}

export default Addresses
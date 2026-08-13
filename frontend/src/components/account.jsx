import { useEffect, useState } from "react"
import {
  Link,
  useNavigate
} from "react-router-dom"

import { supabase } from "../lib/supabase"


function Account() {

  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])

  const [loading, setLoading] = useState(true)


  useEffect(() => {
    loadAccount()
  }, [])


  async function loadAccount() {

    const {
      data: {
        user
      }
    } = await supabase.auth.getUser()


    if (!user) {
      navigate("/login")
      return
    }


    setUser(user)


    // LOAD PROFILE

    const {
      data: profileData,
      error: profileError
    } = await supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .single()


    if (!profileError) {
      setProfile(profileData)
    }


    // LOAD ORDERS

    const {
      data: orderData,
      error: orderError
    } = await supabase
      .from("orders")
      .select(`
        id,
        status,
        subtotal,
        delivery_fee,
        total,
        created_at,
        order_items (
          product_name,
          price,
          quantity
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false
      })


    if (!orderError) {
      setOrders(orderData || [])
    }


    setLoading(false)
  }


  // LOGOUT

  async function handleLogout() {

    await supabase.auth.signOut()

    navigate("/")
  }


  // LOADING

  if (loading) {

    return (
      <section className="account-page">

        <div className="account-loading">
          Loading your account...
        </div>

      </section>
    )

  }


  return (
    <section className="account-page">


      {/* HEADER */}

      <div className="account-header">

        <p>
          YOUR BLOOM ACCOUNT
        </p>

        <h1>
          My Account
        </h1>

        <span>
          Manage your account and saved information.
        </span>

      </div>


      <div className="account-content">


        {/* PERSONAL INFORMATION */}

        <div className="account-card">

          <h2>
            Personal Information
          </h2>


          <div className="account-detail">

            <span>
              Name
            </span>

            <strong>
              {profile?.full_name ||
                "Not provided"}
            </strong>

          </div>


          <div className="account-detail">

            <span>
              Email
            </span>

            <strong>
              {user?.email}
            </strong>

          </div>


          <div className="account-detail">

            <span>
              Phone
            </span>

            <strong>
              {profile?.phone ||
                "Not provided"}
            </strong>

          </div>

        </div>


        {/* SAVED ADDRESSES */}

        <div className="account-card">

          <div className="account-card-header">

            <div>

              <h2>
                Saved Addresses
              </h2>

              <p>
                Manage your delivery addresses.
              </p>

            </div>


            <Link to="/addresses">
              Manage
            </Link>

          </div>


          <p className="account-empty">
            Manage your saved delivery addresses.
          </p>

        </div>


        {/* ORDER HISTORY */}

        <div className="account-card">

          <div className="account-card-header">

            <div>

              <h2>
                Order History
              </h2>

              <p>
                View your previous Bloom orders.
              </p>

            </div>

          </div>


          {orders.length === 0 ? (

            <p className="account-empty">
              You haven't placed any orders yet.
            </p>

          ) : (

            <div className="order-history">

              {orders.map(
                (order) => (

                  <div
                    className="order-history-card"
                    key={order.id}
                  >


                    {/* ORDER HEADER */}

                    <div className="order-history-header">

                      <div>

                        <strong>
                          Order #{order.id}
                        </strong>

                        <span>
                          {new Date(
                            order.created_at
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric"
                            }
                          )}
                        </span>

                      </div>


                      <span
                        className={
                          `order-status ${order.status}`
                        }
                      >
                        {order.status}
                      </span>

                    </div>


                    {/* ORDER ITEMS */}

                    <div className="order-history-items">

                      {order.order_items?.map(
                        (item, index) => (

                          <div
                            className="order-history-item"
                            key={index}
                          >

                            <div>

                              <strong>
                                {item.product_name}
                              </strong>

                              <span>
                                × {item.quantity}
                              </span>

                            </div>


                            <span>
                              ₹
                              {item.price *
                                item.quantity}
                            </span>

                          </div>

                        )
                      )}

                    </div>


                    {/* ORDER TOTAL */}

                    <div className="order-history-total">

                      <span>
                        Total
                      </span>

                      <strong>
                        ₹{order.total}
                      </strong>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>


        {/* LOGOUT */}

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </section>
  )
}


export default Account
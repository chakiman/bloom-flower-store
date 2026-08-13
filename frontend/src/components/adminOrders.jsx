import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"


function AdminOrders() {

  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")


  useEffect(() => {
    loadOrders()
  }, [])


  async function loadOrders() {

    setError("")

    const {
      data: {
        user
      }
    } = await supabase.auth.getUser()


    if (!user) {
      navigate("/login")
      return
    }


    // CHECK ADMIN ROLE

    const {
      data: profile,
      error: profileError
    } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()


    if (
      profileError ||
      profile?.role !== "admin"
    ) {

      setError(
        "You do not have permission to access this page."
      )

      setLoading(false)

      return
    }


    // LOAD ORDERS

    const {
      data,
      error: ordersError
    } = await supabase
      .from("orders")
      .select(`
        id,
        user_id,
        address_id,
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
      .order("created_at", {
        ascending: false
      })


    if (ordersError) {

      setError(
        ordersError.message
      )

      setLoading(false)

      return
    }


    setOrders(data || [])
    setLoading(false)
  }


  async function updateOrderStatus(
    orderId,
    newStatus
  ) {

    const {
      error
    } = await supabase
      .from("orders")
      .update({
        status: newStatus
      })
      .eq("id", orderId)


    if (error) {

      alert(
        "Failed to update order status."
      )

      return
    }


    setOrders(
      (currentOrders) =>
        currentOrders.map(
          (order) =>
            order.id === orderId
              ? {
                  ...order,
                  status: newStatus
                }
              : order
        )
    )
  }


  if (loading) {

    return (
      <section className="admin-orders-page">

        <div className="account-loading">
          Loading orders...
        </div>

      </section>
    )
  }


  if (error) {

    return (
      <section className="admin-orders-page">

        <div className="admin-error">

          <h1>
            Access Denied
          </h1>

          <p>
            {error}
          </p>

          <button
            onClick={() =>
              navigate("/")
            }
          >
            Return Home
          </button>

        </div>

      </section>
    )
  }


  return (
    <section className="admin-orders-page">

      <div className="admin-orders-header">

        <p>
          BLOOM ADMIN
        </p>

        <h1>
          Orders
        </h1>

        <span>
          Manage customer orders and update their status.
        </span>

      </div>


      <div className="admin-orders-container">

        {orders.length === 0 ? (

          <div className="admin-no-orders">

            <h2>
              No orders yet
            </h2>

            <p>
              Customer orders will appear here.
            </p>

          </div>

        ) : (

          <div className="admin-order-list">

            {orders.map(
              (order) => (

                <div
                  className="admin-order-card"
                  key={order.id}
                >


                  {/* HEADER */}

                  <div className="admin-order-header">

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
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit"
                          }
                        )}
                      </span>

                    </div>


                    <select
                      value={order.status}
                      onChange={(event) =>
                        updateOrderStatus(
                          order.id,
                          event.target.value
                        )
                      }
                    >

                      <option value="paid">
                        Paid
                      </option>

                      <option value="confirmed">
                        Confirmed
                      </option>

                      <option value="preparing">
                        Preparing
                      </option>

                      <option value="out_for_delivery">
                        Out for Delivery
                      </option>

                      <option value="delivered">
                        Delivered
                      </option>

                      <option value="cancelled">
                        Cancelled
                      </option>

                    </select>

                  </div>


                  {/* CUSTOMER */}

                  <div className="admin-order-info">

                    <p>
                      <strong>
                        Customer ID:
                      </strong>{" "}
                      {order.user_id}
                    </p>

                  </div>


                  {/* ITEMS */}

                  <div className="admin-order-items">

                    <h3>
                      Items
                    </h3>

                    {order.order_items?.map(
                      (item, index) => (

                        <div
                          className="admin-order-item"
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


                  {/* TOTAL */}

                  <div className="admin-order-total">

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

    </section>
  )
}


export default AdminOrders
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { supabase } from "../lib/supabase"

function OrderSuccess() {
  const { orderId } = useParams()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadOrder()
  }, [orderId])


  async function loadOrder() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      setLoading(false)
      return
    }


    const {
      data,
      error
    } = await supabase
      .from("orders")
      .select(`
        *,
        addresses (
          label,
          full_name,
          phone,
          address_line1,
          address_line2,
          city,
          state,
          pincode
        ),
        order_items (
          product_name,
          price,
          quantity
        )
      `)
      .eq("id", orderId)
      .eq("user_id", user.id)
      .single()


    if (!error) {
      setOrder(data)
    }

    setLoading(false)
  }


  if (loading) {
    return (
      <section className="order-success-page">
        <div className="account-loading">
          Loading your order...
        </div>
      </section>
    )
  }


  if (!order) {
    return (
      <section className="order-success-page">

        <div className="order-success-card">

          <h1>
            Order Not Found
          </h1>

          <p>
            We couldn't find this order.
          </p>

          <Link to="/">
            Return Home
          </Link>

        </div>

      </section>
    )
  }


  return (
    <section className="order-success-page">

      <div className="order-success-card">

        <div className="success-icon">
          ✓
        </div>

        <p className="success-label">
          ORDER CONFIRMED
        </p>

        <h1>
          Thank You!
        </h1>

        <p className="success-message">
          Your Bloom order has been placed successfully.
        </p>


        <div className="order-number">

          <span>
            Order Number
          </span>

          <strong>
            #{order.id}
          </strong>

        </div>


        <div className="success-section">

          <h2>
            Delivery Address
          </h2>

          {order.addresses && (
            <>
              <strong>
                {order.addresses.full_name}
              </strong>

              <p>
                {order.addresses.address_line1}
              </p>

              {order.addresses.address_line2 && (
                <p>
                  {order.addresses.address_line2}
                </p>
              )}

              <p>
                {order.addresses.city},{" "}
                {order.addresses.state} -{" "}
                {order.addresses.pincode}
              </p>

              <p>
                Phone: {order.addresses.phone}
              </p>
            </>
          )}

        </div>


        <div className="success-section">

          <h2>
            Order Items
          </h2>

          {order.order_items.map(
            (item, index) => (

              <div
                className="success-item"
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

                <strong>
                  ₹{item.price * item.quantity}
                </strong>

              </div>

            )
          )}

        </div>


        <div className="success-total">

          <span>
            Total
          </span>

          <strong>
            ₹{order.total}
          </strong>

        </div>


        <div className="success-actions">

          <Link
            to="/shop"
            className="continue-shopping-button"
          >
            Continue Shopping
          </Link>

          <Link
            to="/account"
            className="view-account-button"
          >
            View My Account
          </Link>

        </div>

      </div>

    </section>
  )
}

export default OrderSuccess
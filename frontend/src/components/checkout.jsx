import { useEffect, useState } from "react"
import {
  Link,
  useNavigate
} from "react-router-dom"

import { supabase } from "../lib/supabase"


function Checkout({
  cart,
  clearCart
}) {

  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [addresses, setAddresses] = useState([])
  const [selectedAddress, setSelectedAddress] = useState("")
  const [loading, setLoading] = useState(true)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [error, setError] = useState("")


  const subtotal = cart.reduce(
    (sum, product) =>
      sum + product.price * product.quantity,
    0
  )

  const deliveryFee = 0

  const total = subtotal + deliveryFee


  useEffect(() => {
    loadCheckout()
  }, [])


  async function loadCheckout() {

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


    const {
      data,
      error
    } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false
      })


    if (!error) {

      setAddresses(data || [])

      if (data && data.length > 0) {
        setSelectedAddress(
          String(data[0].id)
        )
      }

    }


    setLoading(false)
  }


  function loadRazorpayScript() {

    return new Promise((resolve) => {

      if (
        document.getElementById(
          "razorpay-script"
        )
      ) {
        resolve(true)
        return
      }


      const script =
        document.createElement("script")

      script.id = "razorpay-script"

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js"

      script.onload = () => {
        resolve(true)
      }

      script.onerror = () => {
        resolve(false)
      }

      document.body.appendChild(script)

    })
  }


  async function handlePlaceOrder() {

    setError("")


    if (cart.length === 0) {

      setError(
        "Your cart is empty."
      )

      return
    }


    if (!selectedAddress) {

      setError(
        "Please select a delivery address."
      )

      return
    }


    setPlacingOrder(true)


    // LOAD RAZORPAY

    const razorpayLoaded =
      await loadRazorpayScript()


    if (!razorpayLoaded) {

      setError(
        "Unable to load Razorpay. Please try again."
      )

      setPlacingOrder(false)

      return
    }


    try {

      // CREATE RAZORPAY ORDER

      const response =
        await fetch(
          "http://localhost:5000/create-order",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              amount: total
            })
          }
        )


      const razorpayData =
        await response.json()


      if (
        !response.ok ||
        !razorpayData.success
      ) {

        throw new Error(
          razorpayData.error ||
          "Failed to create payment."
        )

      }


      const razorpayOrder =
        razorpayData.order


      // RAZORPAY CHECKOUT

      const options = {

        key:
          import.meta.env
            .VITE_RAZORPAY_KEY_ID,

        amount:
          razorpayOrder.amount,

        currency:
          razorpayOrder.currency,

        name:
          "Bloom",

        description:
          "Bloom Flower Order",

        order_id:
          razorpayOrder.id,


        handler:
          async function (
            paymentResponse
          ) {

            try {

              // VERIFY PAYMENT

              const verifyResponse =
                await fetch(
                  "http://localhost:5000/verify-payment",
                  {
                    method: "POST",

                    headers: {
                      "Content-Type":
                        "application/json"
                    },

                    body: JSON.stringify({
                      razorpay_order_id:
                        paymentResponse.razorpay_order_id,

                      razorpay_payment_id:
                        paymentResponse.razorpay_payment_id,

                      razorpay_signature:
                        paymentResponse.razorpay_signature
                    })
                  }
                )


              const verifyData =
                await verifyResponse.json()


              if (
                !verifyResponse.ok ||
                !verifyData.success
              ) {

                throw new Error(
                  "Payment verification failed."
                )

              }


              // PAYMENT VERIFIED
              // NOW CREATE BLOOM ORDER


              const {
                data: order,
                error: orderError
              } = await supabase
                .from("orders")
                .insert({
                  user_id: user.id,

                  address_id:
                    Number(
                      selectedAddress
                    ),

                  status: "paid",

                  subtotal:
                    subtotal,

                  delivery_fee:
                    deliveryFee,

                  total:
                    total
                })
                .select()
                .single()


              if (orderError) {
                throw orderError
              }


              // CREATE ORDER ITEMS

              const orderItems =
                cart.map(
                  (product) => ({
                    order_id:
                      order.id,

                    product_id:
                      String(
                        product.id
                      ),

                    product_name:
                      product.name,

                    price:
                      product.price,

                    quantity:
                      product.quantity
                  })
                )


              const {
                error:
                  itemsError
              } = await supabase
                .from("order_items")
                .insert(
                  orderItems
                )


              if (itemsError) {
                throw itemsError
              }


              // CLEAR CART

              clearCart()


              // GO TO SUCCESS PAGE

              navigate(
                `/order-success/${order.id}`
              )

            } catch (error) {

              console.error(error)

              setError(
                error.message ||
                "Payment verification failed."
              )

              setPlacingOrder(false)

            }

          },


        prefill: {

          name:
            addresses.find(
              (address) =>
                String(address.id) ===
                selectedAddress
            )?.full_name || "",

          email:
            user.email || "",

          contact:
            addresses.find(
              (address) =>
                String(address.id) ===
                selectedAddress
            )?.phone || ""

        },


        theme: {
          color: "#222222"
        },


        modal: {

          ondismiss:
            function () {

              setPlacingOrder(false)

            }

        }

      }


      const paymentObject =
        new window.Razorpay(
          options
        )


      paymentObject.on(
        "payment.failed",
        function (response) {

          console.error(
            response.error
          )

          setError(
            response.error?.description ||
            "Payment failed. Please try again."
          )

          setPlacingOrder(false)

        }
      )


      paymentObject.open()

    } catch (error) {

      console.error(error)

      setError(
        error.message ||
        "Something went wrong."
      )

      setPlacingOrder(false)

    }

  }


  if (loading) {

    return (
      <section className="checkout-page">

        <div className="account-loading">
          Loading checkout...
        </div>

      </section>
    )
  }


  if (cart.length === 0) {

    return (
      <section className="checkout-page">

        <div className="checkout-empty">

          <h1>
            Your Cart Is Empty
          </h1>

          <p>
            Add some flowers before checking out.
          </p>

          <Link
            to="/shop"
            className="checkout-shop-button"
          >
            Continue Shopping
          </Link>

        </div>

      </section>
    )
  }


  return (
    <section className="checkout-page">

      <div className="checkout-header">

        <p>
          COMPLETE YOUR ORDER
        </p>

        <h1>
          Checkout
        </h1>

      </div>


      <div className="checkout-content">


        {/* LEFT SIDE */}

        <div className="checkout-left">


          {/* DELIVERY ADDRESS */}

          <div className="checkout-card">

            <h2>
              Delivery Address
            </h2>


            {addresses.length === 0 ? (

              <div className="no-checkout-address">

                <p>
                  You don't have any saved addresses.
                </p>

                <Link to="/addresses">
                  Add an Address
                </Link>

              </div>

            ) : (

              <div className="checkout-addresses">

                {addresses.map(
                  (address) => (

                    <label
                      className={
                        selectedAddress ===
                        String(address.id)
                          ? "checkout-address selected"
                          : "checkout-address"
                      }
                      key={address.id}
                    >

                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={
                          selectedAddress ===
                          String(address.id)
                        }
                        onChange={(event) =>
                          setSelectedAddress(
                            event.target.value
                          )
                        }
                      />


                      <div>

                        <strong>
                          {address.label}
                        </strong>

                        <h3>
                          {address.full_name}
                        </h3>

                        <p>
                          {address.address_line1}
                        </p>

                        {address.address_line2 && (
                          <p>
                            {address.address_line2}
                          </p>
                        )}

                        <p>
                          {address.city},{" "}
                          {address.state} -{" "}
                          {address.pincode}
                        </p>

                        <p>
                          Phone: {address.phone}
                        </p>

                      </div>

                    </label>

                  )
                )}


                <Link
                  to="/addresses"
                  className="manage-address-link"
                >
                  Manage Addresses
                </Link>

              </div>

            )}

          </div>


          {/* ORDER ITEMS */}

          <div className="checkout-card">

            <h2>
              Your Items
            </h2>


            <div className="checkout-items">

              {cart.map(
                (product) => (

                  <div
                    className="checkout-item"
                    key={product.id}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                    />


                    <div>

                      <h3>
                        {product.name}
                      </h3>

                      <p>
                        Quantity:{" "}
                        {product.quantity}
                      </p>

                    </div>


                    <strong>
                      ₹
                      {product.price *
                        product.quantity}
                    </strong>

                  </div>

                )
              )}

            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="checkout-summary">

          <h2>
            Order Summary
          </h2>


          <div className="summary-row">

            <span>
              Subtotal
            </span>

            <span>
              ₹{subtotal}
            </span>

          </div>


          <div className="summary-row">

            <span>
              Delivery
            </span>

            <span>
              Free
            </span>

          </div>


          <hr />


          <div className="summary-total">

            <span>
              Total
            </span>

            <span>
              ₹{total}
            </span>

          </div>


          {error && (

            <p className="auth-error">
              {error}
            </p>

          )}


          <button
            className="checkout-place-button"
            onClick={handlePlaceOrder}
            disabled={placingOrder}
          >

            {placingOrder
              ? "Opening Payment..."
              : "Pay Now"}

          </button>


          <Link
            to="/cart"
            className="back-to-cart"
          >
            ← Back to Cart
          </Link>

        </div>

      </div>

    </section>
  )
}


export default Checkout
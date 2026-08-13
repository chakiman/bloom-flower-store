import { Link } from "react-router-dom"


function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove
}) {

  const total = cart.reduce(
    (sum, product) =>
      sum + product.price * product.quantity,
    0
  )


  return (
    <section className="cart">

      <div className="cart-header">

        <p>
          YOUR SHOPPING BAG
        </p>

        <h2>
          Your Cart
        </h2>

      </div>


      {cart.length === 0 ? (

        <div className="empty-cart">

          <p>
            Your cart is empty.
          </p>

          <Link
            to="/shop"
            className="continue-shopping-button"
          >
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="cart-content">


          {/* CART ITEMS */}

          <div className="cart-items">

            {cart.map((product) => (

              <div
                className="cart-item"
                key={product.id}
              >

                <img
                  src={product.image}
                  alt={product.name}
                />


                <div className="cart-item-info">

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.category}
                  </p>

                  <span>
                    ₹{product.price}
                  </span>


                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        onDecrease(product.id)
                      }
                    >
                      −
                    </button>

                    <span>
                      {product.quantity}
                    </span>

                    <button
                      onClick={() =>
                        onIncrease(product.id)
                      }
                    >
                      +
                    </button>

                  </div>


                  <button
                    className="remove-button"
                    onClick={() =>
                      onRemove(product.id)
                    }
                  >
                    Remove
                  </button>

                </div>


                <div className="cart-item-total">
                  ₹
                  {product.price *
                    product.quantity}
                </div>

              </div>

            ))}

          </div>


          {/* ORDER SUMMARY */}

          <div className="cart-summary">

            <h3>
              Order Summary
            </h3>


            <div className="summary-row">

              <span>
                Subtotal
              </span>

              <span>
                ₹{total}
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


            <Link
              to="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout
            </Link>

          </div>

        </div>

      )}

    </section>
  )
}


export default Cart
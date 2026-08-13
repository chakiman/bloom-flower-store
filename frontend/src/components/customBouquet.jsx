import { useState } from "react"
import { Link } from "react-router-dom"

const flowerOptions = [
  {
    id: "rose",
    name: "Roses",
    price: 80,
    image: "/images/red-roses.jpg"
  },
  {
    id: "tulip",
    name: "Tulips",
    price: 90,
    image: "/images/pink-tulip.jpg"
  },
  {
    id: "lily",
    name: "Lilies",
    price: 100,
    image: "/images/pink-lily.jpg"
  },
  {
    id: "sunflower",
    name: "Sunflowers",
    price: 70,
    image: "/images/sunflowers.jpg"
  },
  {
    id: "orchid",
    name: "Orchids",
    price: 120,
    image: "/images/purple-orchid.jpg"
  }
]

const BASE_PRICE = 199
const MAX_FLOWERS = 12

function CustomBouquet({ onAddToCart }) {
  const [selectedFlowers, setSelectedFlowers] = useState({})

  const totalFlowers = Object.values(selectedFlowers).reduce(
    (total, quantity) => total + quantity,
    0
  )

  const flowersPrice = flowerOptions.reduce(
    (total, flower) =>
      total + (selectedFlowers[flower.id] || 0) * flower.price,
    0
  )

  const totalPrice = BASE_PRICE + flowersPrice

  function increaseFlower(flowerId) {
    if (totalFlowers >= MAX_FLOWERS) {
      return
    }

    setSelectedFlowers((current) => ({
      ...current,
      [flowerId]: (current[flowerId] || 0) + 1
    }))
  }

  function decreaseFlower(flowerId) {
    setSelectedFlowers((current) => {
      const quantity = current[flowerId] || 0

      if (quantity <= 1) {
        const updated = { ...current }
        delete updated[flowerId]
        return updated
      }

      return {
        ...current,
        [flowerId]: quantity - 1
      }
    })
  }

  function addBouquetToCart() {
    if (totalFlowers === 0) {
      alert("Please choose at least one flower.")
      return
    }

    const selectedDetails = flowerOptions
      .filter((flower) => selectedFlowers[flower.id])
      .map(
        (flower) =>
          `${selectedFlowers[flower.id]} × ${flower.name}`
      )
      .join(", ")

    const customBouquet = {
      id: `custom-bouquet-${Date.now()}`,
      name: "Custom Bouquet",
      category: "Custom Bouquet",
      price: totalPrice,
      image: "/images/pastel-bouquet.jpg",
      rating: 5,
      details: selectedDetails
    }

    onAddToCart(customBouquet)
  }

  return (
    <section className="custom-bouquet-page">

      <div className="custom-bouquet-header">
        <p>MAKE IT YOURS</p>

        <h1>Create Your Own Bouquet</h1>

        <span>
          Choose your favourite flowers and build a bouquet
          that's uniquely yours.
        </span>
      </div>

      <div className="custom-bouquet-content">

        <div className="flower-selection">

          <div className="selection-heading">
            <div>
              <h2>Choose Your Flowers</h2>
              <p>
                Select up to {MAX_FLOWERS} flowers.
              </p>
            </div>

            <strong>
              {totalFlowers}/{MAX_FLOWERS}
            </strong>
          </div>

          <div className="flower-options">

            {flowerOptions.map((flower) => {
              const quantity =
                selectedFlowers[flower.id] || 0

              return (
                <div
                  className="flower-option"
                  key={flower.id}
                >

                  <img
                    src={flower.image}
                    alt={flower.name}
                  />

                  <div className="flower-option-info">

                    <h3>{flower.name}</h3>

                    <p>
                      ₹{flower.price} per flower
                    </p>

                    <div className="flower-quantity">

                      <button
                        onClick={() =>
                          decreaseFlower(flower.id)
                        }
                        disabled={quantity === 0}
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        onClick={() =>
                          increaseFlower(flower.id)
                        }
                        disabled={
                          totalFlowers >= MAX_FLOWERS
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                </div>
              )
            })}

          </div>

        </div>

        <div className="bouquet-summary">

          <img
            src="/images/pastel-bouquet.jpg"
            alt="Custom bouquet"
          />

          <h2>Your Bouquet</h2>

          {totalFlowers === 0 ? (
            <p className="empty-bouquet">
              Choose flowers to start building
              your bouquet.
            </p>
          ) : (
            <div className="selected-flowers">

              {flowerOptions
                .filter(
                  (flower) => selectedFlowers[flower.id]
                )
                .map((flower) => (
                  <div
                    className="selected-flower"
                    key={flower.id}
                  >
                    <span>
                      {selectedFlowers[flower.id]} ×{" "}
                      {flower.name}
                    </span>

                    <strong>
                      ₹
                      {selectedFlowers[flower.id] *
                        flower.price}
                    </strong>
                  </div>
                ))}

            </div>
          )}

          <div className="price-breakdown">

            <div>
              <span>Bouquet & wrapping</span>
              <strong>₹{BASE_PRICE}</strong>
            </div>

            <div>
              <span>Flowers</span>
              <strong>₹{flowersPrice}</strong>
            </div>

            <div className="custom-total">
              <span>Total</span>
              <strong>₹{totalPrice}</strong>
            </div>

          </div>

          <button
            className="add-bouquet-button"
            onClick={addBouquetToCart}
          >
            Add Bouquet to Cart
          </button>

          <Link
            to="/shop"
            className="back-to-shop"
          >
            ← Back to Shop
          </Link>

        </div>

      </div>

    </section>
  )
}

export default CustomBouquet
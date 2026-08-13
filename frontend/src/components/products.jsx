const products = [
  {
    id: 1,
    name: "Red Rose Bouquet",
    price: 599,
    category: "Roses",
    image: "/images/roses.jpg",
    rating: 4.8
  },
  {
    id: 2,
    name: "Pink Tulip Bouquet",
    price: 699,
    category: "Tulips",
    image: "/images/tulips.jpg",
    rating: 4.7
  },
  {
    id: 3,
    name: "Pink Lily",
    price: 549,
    category: "Lilies",
    image: "/images/lilies.jpg",
    rating: 4.9
  },
  {
    id: 4,
    name: "Sunflower Bouquet",
    price: 499,
    category: "Sunflowers",
    image: "/images/sunflowers.jpg",
    rating: 4.6
  },
  {
    id: 5,
    name: "White Orchid",
    price: 799,
    category: "Orchids",
    image: "/images/orchids.jpg",
    rating: 4.8
  },
  {
    id: 6,
    name: "Mixed Flower Bouquet",
    price: 899,
    category: "Bouquets",
    image: "/images/bouquet.jpg",
    rating: 4.9
  }
]

function Products({ onAddToCart }) {
  return (
    <section className="products">
      <div className="products-header">
        <p>OUR BEST SELLERS</p>
        <h2>Featured Flowers</h2>
      </div>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="product-info">
              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <div className="product-bottom">
                <span className="product-price">
                  ₹{product.price}
                </span>

                <span className="product-rating">
                  ★ {product.rating}
                </span>
              </div>

              <button
                className="add-cart-button"
                onClick={() => onAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products
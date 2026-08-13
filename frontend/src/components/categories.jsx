import { Link } from "react-router-dom"

const categories = [
  {
    name: "Roses",
    image: "/images/roses.jpg"
  },
  {
    name: "Tulips",
    image: "/images/tulips.jpg"
  },
  {
    name: "Lilies",
    image: "/images/lilies.jpg"
  },
  {
    name: "Sunflowers",
    image: "/images/sunflowers.jpg"
  },
  {
    name: "Orchids",
    image: "/images/orchids.jpg"
  },
  {
    name: "Bouquets",
    image: "/images/bouquet.jpg"
  }
]

function Categories() {
  return (
    <section className="categories">

      <div className="categories-header">
        <p>EXPLORE OUR COLLECTION</p>
        <h2>Shop by category</h2>
      </div>

      <div className="category-list">

        {categories.map((category) => (
          <div
            className="category-card"
            key={category.name}
            style={{
              backgroundImage: `url(${category.image})`
            }}
          >

            <div className="category-overlay">

              <h3>{category.name}</h3>

              <Link
                to={`/shop?category=${category.name}`}
                className="category-button"
              >
                Shop now →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Categories
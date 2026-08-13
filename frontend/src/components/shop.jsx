import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"


const products = [

  // ROSES

  {
    id: 1,
    name: "Classic Red Roses",
    price: 599,
    category: "Roses",
    image: "/images/roses.jpg",
    rating: 4.8
  },

  {
    id: 2,
    name: "Red Rose Bouquet",
    price: 649,
    category: "Roses",
    image: "/images/red-roses.jpg",
    rating: 4.9
  },

  {
    id: 3,
    name: "Pink Roses",
    price: 699,
    category: "Roses",
    image: "/images/pink-roses.jpg",
    rating: 4.8
  },

  {
    id: 4,
    name: "White Roses",
    price: 679,
    category: "Roses",
    image: "/images/white-roses.jpg",
    rating: 4.7
  },


  // TULIPS

  {
    id: 5,
    name: "Classic Tulips",
    price: 649,
    category: "Tulips",
    image: "/images/tulips.jpg",
    rating: 4.7
  },

  {
    id: 6,
    name: "Pink Tulips",
    price: 699,
    category: "Tulips",
    image: "/images/pink-tulip.jpg",
    rating: 4.9
  },

  {
    id: 7,
    name: "White Tulips",
    price: 729,
    category: "Tulips",
    image: "/images/white-tulips.jpg",
    rating: 4.8
  },

  {
    id: 8,
    name: "Yellow Tulips",
    price: 679,
    category: "Tulips",
    image: "/images/yellow-tulips.jpg",
    rating: 4.8
  },


  // LILIES

  {
    id: 9,
    name: "Classic Lilies",
    price: 549,
    category: "Lilies",
    image: "/images/lilies.jpg",
    rating: 4.7
  },

  {
    id: 10,
    name: "Pink Lily",
    price: 599,
    category: "Lilies",
    image: "/images/pink-lily.jpg",
    rating: 4.8
  },

  {
    id: 11,
    name: "White Lily",
    price: 629,
    category: "Lilies",
    image: "/images/white-lily.jpg",
    rating: 4.9
  },


  // SUNFLOWERS

  {
    id: 12,
    name: "Classic Sunflowers",
    price: 499,
    category: "Sunflowers",
    image: "/images/sunflowers.jpg",
    rating: 4.7
  },

  {
    id: 13,
    name: "Sunflower Bouquet",
    price: 599,
    category: "Sunflowers",
    image: "/images/sunflower-bouquet.jpg",
    rating: 4.8
  },

  {
    id: 14,
    name: "Sunflower Mix",
    price: 649,
    category: "Sunflowers",
    image: "/images/sunflower-mix.jpg",
    rating: 4.9
  },


  // ORCHIDS

  {
    id: 15,
    name: "Classic Orchids",
    price: 749,
    category: "Orchids",
    image: "/images/orchids.jpg",
    rating: 4.8
  },

  {
    id: 16,
    name: "White Orchid",
    price: 799,
    category: "Orchids",
    image: "/images/white-orchid.jpg",
    rating: 4.9
  },

  {
    id: 17,
    name: "Purple Orchid",
    price: 849,
    category: "Orchids",
    image: "/images/purple-orchid.jpg",
    rating: 4.9
  },


  // BOUQUETS

  {
    id: 18,
    name: "Classic Bouquet",
    price: 799,
    category: "Bouquets",
    image: "/images/bouquet.jpg",
    rating: 4.8
  },

  {
    id: 19,
    name: "Luxury Bouquet",
    price: 1199,
    category: "Bouquets",
    image: "/images/luxury-bouquet.jpg",
    rating: 5.0
  },

  {
    id: 20,
    name: "Mixed Flower Bouquet",
    price: 899,
    category: "Bouquets",
    image: "/images/mixed-bouquet.jpg",
    rating: 4.9
  },

  {
    id: 21,
    name: "Pastel Bouquet",
    price: 999,
    category: "Bouquets",
    image: "/images/pastel-bouquet.jpg",
    rating: 4.9
  }

]


function Shop({ onAddToCart }) {

  const [searchParams, setSearchParams] =
    useSearchParams()


  const categoryFromUrl =
    searchParams.get("category")


  const [selectedCategory, setSelectedCategory] =
    useState(categoryFromUrl || "All")


  const categories = [
    "All",
    "Roses",
    "Tulips",
    "Lilies",
    "Sunflowers",
    "Orchids",
    "Bouquets"
  ]


  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        )


  function handleCategoryChange(category) {

    setSelectedCategory(category)


    if (category === "All") {

      setSearchParams({})

    } else {

      setSearchParams({
        category: category
      })

    }

  }


  return (

    <section className="shop-page">


      {/* HEADER */}

      <div className="shop-header">

        <p>OUR FLOWERS</p>

        <h1>Shop All Flowers</h1>

        <span>
          Find the perfect flowers for every occasion.
        </span>

      </div>


      {/* CUSTOM BOUQUET */}

      <div className="custom-bouquet-banner">

        <div>

          <p>MAKE SOMETHING SPECIAL</p>

          <h2>Create Your Own Bouquet</h2>

          <span>
            Pick your flowers and create a bouquet
            that's uniquely yours.
          </span>

        </div>


        <Link to="/custom-bouquet">
          Create Your Bouquet →
        </Link>

      </div>


      {/* CATEGORY FILTERS */}

      <div className="shop-categories">

        {categories.map((category) => (

          <button
            key={category}
            className={
              selectedCategory === category
                ? "active-category"
                : ""
            }
            onClick={() =>
              handleCategoryChange(category)
            }
          >

            {category}

          </button>

        ))}

      </div>


      {/* PRODUCTS */}

      <div className="shop-products">

        {filteredProducts.map((product) => (

          <div
            className="shop-product-card"
            key={product.id}
          >

            <img
              src={product.image}
              alt={product.name}
            />


            <div className="shop-product-info">

              <p>
                {product.category}
              </p>


              <h3>
                {product.name}
              </h3>


              <div className="shop-product-bottom">

                <strong>
                  ₹{product.price}
                </strong>


                <span>
                  ★ {product.rating}
                </span>

              </div>


              <button
                onClick={() =>
                  onAddToCart(product)
                }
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


export default Shop
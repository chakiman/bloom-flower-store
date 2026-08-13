import { Link } from "react-router-dom"

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-small">
          FRESH FLOWERS, BEAUTIFULLY ARRANGED
        </p>

        <h1>
          Flowers that make every moment special.
        </h1>

        <p className="hero-description">
          Discover beautiful bouquets made with fresh
          flowers and delivered right to your doorstep.
        </p>

        <div className="hero-buttons">

          <Link to="/shop" className="primary-button">
            Shop Now
          </Link>

          <Link to="/shop" className="secondary-button">
            Explore Collection
          </Link>

        </div>

      </div>

      <div className="hero-image">
        <img
          src="/images/sunflowers.jpg"
          alt="Fresh flowers"
        />
      </div>

    </section>
  )
}

export default Hero
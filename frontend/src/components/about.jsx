import { Link } from "react-router-dom"

function About() {
  return (
    <section className="about-page">

      <div className="about-hero">

        <p>ABOUT BLOOM</p>

        <h1>
          Flowers made to make
          moments memorable.
        </h1>

        <p className="about-intro">
          Bloom is an online flower store focused on
          beautiful, fresh, and thoughtfully arranged
          flowers for every occasion.
        </p>

      </div>


      <div className="about-content">

        <div className="about-image">

          <img
            src="/images/luxury-bouquet.jpg"
            alt="Beautiful flower bouquet"
          />

        </div>


        <div className="about-text">

          <p className="about-label">
            WHAT WE DO
          </p>

          <h2>
            Simple flowers.
            Beautifully delivered.
          </h2>

          <p>
            From classic roses to elegant orchids,
            we make it easy to find flowers that fit
            the moment.
          </p>

          <p>
            Whether you're celebrating a birthday,
            sending a gift, saying thank you, or simply
            brightening someone's day, Bloom gives you
            a simple way to choose and order flowers
            online.
          </p>

          <Link
            to="/shop"
            className="about-shop-button"
          >
            Explore Flowers →
          </Link>

        </div>

      </div>


      <div className="about-values">

        <div className="about-value">

          <h3>Fresh Flowers</h3>

          <p>
            Carefully selected flowers arranged
            with attention to quality.
          </p>

        </div>


        <div className="about-value">

          <h3>Thoughtful Designs</h3>

          <p>
            From simple bouquets to custom creations,
            every arrangement has its own character.
          </p>

        </div>


        <div className="about-value">

          <h3>Made for Moments</h3>

          <p>
            Flowers for birthdays, celebrations,
            gifts, and everything in between.
          </p>

        </div>

      </div>


      <div className="about-cta">

        <h2>
          Ready to find your flowers?
        </h2>

        <Link to="/shop">
          Shop Flowers →
        </Link>

      </div>

    </section>
  )
}

export default About
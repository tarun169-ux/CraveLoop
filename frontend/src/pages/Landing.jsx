
import { Link } from "react-router-dom";
import "./Landing.css";

const categories = [
  { name: "Burgers", emoji: "🍔", count: "Explore burgers" },
  { name: "Pizza", emoji: "🍕", count: "Explore pizza" },
  { name: "Desserts", emoji: "🍰", count: "Explore desserts" },
  { name: "Street Food", emoji: "🌮", count: "Explore street food" },
  { name: "Drinks", emoji: "🥤", count: "Explore drinks" },
  { name: "Healthy", emoji: "🥗", count: "Explore healthy food" }
];

const reels = [
  {
    title: "The Ultimate Cheese Burger",
    restaurant: "Burger House",
    category: "BURGERS",
    image: "photo-1568901346375-23c9450c58cd",
    time: "0:24"
  },
  {
    title: "Authentic Italian Pizza",
    restaurant: "Napoli Kitchen",
    category: "PIZZA",
    image: "photo-1579751626657-72bc17010498",
    time: "0:32"
  },
  {
    title: "A Dessert Worth Trying",
    restaurant: "The Sweet Room",
    category: "DESSERTS",
    image: "photo-1488477181946-6428a0291777",
    time: "0:19"
  }
];

function foodImage(id, width = 700) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

function Landing() {
  return (
    <div className="landing-page" id="top">

      {/* NAVIGATION */}
      <nav className="navbar">

        <Link to="/" className="logo">
          craveloop<span>.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#categories">Discover</a>
          <a href="#reels">Food Reels</a>
          <a href="#partners">For Partners</a>
        </div>

        <div className="landing-auth-links">
          <Link to="/login" className="landing-login">
            Login
          </Link>

          <Link to="/register" className="nav-button">
            Get Started ↗
          </Link>
        </div>

      </nav>

      {/* HERO */}
      <section className="hero-section">

        <div className="hero-content">

          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            YOUR DAILY DOSE OF FOOD INSPIRATION
          </div>

          <h1>
            Good food.
            <br />
            Great <span>stories.</span>
            <br />
            One <span>reel</span> away.
          </h1>

          <p>
            Discover incredible dishes, explore hidden food
            gems and experience the world of food through
            short videos.
          </p>

          <div className="hero-actions">

            <Link to="/explore" className="primary-btn">
              Explore Food Reels ↗
            </Link>

            <a href="#categories" className="text-btn">
              Discover more ↓
            </a>

          </div>

          <div className="hero-note">
            <span>DISCOVER</span>
            <span>WATCH</span>
            <span>CRAVE</span>
          </div>

        </div>

        <div className="hero-image-area">

          <div className="hero-image-main">
            <img
              src={foodImage("photo-1555939594-58d7cb561ad1", 1000)}
              alt="Delicious freshly prepared food"
            />

            <div className="image-caption">
              <span>THE FOOD EDIT</span>
              <span>01 / 06</span>
            </div>
          </div>

          <div className="floating-note">
            <span>✳</span>
            <div>
              <strong>Made to crave.</strong>
              <small>Discover something delicious.</small>
            </div>
          </div>

        </div>

      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              GOOD FOOD <b>✳</b> GREAT STORIES
              <b>✳</b> ENDLESS CRAVINGS <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section
        className="categories-section"
        id="categories"
      >

        <div className="section-heading">
          <div>
            <span className="section-label">
              FIND YOUR CRAVING
            </span>

            <h2>
              What are you
              <br />
              <span>in the mood for?</span>
            </h2>
          </div>

          <p>
            From comfort food to culinary adventures,
            find exactly what your taste buds are looking for.
          </p>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => (
            <Link
              to="/explore"
              className="category-card"
              key={category.name}
            >
              <span className="category-number">
                0{index + 1}
              </span>

              <span className="category-emoji">
                {category.emoji}
              </span>

              <h3>{category.name}</h3>

              <span className="category-link">
                {category.count} ↗
              </span>
            </Link>
          ))}

        </div>

      </section>

      {/* TRENDING REELS */}
      <section
        className="reels-section"
        id="reels"
      >

        <div className="section-heading">
          <div>
            <span className="section-label">
              FRESH FROM THE FEED
            </span>

            <h2>
              Too good
              <br />
              <span>not to watch.</span>
            </h2>
          </div>

          <Link to="/explore" className="view-all">
            Explore all reels ↗
          </Link>
        </div>

        <div className="reels-grid">

          {reels.map((reel, index) => (
            <article
              className="reel-card"
              key={reel.title}
            >

              <div className="reel-image">

                <img
                  src={foodImage(reel.image)}
                  alt={reel.title}
                  loading="lazy"
                />

                <span className="reel-category">
                  {reel.category}
                </span>

                <span className="reel-duration">
                  ▶ {reel.time}
                </span>

              </div>

              <div className="reel-details">

                <span className="reel-index">
                  0{index + 1} / FOOD DISCOVERY
                </span>

                <h3>{reel.title}</h3>

                <p>{reel.restaurant}</p>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* PARTNER SECTION */}
      <section
        className="partner-section"
        id="partners"
      >

        <div className="partner-content">

          <span className="section-label">
            FOR RESTAURANTS & FOOD CREATORS
          </span>

          <h2>
            Your food
            <br />
            deserves the
            <br />
            <span>spotlight.</span>
          </h2>

          <p>
            Have something delicious to share?
            Bring your food, your story and your creativity
            to the CraveLoop community.
          </p>

          <Link
            to="/register?role=partner"
            className="partner-btn"
          >
            Become a Food Partner ↗
          </Link>

        </div>

        <div className="partner-image">
          <img
            src={foodImage("photo-1556911220-bff31c812dba", 900)}
            alt="Restaurant food preparation"
            loading="lazy"
          />
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-top">

          <div>

            <Link to="/" className="logo footer-logo">
              craveloop<span>.</span>
            </Link>

            <p>
              Discover food.
              <br />
              Catch the craving.
            </p>

          </div>

          <div className="footer-links">
            <a href="#categories">Discover</a>
            <Link to="/explore">Food Reels</Link>
            <a href="#partners">Food Partners</a>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 CraveLoop. All rights reserved.</span>
          <span>MADE FOR FOOD LOVERS ❤️</span>
        </div>

      </footer>

    </div>
  );
}

export default Landing;

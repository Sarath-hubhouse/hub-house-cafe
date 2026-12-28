
import './App.css';
import { useEffect, useState } from 'react';
import Menu from './Menu';
import {
  ArrowRight,
  Gamepad2,
  Clapperboard,
  Star
} from 'lucide-react';

function App() {

  const [showMenu, setShowMenu] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (showMenu) {
    return <Menu onBack={() => setShowMenu(false)} />;
  }

  return (
    <main className="website">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="logo">
          HUB<span>HOUSE</span>
          <small>CAFE</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>

          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              setShowMenu(true);
            }}
          >
            Menu
          </a>

          <a href="#experience">Explore</a>
          <a href="#contact">Contact</a>
          <a href="#about-us">About Us</a>
        </div>

        <a
          href="#menu"
          className="nav-btn"
          onClick={(e) => {
            e.preventDefault();
            setShowMenu(true);
          }}
        >
          EXPLORE MENU <ArrowRight size={17} />
        </a>
      </nav>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">

          <p className="subtitle">
            WELCOME TO HUB HOUSE CAFE
          </p>

          <h1>
            TASTE THE<br />
            <span>EXTRAORDINARY.</span>
          </h1>

          <p className="description">
            Good Food. Great Moments. Unforgettable Experiences.
          </p>

          <a
            href="#menu"
            className="gold-btn"
            onClick={(e) => {
              e.preventDefault();
              setShowMenu(true);
            }}
          >
            DISCOVER OUR MENU <ArrowRight size={18} />
          </a>

        </div>

        <div className="hero-food">
          {/* CAFE DESCRIPTION */}

<div className="cafe-description">

  <span className="description-label">
    ESTABLISHED 2024
  </span>

  <h2>
    More Than Just A Cafe.
  </h2>

  <div className="gold-line"></div>

  <p>
    Hub House Cafe is a late-night, budget-friendly casual
    dining and hangout spot located near Hopes Junction in
    Peelamedu, Coimbatore.
  </p>

  <p>
    A favourite destination for students and groups,
    offering quick bites, comfort food, and spaces for
    private events.
  </p>

</div>

        <div className="hero-image-wrapper">
  <img
    src="/cafe.png"
    alt="Hub House Cafe"
    className="hero-cafe-image"
  />
</div>

        </div>

        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>

      </section>


      {/* INTRO SECTION */}

      <section className="intro" id="about">

        <div className="intro-content">

          <p>MORE THAN JUST A CAFE</p>

          <h2>
            YOU'RE IN THE<br />
            <span>RIGHT PLACE.</span>
          </h2>

          <div className="gold-line"></div>

        </div>


        {/* EXPLORE SECTION */}

        <div className="experience-content" id="experience">

          <p className="experience-title">
            THE HUB HOUSE EXPERIENCE
          </p>

          <p className="experience-description">
            Food, Entertainment & Unforgettable Moments.
          </p>

          <div className="experience-cards">

           <div
  className="experience-card"
  onClick={() => setActiveImage('/indoor-games.jpeg')}
>
  <Gamepad2 size={32} />
  <h3>Indoor Games</h3>
</div>

            <div
  className="experience-card"
  onClick={() => setActiveImage('/mini-theatre.jpeg')}
>
  <Clapperboard size={32} />
  <h3>Mini Theatre</h3>
</div>

            <div
  className="experience-card"
  onClick={() => setActiveImage('/private-hall.jpeg')}
>
  <Star size={32} />
  <h3>Private Hall</h3>
</div>

          </div>

        </div>

      </section>
{/* ABOUT US SECTION */}
  {/* FOUNDER PROFILE */}

<div className="founder-profile">

  <p className="founder-label">MEET OUR FOUNDER</p>

  <div className="founder-image">
    <img src="/founder.jpeg" alt="S. Sarath - Founder" />
  </div>

  <h2>S. SARATH</h2>

  <p className="founder-role">
    FOUNDER · HUB HOUSE CAFE
  </p>

  <span className="founder-year">
    ESTABLISHED IN 2024 · COIMBATORE
  </span>

</div>
<section className="about-us-section" id="about-us">

  <div className="about-us-container">

    <span className="about-label">DISCOVER HUB HOUSE</span>

    <h2>About <span>Us.</span></h2>

    <div className="about-gold-line"></div>

    {/* FOOD & SPECIALTIES */}

    <div className="about-content-block">

      <h3>01. Food & Specialties</h3>

      <div className="about-item">
        <h4>Cuisine</h4>
        <p>
          Continental, American fast food, Chinese,
          South Indian, and desserts.
        </p>
      </div>

      <div className="about-item">
        <h4>Popular Items</h4>
        <p>
          Chicken bread omelette, peri-peri fries,
          chicken popcorn, burgers, pizzas, Maggi
          varieties, peanut waffles, and gulab jamun bun.
        </p>
      </div>

      <div className="about-item">
        <h4>Beverages</h4>
        <p>
          Shakes, mojitos such as Mango Chilli,
          filter coffee, Sulaimani tea, and hot chocolate.
        </p>
      </div>

    </div>

    {/* AMENITIES & EVENT SPACES */}

    <div className="about-content-block">

      <h3>02. Amenities & Event Spaces</h3>

      <div className="about-item">
        <h4>Private Celebrations</h4>
        <p>
          Celebrate birthdays and anniversaries in our
          private hall with customizable party decorations
          and an elegant candlelight dining setup.
        </p>
      </div>

      <div className="about-item">
        <h4>Entertainment & Amenities</h4>
        <p>
          Enjoy private mini-theatre OTT movie screenings,
          rooftop and indoor seating, free parking, and a
          designated smoking zone.
        </p>
      </div>

      <div className="about-item">
        <h4>Food Delivery & Booking</h4>
        <p>
          Find us on Zomato and Swiggy for food delivery
          and booking options.
        </p>
      </div>

    </div>

    <div className="about-footer-text">
      GOOD FOOD. GREAT MOMENTS. UNFORGETTABLE EXPERIENCES.
    </div>

  </div>

</section>
      {/* IMAGE POPUP */}

      {activeImage && (
        <div
          className="image-popup-overlay"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="image-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="popup-close"
              onClick={() => setActiveImage(null)}
            >
              ×
            </button>

            <img
              src={activeImage}
              alt="Hub House Indoor Games"
            />
          </div>
        </div>
      )}
      {/* FOOTER / CONTACT */}

      <footer id="contact">
      

        <div className="footer-brand">
          <h2>HUB HOUSE CAFE</h2>
          <p>Good Food. Great Moments. 24/7.</p>
        </div>

        <div className="contact-details">

          <h3>GET IN TOUCH</h3>

          <p>
            <strong>Business Contact</strong>
            <a href="tel:+918610957128">
              +91 86109 57128
            </a>
          </p>

      

          <p>
            <strong>Opening Hours</strong>
            <span>Open 24 Hours · All Days</span>
          </p>

          <p>
            <strong>Instagram</strong>
            <a
              href="https://www.instagram.com/hubhousecafe/"
              target="_blank"
              rel="noreferrer"
            >
              @hubhousecafe ↗
            </a>
          </p>

          <p>
            <strong>Our Location</strong>
            <a
              href="https://maps.app.goo.gl/XvdSgQYfpisUCp9eA"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps ↗
            </a>
          </p>

        </div>

      </footer>

    </main>
  );
}

export default App;
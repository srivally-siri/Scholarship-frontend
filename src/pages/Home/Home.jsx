import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Scholarship</h1>

          <p>
            Discover scholarships that match your profile using AI-powered
            recommendations.
          </p>

          <button>Explore Scholarships</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose ScholarEase?</h2>

        <div className="feature-cards">

          <div className="card">
            <h3>🤖 AI Recommendations</h3>
            <p>
              Get scholarships recommended based on your academic profile.
            </p>
          </div>

          <div className="card">
            <h3>✅ Eligibility Checker</h3>
            <p>
              Instantly check whether you are eligible before applying.
            </p>
          </div>

          <div className="card">
            <h3>📌 Save Scholarships</h3>
            <p>
              Bookmark scholarships and apply whenever you're ready.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">

        <h2>How It Works</h2>

        <div className="steps">

          <div className="step">
            <h3>1️⃣ Register</h3>
            <p>Create your ScholarEase account.</p>
          </div>

          <div className="step">
            <h3>2️⃣ Complete Profile</h3>
            <p>Enter your academic details.</p>
          </div>

          <div className="step">
            <h3>3️⃣ Discover Scholarships</h3>
            <p>Browse scholarships that match your profile.</p>
          </div>

          <div className="step">
            <h3>4️⃣ Apply</h3>
            <p>Apply directly and track your application.</p>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="statistics">

        <h2>Our Impact</h2>

        <div className="stats">

          <div className="stat-card">
            <h1>500+</h1>
            <p>Scholarships</p>
          </div>

          <div className="stat-card">
            <h1>10,000+</h1>
            <p>Students</p>
          </div>

          <div className="stat-card">
            <h1>₹50 Cr+</h1>
            <p>Scholarship Value</p>
          </div>

          <div className="stat-card">
            <h1>95%</h1>
            <p>Success Rate</p>
          </div>

        </div>

      </section>

      {/* Testimonials */}
      <section className="testimonials">

        <h2>Student Testimonials</h2>

        <div className="testimonial-cards">

          <div className="testimonial">
            <p>
              "ScholarEase helped me discover scholarships I never knew existed!"
            </p>
            <h4>- Riya</h4>
          </div>

          <div className="testimonial">
            <p>
              "The eligibility checker saved me so much time."
            </p>
            <h4>- Rahul</h4>
          </div>

          <div className="testimonial">
            <p>
              "A simple and professional platform for scholarship search."
            </p>
            <h4>- Swathi</h4>
          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Home;
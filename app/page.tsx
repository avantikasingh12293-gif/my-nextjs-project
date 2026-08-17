import "./globals.css";
import "./components/header.css";
import Link from "next/link";
import Header from  ".././app/components/Header";
import BannerSlider from  ".././app/components/BannerSlider";
import ServiceSlider from  ".././app/components/ServicesSlider";
import Projects from  ".././app/components/Projects";
import Testimonials from  ".././app/components/Testimonials";

export default function Home() {
  return (
    <main>
  <Header />

      <section className="category-bar">
        <div className="container">
         <div className="row">
           <div className="category-inner">
          <div>
          <a href="#" className="category-item">
            <div className="category-icon">
              <i className="fa-solid fa-kitchen-set"></i>
            </div>
            <span>KITCHEN</span>
          </a>
          </div>
          <div>
             <a href="#" className="category-item">
            <div className="category-icon">
              <i className="fa-solid fa-bath"></i>
            </div>
            <span>BATHROOM</span>
          </a>
          </div>

         

         <div>
           <a href="#" className="category-item">
            <div className="category-icon">
              <i className="fa-solid fa-umbrella-beach"></i>
            </div>
            <span>OUTDOORS</span>
          </a>

         </div>
         <div>
           <a href="#" className="category-item">
            <div className="category-icon">
              <i className="fa-solid fa-building"></i>
            </div>
            <span>BALCONY</span>
          </a>
         </div>

         <div>
           <a href="#" className="category-item">
            <div className="category-icon">
              <i className="fa-solid fa-door-open"></i>
            </div>
            <span>HOME OFFICE</span>
          </a>
         </div>
        </div>
         </div>
        </div>
      </section>
      {/* =================================
          HERO SECTION
      ================================= */}

    <BannerSlider />

      {/* =================================
          ABOUT SECTION
      ================================= */}

     <section className="about-section" id="about">

    {/* Decorative dots */}
    <div className="about-dots about-dots-left">
        {Array.from({ length: 20 }).map((_, index) => (
            <span key={index}></span>
        ))}
    </div>

    <div className="about-dots about-dots-right">
        {Array.from({ length: 20 }).map((_, index) => (
            <span key={index}></span>
        ))}
    </div>


    <div className="container">

        <div className="row align-items-center">

            {/* =========================
                LEFT CONTENT
            ========================= */}

            <div className="col-lg-4 col-md-12">

                <div className="about-content">

                    <span className="about-label">
                        ABOUT US
                    </span>

                    <h2>
                        We Are
                    </h2>

                    <p>
                        We are a full-service renovation and
                        construction company dedicated to
                        transforming spaces and enhancing lives.
                        With years of experience and a passion
                        for excellence.
                    </p>

                    <a href="#" className="learn-more">

                        <span>
                            LEARN MORE
                        </span>

                        <span className="learn-arrow">
                            →
                        </span>

                    </a>

                </div>

            </div>


            {/* =========================
                STATISTICS
            ========================= */}

            <div className="col-lg-4 col-md-12">

                <div className="about-stats">

                    {/* 1 */}
                    <div className="stat-box">

                        <div className="stat-icon">
                            <i className="fa-regular fa-building"></i>
                        </div>

                        <div className="stat-info">

                            <strong>
                                15+
                            </strong>

                            <span>
                                Years Experience
                            </span>

                        </div>

                    </div>


                    {/* 2 */}
                    <div className="stat-box">

                        <div className="stat-icon">
                            <i className="fa-solid fa-house"></i>
                        </div>

                        <div className="stat-info">

                            <strong>
                                95%
                            </strong>

                            <span>
                                Client Satisfaction
                            </span>

                        </div>

                    </div>


                    {/* 3 */}
                    <div className="stat-box">

                        <div className="stat-icon">
                            <i className="fa-solid fa-hammer"></i>
                        </div>

                        <div className="stat-info">

                            <strong>
                                520+
                            </strong>

                            <span>
                                Projects Completed
                            </span>

                        </div>

                    </div>


                    {/* 4 */}
                    <div className="stat-box">

                        <div className="stat-icon">
                            <i className="fa-regular fa-user"></i>
                        </div>

                        <div className="stat-info">

                            <strong>
                                35
                            </strong>

                            <span>
                                Expert Team Members
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================
                IMAGE
            ========================= */}

            <div className="col-lg-4 col-md-12">

                <div className="about-image">

                    <img
                        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
                        alt="Modern renovated interior"
                    />

                </div>

            </div>

        </div>

    </div>

</section>

      {/* =================================
          SERVICES SECTION
      ================================= */}

     <ServiceSlider />

      {/* =================================
          HOW IT WORKS
      ================================= */}

      <section className="how-it-works">
  <div className="container">
    <div className="row align-items-center">

      {/* Image */}
      <div className="col-lg-6 col-md-12">
        <div className="image-section">

          <div className="pattern-box"></div>

          <div className="main-image">
            <img
              src="/ab.jpg"
              alt="Worker"
            />
          </div>

        </div>
      </div>


      {/* Content */}
      <div className="col-lg-6 col-md-12">

        <div className="content-section">

          <h2>
            How it works
          </h2>


          <div className="steps">

            {/* Step 1 */}
            <div className="step">

              <div className="step-number">
                1.
              </div>

              <div className="step-title">
                Send a request
              </div>

              <div className="plus">
                +
              </div>

            </div>


            {/* Step 2 */}
            <div className="step">

              <div className="step-number">
                2.
              </div>

              <div className="step-title">
                Take measurements
              </div>

              <div className="plus">
                +
              </div>

            </div>


            {/* Step 3 */}
            <div className="step">

              <div className="step-number">
                3.
              </div>

              <div className="step-title">
                Approve budget
              </div>

              <div className="plus">
                +
              </div>

            </div>


            {/* Step 4 */}
            <div className="step">

              <div className="step-number">
                4.
              </div>

              <div className="step-title">
                Start the project
              </div>

              <div className="plus">
                +
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  </div>
</section>

      {/* =================================
          PROJECTS SECTION
      ================================= */}

     <Projects />
      {/* =================================
          TESTIMONIALS
      ================================= */}

    {/* <Testimonials /> */}

      <section className="footer-section">
        <div className="footer-container">
          {/* Company / Logo */}
          <div className="footer-brand">
            <div className="property-logo">
              <div className="logo-icon">
                <span className="building building-one"></span>

                <span className="building building-two"></span>

                <span className="building building-three"></span>
              </div>

              <div className="logo-title">PROPERTY</div>

              <div className="logo-line"></div>

              <div className="logo-tagline">tagline goes here</div>
            </div>

            <p>
              We bring pride and passion to every project that we undertake,
              with a professional team of designers, project managers and
              tradespeople.
            </p>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h3>Company</h3>

            <ul>
              <li>
                <a href="#">About</a>
              </li>

              <li>
                <a href="#">Our work</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h3>Services</h3>

            <ul>
              <li>
                <a href="#">Kitchen</a>
              </li>

              <li>
                <a href="#">Bathroom</a>
              </li>

              <li>
                <a href="#">Outdoors</a>
              </li>

              <li>
                <a href="#">Balcony</a>
              </li>

              <li>
                <a href="#">New! Home Office</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column contact-column">
            <h3>Contact</h3>

            <p>
              Broadway, New York,
              <br />
              NY, United States
            </p>

            <p className="phone">(555) 555-5555</p>

            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a href="#" aria-label="X">
                <i className="fa-brands fa-x-twitter"></i>
              </a>

              <a href="#" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

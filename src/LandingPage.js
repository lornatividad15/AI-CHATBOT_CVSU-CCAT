import { Helmet } from "react-helmet";


import React, { useEffect, useState } from "react";
import "./vendor/bootstrap/css/bootstrap.min.css";
import "./assets/css/fontawesome.css";
import "./assets/css/templatemo-scholar.css";
import "./assets/css/owl.css";
import "./assets/css/animate.css";



function LandingPage() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloaderVisible(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Helmet>
        <link
          rel="stylesheet"
          href="https://unpkg.com/swiper@7/swiper-bundle.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <div className="landing-page-scroll">
  {/* Preloader */}
      {preloaderVisible && (
        <div id="js-preloader" className="js-preloader loaded">
          <div className="preloader-inner">
            <span className="dot"></span>
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <a href="/" className="logo">
                  <h1>GAD</h1>
                </a>
                <div className="search-input">
                  <form id="search" action="#">
                    <input type="text" placeholder="Type Something" id="searchText" name="searchKeyword" />
                    <i className="fa fa-search"></i>
                  </form>
                </div>
                <ul className="nav">
                  <li className="scroll-to-section"><a href="#top" className="active">Home</a></li>
                  <li className="scroll-to-section"><a href="#services">Services</a></li>
                  <li className="scroll-to-section"><a href="#team">Administration</a></li>
                  <li className="scroll-to-section"><a href="#events">Events</a></li>
                </ul>
                <a className="menu-trigger">
                  <span>Menu</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Banner */}
  <div className="main-banner" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="owl-carousel owl-banner">
                {/* First Slide */}
                <div className="item item-2 banner-card">
                  <div className="header-text">
                    <span className="category">Gender Awareness</span>
                    <h2>Promote equality and empowerment for all</h2>
                    <p>Join our Gender and Development (GAD) initiatives to create inclusive opportunities and build a more equitable community for everyone.</p>
                    <div className="buttons">
                      <div className="main-button">
                        <a href="#">Learn More</a>
                      </div>
                      <div className="icon-button">
                        <a href="#"><i className="fa fa-play"></i> Why Gender Equality Matters?</a>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Second Slide */}
                <div className="item item-3 banner-card">
                  <div className="header-text">
                    <span className="category">GAD Training</span>
                    <h2>Education leads to equality and progress</h2>
                    <p>Discover programs, workshops, and seminars that strengthen awareness on gender sensitivity, rights, and inclusivity.</p>
                    <div className="buttons">
                      <div className="main-button">
                        <a href="#">Join Training</a>
                      </div>
                      <div className="icon-button">
                        <a href="#"><i className="fa fa-play"></i> What is GAD Training?</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
  <div className="services section" id="services">
        <div className="container">
          <div className="row">
            {/* First Service */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item service-card">
                <div className="icon">
                  <img src="/src/assets/images/service-01.png" alt="gender sensitivity training" className="service-img" />
                </div>
                <div className="main-content">
                  <h4>Gender Sensitivity Training</h4>
                  <p>Learn to recognize and address gender bias through workshops that promote respect, inclusion, and equality.</p>
                  <div className="main-button">
                    <a href="#">Read More</a>
                  </div>
                </div>
              </div>
            </div>
            {/* Second Service */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item service-card">
                <div className="icon">
                  <img src="/src/assets/images/service-02.png" alt="gad seminars" className="service-img" />
                </div>
                <div className="main-content">
                  <h4>GAD Seminars</h4>
                  <p>Interactive sessions that build awareness on gender equality, women’s rights, and empowerment for sustainable progress.</p>
                  <div className="main-button">
                    <a href="#">Read More</a>
                  </div>
                </div>
              </div>
            </div>
            {/* Third Service */}
            <div className="col-lg-4 col-md-6">
              <div className="service-item service-card">
                <div className="icon">
                  <img src="/src/assets/images/service-03.png" alt="community programs" className="service-img" />
                </div>
                <div className="main-content">
                  <h4>Community Programs</h4>
                  <p>Inclusive projects and outreach activities that support equal opportunities and active participation for men and women in the community.</p>
                  <div className="main-button">
                    <a href="#">Read More</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Section with Accordion */}
      <div className="section about-us">
        <div className="container">
          <div className="row">
            {/* Accordion Section */}
            <div className="col-lg-6 offset-lg-1">
              <div className="accordion" id="accordionExample">
                {/* Vision */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                      Vision
                    </button>
                  </h2>
                  <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                      A gender-responsive educational institution where stakeholders enjoy equal responsibilities and opportunities.
                    </div>
                  </div>
                </div>
                {/* Mission */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                      Mission
                    </button>
                  </h2>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                      CvSU–GAD Resource Center shall integrate and advocate gender equity and equality principles and perspectives in providing instruction, research, and extension services.
                    </div>
                  </div>
                </div>
                {/* Goals */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                      Goals
                    </button>
                  </h2>
                  <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                      <ul>
                        <li>The GAD Resource Center shall aim for:</li>
                        <li>1. Sustainable and gender-responsive instruction, research, community development, and involvement;</li>
                        <li>2. Gender equity and equality among the academic community;</li>
                        <li>3. Sustainable partnership and cooperation among stakeholders;</li>
                        <li>4. Gender-responsive governance.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* Objectives */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFour">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                      Objectives
                    </button>
                  </h2>
                  <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                      <ul>
                        <li>1. Strengthen the capacity of faculty members in integrating GAD into course syllabi and materials;</li>
                        <li>2. Enhance and share data on women’s participation in politics, economics, education, and other fields;</li>
                        <li>3. Improve awareness and responsiveness of communities on GAD issues and laws on women;</li>
                        <li>4. Establish a repository of gender-related resources for instruction, research, and extension;</li>
                        <li>5. Improve access to knowledge management products and networks for both men and women;</li>
                        <li>6. Build linkages with local, national, and international organizations;</li>
                        <li>7. Use sex-disaggregated data in decision-making processes;</li>
                        <li>8. Sustain the gender mainstreaming efforts of the University.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* About Us Section */}
            <div className="col-lg-5 align-self-center">
              <div className="section-heading">
                <h6>About Us</h6>
                <h2>Gender and Development Office</h2>
                <p>Gender and Development integrates and advocates equity and equality in instruction, research, and extension services. It encourages gender-responsive activities where men and women equally contribute and benefit.</p>
                <div className="main-button">
                  <a href="#">Discover More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section (Administration) */}
  <div className="team section" id="team">
        <div className="container">
          <div className="row">
            {/* Member 1 */}
            <div className="col-lg-3 col-md-6">
              <div className="team-member team-card">
                <div className="main-content">
                  <img src="/src/assets/images/member-01.jpg" alt="GAD Coordinator" className="team-img" />
                  <span className="category">GAD Coordinator</span>
                  <h4>Sophia Rose</h4>
                  <ul className="social-icons">
                    <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Member 2 */}
            <div className="col-lg-3 col-md-6">
              <div className="team-member team-card">
                <div className="main-content">
                  <img src="/src/assets/images/member-02.jpg" alt="GAD Alternate" className="team-img" />
                  <span className="category">GAD Alternate</span>
                  <h4>Cindy Walker</h4>
                  <ul className="social-icons">
                    <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Member 3 */}
            <div className="col-lg-3 col-md-6">
              <div className="team-member team-card">
                <div className="main-content">
                  <img src="/src/assets/images/member-03.jpg" alt="Campus Admin" className="team-img" />
                  <span className="category">Campus Admin</span>
                  <h4>David Hutson</h4>
                  <ul className="social-icons">
                    <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Member 4 */}
            <div className="col-lg-3 col-md-6">
              <div className="team-member team-card">
                <div className="main-content">
                  <img src="/src/assets/images/member-04.jpg" alt="Unit Coordinator" className="team-img" />
                  <span className="category">Unit Coordinator</span>
                  <h4>Stella Blair</h4>
                  <ul className="social-icons">
                    <li><a href="#"><i className="fab fa-facebook"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Events Section */}
  <div className="section events" id="events">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="section-heading">
                <h6>Schedule</h6>
                <h2>Upcoming Programs & Activities</h2>
              </div>
            </div>

            {/* Event 1 */}
            <div className="col-lg-12 col-md-6">
              <div className="item event-card">
                <div className="row">
                  <div className="col-lg-3">
                    <div className="image">
                      <img src="/src/assets/images/event-01.jpg" alt="event 1" className="event-img" />
                    </div>
                  </div>
                  <div className="col-lg-9">
                    <div className="right-content">
                      <span className="category">Seminar</span>
                      <h4>Gender Sensitivity Workshop</h4>
                      <ul className="info">
                        <li><i className="fa fa-calendar"></i> October 15, 2025</li>
                        <li><i className="fa fa-clock"></i> Half-day</li>
                        <li><i className="fa fa-map-marker-alt"></i> Covered Court 1, CvSU CCAT-Campus</li>
                      </ul>
                      <div className="main-button">
                        <a href="#">Learn More</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Event 2 */}
            <div className="col-lg-12 col-md-6">
              <div className="item event-card">
                <div className="row">
                  <div className="col-lg-3">
                    <div className="image">
                      <img src="/src/assets/images/event-02.jpg" alt="event 2" className="event-img" />
                    </div>
                  </div>
                  <div className="col-lg-9">
                    <div className="right-content">
                      <span className="category">Community Program</span>
                      <h4>Women Empowerment & Livelihood Training</h4>
                      <ul className="info">
                        <li><i className="fa fa-calendar"></i> November 3, 2025</li>
                        <li><i className="fa fa-clock"></i> 2 Days</li>
                        <li><i className="fa fa-map-marker-alt"></i> Barangay Hall, Indang</li>
                      </ul>
                      <div className="main-button">
                        <a href="#">Learn More</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Event 3 */}
            <div className="col-lg-12 col-md-6">
              <div className="item event-card">
                <div className="row">
                  <div className="col-lg-3">
                    <div className="image">
                      <img src="/src/assets/images/event-03.jpg" alt="event 3" className="event-img" />
                    </div>
                  </div>
                  <div className="col-lg-9">
                    <div className="right-content">
                      <span className="category">Training</span>
                      <h4>Gender-Responsive Disaster Risk Reduction</h4>
                      <ul className="info">
                        <li><i className="fa fa-calendar"></i> November 20, 2025</li>
                        <li><i className="fa fa-clock"></i> 1 Day</li>
                        <li><i className="fa fa-map-marker-alt"></i> Hostel Building</li>
                      </ul>
                      <div className="main-button">
                        <a href="#">Learn More</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-us section" id="contact">
        <div className="container">
          <div className="row">
            {/* Contact Info */}
            <div className="col-lg-6 align-self-center">
              <div className="section-heading">
                <h6>Contact Us</h6>
                <h2>Feel free to reach out anytime</h2>
                <p>
                  The Gender and Development (GAD) Office is always open to your questions, concerns, and suggestions. 
                  Whether it’s about programs, seminars, or collaborations, we are here to assist you.
                </p>
                <ul style={{ listStyle: "none", paddingLeft: 0, marginTop: 20 }}>
                  <li><strong>Email:</strong> cvsurosario@cvsu.eduph</li>
                  <li><strong>Phone:</strong> (046) 437-9505 to 9508</li>
                  <li><strong>Office Hours:</strong> Mon–Fri, 8:00 AM – 5:00 PM</li>
                  <li><strong>Address:</strong> EM's Barrio, Barangay Tejeros Convention, Rosario, Cavite</li>
                </ul>
              </div>
            </div>
            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="contact-us-content">
                <form id="contact-form" action="send_message.php" method="post">
                  <div className="row">
                    <div className="col-lg-6">
                      <fieldset>
                        <input type="text" name="name" placeholder="Full Name" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-6">
                      <fieldset>
                        <input type="email" name="email" placeholder="Email" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <textarea name="message" placeholder="Message" required></textarea>
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <button type="submit" id="form-submit" className="main-button">
                          Send Message
                        </button>
                      </fieldset>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="col-lg-12 text-center">
            <p>
              &copy; 2025 Cavite State University – Gender and Development Office. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}

export default LandingPage;

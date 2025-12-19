import React, { useState } from "react";
import "./HomePage.css";
import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/Header/Header";
import Services from "../../components/Services/Services";
import Footer from "../../components/Footer/Footer";
import computerImg from "../../assets/images/computer.jpg";
import girlImg from "../../assets/images/girl.png";
import googleMapImg from "../../assets/images/googlemap.png";
import jsImg from "../../assets/images/js.png";
import tsImg from "../../assets/images/ts.png";
import htmlImg from "../../assets/images/html.png";
import group19 from "../../assets/images/group19.png";
import group11 from "../../assets/images/group11.png";
import frame from "../../assets/images/frame.png";

// import cssImg from "../../assets/images/css.png";
import reactImg from "../../assets/images/react.png";
import reduxImg from "../../assets/images/redux.png";
import nodeImg from "../../assets/images/node.png";
import nextImg from "../../assets/images/next.png";
import linuxImg from "../../assets/images/linux.png";
import pythonImg from "../../assets/images/python.png";
import rubyImg from "../../assets/images/ruby.png";
import railsImg from "../../assets/images/rails.png";

const HomePage = () => {
  // Skills data
  const skills = [
    { image: jsImg, className: "skill-js", alt: "JavaScript" },
  { image: tsImg, className: "skill-ts", alt: "TypeScript" },
  { image: htmlImg, className: "skill-html", alt: "HTML5" },
  // { image: cssImg, className: "skill-css", alt: "CSS3" },
  { image: reactImg, className: "skill-react", alt: "React" },
  { image: reduxImg, className: "skill-redux", alt: "Redux" },
  { image: nodeImg, className: "skill-node", alt: "Node.js" },
  { image: nextImg, className: "skill-next", alt: "Next.js" },
  { image: linuxImg, className: "skill-linux", alt: "Linux" },
  { image: pythonImg, className: "skill-python", alt: "Python" },
  { image: rubyImg, className: "skill-ruby", alt: "Ruby" },
  { image: railsImg, className: "skill-rails", alt: "Rails" },
  ];

  // Projects state
  const [currentProject, setCurrentProject] = useState(1);
  const projects = [];
  const totalProjects = projects.length;

  const nextProject = () => {
    setCurrentProject((prev) => (prev === totalProjects ? 1 : prev + 1));
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev === 1 ? totalProjects : prev - 1));
  };

  const goToProject = (index) => {
    setCurrentProject(index);
  };

  // Journal data
  const journalItems = [
    {
      id: 1,
      title: "Lorem Ipsum",
      description: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.",
      link: "#"
    },
    {
      id: 2,
      title: "Lorem Ipsum",
      description: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.",
      link: "#"
    },
    {
      id: 3,
      title: "Lorem Ipsum",
      description: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.",
      link: "#"
    },
    {
      id: 4,
      title: "Lorem Ipsum",
      description: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.",
      link: "#"
    },

      {
      id: 5,
      title: "Lorem Ipsum",
      description: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.",
      link: "#"
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "John Doe",
      role: "CEO, Company",
      text: "Working with John has been effortless. He quickly understands requirements and delivers clean backend code and database structure. His API designs are exceptionally efficient and well-documented.",
      image: girlImg
    },
    {
      id: 2,
      name: "John Doe",
      role: "CEO, Company",
      text: "Working with John has been effortless. He quickly understands requirements and delivers clean backend code and database structure. His API designs are exceptionally efficient and well-documented.",
      image: girlImg
    },
    {
      id: 3,
      name: "John Doe",
      role: "CEO, Company",
      text: "Working with John has been effortless. He quickly understands requirements and delivers clean backend code and database structure. His API designs are exceptionally efficient and well-documented.",
      image: girlImg
    },
  ];

 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="portfolio-home">
      <Navbar />
      <Header />
      <Services />
      
      {/* Skills Section */}
      <section id="skills" className="portfolio-skills">
        <h2 className="section-title">Skills ( )</h2>
        <div className="portfolio-skills-grid">
         {skills.map((skill, index) => (
  <div key={index} className="skill-item">
    <div className={`skill-icon ${skill.className}`}>
      <img src={skill.image} alt={skill.alt} />
    </div>
  </div>
))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="portfolio-projects">
        <h2 className="section-title">Projects ( )</h2>
       
        <img
    src={group11}
    alt="Education"
    className="education-image"
  />
      </section>

      {/* Journal Section */}
      <section id="journal" className="portfolio-journey">
        <h2 className="section-title">Journal ( )</h2>
        <div className="journey-timeline">
          {journalItems.map((item, index) => (
            <div key={item.id} className={`journey-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="journey-content">
                <div className="journey-date">{item.date}</div>
                <h3 className="journey-title">{item.title}</h3>
                <p className="journey-description">{item.description}</p>
                <button className="journey-button">Go to Website</button>
              </div>
              <div className="journey-node"></div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </section>

      {/* Education Section */}
  <section className="portfolio-education">
       

        <img
    src={group19}
    alt="Education"
    className="education-image"
  />
       
      </section>

    



       {/* Testimonials Section */}
      <section className="portfolio-testimonials">
        <h2 className="section-title">Testimonials ( )</h2>
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className={`testimonial-card ${index === 1 ? 'active' : ''}`}>
              <div className="testimonial-avatar">
                <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar-img" />
              </div>
              <div className="testimonial-name">{testimonial.name}</div>
              <div className="testimonial-role">{testimonial.role}</div>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="portfolio-contact">
        <h2 className="section-title">Contact ( ) </h2>
        <div className="contact-container">
          <div className="contact-map">
            <div className="map-placeholder">
              <img src={googleMapImg} alt="Location Map" className="map-image" />
              <div className="map-pin">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#FF0000" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="map-overlay"></div>
            </div>
          </div>
         <div className="contact-form-section">
  <h2 className="contact-title">
    Get in <span>Touch</span>
  </h2>

  <p className="contact-desc">
    Enim tempor eget pharetra facilisis sed maecenas adipiscing.
    Eu leo molestie vel, ornare non id blandit netus.
  </p>

  <form className="contact-form" onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Name *"
      value={formData.name}
      onChange={handleChange}
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
      value={formData.email}
      onChange={handleChange}
      required
    />

    <input
      type="text"
      name="phone"
      placeholder="Phone number *"
      value={formData.phone}
      onChange={handleChange}
      required
    />

    <select
      name="source"
      value={formData.source}
      onChange={handleChange}
      required
    >
      <option value="">How did you find us?</option>
      <option value="google">Google</option>
      <option value="social">Social Media</option>
      <option value="friend">Friend</option>
    </select>

    <button type="submit" className="send-btn">
      SEND
    </button>
  </form>

  <div className="contact-info">
    <div>
      <strong>PHONE</strong>
      <span>03 5432 1234</span>
    </div>
    <div>
      <strong>FAX</strong>
      <span>03 5432 1234</span>
    </div>
    <div>
      <strong>EMAIL</strong>
      <span>info@marcc.com.au</span>
    </div>
  </div>
</div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;

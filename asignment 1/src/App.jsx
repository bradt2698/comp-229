/**
 * File: App.jsx
 * Student: Bradley Thomas
 * Course: COMP229 - Web Application Development (Assignment 1)
 * Description: Main React Portfolio component containing the Navigation Bar, Custom BT Logo,
 * and all 6 required pages (Home, About Me, Projects, Services, References, Contact Me).
 */

import React, { useState } from "react";
import { Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";

// Custom Hexagon Logo with Bradley Thomas initials (BT)
function CustomLogo() {
  return (
    <div className="logo-wrapper">
      <svg
        width="44"
        height="44"
        viewBox="0 0 100 100"
        aria-label="Bradley Thomas Custom Logo"
      >
        <polygon
          points="50,5 93,27 93,73 50,95 7,73 7,27"
          fill="#2563eb"
          stroke="#93c5fd"
          strokeWidth="4"
        />
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="34"
          fontWeight="bold"
          fontFamily="Arial, sans-serif"
        >
          BT
        </text>
      </svg>
      <span className="brand-name">Bradley Thomas</span>
    </div>
  );
}

// Navigation Bar linking to all 6 required pages
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo-link">
        <CustomLogo />
      </Link>
      <nav className="nav-links" aria-label="Main Navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About Me</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/references">References</NavLink>
        <NavLink to="/contact">Contact Me</NavLink>
      </nav>
    </header>
  );
}

// 1. Home Page
function HomePage() {
  return (
    <section className="page-card hero-section">
      <h1>Welcome to Bradley Thomas&apos;s Portfolio</h1>
      <p className="lead-text">
        Hi, I&apos;m Bradley Thomas—a Game Programming student at Centennial College
        passionate about building interactive games and clean web applications.
      </p>
      <div className="mission-box">
        <h2>Mission Statement</h2>
        <p>
          To continuously learn modern programming languages and build reliable,
          engaging software and games through clean code, curiosity, and teamwork.
        </p>
      </div>
      <div className="cta-group">
        <Link to="/about" className="btn-primary">
          Learn More About Me
        </Link>
        <Link to="/projects" className="btn-secondary">
          View My Projects
        </Link>
      </div>
    </section>
  );
}

// 2. About Me Page
function AboutPage() {
  return (
    <section className="page-card">
      <h1>About Me</h1>
      <div className="about-grid">
        <div className="profile-photo-container">
          <img
            src="/profile.jpg"
            alt="Bradley Thomas headshot"
            className="profile-photo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div className="about-details">
          <h2>Bradley Thomas</h2>
          <p className="subtitle">Game Programming Student — Centennial College</p>
          <p>
            My name is Bradley Thomas, and I am a Game Programming student at
            Centennial College. I love learning new programming languages and
            building interactive games from the ground up. I especially enjoy
            working with C# and exploring new ways to bring game mechanics to life.
          </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary resume-btn"
          >
            View My Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

// 3. Projects Page (3 projects with title, description, image, role/outcome, and completion date)
function ProjectsPage() {
  const projectList = [
    {
      id: 1,
      title: "Ascension",
      completionDate: "In Progress (2026)",
      role: "Game Programmer & Designer",
      description:
        "A full interactive game currently in development for my Game Programming coursework, focused on core gameplay mechanics, C# scripting, and player progression.",
      outcome:
        "Building playable levels, combat/movement systems, and polished game states.",
      imageLabel: "ASCENSION — C# Game Project",
      accentColor: "#1d4ed8",
    },
    {
      id: 2,
      title: "3D Pong",
      completionDate: "Semester 1",
      role: "Solo Game Developer",
      description:
        "A 3D reimagining of the classic arcade game Pong built during my first semester, featuring 3D physics, collision detection, score tracking, and responsive paddle controls.",
      outcome:
        "Delivered a complete, playable 3D arcade game meeting all Semester 1 milestones.",
      imageLabel: "3D PONG — Semester 1",
      accentColor: "#0f766e",
    },
    {
      id: 3,
      title: "Multi-Page Web Application",
      completionDate: "Semester 2",
      role: "Frontend Web Developer",
      description:
        "A responsive multi-page website built in my second semester using modern HTML, CSS, and JavaScript fundamentals with clean page navigation and structured layouts.",
      outcome:
        "Created an organized, user-friendly website demonstrating core web development principles.",
      imageLabel: "WEB APPLICATION — Semester 2",
      accentColor: "#4338ca",
    },
  ];

  return (
    <section className="page-card">
      <h1>My Projects</h1>
      <p className="section-intro">
        Here are three projects from my Game Programming and Web Development studies.
      </p>
      <div className="cards-grid">
        {projectList.map((project) => (
          <article key={project.id} className="item-card">
            <svg
              className="card-banner"
              viewBox="0 0 400 160"
              role="img"
              aria-label={project.title}
            >
              <rect width="400" height="160" fill={project.accentColor} rx="8" />
              <text
                x="200"
                y="86"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="18"
                fontWeight="bold"
                fontFamily="Arial, sans-serif"
              >
                {project.imageLabel}
              </text>
            </svg>
            <div className="card-body">
              <span className="badge">{project.completionDate}</span>
              <h2>{project.title}</h2>
              <p>
                <strong>Role:</strong> {project.role}
              </p>
              <p>{project.description}</p>
              <p>
                <strong>Outcome:</strong> {project.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// 4. Services Page
function ServicesPage() {
  const services = [
    {
      id: 1,
      title: "C# & Game Programming",
      description:
        "Developing gameplay mechanics, physics interactions, and interactive prototypes using C# and modern game development workflows.",
      tag: "GAME DEV",
      color: "#1e40af",
    },
    {
      id: 2,
      title: "Frontend Web Development",
      description:
        "Building clean, responsive web interfaces with React, JavaScript, HTML5, and CSS3.",
      tag: "WEB DEV",
      color: "#047857",
    },
    {
      id: 3,
      title: "General Programming & Problem Solving",
      description:
        "Writing structured, readable code, debugging software logic, and collaborating on team development projects.",
      tag: "SOFTWARE",
      color: "#6d28d9",
    },
  ];

  return (
    <section className="page-card">
      <h1>Services</h1>
      <p className="section-intro">
        Technical areas and development services I focus on.
      </p>
      <div className="cards-grid">
        {services.map((service) => (
          <article key={service.id} className="item-card">
            <svg
              className="card-banner"
              viewBox="0 0 400 130"
              role="img"
              aria-label={service.title}
            >
              <rect width="400" height="130" fill={service.color} rx="8" />
              <text
                x="200"
                y="72"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="20"
                fontWeight="bold"
                fontFamily="Arial, sans-serif"
              >
                {service.tag}
              </text>
            </svg>
            <div className="card-body">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// 5. References Page
function ReferencesPage() {
  const references = [
    {
      id: 1,
      name: "Alex Rivera",
      company: "Centennial College — Game Programming Lab",
      position: "Project Teammate",
      testimonial:
        "Bradley is reliable, quick to pick up new C# concepts, and always puts solid effort into making sure our game mechanics work smoothly.",
    },
    {
      id: 2,
      name: "Jordan Patel",
      company: "COMP229 Development Group",
      position: "Team Collaborator",
      testimonial:
        "Great teammate to work with—communicates clearly, stays organized under deadlines, and brings strong attention to detail to every build.",
    },
    {
      id: 3,
      name: "Samira Khan",
      company: "Fleet Optics Operations",
      position: "Shift Supervisor",
      testimonial:
        "Dependable, hardworking, and calm under pressure. Bradley consistently follows procedures accurately and supports his team every shift.",
    },
  ];

  return (
    <section className="page-card">
      <h1>References</h1>
      <p className="section-intro">
        Testimonials from teammates and supervisors I have worked with.
      </p>
      <div className="cards-grid">
        {references.map((ref) => (
          <article key={ref.id} className="item-card ref-card">
            <div className="card-body">
              <p className="quote">&ldquo;{ref.testimonial}&rdquo;</p>
              <h2>{ref.name}</h2>
              <p className="ref-meta">
                <strong>{ref.position}</strong> — {ref.company}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// 6. Contact Me Page (Interactive form that captures input and redirects to Home)
function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.firstName} ${formData.lastName}! Your message has been captured.`
    );
    navigate("/");
  };

  return (
    <section className="page-card">
      <h1>Contact Me</h1>
      <div className="contact-layout">
        <aside className="contact-panel">
          <h2>Contact Information</h2>
          <p>
            <strong>Name:</strong> Bradley Thomas
          </p>
          <p>
            <strong>Email:</strong> bradt13@live.ca
          </p>
          <p>
            <strong>Location:</strong> Scarborough, ON, Canada
          </p>
          <p>
            <strong>Program:</strong> Game Programming — Centennial College
          </p>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>
          <div className="form-row">
            <label>
              First Name *
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Last Name *
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Contact Number
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </label>
            <label>
              Email Address *
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <label>
            Message *
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Bradley Thomas | COMP229 Portfolio</p>
      </footer>
    </div>
  );
}

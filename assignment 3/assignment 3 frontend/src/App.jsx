import React, { useState, useEffect } from "react";
import "./App.css";

const API_BASE = "http://localhost:3000/api";

// Fallback initial data so the public pages render cleanly even if backend is offline
const INITIAL_PROJECTS = [
  {
    id: "1",
    title: "Ascension",
    completion: "2026-12-15",
    description:
      "A full interactive 3D game currently in development for Game Programming class. Built core gameplay systems, character mechanics, and level progression using C#.",
    image: "/profile.jpg",
  },
  {
    id: "2",
    title: "3D Pong",
    completion: "2025-12-10",
    description:
      "A 3D arcade Pong game created in Semester 1. Implemented physics collisions, paddle controls, scoring logic, and camera angles.",
    image: "/profile.jpg",
  },
  {
    id: "3",
    title: "Multi-Page Web Application",
    completion: "2026-04-15",
    description:
      "A responsive multi-page website built in Semester 2 featuring structured navigation, interactive forms, and clean layout styling.",
    image: "/profile.jpg",
  },
];

const INITIAL_SERVICES = [
  {
    id: "1",
    title: "Game Programming (C#)",
    description:
      "Designing and coding gameplay mechanics, player controllers, physics interactions, and UI systems in C#.",
  },
  {
    id: "2",
    title: "Web Application Development",
    description:
      "Building responsive React frontends and Node.js / Express REST APIs connected to MongoDB.",
  },
  {
    id: "3",
    title: "Software Debugging & Testing",
    description:
      "Testing code flows, fixing runtime bugs, and verifying API endpoints with Postman.",
  },
];

const INITIAL_REFERENCES = [
  {
    id: "1",
    name: "Alex Rivera",
    position: "Project Teammate",
    company: "Centennial College - Game Programming",
    testimonial:
      "Bradley is reliable, quick to pick up new C# and web concepts, and always makes sure his parts of the project are organized and delivered on time.",
  },
  {
    id: "2",
    name: "Jordan Taylor",
    position: "Lab Partner",
    company: "Centennial College - Web Development",
    testimonial:
      "Great attention to detail when troubleshooting code and structuring clean, readable components.",
  },
];

function CustomLogo() {
  return (
    <svg width="42" height="42" viewBox="0 0 100 100" aria-label="BT Custom Logo">
      <polygon
        points="50,5 93,28 93,72 50,95 7,72 7,28"
        fill="#2563eb"
        stroke="#93c5fd"
        strokeWidth="4"
      />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="34"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        BT
      </text>
    </svg>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [adminTab, setAdminTab] = useState("projects");

  // Live state synchronized with Backend API
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [references, setReferences] = useState(INITIAL_REFERENCES);
  const [users, setUsers] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");

  // Contact form state
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  // CRUD Form states for Admin Dashboard
  const [projectForm, setProjectForm] = useState({ id: null, title: "", completion: "", description: "", image: "/profile.jpg" });
  const [serviceForm, setServiceForm] = useState({ id: null, title: "", description: "" });
  const [referenceForm, setReferenceForm] = useState({ id: null, name: "", position: "", company: "", testimonial: "" });
  const [userForm, setUserForm] = useState({ id: null, firstname: "", lastname: "", email: "", password: "" });

  // Fetch all collections from backend API
  const fetchAllData = async () => {
    try {
      const [projRes, servRes, refRes, userRes] = await Promise.all([
        fetch(`${API_BASE}/projects`),
        fetch(`${API_BASE}/services`),
        fetch(`${API_BASE}/references`),
        fetch(`${API_BASE}/users`),
      ]);
      if (projRes.ok) {
        const d = await projRes.json();
        if (Array.isArray(d.data) && d.data.length > 0) setProjects(d.data);
      }
      if (servRes.ok) {
        const d = await servRes.json();
        if (Array.isArray(d.data) && d.data.length > 0) setServices(d.data);
      }
      if (refRes.ok) {
        const d = await refRes.json();
        if (Array.isArray(d.data) && d.data.length > 0) setReferences(d.data);
      }
      if (userRes.ok) {
        const d = await userRes.json();
        if (Array.isArray(d.data)) setUsers(d.data);
      }
    } catch {
      // Keep fallback data if server is offline
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const notify = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3500);
  };

  // --- PROJECT CRUD ---
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    try {
      const isEdit = Boolean(projectForm.id);
      const url = isEdit ? `${API_BASE}/projects/${projectForm.id}` : `${API_BASE}/projects`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: projectForm.title,
          completion: projectForm.completion || new Date().toISOString().slice(0, 10),
          description: projectForm.description,
          image: projectForm.image || "/profile.jpg",
        }),
      });
      const data = await res.json();
      notify(data.message || (isEdit ? "Project updated." : "Project added."));
      setProjectForm({ id: null, title: "", completion: "", description: "", image: "/profile.jpg" });
      fetchAllData();
    } catch {
      notify("Could not reach backend API on port 3000.");
    }
  };

  const handleDelete = async (endpoint, id, label) => {
    try {
      const res = await fetch(`${API_BASE}/${endpoint}/${id}`, { method: "DELETE" });
      const data = await res.json();
      notify(data.message || `${label} deleted.`);
      fetchAllData();
    } catch {
      notify("Could not reach backend API on port 3000.");
    }
  };

  // --- SERVICE CRUD ---
  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      const isEdit = Boolean(serviceForm.id);
      const url = isEdit ? `${API_BASE}/services/${serviceForm.id}` : `${API_BASE}/services`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: serviceForm.title, description: serviceForm.description }),
      });
      const data = await res.json();
      notify(data.message || (isEdit ? "Service updated." : "Service added."));
      setServiceForm({ id: null, title: "", description: "" });
      fetchAllData();
    } catch {
      notify("Could not reach backend API on port 3000.");
    }
  };

  // --- REFERENCE CRUD ---
  const handleReferenceSubmit = async (e) => {
    e.preventDefault();
    try {
      const isEdit = Boolean(referenceForm.id);
      const url = isEdit ? `${API_BASE}/references/${referenceForm.id}` : `${API_BASE}/references`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: referenceForm.name,
          position: referenceForm.position,
          company: referenceForm.company,
          testimonial: referenceForm.testimonial,
        }),
      });
      const data = await res.json();
      notify(data.message || (isEdit ? "Reference updated." : "Reference added."));
      setReferenceForm({ id: null, name: "", position: "", company: "", testimonial: "" });
      fetchAllData();
    } catch {
      notify("Could not reach backend API on port 3000.");
    }
  };

  // --- USER CRUD ---
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      const isEdit = Boolean(userForm.id);
      const url = isEdit ? `${API_BASE}/users/${userForm.id}` : `${API_BASE}/users`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: userForm.firstname,
          lastname: userForm.lastname,
          email: userForm.email,
          password: userForm.password,
        }),
      });
      const data = await res.json();
      notify(data.message || (isEdit ? "User updated." : "User added."));
      setUserForm({ id: null, firstname: "", lastname: "", email: "", password: "" });
      fetchAllData();
    } catch {
      notify("Could not reach backend API on port 3000.");
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${contactForm.firstName}! Your message has been captured.`);
    setContactForm({ firstName: "", lastName: "", phone: "", email: "", message: "" });
    setActivePage("home");
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="brand" onClick={() => setActivePage("home")}>
          <CustomLogo />
          <span className="brand-name">Bradley Thomas</span>
        </div>
        <nav className="nav-links">
          {["home", "about", "projects", "services", "references", "contact", "admin"].map((page) => (
            <button
              key={page}
              className={`nav-btn ${activePage === page ? "active" : ""}`}
              onClick={() => setActivePage(page)}
            >
              {page === "about"
                ? "About Me"
                : page === "contact"
                ? "Contact Me"
                : page === "admin"
                ? "Admin Dashboard"
                : page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {activePage === "home" && (
          <section className="card hero">
            <h1>Welcome to My Portfolio</h1>
            <p className="mission">
              <strong>Mission Statement:</strong> To build engaging, well-crafted games and full-stack web
              applications while continuously learning new programming languages and development tools.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setActivePage("about")}>
                About Me
              </button>
              <button className="secondary-btn" onClick={() => setActivePage("projects")}>
                View My Projects
              </button>
              <button className="secondary-btn" onClick={() => setActivePage("admin")}>
                Open Admin Dashboard
              </button>
            </div>
          </section>
        )}

        {activePage === "about" && (
          <section className="card about-section">
            <h1>About Me</h1>
            <div className="about-grid">
              <img
                src="/profile.jpg"
                alt="Bradley Thomas"
                className="headshot"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div>
                <h2>Bradley Thomas</h2>
                <p>
                  My name is Bradley Thomas, and I am a Game Programming student at Centennial College.
                  I love learning new programming languages and building interactive games from the ground up.
                  I especially enjoy working with C# and exploring new ways to bring game mechanics to life.
                </p>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="primary-btn inline-btn">
                  View My Resume (PDF)
                </a>
              </div>
            </div>
          </section>
        )}

        {activePage === "projects" && (
          <section>
            <h1>My Projects</h1>
            <div className="grid-cards">
              {projects.map((proj) => (
                <article key={proj.id} className="card item-card">
                  <img
                    src={proj.image || "/profile.jpg"}
                    alt={proj.title}
                    className="project-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <h3>{proj.title}</h3>
                  <p className="meta">
                    Completed: {proj.completion ? String(proj.completion).slice(0, 10) : "In Progress"}
                  </p>
                  <p>{proj.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "services" && (
          <section>
            <h1>Services</h1>
            <div className="grid-cards">
              {services.map((srv) => (
                <article key={srv.id} className="card item-card">
                  <h3>{srv.title}</h3>
                  <p>{srv.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "references" && (
          <section>
            <h1>References</h1>
            <div className="grid-cards">
              {references.map((ref) => (
                <article key={ref.id} className="card item-card">
                  <h3>{ref.name}</h3>
                  <p className="meta">
                    {ref.position} {ref.company ? `— ${ref.company}` : ""}
                  </p>
                  <p>"{ref.testimonial}"</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "contact" && (
          <section className="card contact-section">
            <h1>Contact Me</h1>
            <div className="contact-panel">
              <p><strong>Name:</strong> Bradley Thomas</p>
              <p><strong>Email:</strong> bradt13@live.ca</p>
              <p><strong>Location:</strong> Scarborough, ON</p>
            </div>
            <form onSubmit={handleContactSubmit} className="form-grid">
              <input
                type="text"
                placeholder="First Name"
                required
                value={contactForm.firstName}
                onChange={(e) => setContactForm({ ...contactForm, firstName: e.target.value })}
              />
              <input
                type="text"
                placeholder="Last Name"
                required
                value={contactForm.lastName}
                onChange={(e) => setContactForm({ ...contactForm, lastName: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Contact Number"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              />
              <button type="submit" className="primary-btn">Send Message</button>
            </form>
          </section>
        )}

        {activePage === "admin" && (
          <section className="card admin-section">
            <h1>Admin Dashboard — Manage Portfolio Data</h1>
            <p className="meta">Create, update, list, and delete records in MongoDB via the Express API.</p>

            {statusMsg && <div className="status-banner">{statusMsg}</div>}

            <div className="admin-tabs">
              {["projects", "services", "references", "users"].map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${adminTab === tab ? "active" : ""}`}
                  onClick={() => setAdminTab(tab)}
                >
                  Manage {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {adminTab === "projects" && (
              <div>
                <h2>{projectForm.id ? "Edit Project" : "Add New Project"}</h2>
                <form onSubmit={handleProjectSubmit} className="form-grid">
                  <input
                    type="text"
                    placeholder="Project Title"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  />
                  <input
                    type="date"
                    value={projectForm.completion}
                    onChange={(e) => setProjectForm({ ...projectForm, completion: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Image URL (e.g. /profile.jpg)"
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                  />
                  <textarea
                    placeholder="Project Description"
                    required
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  />
                  <div className="btn-row">
                    <button type="submit" className="primary-btn">
                      {projectForm.id ? "Update Project" : "Save Project"}
                    </button>
                    {projectForm.id && (
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setProjectForm({ id: null, title: "", completion: "", description: "", image: "/profile.jpg" })}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <h3>Existing Projects</h3>
                <div className="admin-list">
                  {projects.map((p) => (
                    <div key={p.id} className="admin-row">
                      <div>
                        <strong>{p.title}</strong> — {p.description}
                      </div>
                      <div className="row-actions">
                        <button
                          className="edit-btn"
                          onClick={() =>
                            setProjectForm({
                              id: p.id,
                              title: p.title,
                              completion: p.completion ? String(p.completion).slice(0, 10) : "",
                              description: p.description,
                              image: p.image || "/profile.jpg",
                            })
                          }
                        >
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete("projects", p.id, "Project")}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === "services" && (
              <div>
                <h2>{serviceForm.id ? "Edit Service" : "Add New Service"}</h2>
                <form onSubmit={handleServiceSubmit} className="form-grid">
                  <input
                    type="text"
                    placeholder="Service Title"
                    required
                    value={serviceForm.title}
                    onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  />
                  <textarea
                    placeholder="Service Description"
                    required
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  />
                  <div className="btn-row">
                    <button type="submit" className="primary-btn">
                      {serviceForm.id ? "Update Service" : "Save Service"}
                    </button>
                    {serviceForm.id && (
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setServiceForm({ id: null, title: "", description: "" })}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <h3>Existing Services</h3>
                <div className="admin-list">
                  {services.map((s) => (
                    <div key={s.id} className="admin-row">
                      <div>
                        <strong>{s.title}</strong> — {s.description}
                      </div>
                      <div className="row-actions">
                        <button
                          className="edit-btn"
                          onClick={() => setServiceForm({ id: s.id, title: s.title, description: s.description })}
                        >
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete("services", s.id, "Service")}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === "references" && (
              <div>
                <h2>{referenceForm.id ? "Edit Reference" : "Add New Reference"}</h2>
                <form onSubmit={handleReferenceSubmit} className="form-grid">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={referenceForm.name}
                    onChange={(e) => setReferenceForm({ ...referenceForm, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    value={referenceForm.position}
                    onChange={(e) => setReferenceForm({ ...referenceForm, position: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization"
                    value={referenceForm.company}
                    onChange={(e) => setReferenceForm({ ...referenceForm, company: e.target.value })}
                  />
                  <textarea
                    placeholder="Testimonial"
                    required
                    value={referenceForm.testimonial}
                    onChange={(e) => setReferenceForm({ ...referenceForm, testimonial: e.target.value })}
                  />
                  <div className="btn-row">
                    <button type="submit" className="primary-btn">
                      {referenceForm.id ? "Update Reference" : "Save Reference"}
                    </button>
                    {referenceForm.id && (
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() =>
                          setReferenceForm({ id: null, name: "", position: "", company: "", testimonial: "" })
                        }
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <h3>Existing References</h3>
                <div className="admin-list">
                  {references.map((r) => (
                    <div key={r.id} className="admin-row">
                      <div>
                        <strong>{r.name}</strong> ({r.position} - {r.company}): "{r.testimonial}"
                      </div>
                      <div className="row-actions">
                        <button
                          className="edit-btn"
                          onClick={() =>
                            setReferenceForm({
                              id: r.id,
                              name: r.name,
                              position: r.position || "",
                              company: r.company || "",
                              testimonial: r.testimonial,
                            })
                          }
                        >
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete("references", r.id, "Reference")}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === "users" && (
              <div>
                <h2>{userForm.id ? "Edit User" : "Add New User"}</h2>
                <form onSubmit={handleUserSubmit} className="form-grid">
                  <input
                    type="text"
                    placeholder="First Name"
                    required
                    value={userForm.firstname}
                    onChange={(e) => setUserForm({ ...userForm, firstname: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    required
                    value={userForm.lastname}
                    onChange={(e) => setUserForm({ ...userForm, lastname: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    required={!userForm.id}
                    value={userForm.password}
                    onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                  />
                  <div className="btn-row">
                    <button type="submit" className="primary-btn">
                      {userForm.id ? "Update User" : "Save User"}
                    </button>
                    {userForm.id && (
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setUserForm({ id: null, firstname: "", lastname: "", email: "", password: "" })}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <h3>Existing Users</h3>
                <div className="admin-list">
                  {users.length === 0 && <p className="meta">No users loaded yet (or backend offline).</p>}
                  {users.map((u) => (
                    <div key={u.id} className="admin-row">
                      <div>
                        <strong>{u.firstname} {u.lastname}</strong> ({u.email})
                      </div>
                      <div className="row-actions">
                        <button
                          className="edit-btn"
                          onClick={() =>
                            setUserForm({
                              id: u.id,
                              firstname: u.firstname || "",
                              lastname: u.lastname || "",
                              email: u.email || "",
                              password: "",
                            })
                          }
                        >
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete("users", u.id, "User")}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

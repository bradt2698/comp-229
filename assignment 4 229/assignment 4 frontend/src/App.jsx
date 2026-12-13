import React, { useState, useEffect } from "react";
import "./App.css";

const API_BASE = "http://localhost:3000";

function CustomLogo() {
  return (
    <svg width="42" height="42" viewBox="0 0 100 100" aria-label="BT Logo">
      <polygon
        points="50,5 93,28 93,72 50,95 7,72 7,28"
        fill="#2563eb"
        stroke="#1e3a8a"
        strokeWidth="4"
      />
      <text
        x="50"
        y="60"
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
  const [page, setPage] = useState("home");
  const [token, setToken] = useState(() => sessionStorage.getItem("portfolio_token") || "");
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem("portfolio_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Public & Admin data pulled from backend
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [references, setReferences] = useState([]);
  const [users, setUsers] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");

  // Auth form states
  const [signupForm, setSignupForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [signinForm, setSigninForm] = useState({ email: "", password: "" });

  // Contact form state
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  // Admin CRUD states
  const [adminTab, setAdminTab] = useState("projects");
  const [editId, setEditId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    completion: "",
    description: "",
    image: "",
  });
  const [serviceForm, setServiceForm] = useState({ title: "", description: "" });
  const [referenceForm, setReferenceForm] = useState({
    name: "",
    company: "",
    position: "",
    testimonial: "",
  });
  const [userForm, setUserForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  const authHeaders = () => ({
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });

  const fetchAllData = async () => {
    try {
      const [pRes, sRes, rRes, uRes] = await Promise.all([
        fetch(`${API_BASE}/api/projects`),
        fetch(`${API_BASE}/api/services`),
        fetch(`${API_BASE}/api/references`),
        fetch(`${API_BASE}/api/users`),
      ]);
      const pData = await pRes.json();
      const sData = await sRes.json();
      const rData = await rRes.json();
      const uData = await uRes.json();
      if (pData.success) setProjects(pData.data || []);
      if (sData.success) setServices(sData.data || []);
      if (rData.success) setReferences(rData.data || []);
      if (uData.success) setUsers(uData.data || []);
    } catch (err) {
      console.error("Failed to fetch backend data:", err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Auth handlers
  const handleSignUp = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    try {
      const res = await fetch(`${API_BASE}/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupForm),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMsg("Account created! Please sign in.");
        setSignupForm({ firstname: "", lastname: "", email: "", password: "" });
        setPage("signin");
      } else {
        setStatusMsg(data.message || "Sign up failed.");
      }
    } catch (err) {
      setStatusMsg("Network error during sign up.");
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    try {
      const res = await fetch(`${API_BASE}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signinForm),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        setToken(data.token);
        setUser(data.user);
        sessionStorage.setItem("portfolio_token", data.token);
        sessionStorage.setItem("portfolio_user", JSON.stringify(data.user));
        setSigninForm({ email: "", password: "" });
        setPage("admin");
      } else {
        setStatusMsg(data.message || "Invalid credentials.");
      }
    } catch (err) {
      setStatusMsg("Network error during sign in.");
    }
  };

  const handleSignOut = () => {
    setToken("");
    setUser(null);
    sessionStorage.removeItem("portfolio_token");
    sessionStorage.removeItem("portfolio_user");
    setPage("home");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${contactForm.firstName}! Your message has been recorded.`);
    setContactForm({ firstName: "", lastName: "", phone: "", email: "", message: "" });
    setPage("home");
  };

  // Generic CRUD save/delete
  const handleSaveItem = async (e, endpoint, bodyObj, resetFn) => {
    e.preventDefault();
    const url = editId ? `${API_BASE}/api/${endpoint}/${editId}` : `${API_BASE}/api/${endpoint}`;
    const method = editId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(bodyObj),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMsg(data.message || "Saved successfully.");
        setEditId(null);
        resetFn();
        fetchAllData();
      } else {
        setStatusMsg(data.message || "Action failed.");
      }
    } catch (err) {
      setStatusMsg("Error saving item.");
    }
  };

  const handleDeleteItem = async (endpoint, id) => {
    try {
      const res = await fetch(`${API_BASE}/api/${endpoint}/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMsg(data.message || "Deleted successfully.");
        fetchAllData();
      } else {
        setStatusMsg(data.message || "Delete failed.");
      }
    } catch (err) {
      setStatusMsg("Error deleting item.");
    }
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="nav-brand" onClick={() => setPage("home")}>
          <CustomLogo />
          <span>Bradley Thomas</span>
        </div>
        <nav className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About Me</button>
          <button onClick={() => setPage("projects")}>Projects</button>
          <button onClick={() => setPage("services")}>Services</button>
          <button onClick={() => setPage("references")}>References</button>
          <button onClick={() => setPage("contact")}>Contact</button>
          {token ? (
            <>
              <button className="nav-admin" onClick={() => setPage("admin")}>
                Admin Dashboard
              </button>
              <button className="nav-signout" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setPage("signin")}>Sign In</button>
              <button onClick={() => setPage("signup")}>Sign Up</button>
            </>
          )}
        </nav>
      </header>

      <main className="main-content">
        {statusMsg && <div className="status-banner">{statusMsg}</div>}

        {page === "home" && (
          <section className="page-card">
            <h1>Welcome to My Portfolio</h1>
            <p className="mission">
              Mission Statement: To build engaging interactive games and reliable full-stack web
              applications through clean code and continuous learning.
            </p>
            <div className="cta-group">
              <button className="btn-primary" onClick={() => setPage("about")}>
                About Me
              </button>
              <button className="btn-secondary" onClick={() => setPage("projects")}>
                View Projects
              </button>
            </div>
          </section>
        )}

        {page === "about" && (
          <section className="page-card">
            <h1>About Me</h1>
            <div className="about-layout">
              <img
                src="/profile.jpg"
                alt="Bradley Thomas"
                className="profile-img"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div>
                <h2>Bradley Thomas</h2>
                <p>
                  My name is Bradley Thomas, and I am a Game Programming student at Centennial
                  College. I love learning new programming languages and building interactive games
                  from the ground up. I especially enjoy working with C# and exploring new ways to
                  bring game mechanics to life.
                </p>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-primary">
                  View Resume (PDF)
                </a>
              </div>
            </div>
          </section>
        )}

        {page === "projects" && (
          <section className="page-card">
            <h1>Projects</h1>
            {projects.length === 0 ? (
              <p>No projects available yet. Sign in to the Admin Dashboard to add projects.</p>
            ) : (
              <div className="grid-cards">
                {projects.map((p) => (
                  <div key={p.id} className="item-card">
                    {p.image && <img src={p.image} alt={p.title} className="card-img" />}
                    <h3>{p.title}</h3>
                    <small>
                      Completed: {p.completion ? new Date(p.completion).toLocaleDateString() : "In Progress"}
                    </small>
                    <p>{p.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {page === "services" && (
          <section className="page-card">
            <h1>Services</h1>
            {services.length === 0 ? (
              <p>No services listed yet. Sign in to the Admin Dashboard to add services.</p>
            ) : (
              <div className="grid-cards">
                {services.map((s) => (
                  <div key={s.id} className="item-card">
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {page === "references" && (
          <section className="page-card">
            <h1>References</h1>
            {references.length === 0 ? (
              <p>No references listed yet. Sign in to the Admin Dashboard to add references.</p>
            ) : (
              <div className="grid-cards">
                {references.map((r) => (
                  <div key={r.id} className="item-card">
                    <h3>{r.name}</h3>
                    <p className="muted">
                      {r.position} {r.company ? `at ${r.company}` : ""}
                    </p>
                    <p>"{r.testimonial}"</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {page === "contact" && (
          <section className="page-card">
            <h1>Contact Me</h1>
            <div className="contact-panel">
              <p>
                <strong>Name:</strong> Bradley Thomas | <strong>Email:</strong> bradt13@live.ca
              </p>
            </div>
            <form className="form-stack" onSubmit={handleContactSubmit}>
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
              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </section>
        )}

        {page === "signup" && (
          <section className="page-card auth-card">
            <h1>Sign Up</h1>
            <form className="form-stack" onSubmit={handleSignUp}>
              <input
                name="firstname"
                type="text"
                placeholder="First Name"
                required
                value={signupForm.firstname}
                onChange={(e) => setSignupForm({ ...signupForm, firstname: e.target.value })}
              />
              <input
                name="lastname"
                type="text"
                placeholder="Last Name"
                required
                value={signupForm.lastname}
                onChange={(e) => setSignupForm({ ...signupForm, lastname: e.target.value })}
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Create Account
              </button>
            </form>
          </section>
        )}

        {page === "signin" && (
          <section className="page-card auth-card">
            <h1>Sign In</h1>
            <form className="form-stack" onSubmit={handleSignIn}>
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                value={signinForm.email}
                onChange={(e) => setSigninForm({ ...signinForm, email: e.target.value })}
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                value={signinForm.password}
                onChange={(e) => setSigninForm({ ...signinForm, password: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Sign In
              </button>
            </form>
          </section>
        )}

        {page === "admin" && (
          <section className="page-card">
            {!token ? (
              <div>
                <h2>Access Denied</h2>
                <p>You must sign in to access the Admin Dashboard.</p>
                <button className="btn-primary" onClick={() => setPage("signin")}>
                  Go to Sign In
                </button>
              </div>
            ) : (
              <div>
                <h1>Admin Dashboard</h1>
                <p>Signed in as {user?.email || "Admin"}</p>

                <div className="admin-tabs">
                  {["projects", "services", "references", "users"].map((tab) => (
                    <button
                      key={tab}
                      className={adminTab === tab ? "tab-active" : ""}
                      onClick={() => {
                        setAdminTab(tab);
                        setEditId(null);
                      }}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {adminTab === "projects" && (
                  <div>
                    <form
                      className="form-stack"
                      onSubmit={(e) =>
                        handleSaveItem(e, "projects", projectForm, () =>
                          setProjectForm({ title: "", completion: "", description: "", image: "" })
                        )
                      }
                    >
                      <input
                        name="title"
                        placeholder="Project Title"
                        required
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      />
                      <input
                        name="completion"
                        type="date"
                        value={projectForm.completion}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, completion: e.target.value })
                        }
                      />
                      <input
                        name="description"
                        placeholder="Description"
                        required
                        value={projectForm.description}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, description: e.target.value })
                        }
                      />
                      <input
                        name="image"
                        placeholder="Image URL (optional)"
                        value={projectForm.image}
                        onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      />
                      <button type="submit" className="btn-primary">
                        {editId ? "Update Project" : "Add Project"}
                      </button>
                    </form>

                    <ul className="crud-list">
                      {projects.map((p) => (
                        <li key={p.id}>
                          <span>
                            <strong>{p.title}</strong> — {p.description}
                          </span>
                          <div>
                            <button
                              onClick={() => {
                                setEditId(p.id);
                                setProjectForm({
                                  title: p.title,
                                  completion: p.completion ? p.completion.slice(0, 10) : "",
                                  description: p.description,
                                  image: p.image || "",
                                });
                              }}
                            >
                              Edit
                            </button>
                            <button onClick={() => handleDeleteItem("projects", p.id)}>
                              Delete
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {adminTab === "services" && (
                  <div>
                    <form
                      className="form-stack"
                      onSubmit={(e) =>
                        handleSaveItem(e, "services", serviceForm, () =>
                          setServiceForm({ title: "", description: "" })
                        )
                      }
                    >
                      <input
                        placeholder="Service Title"
                        required
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                      />
                      <input
                        placeholder="Description"
                        required
                        value={serviceForm.description}
                        onChange={(e) =>
                          setServiceForm({ ...serviceForm, description: e.target.value })
                        }
                      />
                      <button type="submit" className="btn-primary">
                        {editId ? "Update Service" : "Add Service"}
                      </button>
                    </form>
                    <ul className="crud-list">
                      {services.map((s) => (
                        <li key={s.id}>
                          <span>
                            <strong>{s.title}</strong> — {s.description}
                          </span>
                          <div>
                            <button
                              onClick={() => {
                                setEditId(s.id);
                                setServiceForm({ title: s.title, description: s.description });
                              }}
                            >
                              Edit
                            </button>
                            <button onClick={() => handleDeleteItem("services", s.id)}>
                              Delete
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {adminTab === "references" && (
                  <div>
                    <form
                      className="form-stack"
                      onSubmit={(e) =>
                        handleSaveItem(e, "references", referenceForm, () =>
                          setReferenceForm({ name: "", company: "", position: "", testimonial: "" })
                        )
                      }
                    >
                      <input
                        placeholder="Name"
                        required
                        value={referenceForm.name}
                        onChange={(e) =>
                          setReferenceForm({ ...referenceForm, name: e.target.value })
                        }
                      />
                      <input
                        placeholder="Company"
                        value={referenceForm.company}
                        onChange={(e) =>
                          setReferenceForm({ ...referenceForm, company: e.target.value })
                        }
                      />
                      <input
                        placeholder="Position"
                        value={referenceForm.position}
                        onChange={(e) =>
                          setReferenceForm({ ...referenceForm, position: e.target.value })
                        }
                      />
                      <input
                        placeholder="Testimonial"
                        required
                        value={referenceForm.testimonial}
                        onChange={(e) =>
                          setReferenceForm({ ...referenceForm, testimonial: e.target.value })
                        }
                      />
                      <button type="submit" className="btn-primary">
                        {editId ? "Update Reference" : "Add Reference"}
                      </button>
                    </form>
                    <ul className="crud-list">
                      {references.map((r) => (
                        <li key={r.id}>
                          <span>
                            <strong>{r.name}</strong> ({r.company}) — {r.testimonial}
                          </span>
                          <div>
                            <button
                              onClick={() => {
                                setEditId(r.id);
                                setReferenceForm({
                                  name: r.name,
                                  company: r.company || "",
                                  position: r.position || "",
                                  testimonial: r.testimonial,
                                });
                              }}
                            >
                              Edit
                            </button>
                            <button onClick={() => handleDeleteItem("references", r.id)}>
                              Delete
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {adminTab === "users" && (
                  <div>
                    <form
                      className="form-stack"
                      onSubmit={(e) =>
                        handleSaveItem(e, "users", userForm, () =>
                          setUserForm({ firstname: "", lastname: "", email: "", password: "" })
                        )
                      }
                    >
                      <input
                        placeholder="First Name"
                        required
                        value={userForm.firstname}
                        onChange={(e) => setUserForm({ ...userForm, firstname: e.target.value })}
                      />
                      <input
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
                        value={userForm.password}
                        onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                      />
                      <button type="submit" className="btn-primary">
                        {editId ? "Update User" : "Add User"}
                      </button>
                    </form>
                    <ul className="crud-list">
                      {users.map((u) => (
                        <li key={u.id}>
                          <span>
                            <strong>
                              {u.firstname} {u.lastname}
                            </strong>{" "}
                            ({u.email})
                          </span>
                          <div>
                            <button
                              onClick={() => {
                                setEditId(u.id);
                                setUserForm({
                                  firstname: u.firstname || "",
                                  lastname: u.lastname || "",
                                  email: u.email || "",
                                  password: "",
                                });
                              }}
                            >
                              Edit
                            </button>
                            <button onClick={() => handleDeleteItem("users", u.id)}>Delete</button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

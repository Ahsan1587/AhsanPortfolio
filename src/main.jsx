import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Layers,
  Terminal,
  Menu,
  X,
  Sun,
  Moon,
  Check,
  ExternalLink,
  Database,
  Braces,
  Globe,
  ChevronRight,
} from "lucide-react";
import "./style.css";

const projects = [
  {
    id: "01",
    name: "EventSphere",
    category: "Expo Management Platform",
    type: "Full stack",
    tags: [
      "React",
      "Node.js",
      "【entity-MongoDB¦canonical_name=MongoDB】",
      "【entity-Express¦canonical_name=Express】",
    ],
    color: "purple",
    description:
      "A complete expo management system with Admin, Organizer, Exhibitor and Attendee dashboards, expo booking, booth management and real-email forgot password.",
    features: [
      "Admin, Organizer, Exhibitor & Attendee roles",
      "Expo, speaker, session & booth management",
      "Booking system & forgot password with real email",
    ],
    live: "https://eventsphere-rust-omega.vercel.app",
    github: "https://github.com/Ahsan1587/eventsphere",
    image: "/eventsphere.png",
  },
  {
    id: "02",
    name: "ZepticStore",
    category: "Ecommerce Store",
    type: "Full stack",
    tags: ["React", "Firebase", "Tailwind CSS"],
    color: "green",
    description:
      "A complete ecommerce store for selling any kind of product, with cart, Cash on Delivery checkout, order tracking, WhatsApp ordering and a full admin dashboard.",
    features: [
      "Cart, checkout & Cash on Delivery orders",
      "Admin dashboard for products, stock & orders",
      "Customer login, Google sign in & order tracking",
    ],
    live: "https://zepticstore.web.app",
    github: "https://github.com/Ahsan1587/ZepticStore",
    image: "/zepticstore.png",
  },
  {
    id: "03",
    name: "Online Pharmacy",
    category: "Pharmacy Management System",
    type: "ASP.NET",
    tags: ["ASP.NET Core", "C#", "SQL Server"],
    color: "orange",
    description:
      "A pharmacy management system built with ASP.NET Core MVC and SQL Server, with an admin panel for managing medicines and categories with complete CRUD functionality.",
    features: [
      "Admin panel with user authentication",
      "Medicine and category management with image upload",
      "Entity Framework Core with SQL Server database",
    ],
    live: "#",
    github: "https://github.com/Ahsan1587/OnlinePharmacy",
    image: "/onlinepharmacy.png",
  },
];

const heroSlides = [
  {
    first: "Turning ideas into",
    second: "digital experiences.",
  },
  {
    first: "Building modern",
    second: "web applications.",
  },
  {
    first: "Creating solutions",
    second: "through clean code.",
  },
];

function Mockup({ p }) {
  if (p.image) {
    return (
      <div className={"mockup " + p.color} style={{ padding: 0 }}>
        <img
          src={p.image}
          alt={p.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    );
  }
  return (
    <div className={"mockup " + p.color}>
      <div className="app-window">
        <div className="app-side">
          <b>{p.id === "01" ? "◈" : p.id === "02" ? "▦" : "⌘"}</b>
          <span />
          <span />
          <span />
          <span />
          <small>●</small>
        </div>

        <div className="app-content">
          <div className="app-top">
            <strong>{p.name}</strong>
            <span>Search anything…　⌘ K</span>
            <i />
          </div>

          {p.id === "02" ? (
            <>
              <div className="app-title">
                Overview <small>This month ↗</small>
              </div>

              <div className="mini-stats">
                {["Revenue", "Orders", "Customers"].map((t, i) => (
                  <div key={t}>
                    <small>{t}</small>
                    <b>{["$24,580", "1,248", "842"][i]}</b>
                    <em>↗ {12 + i}.8%</em>
                  </div>
                ))}
              </div>

              <div className="chart">
                <span>Revenue overview</span>
                <div className="bars">
                  {[30, 43, 37, 58, 48, 70, 60, 83, 72, 93, 81, 100].map(
                    (v, i) => (
                      <i key={i} style={{ height: v + "%" }} />
                    ),
                  )}
                </div>
              </div>

              <div className="app-row">
                Recent orders <span>View all →</span>
              </div>

              <div className="table-lines">
                {[1, 2, 3].map((v) => (
                  <div key={v}>
                    <i /> Order #104{v}
                    <span>Completed</span>
                    <b>$149.00</b>
                  </div>
                ))}
              </div>
            </>
          ) : p.id === "03" ? (
            <>
              <div className="app-title">
                Website redesign <small>＋ New task</small>
              </div>

              <div className="kanban">
                {["To do", "In progress", "Done"].map((t, i) => (
                  <div key={t}>
                    <b>
                      ● {t} <small>3</small>
                    </b>
                    {[1, 2, 3].map((n) => (
                      <section key={n}>
                        <em>
                          {["Design", "Development", "Research"][(n + i) % 3]}
                        </em>
                        <strong>
                          {
                            [
                              "Build component library",
                              "Design landing page",
                              "Review user feedback",
                            ][(n + i) % 3]
                          }
                        </strong>
                        <p>
                          ▱　☰ <span>● ●</span>
                        </p>
                      </section>
                    ))}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="app-title">
                Upcoming Expos <small>View all ↗</small>
              </div>

              <div className="mini-stats">
                {["Total Expos", "Exhibitors", "Attendees"].map((t, i) => (
                  <div key={t}>
                    <small>{t}</small>
                    <b>{["24", "186", "4,520"][i]}</b>
                    <em>↗ {8 + i}.5%</em>
                  </div>
                ))}
              </div>

              <div className="app-row">
                Karachi Auto & EV Expo 2026 <span>Book now →</span>
              </div>

              <div className="table-lines">
                {[
                  "Lahore Property Expo",
                  "Karachi Gaming Expo",
                  "Lahore Solar Expo",
                ].map((v) => (
                  <div key={v}>
                    <i /> {v}
                    <span>Upcoming</span>
                    <b>2026</b>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState("All projects");
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeHero, setActiveHero] = useState(0);

  const email = "muhammadahsa05@gmail.com";

  useEffect(() => {
    const sliderInterval = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => clearInterval(sliderInterval);
  }, []);

  function copy() {
    navigator.clipboard
      .writeText(email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setNotice(email));
  }

  return (
    <div className={light ? "site light" : "site"}>
      <header>
        <a className="logo" href="#home">
          CodeByAhsan<span>®</span>
        </a>

        <nav className={menu ? "open" : ""}>
          {["About", "Projects", "Expertise", "Contact"].map((t) => (
            <a
              key={t}
              href={"#" + t.toLowerCase()}
              onClick={() => setMenu(false)}
            >
              {t}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme"
            aria-label="Toggle color theme"
            onClick={() => setLight(!light)}
          >
            {light ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <a className="talk" href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>

          <button
            className="menu"
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-main">
            <div className="availability">
              <i /> AVAILABLE FOR OPPORTUNITIES
            </div>

            <h1
              className="hero-slider-heading"
              key={activeHero}
              aria-live="polite"
            >
              <span className="hero-slide-first">
                {heroSlides[activeHero].first}
              </span>

              <span className="hero-slide-second">
                {heroSlides[activeHero].second}
              </span>

              <span className="hero-star">✳</span>
            </h1>

            <div className="hero-bottom">
              <p>
                I’m <strong>Muhammad Ahsan</strong>, a MERN stack developer
                crafting
                <br className="desktop" /> thoughtful interfaces and robust web
                applications.
                <br className="desktop" /> From the first pixel to the last API
                endpoint.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a className="button lime" href="#projects">
                  Explore my work <ArrowUpRight size={19} />
                </a>
                <a
                  className="button"
                  style={{
                    border: "1px solid var(--line)",
                    background: "transparent",
                    color: "var(--text)",
                  }}
                  href="/Ahsan-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV <ArrowUpRight size={19} />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-foot">
            <span>
              <i /> BASED IN PAKISTAN · WORKING EVERYWHERE
            </span>
            <a href="#about">
              SCROLL TO EXPLORE <span>↓</span>
            </a>
          </div>
        </section>

        <div className="stack-strip">
          <span>MY STACK, YOUR NEXT BIG THING</span>
          <b>
            <span className="react-icon">⚛︎</span> React
          </b>
          <b>
            <Code2 /> Node.js
          </b>
          <b>
            <Database /> MongoDB
          </b>
          <b>
            <Braces /> Express.js
          </b>
          <b>
            <span className="js-icon">JS</span> JavaScript
          </b>
        </div>

        <section className="about section" id="about">
          <div className="section-label">01 / A LITTLE ABOUT ME</div>

          <div className="about-body">
            <h2>
              A developer’s mind.
              <br />A craftsman’s attention.
            </h2>

            <div>
              <p>
                I build at the intersection of clean design and reliable
                engineering. My focus is simple: create web experiences that
                look great, feel intuitive, and work beautifully.
              </p>

              <p>
                From responsive React frontends to scalable Node.js APIs, I
                enjoy connecting every layer of an application. Thoughtful
                details, readable code, and a great user experience guide every
                build.
              </p>

              <a href="#contact" className="text-link">
                Have something in mind? Let’s build it{" "}
                <ArrowUpRight size={17} />
              </a>
              <div
                style={{
                  display: "flex",
                  gap: "28px",
                  marginTop: "28px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "26px" }}>03+</h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      margin: 0,
                    }}
                  >
                    Full Projects
                  </p>
                </div>
                <div>
                  <h3 style={{ fontSize: "26px" }}>MERN</h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      margin: 0,
                    }}
                  >
                    Main Stack
                  </p>
                </div>
                <div>
                  <h3 style={{ fontSize: "26px" }}>03</h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      margin: 0,
                    }}
                  >
                    User Roles Built
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="principles">
            <div>
              <span>01</span>
              <b>Design with intention</b>
              <p>Interfaces that make every interaction feel natural.</p>
            </div>
            <div>
              <span>02</span>
              <b>Build for the real world</b>
              <p>Responsive, accessible, and built to grow.</p>
            </div>
            <div>
              <span>03</span>
              <b>Care about the details</b>
              <p>Clean code. Clear communication. Thoughtful delivery.</p>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-label">02 / SELECTED WORK</div>

          <div className="section-heading">
            <h2>Ideas. Engineered.</h2>
            <p>
              A few examples of what I love building.
              <br />
              Real projects, built end-to-end.
            </p>
          </div>

          <div className="filters">
            {["All projects", "Full stack", "ASP.NET"].map((f) => (
              <button
                className={filter === f ? "active" : ""}
                key={f}
                onClick={() => setFilter(f)}
              >
                {f}
                {f === "All projects" && <span>03</span>}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {projects
              .filter((p) => filter === "All projects" || p.type === filter)
              .map((p) => (
                <article key={p.id} className={"project project-" + p.id}>
                  <button
                    className="project-visual"
                    onClick={() => setSelected(p)}
                    aria-label={"View " + p.name + " details"}
                  >
                    <Mockup p={p} />
                    <span className="project-open">
                      <ArrowUpRight size={23} />
                    </span>
                  </button>

                  <div className="project-info">
                    <div>
                      <span className="project-num">/{p.id}</span>
                      <h3>{p.name}</h3>
                      <p>{p.category}</p>
                    </div>

                    <button
                      onClick={() => setSelected(p)}
                      aria-label={"Open " + p.name}
                    >
                      <ArrowUpRight />
                    </button>
                  </div>

                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
          </div>
        </section>

        <section className="section expertise" id="expertise">
          <div className="section-label">03 / WHAT I BRING TO THE TABLE</div>

          <div className="expertise-grid">
            <div>
              <h2>
                The full stack.
                <br />
                <span>The finer details.</span>
              </h2>
              <p>
                Modern tools. Strong foundations.
                <br />
                Everything your next web project needs.
              </p>

              <div className="terminal">
                <div>
                  <i />
                  <i />
                  <i />
                  <span>developer.js</span>
                </div>
                <code>
                  <span>const</span> developer = {"{"}
                  <br />
                  mindset: <em>"always learning"</em>,<br />
                  approach: <em>"user first"</em>,<br />
                  coffee: <em>true</em>
                  <br />
                  {"}"};
                </code>
                <small>
                  <i /> Ready to build something great.
                </small>
              </div>
            </div>

            <div className="skill-list">
              {[
                [
                  Code2,
                  "Frontend development",
                  "Responsive interfaces with React, JavaScript, HTML5, CSS3, and Tailwind CSS.",
                  ["React", "JavaScript", "Tailwind CSS"],
                ],
                [
                  Terminal,
                  "Backend & APIs",
                  "Well-structured services, authentication flows, and RESTful APIs.",
                  ["Node.js", "Express.js", "JWT"],
                ],
                [
                  Database,
                  "Database & architecture",
                  "Thoughtful data models and efficient queries for data-driven applications.",
                  ["MongoDB", "Mongoose", "REST APIs"],
                ],
                [
                  Layers,
                  "Tools & workflow",
                  "A practical workflow from version control to testing and deployment.",
                  ["Git & GitHub", "Postman", "Vite"],
                ],
              ].map(([Icon, title, desc, tags]) => (
                <div className="skill" key={title}>
                  <Icon />
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <div className="tags">
                      {tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section journey" id="experience">
          <div className="section-label">04 / HOW I WORK</div>

          <div className="section-heading">
            <h2>From idea to impact.</h2>
            <p>A clear process, with you at every step.</p>
          </div>

          <div className="process">
            {[
              [
                "Discover",
                "Understand your goals, your users, and what success looks like.",
              ],
              [
                "Design",
                "Shape an intuitive experience with a clear visual direction.",
              ],
              [
                "Develop",
                "Bring the idea to life with a thoughtful, maintainable codebase.",
              ],
              [
                "Deliver",
                "Test across screens, refine the details, and prepare for launch.",
              ],
            ].map(([t, d], i) => (
              <div key={t}>
                <span>
                  0{i + 1}
                  <ArrowRight size={17} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div>
            <div className="section-label">05 / LET’S MAKE IT HAPPEN</div>

            <h2>
              Have an idea?
              <br />
              Let’s <span>build it.</span>
              <ArrowUpRight />
            </h2>

            <p>
              Open to freelance projects, collaborations,
              <br />
              and the next great opportunity.
            </p>

            <button className="email" onClick={copy}>
              {email}{" "}
              {copied ? <Check size={20} /> : <ArrowUpRight size={20} />}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);

              window.location.href =
                "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent("Portfolio enquiry from " + d.get("name")) +
                "&body=" +
                encodeURIComponent(
                  "Name: " +
                    d.get("name") +
                    "\nEmail: " +
                    d.get("email") +
                    "\n\n" +
                    d.get("message"),
                );

              setNotice(
                "Your email app will open with your message ready to send.",
              );
            }}
          >
            <div className="form-row">
              <label>
                Your name
                <input
                  name="name"
                  placeholder="Alex Morgan"
                  required
                  maxLength={100}
                />
              </label>

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  placeholder="alex@company.com"
                  required
                />
              </label>
            </div>

            <label>
              What are you working on?
              <textarea
                name="message"
                placeholder="Tell me a little about your project…"
                required
                minLength={10}
                rows={3}
              />
            </label>

            <button className="button lime" type="submit">
              Let’s start a conversation <ArrowUpRight size={18} />
            </button>

            <small>Opens your email app with a prepared draft.</small>
          </form>
        </section>
      </main>

      <footer>
        <a className="logo" href="#home">
          CodeByAhsan<span>®</span>
        </a>
        <span>
          © {new Date().getFullYear()} Muhammad Ahsan. Built with React & a
          little obsession.
        </span>
        <a href="#home">Back to top ↑</a>
      </footer>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              autoFocus
              onClick={() => setSelected(null)}
              aria-label="Close project"
            >
              <X />
            </button>

            <span className="section-label">SELECTED WORK / {selected.id}</span>

            <h2>{selected.name}</h2>
            <Mockup p={selected} />
            <p>{selected.description}</p>

            <ul>
              {selected.features.map((f) => (
                <li key={f}>
                  <Check size={16} />
                  {f}
                </li>
              ))}
            </ul>

            <div className="tags">
              {selected.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "18px",
                flexWrap: "wrap",
              }}
            >
              {selected.live && selected.live !== "#" && (
                <a
                  className="button lime"
                  href={selected.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <ExternalLink size={16} />
                </a>
              )}
              {selected.github && selected.github !== "#" && (
                <a
                  className="button"
                  style={{ border: "1px solid var(--line)" }}
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Code <ExternalLink size={16} />
                </a>
              )}
            </div>

            <a
              className="text-link"
              href="#contact"
              onClick={() => setSelected(null)}
            >
              Discuss a similar project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}

      {notice && (
        <div className="toast" role="status">
          {notice}
          <button aria-label="Dismiss" onClick={() => setNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

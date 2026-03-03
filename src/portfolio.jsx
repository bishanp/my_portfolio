import { useState, useEffect, useRef } from "react";

const roles = ["Designer", "Developer", "Creator", "Builder"];

const projects = [
  {
    id: 1,
    title: "Phantom OS",
    category: "UI/UX Design",
    year: "2025",
    desc: "A minimal operating system interface concept with fluid micro-interactions and dark ambient aesthetics.",
    color: "#c8f542",
  },
  {
    id: 2,
    title: "Tide Analytics",
    category: "Web App",
    year: "2024",
    desc: "Real-time data visualization platform processing millions of events per second with a clean editorial layout.",
    color: "#f5a442",
  },
  {
    id: 3,
    title: "Nocturne",
    category: "Brand Identity",
    year: "2024",
    desc: "Complete brand system for a boutique audio label — wordmark, type hierarchy, and motion language.",
    color: "#a78bfa",
  },
  {
    id: 4,
    title: "Drift",
    category: "Mobile App",
    year: "2023",
    desc: "Ambient travel journaling app with generative backgrounds based on weather and location metadata.",
    color: "#42c4f5",
  },
];

const skills = ["React", "TypeScript", "Figma", "Node.js", "Three.js", "Motion Design", "Tailwind", "PostgreSQL"];

export default function Portfolio() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const move = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const parallaxX = (mousePos.x / window.innerWidth - 0.5) * 20;
  const parallaxY = (mousePos.y / window.innerHeight - 0.5) * 20;

  return (
    <div style={{
      background: "#0a0a0a",
      color: "#e8e2d9",
      minHeight: "100vh",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=JetBrains+Mono:wght@300;400&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .port-body {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .fade-up.show {
          opacity: 1;
          transform: translateY(0);
        }

        .role-text {
          display: inline-block;
          animation: roleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes roleIn {
          from { opacity: 0; transform: translateY(12px) skewY(2deg); }
          to   { opacity: 1; transform: translateY(0) skewY(0deg); }
        }

        .nav-link {
          color: #888;
          text-decoration: none;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #e8e2d9; }

        .project-row {
          border-top: 1px solid #1e1e1e;
          padding: 28px 0;
          display: grid;
          grid-template-columns: 60px 1fr auto;
          gap: 24px;
          align-items: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }
        .project-row:last-child { border-bottom: 1px solid #1e1e1e; }
        .project-row:hover { padding-left: 16px; }

        .skill-pill {
          display: inline-block;
          border: 1px solid #2a2a2a;
          padding: 6px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          border-radius: 100px;
          color: #666;
          transition: all 0.25s;
        }
        .skill-pill:hover {
          border-color: #c8f542;
          color: #c8f542;
          background: rgba(200, 245, 66, 0.05);
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #c8f542;
          color: #0a0a0a;
          padding: 14px 32px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.25s;
          font-weight: 400;
        }
        .cta-btn:hover {
          background: #deff5e;
          gap: 16px;
        }

        .ghost-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: #e8e2d9;
          padding: 14px 32px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border: 1px solid #333;
          cursor: pointer;
          transition: all 0.25s;
        }
        .ghost-btn:hover { border-color: #666; gap: 16px; }

        .noise {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 999;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        .section-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #444;
        }

        .glow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c8f542;
          box-shadow: 0 0 12px #c8f542, 0 0 24px rgba(200,245,66,0.4);
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 8px #c8f542, 0 0 16px rgba(200,245,66,0.3); }
          50% { box-shadow: 0 0 16px #c8f542, 0 0 32px rgba(200,245,66,0.6); }
        }

        .social-link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #444;
          text-decoration: none;
          transition: color 0.2s;
        }
        .social-link:hover { color: #c8f542; }
      `}</style>

      {/* Noise overlay */}
      <div className="noise" />

      {/* Ambient bg blobs */}
      <div style={{
        position: "fixed", top: "-20vh", right: "-10vw",
        width: "60vw", height: "60vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,245,66,0.04) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
        transform: `translate(${parallaxX * 0.5}px, ${parallaxY * 0.5}px)`,
        transition: "transform 0.3s ease",
      }} />
      <div style={{
        position: "fixed", bottom: "-20vh", left: "-10vw",
        width: "50vw", height: "50vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.04) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
        transform: `translate(${-parallaxX * 0.3}px, ${-parallaxY * 0.3}px)`,
        transition: "transform 0.3s ease",
      }} />

      {/* Nav */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "24px 48px",
        background: "linear-gradient(to bottom, rgba(10,10,10,0.9) 0%, transparent 100%)",
        backdropFilter: "blur(2px)",
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="glow-dot" />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", color: "#666" }}>
            ALEX MORGAN
          </span>
        </div>
        <div style={{ display: "flex", gap: 40 }}>
          {["Work", "About", "Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} id="work" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "flex-end", padding: "0 48px 80px",
        position: "relative", zIndex: 1,
      }}>
        <div className={`fade-up ${visible ? "show" : ""}`} style={{ transitionDelay: "0.1s" }}>
          <p className="section-label" style={{ marginBottom: 24 }}>Available for work — 2026</p>
        </div>

        <div className={`fade-up ${visible ? "show" : ""}`} style={{ transitionDelay: "0.25s" }}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(56px, 10vw, 130px)",
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}>
            Digital<br />
            <span style={{ fontStyle: "italic", color: "#888" }}>
              <span key={roleIndex} className="role-text">{roles[roleIndex]}</span>
            </span>
          </h1>
        </div>

        <div className={`fade-up ${visible ? "show" : ""}`} style={{
          transitionDelay: "0.4s",
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          marginTop: 48,
        }}>
          <p style={{
            maxWidth: 380,
            fontSize: 16,
            fontWeight: 300,
            lineHeight: 1.7,
            color: "#888",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
          }}>
            Crafting interfaces that feel inevitable — where form and function arrive at the same answer.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
            {["GitHub", "Dribbble", "LinkedIn", "Twitter"].map(s => (
              <a key={s} href="#" className="social-link">{s}</a>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section style={{ padding: "80px 48px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 48 }}>
          <p className="section-label">Selected Work</p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#333" }}>
            04 PROJECTS
          </p>
        </div>

        {projects.map((p, i) => (
          <div
            key={p.id}
            className="project-row"
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ transitionDelay: `${i * 0.05}s` }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10, color: "#333", letterSpacing: "0.1em",
            }}>
              {String(i + 1).padStart(2, "0")}
            </span>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: hovered === p.id ? 8 : 0, transition: "margin 0.3s" }}>
                <h3 style={{
                  fontSize: "clamp(22px, 3vw, 36px)",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                  color: hovered === p.id ? p.color : "#e8e2d9",
                  transition: "color 0.3s",
                }}>
                  {p.title}
                </h3>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, color: "#444",
                  padding: "3px 10px", border: "1px solid #222",
                  borderRadius: 100,
                }}>
                  {p.category}
                </span>
              </div>
              <p style={{
                fontSize: 14, color: "#555", fontStyle: "italic",
                maxHeight: hovered === p.id ? 40 : 0,
                overflow: "hidden",
                transition: "max-height 0.4s ease",
                lineHeight: 1.5,
              }}>
                {p.desc}
              </p>
            </div>

            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10, color: "#333",
            }}>
              {p.year}
            </span>
          </div>
        ))}
      </section>

      {/* About */}
      <section id="about" style={{ padding: "80px 48px", position: "relative", zIndex: 1 }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80,
          borderTop: "1px solid #1a1a1a", paddingTop: 80,
        }}>
          <div>
            <p className="section-label" style={{ marginBottom: 32 }}>About</p>
            <h2 style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: 32,
            }}>
              Obsessed with the<br />
              <span style={{ fontStyle: "italic", color: "#666" }}>space between</span><br />
              pixels and ideas.
            </h2>
            <p style={{ fontSize: 15, color: "#666", lineHeight: 1.8, fontStyle: "italic", marginBottom: 32 }}>
              Five years crafting digital experiences that sit at the intersection of design systems thinking and expressive front-end engineering. I believe great interfaces disappear — leaving only the clarity of the idea.
            </p>
            <div style={{ display: "flex", gap: 16 }}>
              <a href="#contact" className="cta-btn">
                Let's talk <span>→</span>
              </a>
              <a href="#" className="ghost-btn">
                Resume <span>↗</span>
              </a>
            </div>
          </div>

          <div>
            <p className="section-label" style={{ marginBottom: 32 }}>Toolkit</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {skills.map(s => (
                <span key={s} className="skill-pill">{s}</span>
              ))}
            </div>

            <div style={{ marginTop: 48 }}>
              <p className="section-label" style={{ marginBottom: 24 }}>Recognition</p>
              {[
                { award: "Awwwards — Site of the Day", year: "2025" },
                { award: "CSS Design Awards — UI", year: "2024" },
                { award: "Behance — Featured Creator", year: "2024" },
              ].map(a => (
                <div key={a.award} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "14px 0", borderBottom: "1px solid #151515",
                }}>
                  <span style={{ fontSize: 14, color: "#888", fontStyle: "italic" }}>{a.award}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#333" }}>{a.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{
        padding: "80px 48px 120px",
        position: "relative", zIndex: 1,
        borderTop: "1px solid #1a1a1a",
        textAlign: "center",
      }}>
        <p className="section-label" style={{ marginBottom: 32 }}>Let's Connect</p>
        <h2 style={{
          fontSize: "clamp(40px, 8vw, 96px)",
          fontWeight: 300,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          marginBottom: 40,
        }}>
          Got a project in mind?
        </h2>
        <a href="mailto:hello@alexmorgan.co" style={{
          display: "inline-block",
          fontSize: "clamp(20px, 4vw, 40px)",
          fontWeight: 300,
          fontStyle: "italic",
          color: "#c8f542",
          textDecoration: "none",
          borderBottom: "1px solid rgba(200,245,66,0.3)",
          paddingBottom: 4,
          transition: "border-color 0.2s",
        }}
          onMouseEnter={e => e.target.style.borderColor = "#c8f542"}
          onMouseLeave={e => e.target.style.borderColor = "rgba(200,245,66,0.3)"}
        >
          hello@alexmorgan.co
        </a>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "24px 48px",
        borderTop: "1px solid #141414",
        display: "flex",
        justifyContent: "space-between",
        position: "relative", zIndex: 1,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#333", letterSpacing: "0.1em" }}>
          © 2026 ALEX MORGAN
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#333", letterSpacing: "0.1em" }}>
          DESIGNED & BUILT WITH CARE
        </span>
      </footer>
    </div>
  );
}

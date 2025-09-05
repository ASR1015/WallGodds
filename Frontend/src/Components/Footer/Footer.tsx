import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/Gallery" },
  { label: "Upload", href: "/Upload" },
  { label: "About Us", href: "/About" },
];


export default function Footer() {
  return (
    <footer className="wg-footer" aria-label="Site footer">
      {/* CTA */}
      <section className="wg-cta" aria-labelledby="cta-title">
        <h2
          id="cta-title"
          className="wg-cta__title"
        >
          LET’S WORK TOGETHER
        </h2>
        <div className="wg-cta__actions">
          <a
            className="wg-btn"
            href="https://discord.gg/your-server"
            target="_blank"
            rel="noreferrer"
            aria-label="Join WallGodds Discord"
          >
            Join Discord
          </a>
          <a
            className="wg-btn wg-btn--ghost"
            href="https://github.com/Parnab03/WallGodds"
            target="_blank"
            rel="noreferrer"
            aria-label="Contribute on GitHub"
          >
            Contribute on GitHub
          </a>
        </div>
      </section>

      {/* Main */}
      <section className="wg-main">
        <div className="wg-brand">
          <span className="wg-logo">WallGodds <span className="wg-logo__sub">Community</span></span>
          <p className="wg-tag">Create. Share. Collaborate.</p>
        </div>

        <nav className="wg-nav" aria-label="Footer navigation">
          <ul>
            {NAV.map(i => (
              <li key={i.label}>
                <Link
                  to={i.href}
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Legal */}
      <section className="wg-legal">
        <p>© WallGodds Community 2025. All rights reserved.</p>
      </section>
    </footer>
  );
}
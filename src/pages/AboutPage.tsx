import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { destinationDomain, trackEvent } from '../lib/analytics';

const skills = ['PHP', 'Laravel', 'CodeIgniter', 'MySQL / MariaDB', 'Blade', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'Leaflet', 'Chart.js', 'Docker', 'Git', 'Pest / PHPUnit'];

export function AboutPage() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.main
      className="about-page page-content"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: reducedMotion ? 0 : 0.35 }}
    >
      <PageMeta
        title="About — Fariski"
        description="Fariski builds PHP and Laravel applications around business rules, permissions, and data-heavy workflows."
        path="/about"
      />
      <div className="about-kicker"><p className="eyebrow">About / Fariski</p><span className="eyebrow">Central Java</span></div>
      <header className="about-header">
        <h1>Backend systems<br /><em>for work with rules.</em></h1>
        <p className="about-lede">Software developer <span>·</span> PHP / Laravel</p>
      </header>

      <section className="about-intro">
        <p className="eyebrow">Profile</p>
        <div>
          <p className="about-copy">I build PHP and Laravel applications around business rules, permissions, and data-heavy workflows—from quality-claim and audit systems to a public information platform for Central Java.</p>
          <p className="about-copy secondary-copy">Across solo projects and small teams, I take work from planning through testing and deployment. I use coding agents for implementation, then review the decisions and verify the behavior myself.</p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="experience-heading">
        <div className="section-heading"><p className="eyebrow">Experience</p><h2 id="experience-heading">Work in production</h2></div>
        <div className="experience-list">
          <article className="experience-row"><span className="experience-period">Aug 2024 — Feb 2025</span><div><h3>Software Developer Intern</h3><p>PT Astra Otoparts Nusametal Division · Quality Claim</p><p className="experience-detail">Built Quality Performance and ACK-checksheet; deployed internally for Quality Claim staff and monitoring displays.</p></div><span className="experience-index">01</span></article>
          <article className="experience-row"><span className="experience-period">2024 — 2026</span><div><h3>Project-based Full-stack Developer</h3><p>Government, business, media, and student-organization systems</p><p className="experience-detail">Worked solo and in small teams, from requirements and business logic through deployment.</p></div><span className="experience-index">02</span></article>
        </div>
      </section>

      <section className="about-section about-columns">
        <div className="about-section-block">
          <p className="eyebrow">Education</p>
          <h2>Universitas<br />Amikom Yogyakarta</h2>
          <p>S1 Sistem Informasi <span>·</span> 2021–2025</p>
        </div>
        <div className="about-section-block">
          <p className="eyebrow">Tools and technologies</p>
          <ul className="about-skills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-heading">
        <p className="eyebrow">Open to roles focused on logic, data, and problem solving</p>
        <h2 id="contact-heading">Discuss a role.</h2>
        <a
          className="contact-email"
          href="mailto:fariski.nurrohman@hotmail.com"
          onClick={() => trackEvent('external_link_clicked', { link_type: 'contact', destination_domain: destinationDomain('mailto:fariski.nurrohman@hotmail.com') })}
        >
          fariski.nurrohman@hotmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className="social-links">
          <a href="https://github.com/frskynx" target="_blank" rel="noreferrer" onClick={() => trackEvent('external_link_clicked', { link_type: 'social', destination_domain: destinationDomain('https://github.com/frskynx') })}>GitHub ↗</a>
          <a href="https://www.linkedin.com/in/fariski-nurrohman" target="_blank" rel="noreferrer" onClick={() => trackEvent('external_link_clicked', { link_type: 'social', destination_domain: destinationDomain('https://www.linkedin.com/in/fariski-nurrohman') })}>LinkedIn ↗</a>
        </div>
      </section>
      <footer className="detail-footer"><Link to="/">← Project index</Link><span>Fariski · 2026</span></footer>
    </motion.main>
  );
}

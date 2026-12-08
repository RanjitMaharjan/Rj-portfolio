import Link from "next/link";
import { site } from "../data/site";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function HomePage() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>{site.name}<br /><span>{site.role}</span></h1>
            <p className="lead">{site.intro}</p>
            <div className="button-row">
              <Link className="button button-primary" href="/portfolio">View my work</Link>
              <Link className="button button-secondary" href="/about">More about me</Link>
            </div>
            <div className="social-links">
              {site.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="avatar-placeholder">{site.initials}</div>
            <p className="card-label">CURRENTLY FOCUSED ON</p>
            <h2>Building useful, thoughtful web experiences.</h2>
            <p className="muted">Clean interfaces · Responsive layouts · Accessible experiences</p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LITTLE INTRODUCTION</p>
              <h2>What I do</h2>
            </div>
            <Link className="text-link" href="/about">About me <span aria-hidden="true">→</span></Link>
          </div>
          <p className="section-description">{site.aboutShort}</p>
          <div className="skill-pills">
            {site.skills.slice(0, 6).map((skill) => <span className="pill" key={skill}>{skill}</span>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Featured projects</h2>
            </div>
            <Link className="text-link" href="/portfolio">All projects <span aria-hidden="true">→</span></Link>
          </div>
          <div className="project-grid">
            {featuredProjects.map((project) => <ProjectCard project={project} key={project.id} />)}
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let's create something great.</h2>
            <p className="muted">I'm always happy to connect and discuss ideas.</p>
          </div>
          <a className="button button-primary" href={`mailto:${site.email}`}>Get in touch</a>
        </div>
      </section>
    </>
  );
}

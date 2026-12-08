import { site } from "../../data/site";

export const metadata = {
  title: "Resume | RJ",
  description: "Professional experience, education, and skills.",
};

export default function ResumePage() {
  return (
    <section className="section page-section">
      <div className="container resume-container">
        <div className="resume-top">
          <div>
            <p className="eyebrow">MY EXPERIENCE</p>
            <h1 className="page-title">Resume</h1>
            <p className="section-description">A brief overview of my professional background and skills.</p>
          </div>
          <a className="button button-primary" href="/Ranjit Maharjan Resume.pdf" download>Download PDF ↓</a>
        </div>

        <div className="resume-header">
          <h2>{site.name}</h2>
          <p>{site.role}</p>
          <p className="muted">{site.email} · {site.location}</p>
        </div>

        <div className="content-block">
          <h2>Professional experience</h2>
          {site.experience.map((item) => (
            <article className="resume-item" key={`${item.role}-${item.company}`}>
              <div className="resume-item-heading">
                <h3>{item.role} · {item.company}</h3>
                <span className="timeline-date">{item.period}</span>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="content-block">
          <h2>Education</h2>
          {site.education.map((item) => (
            <article className="resume-item" key={item.title}>
              <h3>{item.title}</h3>
              <p className="muted">{item.institute} · {item.period}</p>
            </article>
          ))}
        </div>

        <div className="content-block">
          <h2>Technical skills</h2>
          <div className="skill-pills">
            {site.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}
          </div>
        </div>
        <p className="small-note">To enable the PDF download, add your own file as <code>public/resume.pdf</code>.</p>
      </div>
    </section>
  );
}

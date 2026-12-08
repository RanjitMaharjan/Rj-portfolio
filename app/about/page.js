import { site } from "../../data/site";

export const metadata = {
  title: "About | RJ",
  description: "Learn more about my background, skills, and experience.",
};

export default function AboutPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1 className="page-title">About me</h1>
        <div className="about-layout">
          <div>
            <h2>A bit about my journey</h2>
            <p className="section-description">{site.about}</p>
            <h2 className="subheading">What I enjoy</h2>
            <p className="muted">Turning ideas into clear, responsive, and easy-to-use websites. I enjoy learning new tools and improving the details that make a website feel polished.</p>
          </div>
          <aside className="info-card">
            <p className="card-label">QUICK DETAILS</p>
            <div className="detail-row"><span>Name</span><strong>{site.name}</strong></div>
            <div className="detail-row"><span>Role</span><strong>{site.role}</strong></div>
            <div className="detail-row"><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
            <div className="detail-row"><span>Phone</span><a href={`tel:${site.phone}`}>{site.phone}</a></div>
            <div className="detail-row"><span>Location</span><strong>{site.location}</strong></div>
          </aside>
        </div>
        

        <div className="content-block">
          <p className="eyebrow">MY TOOLKIT</p>
          <h2>Skills & technologies</h2>
          <div className="skill-pills">
            {site.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}
          </div>
        </div>

        <div className="content-block">
          <p className="eyebrow">MY BACKGROUND</p>
          <h2>Experience</h2>
          <div className="timeline">
            {site.experience.map((item) => (
              <article className="timeline-item" key={`${item.role}-${item.company}`}>
                <span className="timeline-date">{item.period}</span>
                <h3>{item.role}</h3>
                <p className="muted">{item.company}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="content-block">
          <p className="eyebrow">EDUCATION</p>
          <h2>Learning & education</h2>
          {site.education.map((item) => (
            <div className="education-item" key={item.title}>
              <h3>{item.title}</h3>
              <h5>{item.faculty}</h5>
              <p className="muted">{item.institute} </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

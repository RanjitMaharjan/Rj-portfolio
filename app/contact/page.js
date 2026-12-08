import { site } from "../../data/site";

export const metadata = {
  title: "Contact | RJ",
  description: "Learn more about my background, skills, and experience.",
};

export default function AboutPage() {
  return (
    <section className="section page-section">
      <div className="container">
        
        <div className="about-layout">
          <div>
            <p className="eyebrow">Contact ME</p>
            <h1 className="page-title">GET IN</h1>
            <h1 className="page-title">TOUCH</h1>

            <div>
              <div className="detail-row"><a href={`mailto:${site.email}`}>{site.email}</a></div>
            </div>
            
            <div className="social-links">
              {site.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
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

      </div>
    </section>
  );
}

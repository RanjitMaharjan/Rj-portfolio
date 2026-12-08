import { projects } from "../../data/projects";
import ProjectCard from "../../components/ProjectCard";

export const metadata = {
  title: "Portfolio | RJ",
  description: "A selection of projects and work.",
};

export default function PortfolioPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <p className="eyebrow">MY RECENT WORK</p>
        <h1 className="page-title">Portfolio</h1>
        <p className="section-description">A selection of projects I've worked on. Replace these examples with your own work, screenshots, and links.</p>
        <div className="project-grid portfolio-grid">
          {projects.map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
      </div>
    </section>
  );
}

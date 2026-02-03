import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Flight Management System",
    description:
      "A comprehensive flight booking and management system built as my first semester project. Features include flight search, booking management, and user authentication.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
    image: "/placeholder.svg",
    github: "https://github.com/AHMED-TECH-01",
    featured: true,
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with product management, cart functionality, and secure payment integration.",
    technologies: ["MERN Stack", "Stripe", "Redux"],
    image: "/placeholder.svg",
    github: "https://github.com/AHMED-TECH-01",
    featured: false,
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team features, and progress tracking.",
    technologies: ["React.js", "Firebase", "Tailwind CSS"],
    image: "/placeholder.svg",
    github: "https://github.com/AHMED-TECH-01",
    featured: false,
  },
  {
    title: "Portfolio Website",
    description:
      "Modern, responsive portfolio showcasing my skills and projects with smooth animations and clean design.",
    technologies: ["React.js", "TypeScript", "Framer Motion"],
    image: "/placeholder.svg",
    github: "https://github.com/AHMED-TECH-01",
    featured: false,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="heading-section">My Work</span>
          <h2 className="heading-lg mt-4">Featured Projects</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A selection of projects that showcase my skills in full-stack
            development, from concept to deployment.
          </p>
        </div>

        {/* Featured Project */}
        {projects
          .filter((p) => p.featured)
          .map((project) => (
            <div
              key={project.title}
              className="glass-panel-hover p-8 md:p-12 mb-12 group"
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="order-2 lg:order-1">
                  <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                    Featured Project
                  </span>
                  <h3 className="font-display text-3xl font-bold mt-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs bg-secondary text-foreground rounded-full border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-8">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline text-sm"
                    >
                      <Github size={16} className="mr-2" />
                      View Code
                    </a>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl font-display font-bold text-gradient">
                        FMS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div key={project.title} className="glass-panel-hover p-6 group">
                <div className="aspect-video rounded-lg overflow-hidden bg-secondary mb-6 grayscale-hover">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                    <span className="text-3xl font-display font-bold text-muted-foreground group-hover:text-primary transition-colors">
                      {project.title.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                </div>
                <h4 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-secondary text-muted-foreground rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-primary mt-4 hover:underline"
                >
                  View Project <ArrowRight size={14} className="ml-1" />
                </a>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

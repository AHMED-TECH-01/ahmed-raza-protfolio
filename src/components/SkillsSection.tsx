const skills = [
  { name: "React.js", category: "Frontend", level: 90 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "Express.js", category: "Backend", level: 85 },
  { name: "MongoDB", category: "Database", level: 80 },
  { name: "JavaScript", category: "Language", level: 90 },
  { name: "TypeScript", category: "Language", level: 75 },
  { name: "Python", category: "Language", level: 70 },
  { name: "Java (DSA)", category: "Language", level: 80 },
  { name: "C++ (OOP)", category: "Language", level: 75 },
  { name: "Angular", category: "Frontend", level: 65 },
  { name: "Bootstrap", category: "CSS", level: 85 },
  { name: "Tailwind CSS", category: "CSS", level: 90 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-32 relative geometric-bg">
      {/* Gradient Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[128px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="heading-section">My Expertise</span>
          <h2 className="heading-lg mt-4">Technical Skills</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit of technologies I use to build modern, 
            scalable web applications from concept to deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-panel-hover p-6 group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                    {skill.name}
                  </h4>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {skill.category}
                  </span>
                </div>
                <span className="text-2xl font-display font-bold text-gradient">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${skill.level}%`,
                    background: "linear-gradient(90deg, hsl(180 70% 50%), hsl(200 80% 60%))",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-12 glass-panel p-8 text-center">
          <h4 className="font-display font-semibold text-lg mb-4">
            Additional Expertise
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {["Git", "REST APIs", "UI/UX Design", "Responsive Design", "Cloud Computing", "Agile/Scrum"].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm bg-secondary text-foreground rounded-full border border-border hover:border-primary/50 hover:text-primary transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

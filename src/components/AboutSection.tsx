import { GraduationCap, MapPin, Calendar } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="heading-section">Get to Know Me</span>
          <h2 className="heading-lg mt-4">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="glass-panel p-8 md:p-10">
            <h3 className="font-display text-2xl font-semibold mb-6">
              Who I Am
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm Ahmed Raza, a passionate Full Stack Web Developer with a strong 
                foundation in the MERN Stack. Currently pursuing my BSc in Computer 
                Science at NED University of Engineering and Technology, I combine 
                academic excellence with practical development skills.
              </p>
              <p>
                My journey in tech started with a fascination for problem-solving 
                and has evolved into expertise in building scalable, user-centered 
                web applications. I specialize in React.js, Node.js, Express.js, 
                and MongoDB, with additional proficiency in DSA (Java) and OOP (C++).
              </p>
              <p>
                I believe in writing clean, maintainable code and creating intuitive 
                user experiences. Every project I undertake is an opportunity to 
                push boundaries and deliver exceptional results.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold">Education</h3>
            
            <div className="glass-panel-hover p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-semibold text-lg">
                    BSc Computer Science
                  </h4>
                  <p className="text-primary text-sm font-medium">
                    NED University of Engineering and Technology
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      Karachi, Pakistan
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Currently Studying
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel-hover p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-semibold text-lg">
                    Pre-Engineering (Class 11 & 12)
                  </h4>
                  <p className="text-primary text-sm font-medium">
                    Delhi Government College
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      May 2023 - June 2025
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass-panel p-6 text-center">
                <div className="text-3xl font-display font-bold text-gradient">
                  10+
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Technologies
                </p>
              </div>
              <div className="glass-panel p-6 text-center">
                <div className="text-3xl font-display font-bold text-gradient">
                  5+
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

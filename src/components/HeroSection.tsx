import { ArrowDown, Github, Linkedin, Instagram } from "lucide-react";
import profileImage from "@/assets/profile-image.png";
import TypewriterEffect from "./TypewriterEffect";

const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "UI/UX Enthusiast",
  "Problem Solver",
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden geometric-bg"
    >
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-float" style={{ animationDelay: '-3s' }} />

      <div className="container mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="animate-fade-up">
              <span className="heading-section">
                <TypewriterEffect words={roles} />
              </span>
            </div>

            <h1 className="heading-xl mt-4 animate-fade-up-delay-1">
              Hi, I'm{" "}
              <span className="text-gradient">Ahmed Raza</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-xl leading-relaxed animate-fade-up-delay-2">
              A passionate MERN Stack developer focused on building scalable, 
              user-centered web applications. I combine technical expertise with 
              clean design principles to create exceptional digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mt-8 animate-fade-up-delay-3">
              <a href="#projects" className="btn-primary">
                View Portfolio
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-10 animate-fade-up-delay-4">
              <span className="text-sm text-muted-foreground">Follow me:</span>
              <a
                href="https://github.com/AHMED-TECH-01"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-panel-hover rounded-lg text-muted-foreground hover:text-primary"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/ahmed-raza-0049b63a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-panel-hover rounded-lg text-muted-foreground hover:text-primary"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/ahmed_raza_bscs/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-panel-hover rounded-lg text-muted-foreground hover:text-primary"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-up">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-primary/10 rounded-full blur-3xl animate-pulse-glow" />
              
              {/* Glass Frame */}
              <div className="relative glass-panel-hover p-2 rounded-full animate-float">
                {/* Inner Border Glow */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
                
                {/* Image Container */}
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden relative grayscale-hover">
                  <img
                    src={profileImage}
                    alt="Ahmed Raza - Full Stack Developer"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
            <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

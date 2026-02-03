import { Code2, Palette, Server, Smartphone, Cloud, Zap } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "End-to-end web application development using modern technologies. From database design to user interface, I build complete solutions.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating intuitive and visually appealing user interfaces with a focus on user experience and modern design principles.",
  },
  {
    icon: Server,
    title: "API Development",
    description:
      "Building robust RESTful APIs and integrating third-party services to power your applications with reliable backend infrastructure.",
  },
  {
    icon: Smartphone,
    title: "Responsive Applications",
    description:
      "Developing mobile-first, responsive web applications that work flawlessly across all devices and screen sizes.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Deploying and managing applications on cloud platforms, ensuring scalability, security, and optimal performance.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Analyzing and optimizing application performance for faster load times and better user experience.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 relative geometric-bg">
      {/* Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[128px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="heading-section">What I Offer</span>
          <h2 className="heading-lg mt-4">My Services</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive web development services tailored to bring your ideas 
            to life with cutting-edge technology and best practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="glass-panel-hover p-8 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon
                  size={28}
                  className="text-primary"
                />
              </div>
              <h4 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                {service.title}
              </h4>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="glass-panel inline-block p-8 md:p-12">
            <h3 className="font-display text-2xl font-semibold">
              Have a project in mind?
            </h3>
            <p className="text-muted-foreground mt-2">
              Let's work together to bring your ideas to life.
            </p>
            <a href="#contact" className="btn-primary mt-6 inline-flex">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

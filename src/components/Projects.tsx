import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Github, 
  Shield, 
  Terminal, 
  Bug, 
  Lock,
  Network,
  Search
} from "lucide-react";

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Web Application Security Lab",
      description: "A controlled environment for practicing web application penetration testing techniques including OWASP Top 10 vulnerabilities.",
      icon: Shield,
      technologies: ["Python", "Flask", "SQLite", "HTML/CSS"],
      category: "Security Lab",
      status: "In Development",
      features: [
        "SQL Injection Testing Environment",
        "XSS Vulnerability Demonstrations",
        "CSRF Attack Simulations",
        "Authentication Bypass Scenarios"
      ]
    },
    {
      title: "Network Security Scanner",
      description: "A Python-based network scanning tool for educational purposes, focusing on port discovery and service enumeration.",
      icon: Network,
      technologies: ["Python", "Socket Programming", "Threading", "JSON"],
      category: "Network Security",
      status: "Prototype",
      features: [
        "Multi-threaded Port Scanning",
        "Service Version Detection",
        "Custom Scan Configurations",
        "Report Generation"
      ]
    },
    {
      title: "Bug Hunting Methodology Framework",
      description: "A structured approach and documentation for ethical bug hunting, including checklists and reporting templates.",
      icon: Bug,
      technologies: ["Documentation", "Methodology", "Templates"],
      category: "Research",
      status: "Ongoing",
      features: [
        "Systematic Testing Checklists",
        "Vulnerability Report Templates",
        "Attack Vector Documentation",
        "Learning Resource Compilation"
      ]
    },
    {
      title: "Cybersecurity Learning Lab",
      description: "A virtual lab environment for hands-on cybersecurity education, featuring various vulnerable applications and scenarios.",
      icon: Terminal,
      technologies: ["Docker", "Linux", "Vulnerable Apps", "Automation"],
      category: "Education",
      status: "Planning",
      features: [
        "Containerized Vulnerable Applications",
        "Guided Learning Modules",
        "Progress Tracking System",
        "Automated Lab Deployment"
      ]
    }
  ];

  const certificationGoals = [
    {
      name: "CompTIA Security+",
      description: "Foundation-level cybersecurity certification",
      icon: Shield,
      status: "Studying"
    },
    {
      name: "CEH (Certified Ethical Hacker)",
      description: "Ethical hacking and penetration testing",
      icon: Lock,
      status: "Planning"
    },
    {
      name: "OSCP",
      description: "Offensive Security Certified Professional",
      icon: Terminal,
      status: "Future Goal"
    }
  ];

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-background to-terminal-bg"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-gradient-matrix bg-clip-text font-mono">
              root@projects:~$ find . -name "*.project" -type f
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-matrix mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Exploring cybersecurity through hands-on projects and controlled lab environments. 
            All projects are developed for educational purposes in ethical and legal contexts.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="terminal-border bg-terminal-bg/50 backdrop-blur-sm scroll-reveal hover:shadow-cyber transition-all duration-300 group"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-matrix flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                      <project.icon className="w-5 h-5 text-background" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-mono text-matrix">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs font-mono">
                          {project.category}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={`text-xs font-mono ${
                            project.status === 'In Development' ? 'text-matrix' :
                            project.status === 'Prototype' ? 'text-cyber-blue' :
                            project.status === 'Ongoing' ? 'text-warning-orange' :
                            'text-muted-foreground'
                          }`}
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div>
                  <h4 className="text-sm font-mono text-matrix mb-2">Key Features:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-matrix rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary" 
                      className="text-xs font-mono bg-terminal-border/50"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 font-mono text-xs border-matrix text-matrix hover:bg-matrix hover:text-background"
                  >
                    <Search className="w-3 h-3 mr-1" />
                    Details
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="font-mono text-xs border-terminal-border"
                    disabled
                  >
                    <Github className="w-3 h-3 mr-1" />
                    Private
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certification Goals */}
        <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm scroll-reveal">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-matrix" />
              <h3 className="text-lg font-bold font-mono text-matrix">
                Certification Roadmap
              </h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {certificationGoals.map((cert, index) => (
                <div key={index} className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-matrix flex items-center justify-center">
                    <cert.icon className="w-8 h-8 text-background" />
                  </div>
                  <div>
                    <h4 className="font-mono text-matrix font-bold">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {cert.description}
                    </p>
                    <Badge 
                      variant="outline" 
                      className={`text-xs font-mono ${
                        cert.status === 'Studying' ? 'text-matrix' :
                        cert.status === 'Planning' ? 'text-cyber-blue' :
                        'text-muted-foreground'
                      }`}
                    >
                      {cert.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Projects;
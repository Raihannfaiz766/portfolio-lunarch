import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Code, 
  Shield, 
  Terminal, 
  Network, 
  Bug, 
  Lock,
  Search,
  Wifi
} from "lucide-react";

const Skills = () => {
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

  const skillCategories = [
    {
      title: "Programming & Scripting",
      icon: Code,
      skills: [
        { name: "Python", level: 70, description: "Automation & Security Scripts" },
        { name: "Bash/Shell", level: 65, description: "System Administration & Automation" },
        { name: "JavaScript", level: 60, description: "Web Security Testing" },
        { name: "SQL", level: 55, description: "Database Security & Injection Testing" }
      ]
    },
    {
      title: "Web Security",
      icon: Shield,
      skills: [
        { name: "OWASP Top 10", level: 75, description: "Web Application Vulnerabilities" },
        { name: "Penetration Testing", level: 60, description: "Ethical Hacking Basics" },
        { name: "XSS & CSRF", level: 65, description: "Client-side Attack Vectors" },
        { name: "SQL Injection", level: 70, description: "Database Attack Techniques" }
      ]
    },
    {
      title: "Security Tools",
      icon: Terminal,
      skills: [
        { name: "Burp Suite", level: 70, description: "Web Application Security Testing" },
        { name: "Nmap", level: 75, description: "Network Discovery & Port Scanning" },
        { name: "Wireshark", level: 65, description: "Network Protocol Analysis" },
        { name: "Metasploit", level: 50, description: "Penetration Testing Framework" }
      ]
    },
    {
      title: "Operating Systems & Networking",
      icon: Network,
      skills: [
        { name: "Linux", level: 80, description: "Command Line & System Administration" },
        { name: "TCP/IP", level: 70, description: "Network Protocol Fundamentals" },
        { name: "Windows", level: 60, description: "System Security & Administration" },
        { name: "Networking", level: 65, description: "Network Security Concepts" }
      ]
    }
  ];

  const specializations = [
    { name: "Bug Hunting", icon: Bug, color: "text-destructive" },
    { name: "Ethical Hacking", icon: Lock, color: "text-matrix" },
    { name: "Vulnerability Assessment", icon: Search, color: "text-cyber-blue" },
    { name: "Network Security", icon: Wifi, color: "text-warning-orange" }
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-terminal-bg to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-gradient-matrix bg-clip-text font-mono">
              root@skills:~$ ls -la /capabilities
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-matrix mx-auto rounded-full"></div>
        </div>

        {/* Specializations */}
        <div className="mb-16 scroll-reveal">
          <h3 className="text-xl font-bold mb-6 text-center text-matrix font-mono">
            Core Specializations
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {specializations.map((spec, index) => (
              <Badge 
                key={index}
                variant="outline" 
                className="terminal-border bg-terminal-bg/50 backdrop-blur-sm p-3 hover:shadow-glow transition-all duration-300"
              >
                <spec.icon className={`w-4 h-4 mr-2 ${spec.color}`} />
                <span className="font-mono">{spec.name}</span>
              </Badge>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex}
              className="terminal-border bg-terminal-bg/50 backdrop-blur-sm scroll-reveal hover:shadow-cyber transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <category.icon className="w-6 h-6 text-matrix" />
                  <h3 className="text-lg font-bold font-mono text-matrix">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-sm text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <Progress 
                        value={skill.level} 
                        className="h-2 bg-terminal-border"
                      />
                      
                      <p className="text-xs text-muted-foreground">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Path */}
        <Card className="mt-12 terminal-border bg-terminal-bg/50 backdrop-blur-sm scroll-reveal">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Terminal className="w-6 h-6 text-matrix" />
              <h3 className="text-lg font-bold font-mono text-matrix">
                Current Learning Path
              </h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-matrix flex items-center justify-center">
                  <Shield className="w-8 h-8 text-background" />
                </div>
                <h4 className="font-mono text-matrix mb-2">Advanced Penetration Testing</h4>
                <p className="text-sm text-muted-foreground">
                  Deepening knowledge in ethical hacking methodologies and advanced attack vectors.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-matrix flex items-center justify-center">
                  <Bug className="w-8 h-8 text-background" />
                </div>
                <h4 className="font-mono text-matrix mb-2">Bug Bounty Programs</h4>
                <p className="text-sm text-muted-foreground">
                  Participating in responsible disclosure programs to improve web application security.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-matrix flex items-center justify-center">
                  <Lock className="w-8 h-8 text-background" />
                </div>
                <h4 className="font-mono text-matrix mb-2">Security Certifications</h4>
                <p className="text-sm text-muted-foreground">
                  Working towards industry-recognized cybersecurity certifications and credentials.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;
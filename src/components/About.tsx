import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, GraduationCap, Code, Shield, Terminal } from "lucide-react";

const About = () => {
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

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-background to-terminal-bg"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-gradient-matrix bg-clip-text font-mono">
              root@about:~$ cat profile.txt
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-matrix mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Info */}
          <div className="space-y-6 scroll-reveal">
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4 font-mono text-sm">
                  <div className="border-b border-terminal-border pb-2">
                    <div className="flex items-center gap-2 text-matrix">
                      <Code className="w-4 h-4" />
                      <span>Personal Information</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-matrix min-w-[80px]">Name:</span>
                      <span className="text-foreground">M. Raihan Faiz Fadlillah</span>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <span className="text-matrix min-w-[80px]">Alias:</span>
                      <span className="text-foreground">Lunarch</span>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-matrix mt-0.5" />
                      <div>
                        <span className="text-matrix mr-2">Location:</span>
                        <span className="text-foreground">Kuala Tungkal, Jambi, Indonesia</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-matrix mt-0.5" />
                      <div>
                        <span className="text-matrix mr-2">Education:</span>
                        <span className="text-foreground">Universitas Ibnu Sina</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-matrix mt-0.5" />
                      <div>
                        <span className="text-matrix mr-2">Focus:</span>
                        <span className="text-foreground">Cybersecurity & Ethical Hacking</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mission Statement */}
          <div className="space-y-6 scroll-reveal">
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-matrix mb-4">
                    <Terminal className="w-5 h-5" />
                    <h3 className="text-lg font-bold font-mono">Mission Statement</h3>
                  </div>
                  
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Hi, I'm <span className="text-matrix font-mono">M. Raihan Faiz Fadlillah</span>, 
                      known in the digital realm as <span className="text-matrix font-mono">Lunarch</span>. 
                      Currently studying at Universitas Ibnu Sina Batam, I'm passionate about 
                      cybersecurity and the intricate world of ethical hacking.
                    </p>
                    
                    <p>
                      My journey involves exploring the digital shadows, understanding vulnerabilities, 
                      and learning the art of penetration testing. I believe in using technology 
                      responsibly to strengthen digital defenses and protect against cyber threats.
                    </p>
                    
                    <p className="text-matrix font-mono text-sm">
                      "Security is not a product, but a process." - Bruce Schneier
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Current Status */}
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-matrix mb-4">
                  <div className="w-2 h-2 bg-matrix rounded-full animate-pulse"></div>
                  <h3 className="text-lg font-bold font-mono">Current Status</h3>
                </div>
                
                <div className="space-y-2 text-sm font-mono">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Learning:</span>
                    <span className="text-matrix">Penetration Testing</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Exploring:</span>
                    <span className="text-matrix">Bug Bounty Programs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Studying:</span>
                    <span className="text-matrix">OWASP Top 10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="text-matrix">Active & Learning</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
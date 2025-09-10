import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/text-area";
import { Badge } from "@/components/ui/badge";
import emailjs from "emailjs-com";
import { 
  Mail, 
  MapPin, 
  Send, 
  Terminal, 
  Github,
  Linkedin,
  Globe,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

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

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  emailjs.send(
    "service_2usja6l",
    "template_dqps4ti",
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
    "G7Z4R1y745dQh7Qer"
  )
  .then(() => {
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  })
  .catch((error) => {
    toast({
      title: "Error Sending Message",
      description: "Something went wrong. Please try again later.",
      variant: "destructive",
    });
    console.error("EmailJS Error:", error);
  });
};



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "raihanfaizfadlillah766@gmail.com",
      link: "mailto:raihanfaizfadlillah766@gmail.com"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Kuala Tungkal, Jambi, Indonesia",
      link: null
    },
    {
      icon: Shield,
      label: "Security Focus",
      value: "Ethical Hacking & Bug Bounty",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      url: "#",
      color: "hover:text-foreground"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      url: "#",
      color: "hover:text-cyber-blue"
    },
    {
      icon: Globe,
      name: "Portfolio",
      url: "#",
      color: "hover:text-matrix"
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-terminal-bg to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-gradient-matrix bg-clip-text font-mono">
              root@contact:~$ ./establish_connection.sh
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-matrix mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Ready to collaborate on cybersecurity projects or discuss ethical hacking? 
            Let's connect and explore the digital realm together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 scroll-reveal">
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-6 h-6 text-matrix" />
                  <h3 className="text-lg font-bold font-mono text-matrix">
                    Connection Details
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-matrix flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-background" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-mono text-matrix text-sm font-bold">
                          {info.label}
                        </h4>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="text-foreground hover:text-matrix transition-colors duration-200 font-mono text-sm"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground font-mono text-sm">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Lings */}
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-6 h-6 text-matrix" />
                  <h3 className="text-lg font-bold font-mono text-matrix">
                    Social Networks
                  </h3>
                </div>
                
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`flex items-center gap-2 p-3 rounded-lg terminal-border bg-terminal-bg/50 hover:shadow-glow transition-all duration-300 ${social.color} group`}
                    >
                      <social.icon className="w-5 h-5" />
                      <span className="font-mono text-sm">{social.name}</span>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-matrix rounded-full animate-pulse"></div>
                  <h3 className="text-lg font-bold font-mono text-matrix">
                    Current Status
                  </h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground font-mono text-sm">
                      Availability:
                    </span>
                    <Badge className="bg-matrix text-background font-mono">
                      Open for Collaboration
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground font-mono text-sm">
                      Response Time:
                    </span>
                    <Badge variant="outline" className="font-mono">
                      Within 24 hours
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground font-mono text-sm">
                      Focus Areas:
                    </span>
                    <Badge variant="outline" className="font-mono">
                      Security Research
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="scroll-reveal">
            <Card className="terminal-border bg-terminal-bg/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Send className="w-6 h-6 text-matrix" />
                  <h3 className="text-lg font-bold font-mono text-matrix">
                    Send Message
                  </h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-mono text-matrix">
                        Name *
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        required
                        className="terminal-border bg-terminal-bg/50 font-mono placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-mono text-matrix">
                        Email *
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@domain.com"
                        required
                        className="terminal-border bg-terminal-bg/50 font-mono placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-matrix">
                      Subject *
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What would you like to discuss?"
                      required
                      className="terminal-border bg-terminal-bg/50 font-mono placeholder:text-muted-foreground/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-matrix">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share your thoughts, questions, or collaboration ideas..."
                      required
                      rows={6}
                      className="terminal-border bg-terminal-bg/50 font-mono placeholder:text-muted-foreground/50 resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-matrix hover:shadow-glow font-mono"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
                
                <div className="mt-6 p-4 terminal-border rounded-lg bg-terminal-bg/30">
                  <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                    <span className="text-matrix">Note:</span> All communications are handled 
                    with strict confidentiality. For security-related discussions, please use 
                    appropriate encryption methods.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Terminal, Shield, Bug } from "lucide-react";
import heroImage from "@/assests/azusa.jpg";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "Exploring the digital shadows";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    // Cursor blinking
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(timer);
      clearInterval(cursorTimer);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-cyber">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
      
      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-matrix opacity-20 text-sm font-mono animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            {Math.random().toString(36).substring(2, 15)}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center space-y-8 px-4 max-w-4xl mx-auto">
        {/* Terminal Window */}
        <div className="terminal-border rounded-lg p-6 max-w-2xl mx-auto backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-terminal-border pb-2">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <div className="w-3 h-3 rounded-full bg-warning-orange"></div>
            <div className="w-3 h-3 rounded-full bg-matrix"></div>
            <span className="text-muted-foreground text-sm ml-2 font-mono">root@lunarch:~$</span>
          </div>
          
          <div className="text-left space-y-2 font-mono text-sm">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-matrix" />
              <span className="text-matrix">whoami</span>
            </div>
            <div className="text-foreground">M. Raihan Faiz Fadlillah</div>
            
            <div className="flex items-center gap-2 mt-4">
              <Terminal className="w-4 h-4 text-matrix" />
              <span className="text-matrix">alias</span>
            </div>
            <div className="text-foreground">Lunarch</div>
            
            <div className="flex items-center gap-2 mt-4">
              <Terminal className="w-4 h-4 text-matrix" />
              <span className="text-matrix">cat /etc/motd</span>
            </div>
            <div className="text-foreground">
              {displayedText}
              <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} text-matrix`}>|</span>
            </div>
          </div>
        </div>

        {/* Main Title */}
        <div className="space-y-4">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold glitch animate-fade-in"
            data-text="LUNARCH"
          >
            <span className="text-transparent bg-gradient-matrix bg-clip-text">
              LUNARCH
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground animate-slide-up">
            Reverse Enggineering & Exploit Development
          </p>
          
          <p className="text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Learning the art of hacking ethically
          </p>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center gap-2 terminal-border rounded-full px-4 py-2">
            <Shield className="w-4 h-4 text-matrix" />
            <span className="text-sm font-mono">Forensics</span>
          </div>
          <div className="flex items-center gap-2 terminal-border rounded-full px-4 py-2">
            <Bug className="w-4 h-4 text-destructive" />
            <span className="text-sm font-mono">Bug Hunter</span>
          </div>
          <div className="flex items-center gap-2 terminal-border rounded-full px-4 py-2">
            <Terminal className="w-4 h-4 text-cyber-blue" />
            <span className="text-sm font-mono">Ethical Hacker</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.6s" }}>
          <Button 
            size="lg" 
            className="bg-gradient-matrix hover:shadow-glow font-mono"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Terminal className="w-4 h-4 mr-2" />
            View Portfolio
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-matrix text-matrix hover:bg-matrix hover:text-background font-mono"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Shield className="w-4 h-4 mr-2" />
            Contact Me
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-matrix" />
      </div>
    </section>
  );
};

export default Hero;
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-16 h-16 border border-primary/20 rounded-lg animate-float" />
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-tech-cyan/10 rounded-full animate-float-delayed" />
        <div className="absolute top-1/2 left-1/4 w-12 h-12 border border-secondary/30 rounded-full animate-float-delayed-2" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main Footer Content */}
          <Card className="floating-card bg-card/80 backdrop-blur-sm border-border/50 p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">Get In Touch</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>Ready to collaborate on your next project?</p>
                  <p>Let's build something amazing together.</p>
                </div>
                <Button className="glow">
                  <Mail className="mr-2 h-4 w-4" />
                  Start a Conversation
                </Button>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-secondary">Quick Links</h3>
                <div className="space-y-2">
                  <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors">
                    About Me
                  </a>
                  <a href="#tools" className="block text-muted-foreground hover:text-primary transition-colors">
                    Tools & Tech
                  </a>
                  <a href="#experience" className="block text-muted-foreground hover:text-primary transition-colors">
                    Experience
                  </a>
                  <a href="#certifications" className="block text-muted-foreground hover:text-primary transition-colors">
                    Certifications
                  </a>
                </div>
              </div>

              {/* Social & Professional */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-accent">Connect</h3>
                <div className="space-y-4">
                  <div className="flex space-x-4">
                    <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                      <Github className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                      <Linkedin className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                      <Mail className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>alex.rodriguez@devops.pro</p>
                    <p>San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {currentYear} Alex Rodriguez. Built with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>and cutting-edge tech.</span>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={scrollToTop}
              className="hover:text-primary hover:glow rounded-full"
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </div>

          {/* Background Tech Pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-50" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
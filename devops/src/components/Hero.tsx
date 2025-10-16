import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          transform: 'translateZ(-10px) scale(1.1)',
        }}
      />
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-primary rounded-lg animate-float opacity-30" />
        <div className="absolute top-40 right-20 w-16 h-16 border border-secondary rounded-full animate-float-delayed opacity-40" />
        <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-tech-cyan/20 rounded-lg animate-float-delayed-2" />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 border border-accent rounded-lg animate-float opacity-20" />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content Card */}
          <Card className="floating-card bg-card/80 backdrop-blur-sm border-border/50 p-8 md:p-12">
            <div className="space-y-6">
              {/* Greeting */}
              <div className="space-y-2">
                <p className="text-tech-cyan text-lg font-medium">Hello, I'm</p>
                <h1 className="text-4xl md:text-6xl font-bold text-gradient">
                  Alex Rodriguez
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
                  DevOps Engineer
                </h2>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Passionate about automating infrastructure, optimizing CI/CD pipelines, 
                and building scalable cloud solutions. I bridge the gap between development 
                and operations with cutting-edge tools and practices.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button size="lg" className="glow">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Me
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-6 pt-4">
                <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                  <Github className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                  <Linkedin className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary hover:glow rounded-full">
                  <Mail className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Floating Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="floating-card bg-card/60 backdrop-blur-sm border-border/30 p-6 animate-float">
              <div className="text-center">
                <div className="text-3xl font-bold text-tech-blue">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </Card>
            <Card className="floating-card bg-card/60 backdrop-blur-sm border-border/30 p-6 animate-float-delayed">
              <div className="text-center">
                <div className="text-3xl font-bold text-tech-green">50+</div>
                <div className="text-sm text-muted-foreground">Projects Deployed</div>
              </div>
            </Card>
            <Card className="floating-card bg-card/60 backdrop-blur-sm border-border/30 p-6 animate-float-delayed-2">
              <div className="text-center">
                <div className="text-3xl font-bold text-tech-purple">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime Achieved</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
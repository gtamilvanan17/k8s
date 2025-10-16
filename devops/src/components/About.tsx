import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Server, Cloud, Shield } from "lucide-react";

const About = () => {
  const skills = [
    "Docker", "Kubernetes", "AWS", "Azure", "Jenkins", "GitLab CI", 
    "Terraform", "Ansible", "Prometheus", "Grafana", "ELK Stack", "Python"
  ];

  const strengths = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Automation Expert",
      description: "Streamlining processes with Infrastructure as Code and CI/CD pipelines"
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "Infrastructure Design",
      description: "Building scalable, resilient systems that grow with your business"
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Architecture",
      description: "Multi-cloud expertise across AWS, Azure, and Google Cloud Platform"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Security Focus",
      description: "Implementing DevSecOps practices and compliance frameworks"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 border border-secondary/20 rounded-full animate-float" />
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-tech-purple/10 rounded-lg animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transforming ideas into scalable solutions through the power of automation and cloud technologies
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <Card className="floating-card bg-card/80 backdrop-blur-sm border-border/50 p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">My Journey</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    With over 5 years in the DevOps space, I've had the privilege of working with 
                    cutting-edge technologies and helping organizations transform their development 
                    and deployment processes.
                  </p>
                  <p>
                    My passion lies in creating seamless, automated workflows that enable teams to 
                    focus on innovation rather than infrastructure management. I believe in the power 
                    of collaboration, continuous learning, and building systems that are not just 
                    functional, but resilient and secure.
                  </p>
                  <p>
                    From migrating legacy systems to cloud-native architectures to implementing 
                    zero-downtime deployment strategies, I thrive on solving complex challenges 
                    with elegant, scalable solutions.
                  </p>
                </div>
              </Card>

              {/* Skills */}
              <Card className="floating-card bg-card/80 backdrop-blur-sm border-border/50 p-6">
                <h4 className="text-xl font-semibold mb-4 text-secondary">Core Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>

            {/* Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {strengths.map((strength, index) => (
                <Card 
                  key={strength.title}
                  className={`floating-card bg-card/80 backdrop-blur-sm border-border/50 p-6 text-center ${
                    index % 2 === 0 ? 'animate-float' : 'animate-float-delayed'
                  }`}
                >
                  <div className="text-primary mb-4 flex justify-center">
                    {strength.icon}
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{strength.title}</h4>
                  <p className="text-sm text-muted-foreground">{strength.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
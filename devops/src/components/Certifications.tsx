import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, ExternalLink, Calendar } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "AWS Certified DevOps Engineer - Professional",
      issuer: "Amazon Web Services",
      date: "2023",
      level: "Professional",
      description: "Advanced certification covering continuous delivery, automation, monitoring, and security on AWS.",
      skills: ["AWS", "CI/CD", "Infrastructure as Code", "Monitoring", "Security"],
      color: "tech-blue"
    },
    {
      title: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2023",
      level: "Professional",
      description: "Hands-on certification demonstrating skills in Kubernetes cluster administration and troubleshooting.",
      skills: ["Kubernetes", "Container Orchestration", "Cluster Management", "Troubleshooting"],
      color: "tech-purple"
    },
    {
      title: "Azure DevOps Engineer Expert",
      issuer: "Microsoft",
      date: "2022",
      level: "Expert",
      description: "Expert-level certification in Azure DevOps practices, including CI/CD, monitoring, and collaboration.",
      skills: ["Azure", "Azure DevOps", "CI/CD", "Agile", "Monitoring"],
      color: "tech-cyan"
    },
    {
      title: "HashiCorp Certified: Terraform Associate",
      issuer: "HashiCorp",
      date: "2022",
      level: "Associate",
      description: "Certification in Infrastructure as Code practices using Terraform for cloud resource management.",
      skills: ["Terraform", "Infrastructure as Code", "Cloud Automation", "Version Control"],
      color: "tech-green"
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker Inc.",
      date: "2021",
      level: "Associate",
      description: "Certification covering containerization, image management, networking, and orchestration with Docker.",
      skills: ["Docker", "Containerization", "Orchestration", "Networking", "Security"],
      color: "primary"
    },
    {
      title: "Jenkins Certified Engineer",
      issuer: "CloudBees",
      date: "2021",
      level: "Professional",
      description: "Professional certification in Jenkins administration, pipeline creation, and CI/CD best practices.",
      skills: ["Jenkins", "CI/CD", "Pipeline as Code", "Automation", "Integration"],
      color: "secondary"
    }
  ];

  const upcomingCerts = [
    "AWS Certified Security - Specialty",
    "Certified Kubernetes Security Specialist (CKS)",
    "Google Cloud Professional DevOps Engineer"
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 left-12 w-20 h-20 border border-accent/30 rounded-full animate-float" />
        <div className="absolute bottom-32 right-16 w-16 h-16 bg-tech-purple/10 rounded-lg animate-float-delayed" />
        <div className="absolute top-1/2 right-1/4 w-12 h-12 border border-tech-cyan/40 rounded-lg animate-float-delayed-2" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Certifications & Credentials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry-recognized certifications validating expertise in modern DevOps practices and cloud technologies
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {certifications.map((cert, index) => (
              <Card 
                key={cert.title}
                className={`floating-card bg-card/80 backdrop-blur-sm border-border/50 p-6 h-full ${
                  index % 3 === 0 ? 'animate-float' : 
                  index % 3 === 1 ? 'animate-float-delayed' : 'animate-float-delayed-2'
                }`}
              >
                <div className="space-y-4 h-full flex flex-col">
                  {/* Header */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <Award 
                        className="w-8 h-8 flex-shrink-0 mt-1"
                        style={{ color: `hsl(var(--${cert.color}))` }}
                      />
                      <Badge 
                        variant="outline" 
                        className="text-xs"
                        style={{ 
                          borderColor: `hsl(var(--${cert.color}))`,
                          color: `hsl(var(--${cert.color}))`
                        }}
                      >
                        {cert.level}
                      </Badge>
                    </div>
                    
                    <h3 className="text-lg font-bold leading-tight">{cert.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground">{cert.issuer}</p>
                    
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground flex-grow">{cert.description}</p>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-accent">Key Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill) => (
                        <Badge 
                          key={skill}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Verify Button */}
                  <div className="pt-2">
                    <button className="flex items-center gap-2 text-xs text-primary hover:text-primary/80 transition-colors">
                      <ExternalLink className="w-3 h-3" />
                      Verify Credential
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Upcoming Certifications */}
          <Card className="floating-card bg-card/60 backdrop-blur-sm border-border/30 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-secondary">Upcoming Certifications</h3>
            <p className="text-muted-foreground mb-6">
              Continuously expanding expertise with these planned certifications for 2024
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {upcomingCerts.map((cert) => (
                <Badge 
                  key={cert}
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  {cert}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
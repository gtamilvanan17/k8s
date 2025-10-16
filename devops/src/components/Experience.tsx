import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, TrendingUp } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Senior DevOps Engineer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Leading infrastructure automation and cloud migration initiatives for a fintech startup serving 1M+ users.",
      achievements: [
        "Reduced deployment time by 85% through CI/CD pipeline optimization",
        "Migrated legacy monolith to microservices architecture on Kubernetes",
        "Implemented Infrastructure as Code reducing provisioning time from days to minutes",
        "Achieved 99.9% uptime through comprehensive monitoring and alerting"
      ],
      technologies: ["AWS", "Kubernetes", "Terraform", "Jenkins", "Docker", "Prometheus"]
    },
    {
      title: "DevOps Engineer",
      company: "CloudScale Inc.",
      location: "Austin, TX",
      period: "2020 - 2022",
      description: "Designed and implemented scalable cloud infrastructure for e-commerce platforms handling millions of transactions.",
      achievements: [
        "Built multi-region AWS infrastructure supporting 10x traffic growth",
        "Automated security scanning and compliance reporting",
        "Reduced infrastructure costs by 40% through resource optimization",
        "Led disaster recovery strategy implementation"
      ],
      technologies: ["AWS", "Azure", "Ansible", "GitLab CI", "ELK Stack", "Python"]
    },
    {
      title: "Systems Administrator",
      company: "DataFlow Systems",
      location: "Denver, CO", 
      period: "2019 - 2020",
      description: "Managed hybrid cloud environments and implemented automation solutions for improved operational efficiency.",
      achievements: [
        "Automated server provisioning reducing manual effort by 70%",
        "Implemented centralized logging and monitoring systems",
        "Migrated on-premise workloads to cloud infrastructure",
        "Established backup and recovery procedures"
      ],
      technologies: ["VMware", "Linux", "PowerShell", "Nagios", "Docker", "Bash"]
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 right-20 w-24 h-24 border border-accent/20 rounded-lg animate-float" />
        <div className="absolute bottom-20 left-16 w-18 h-18 bg-tech-blue/10 rounded-full animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Professional Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A track record of delivering scalable infrastructure solutions and driving operational excellence
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent transform md:-translate-x-px" />

            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={exp.company}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:space-x-8`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-2 glow z-10" />

                  {/* Experience Card */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} ml-12 md:ml-0`}>
                    <Card className={`floating-card bg-card/80 backdrop-blur-sm border-border/50 p-6 ${
                      index % 2 === 0 ? 'animate-float' : 'animate-float-delayed'
                    }`}>
                      <div className="space-y-4">
                        {/* Header */}
                        <div>
                          <h3 className="text-xl font-bold text-primary">{exp.title}</h3>
                          <h4 className="text-lg font-semibold text-secondary">{exp.company}</h4>
                          
                          <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground">{exp.description}</p>

                        {/* Achievements */}
                        <div>
                          <h5 className="font-semibold mb-2 flex items-center gap-2 text-accent">
                            <TrendingUp className="w-4 h-4" />
                            Key Achievements
                          </h5>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-primary mt-1.5">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h5 className="font-semibold mb-2 text-tech-cyan">Technologies Used</h5>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <Badge 
                                key={tech}
                                variant="outline"
                                className="text-xs border-border/50 hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
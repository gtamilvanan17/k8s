import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Tools = () => {
  const toolCategories = [
    {
      category: "Containerization & Orchestration",
      color: "tech-blue",
      tools: ["Docker", "Kubernetes", "Docker Swarm", "Podman", "containerd", "Helm"]
    },
    {
      category: "Cloud Platforms",
      color: "tech-purple", 
      tools: ["AWS", "Azure", "Google Cloud", "DigitalOcean", "Alibaba Cloud", "IBM Cloud"]
    },
    {
      category: "CI/CD & Automation",
      color: "tech-green",
      tools: ["Jenkins", "GitLab CI", "GitHub Actions", "Azure DevOps", "TeamCity", "Bamboo"]
    },
    {
      category: "Infrastructure as Code",
      color: "tech-cyan",
      tools: ["Terraform", "CloudFormation", "Pulumi", "Ansible", "Chef", "Puppet"]
    },
    {
      category: "Monitoring & Observability",
      color: "primary",
      tools: ["Prometheus", "Grafana", "ELK Stack", "Datadog", "New Relic", "Splunk"]
    },
    {
      category: "Version Control & Collaboration",
      color: "secondary",
      tools: ["Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Confluence"]
    },
    {
      category: "Security & Compliance",
      color: "accent",
      tools: ["Vault", "SonarQube", "Snyk", "Aqua Security", "Twistlock", "OWASP ZAP"]
    },
    {
      category: "Programming & Scripting",
      color: "tech-blue",
      tools: ["Python", "Bash", "PowerShell", "Go", "JavaScript", "YAML"]
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-16 h-16 border border-tech-cyan/30 rounded-lg animate-float opacity-60" />
        <div className="absolute bottom-40 right-10 w-20 h-20 bg-tech-purple/10 rounded-full animate-float-delayed" />
        <div className="absolute top-1/2 left-10 w-12 h-12 border border-tech-green/40 rounded-full animate-float-delayed-2" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Tools & Technologies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for modern DevOps practices and cloud-native development
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {toolCategories.map((category, index) => (
              <Card 
                key={category.category}
                className={`floating-card bg-card/80 backdrop-blur-sm border-border/50 p-6 ${
                  index % 3 === 0 ? 'animate-float' : 
                  index % 3 === 1 ? 'animate-float-delayed' : 'animate-float-delayed-2'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div 
                      className={`w-3 h-3 rounded-full`}
                      style={{ 
                        backgroundColor: `hsl(var(--${category.color}))`,
                        boxShadow: `0 0 10px hsl(var(--${category.color}) / 0.5)`
                      }}
                    />
                    <h3 className="text-xl font-semibold">{category.category}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.tools.map((tool) => (
                      <Badge 
                        key={tool}
                        variant="outline"
                        className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default border-border/50"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <Card className="floating-card bg-card/60 backdrop-blur-sm border-border/30 p-8 mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4 text-primary">Continuous Learning</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              The DevOps landscape evolves rapidly, and I'm committed to staying current with emerging 
              technologies and best practices. I regularly explore new tools, contribute to open-source 
              projects, and participate in the DevOps community to ensure I'm delivering cutting-edge solutions.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Tools;
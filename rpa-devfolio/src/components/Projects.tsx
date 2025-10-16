
import { ExternalLink, Github, TrendingUp, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Projects = () => {
  const projects = [
    {
      title: "Invoice Processing Automation",
      description: "Automated end-to-end invoice processing for a Fortune 500 company, reducing processing time from 45 minutes to 3 minutes per invoice.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["UiPath", "OCR", "SQL Server", "C#"],
      metrics: {
        efficiency: "93% faster processing",
        volume: "10,000+ invoices/month",
        savings: "$500K annually"
      },
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      title: "HR Onboarding Bot",
      description: "Streamlined employee onboarding process across multiple systems including Active Directory, payroll, and equipment provisioning.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Blue Prism", "Active Directory", "SAP", "Power BI"],
      metrics: {
        efficiency: "85% time reduction",
        volume: "500+ employees/year",
        savings: "$200K annually"
      },
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      title: "Financial Reconciliation System",
      description: "Automated daily financial reconciliation across multiple banking systems with exception handling and reporting capabilities.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Automation Anywhere", "Python", "Excel", "Oracle"],
      metrics: {
        efficiency: "99.8% accuracy",
        volume: "50,000+ transactions/day",
        savings: "$300K annually"
      },
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      title: "Customer Service Automation",
      description: "Intelligent customer query processing system with natural language understanding and automated response generation.",
      image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Microsoft Power Automate", "AI Builder", "SharePoint", "Teams"],
      metrics: {
        efficiency: "70% query auto-resolution",
        volume: "5,000+ queries/week",
        savings: "$150K annually"
      },
      githubUrl: "#",
      demoUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world automation solutions that delivered measurable business impact 
            and transformed operational efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={project.title} className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white">
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </CardTitle>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Metrics</h4>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm text-gray-600">{project.metrics.efficiency}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm text-gray-600">{project.metrics.volume}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-orange-600 mr-2" />
                      <span className="text-sm text-gray-600">{project.metrics.savings}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    Code
                  </Button>
                  <Button size="sm" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

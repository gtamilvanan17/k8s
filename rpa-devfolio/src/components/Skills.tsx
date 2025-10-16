
import { Code, Cog, Database, Brain, Shield, Bot } from "lucide-react";
import { AnimatedGears } from "./AnimatedGears";

export const Skills = () => {
  const skillCategories = [
    {
      title: "RPA Platforms",
      icon: <Bot className="h-6 w-6" />,
      skills: ["UiPath", "Blue Prism", "Automation Anywhere", "Microsoft Power Automate", "WorkFusion"]
    },
    {
      title: "Programming",
      icon: <Code className="h-6 w-6" />,
      skills: ["C#", "VB.NET", "Python", "JavaScript", "SQL", "VBA"]
    },
    {
      title: "Technologies",
      icon: <Cog className="h-6 w-6" />,
      skills: ["OCR (Tesseract)", "API Integration", "Web Scraping", "Excel Automation", "PDF Processing"]
    },
    {
      title: "Databases",
      icon: <Database className="h-6 w-6" />,
      skills: ["SQL Server", "Oracle", "MySQL", "MongoDB", "Access"]
    },
    {
      title: "AI & ML",
      icon: <Brain className="h-6 w-6" />,
      skills: ["Document Understanding", "Computer Vision", "Natural Language Processing", "Machine Learning Models"]
    },
    {
      title: "Process & Security",
      icon: <Shield className="h-6 w-6" />,
      skills: ["Process Analysis", "Security Compliance", "Change Management", "Testing & QA"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white relative">
      <AnimatedGears />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in">
            Comprehensive skill set spanning multiple RPA platforms, programming languages, 
            and cutting-edge automation technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-3 hover:rotate-1 animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-600 text-white rounded-lg mr-3 group-hover:rotate-12 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:border-blue-300 hover:text-blue-700 hover:scale-110 transition-all duration-200"
                    style={{ animationDelay: `${(index * category.skills.length + skillIndex) * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


import { Calendar, MapPin, Award, Users, Target } from "lucide-react";

export const Experience = () => {
  const experiences = [
    {
      title: "Senior RPA Developer",
      company: "TechCorp Solutions",
      location: "New York, NY",
      period: "2023 - Present",
      duration: "1 year",
      description: "Leading automation initiatives for enterprise clients, specializing in complex process automation and AI integration.",
      achievements: [
        "Led a team of 5 RPA developers on enterprise-scale automation projects",
        "Implemented 20+ automation solutions resulting in $1.2M annual savings",
        "Introduced AI-powered document processing, improving accuracy by 40%",
        "Mentored junior developers and established best practices documentation"
      ]
    },
    {
      title: "RPA Developer",
      company: "Automation Dynamics",
      location: "Boston, MA",
      period: "2022 - 2023",
      duration: "1 year",
      description: "Developed and deployed robotic process automation solutions across finance, healthcare, and manufacturing sectors.",
      achievements: [
        "Delivered 15+ end-to-end automation projects with 95%+ accuracy",
        "Reduced manual processing time by 70% across client operations",
        "Designed reusable automation frameworks adopted company-wide",
        "Achieved 99.5% bot uptime through robust exception handling"
      ]
    },
    {
      title: "Junior RPA Developer",
      company: "Digital Innovations Inc.",
      location: "Remote",
      period: "2021 - 2022",
      duration: "1 year",
      description: "Started career focusing on process analysis, bot development, and automation testing across various business domains.",
      achievements: [
        "Completed 10+ automation projects in first year",
        "Gained expertise in UiPath, Blue Prism, and Power Automate",
        "Reduced invoice processing time from 2 hours to 15 minutes",
        "Earned UiPath Advanced Developer certification"
      ]
    }
  ];

  const certifications = [
    "UiPath Advanced RPA Developer",
    "Blue Prism Developer",
    "Microsoft Power Platform Fundamentals",
    "Automation Anywhere Certified Advanced RPA Professional"
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            3+ years of progressive growth in RPA development, from junior developer 
            to leading complex automation initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className="relative bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                <div className="flex items-center text-blue-600 font-semibold mb-1">
                  <Users className="h-4 w-4 mr-2" />
                  {exp.company}
                </div>
                <div className="flex items-center text-gray-600 text-sm mb-1">
                  <MapPin className="h-4 w-4 mr-2" />
                  {exp.location}
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {exp.period} ({exp.duration})
                </div>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Target className="h-4 w-4 mr-2 text-orange-500" />
                  Key Achievements
                </h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center justify-center">
            <Award className="h-6 w-6 mr-2 text-orange-500" />
            Certifications & Credentials
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="bg-gradient-to-r from-blue-600 to-orange-500 text-white p-4 rounded-lg text-center font-medium hover:shadow-lg transition-shadow duration-300"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

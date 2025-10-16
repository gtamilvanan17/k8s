
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to transform your business processes? Let's discuss how automation 
            can drive efficiency and growth for your organization.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-8 text-center">Get In Touch</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-blue-200">rpa.developer@email.com</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-blue-200">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">LinkedIn</p>
                  <p className="text-blue-200">linkedin.com/in/rpa-developer</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Github className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">GitHub</p>
                  <p className="text-blue-200">github.com/rpa-developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/20 text-center">
          <p className="text-blue-200">
            © 2024 RPA Portfolio. Built with passion for automation and innovation.
          </p>
        </div>
      </div>
    </section>
  );
};

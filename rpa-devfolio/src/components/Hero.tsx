
import { ArrowDown, Bot, Zap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingCubes } from "./FloatingCubes";

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      <FloatingCubes />
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="mb-8 animate-fade-in">
          {/* Profile Picture */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&h=200&fit=crop&crop=face"
                alt="RPA Developer Profile"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white">
                <Bot className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 bg-blue-100/80 backdrop-blur-sm text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Bot className="h-4 w-4" />
            <span>RPA Developer</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Transforming Business
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
              Through Automation
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            3+ years of expertise in designing, developing, and deploying intelligent automation solutions 
            that streamline processes and drive operational excellence.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 hover:scale-105 transition-all duration-300">
            View My Projects
          </Button>
          <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 hover:scale-105 transition-all duration-300">
            Download Resume
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <Zap className="h-12 w-12 text-orange-500 mb-4 animate-pulse" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Process Efficiency</h3>
            <p className="text-gray-600 text-center">Reduced manual work by 80% on average across implementations</p>
          </div>
          
          <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <Target className="h-12 w-12 text-blue-500 mb-4 animate-pulse" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">ROI Focus</h3>
            <p className="text-gray-600 text-center">Delivered $2M+ in cost savings through strategic automation</p>
          </div>
          
          <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <Bot className="h-12 w-12 text-teal-500 mb-4 animate-pulse" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Bot Development</h3>
            <p className="text-gray-600 text-center">50+ successful bot deployments across various industries</p>
          </div>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="h-6 w-6 text-gray-400 mx-auto" />
        </div>
      </div>
    </section>
  );
};

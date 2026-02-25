import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";

export function NewHero() {
  return (
    <section className="bg-[#0d4d4d] text-white py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4f200] rounded-full opacity-10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              The Law Is The<br />
              Public Conscience
            </h1>
            
            <p className="text-gray-300 text-lg">
              Dedicated to protecting your rights with integrity,<br />
              experience, and unwavering commitment to justice.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button className="bg-[#d4f200] text-black hover:bg-[#c4e200] px-6 py-6 rounded-full">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#0d4d4d] px-6 py-6 rounded-full">
                Learn More
              </Button>
            </div>
            
            {/* Stats badge */}
            <div className="inline-block bg-black/30 backdrop-blur-sm rounded-lg px-6 py-3 mt-8">
              <div className="text-2xl font-bold text-[#d4f200]">500+</div>
              <div className="text-sm text-gray-300">Cases Won</div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-full h-full bg-[#d4f200] rounded-3xl" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1648448942225-7aa06c7e8f79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMGxhd3llciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTQ3ODM3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Professional Attorney"
              className="relative z-10 rounded-3xl shadow-2xl w-full"
            />
            {/* Trust badge */}
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg px-6 py-3 z-20">
              <div className="text-white font-semibold">Trusted by 1000+</div>
              <div className="text-sm text-gray-300">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

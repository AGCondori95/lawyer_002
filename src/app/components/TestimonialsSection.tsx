import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TestimonialsSection() {
  return (
    <section className="bg-[#0d4d4d] text-white py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4f200] rounded-full opacity-5 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4f200] rounded-full opacity-5 blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Clients Loves Us
          </h2>
          <p className="text-gray-300 text-lg">
            Don't just take our word for it - hear what our clients have to say
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 relative">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-[#d4f200] text-[#d4f200]" />
            ))}
          </div>
          
          <p className="text-center text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            "The legal team provided exceptional service throughout my case. Their
            professionalism, expertise, and dedication resulted in a favorable outcome
            that exceeded my expectations. I highly recommend their services to anyone
            seeking top-tier legal representation."
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1736939681295-bb2e6759dddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGF0dG9ybmV5JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxNDc4Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Client testimonial"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#d4f200]"
            />
            <div className="text-left">
              <div className="font-semibold text-lg">Sarah Johnson</div>
              <div className="text-gray-300 text-sm">Business Owner</div>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

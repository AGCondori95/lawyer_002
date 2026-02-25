import { Button } from "./ui/button";
import { Phone, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="bg-[#d4f200] py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0d4d4d] rounded-full opacity-20" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d4d4d] mb-6">
          Speak with us Attorney Today
        </h2>
        
        <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
          Get expert legal advice tailored to your unique situation. Our experienced
          attorneys are ready to help you navigate your legal challenges.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button className="bg-[#0d4d4d] text-white hover:bg-[#0a3d3d] px-8 py-6 rounded-full text-lg">
            <Phone className="w-5 h-5 mr-2" />
            Call Now: (555) 123-4567
          </Button>
          
          <Button variant="outline" className="border-2 border-[#0d4d4d] text-[#0d4d4d] hover:bg-[#0d4d4d] hover:text-white px-8 py-6 rounded-full text-lg">
            Schedule Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
        
        <p className="text-sm text-gray-600 mt-6">
          Available 24/7 for emergency consultations
        </p>
      </div>
    </section>
  );
}

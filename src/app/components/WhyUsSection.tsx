import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, TrendingUp, Users, CheckCircle2 } from "lucide-react";

export function WhyUsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image with Stats */}
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1659353219596-80cd21857b52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXd5ZXIlMjBidXNpbmVzc21hbiUyMHBob25lJTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc3MTQ3ODM3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Attorney at work"
              className="rounded-3xl shadow-lg w-full"
            />
            
            {/* Experience Badge */}
            <div className="absolute top-8 left-8 bg-[#0d4d4d] text-white rounded-2xl px-6 py-4">
              <div className="text-4xl font-bold text-[#d4f200]">15</div>
              <div className="text-sm">Years of<br />Experience</div>
            </div>
            
            {/* Success Rate Badge */}
            <div className="absolute bottom-8 right-8 bg-[#d4f200] text-black rounded-2xl px-6 py-4">
              <div className="text-4xl font-bold">98%</div>
              <div className="text-sm font-semibold">Case Success</div>
            </div>
          </div>
          
          {/* Right Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d4d4d]">
              Why Us
            </h2>
            
            <p className="text-gray-600 text-lg">
              We combine legal expertise with a client-centered approach to
              deliver exceptional results in every case we handle.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#d4f200] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-[#0d4d4d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0d4d4d] mb-1">Award-Winning Team</h3>
                  <p className="text-gray-600 text-sm">Recognized for excellence in legal services</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#d4f200] rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-[#0d4d4d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0d4d4d] mb-1">Proven Results</h3>
                  <p className="text-gray-600 text-sm">Consistent success in complex legal matters</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#d4f200] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-[#0d4d4d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0d4d4d] mb-1">Client Satisfaction</h3>
                  <p className="text-gray-600 text-sm">Over 1000+ satisfied clients nationwide</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#d4f200] rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#0d4d4d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0d4d4d] mb-1">Personalized Approach</h3>
                  <p className="text-gray-600 text-sm">Tailored legal strategies for your unique situation</p>
                </div>
              </div>
            </div>
            
            <Button className="bg-[#0d4d4d] text-white hover:bg-[#0a3d3d] px-8 py-6 rounded-full mt-6">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

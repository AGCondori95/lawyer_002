import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle2 } from "lucide-react";

export function TeamSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-[#d4f200] rounded-full opacity-20" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3MTQ0MTk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Our Legal Team"
              className="relative z-10 rounded-3xl shadow-lg w-full"
            />
          </div>
          
          {/* Right Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d4d4d]">
              Our legal team is highly<br />
              skilled and well-versed
            </h2>
            
            <p className="text-gray-600 text-lg">
              With decades of combined experience, our attorneys are dedicated
              to providing exceptional legal services across various practice areas.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#d4f200] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#0d4d4d]">Expert Legal Counsel</h3>
                  <p className="text-gray-600 text-sm">Specialized attorneys in every field of law</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#d4f200] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#0d4d4d]">Proven Track Record</h3>
                  <p className="text-gray-600 text-sm">98% success rate in case resolution</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#d4f200] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#0d4d4d]">Client-Focused Approach</h3>
                  <p className="text-gray-600 text-sm">Your needs are our priority</p>
                </div>
              </li>
            </ul>
            
            <Button className="bg-[#d4f200] text-black hover:bg-[#c4e200] px-6 py-6 rounded-full mt-6">
              Meet Our Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

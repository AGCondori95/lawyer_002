import { Card, CardContent } from "./ui/card";
import { Scale, FileText, Users, Building, Home, Briefcase } from "lucide-react";

const services = [
  {
    icon: Scale,
    title: "Criminal Law",
    description: "Expert defense in all criminal matters with a proven track record of successful outcomes.",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family legal matters.",
  },
  {
    icon: Building,
    title: "Corporate Law",
    description: "Comprehensive legal solutions for businesses of all sizes and industries.",
  },
  {
    icon: FileText,
    title: "Civil Litigation",
    description: "Strong representation in civil disputes and litigation matters.",
  },
  {
    icon: Home,
    title: "Real Estate Law",
    description: "Expert handling of property transactions, disputes, and real estate matters.",
  },
  {
    icon: Briefcase,
    title: "Employment Law",
    description: "Protecting employee rights and resolving workplace disputes effectively.",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d4d4d] mb-4">
            Our Range of Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We offer comprehensive legal services across multiple practice areas
            to meet all your legal needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 border-none bg-white group hover:-translate-y-1"
              >
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="w-16 h-16 bg-[#d4f200] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-[#0d4d4d]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0d4d4d] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

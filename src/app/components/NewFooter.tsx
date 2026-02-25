import { Scale, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Contact", href: "#" },
  ],
  services: [
    { name: "Criminal Law", href: "#" },
    { name: "Family Law", href: "#" },
    { name: "Corporate Law", href: "#" },
    { name: "Civil Litigation", href: "#" },
    { name: "Real Estate", href: "#" },
  ],
  resources: [
    { name: "Blog", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Legal Resources", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

export function NewFooter() {
  return (
    <footer className="bg-[#0d4d4d] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#d4f200] rounded flex items-center justify-center">
                <Scale className="w-6 h-6 text-[#0d4d4d]" />
              </div>
              <span className="font-bold text-xl">LegalPro</span>
            </div>
            <p className="text-gray-300 text-sm mb-6">
              Providing exceptional legal services with integrity and dedication
              since 2008.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#d4f200] rounded-lg flex items-center justify-center transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#d4f200] rounded-lg flex items-center justify-center transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#d4f200] rounded-lg flex items-center justify-center transition">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#d4f200] rounded-lg flex items-center justify-center transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-[#d4f200]">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#d4f200] text-sm transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-[#d4f200]">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#d4f200] text-sm transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 text-[#d4f200]">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#d4f200] text-sm transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 LegalPro. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Licensed to practice in all 50 states
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

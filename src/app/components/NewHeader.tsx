import { Scale } from "lucide-react";

export function NewHeader() {
  return (
    <header className="bg-[#0d4d4d] text-white py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <Scale className="w-5 h-5 text-[#0d4d4d]" />
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-white hover:text-[#d4f200] transition text-sm">
              Home
            </a>
            <a href="#about" className="text-white hover:text-[#d4f200] transition text-sm">
              About
            </a>
            <a href="#services" className="text-white hover:text-[#d4f200] transition text-sm">
              Services
            </a>
            <a href="#contact" className="text-white hover:text-[#d4f200] transition text-sm">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

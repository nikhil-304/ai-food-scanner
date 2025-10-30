import React from "react";
import { Apple, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onScrollToAnalyzer: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onScrollToAnalyzer }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-full p-2">
              <Apple className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              CalorieMate
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#features"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              Features
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              About
            </a>
          </div>

          {/* CTA Button */}
          <Button
            onClick={onScrollToAnalyzer}
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 shadow-md hover:shadow-lg transition-all"
          >
            <Sparkles className="mr-2" size={16} />
            Try It Now
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

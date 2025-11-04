import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  const handleRegisterClick = () => {
    // Scroll to registration section
    scrollToSection('registration');
  };

  const handleLoginClick = () => {
    // Open student login portal
    window.open('https://student-portal.saveetha.ac.in', '_blank');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-purple-500/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Left Logo Section */}
          <div className="flex items-center space-x-4">
            <img 
              src="/assets/sec-logo-01as.png" 
              alt="Saveetha Engineering College" 
              className="h-12 w-auto"
            />
            <img 
              src="/assets/excellence.png" 
              alt="25 Years of Excellence" 
              className="h-12 w-auto"
            />
          </div>

          {/* Center Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-purple-400 transition-colors font-medium cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-purple-400 transition-colors font-medium cursor-pointer"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('events')}
              className="text-white hover:text-purple-400 transition-colors font-medium cursor-pointer"
            >
              Events
            </button>
            <button 
              onClick={() => scrollToSection('stats')}
              className="text-white hover:text-purple-400 transition-colors font-medium cursor-pointer"
            >
              Highlights
            </button>
            <button 
              onClick={() => scrollToSection('sponsors')}
              className="text-white hover:text-purple-400 transition-colors font-medium cursor-pointer"
            >
              Sponsors
            </button>
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* DRESTEIN Logo */}
            <img 
              src="/assets/drestein-logo.png" 
              alt="DRESTEIN" 
              className="h-10 w-auto hidden sm:block"
            />
            
            {/* Action Buttons - Desktop */}
            <div className="hidden md:flex items-center space-x-3">
              <Button 
                variant="outline" 
                className="!bg-transparent !hover:bg-transparent border-purple-400 text-purple-400 hover:border-purple-300 hover:text-purple-300"
                onClick={handleRegisterClick}
              >
                Register Now
              </Button>
              <Button 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                onClick={handleLoginClick}
              >
                Student Login
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white hover:text-purple-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-purple-500/20">
            <nav className="flex flex-col space-y-4 p-6">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-purple-400 transition-colors font-medium text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-purple-400 transition-colors font-medium text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('events')}
                className="text-white hover:text-purple-400 transition-colors font-medium text-left"
              >
                Events
              </button>
              <button 
                onClick={() => scrollToSection('stats')}
                className="text-white hover:text-purple-400 transition-colors font-medium text-left"
              >
                Highlights
              </button>
              <button 
                onClick={() => scrollToSection('sponsors')}
                className="text-white hover:text-purple-400 transition-colors font-medium text-left"
              >
                Sponsors
              </button>
              
              {/* Mobile Action Buttons */}
              <div className="flex flex-col space-y-3 pt-4 border-t border-purple-500/20">
                <Button 
                  variant="outline" 
                  className="!bg-transparent !hover:bg-transparent border-purple-400 text-purple-400 hover:border-purple-300 hover:text-purple-300 w-full"
                  onClick={handleRegisterClick}
                >
                  Register Now
                </Button>
                <Button 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white w-full"
                  onClick={handleLoginClick}
                >
                  Student Login
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
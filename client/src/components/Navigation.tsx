import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPin, Phone, Globe } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log(`Menu ${isMenuOpen ? 'closed' : 'opened'}`);
  };

  const handleNavClick = (section: string) => {
    console.log(`Navigate to: ${section}`);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-serif">Tamil Heritage Tours</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavClick('destinations')}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid="nav-destinations"
            >
              Destinations
            </button>
            <button 
              onClick={() => handleNavClick('guides')}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid="nav-guides"
            >
              Our Guides
            </button>
            <button 
              onClick={() => handleNavClick('tours')}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid="nav-tours"
            >
              Tours
            </button>
            <button 
              onClick={() => handleNavClick('about')}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            
            {/* Language & Contact */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleNavClick('language')}
                data-testid="button-language"
              >
                <Globe className="h-4 w-4 mr-1" />
                EN
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleNavClick('contact')}
                data-testid="button-contact"
              >
                <Phone className="h-4 w-4 mr-1" />
                Contact
              </Button>
              <Button 
                size="sm"
                onClick={() => handleNavClick('book-now')}
                data-testid="button-book-now"
              >
                Book Now
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMenu}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => handleNavClick('destinations')}
                className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
                data-testid="mobile-nav-destinations"
              >
                Destinations
              </button>
              <button
                onClick={() => handleNavClick('guides')}
                className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
                data-testid="mobile-nav-guides"
              >
                Our Guides
              </button>
              <button
                onClick={() => handleNavClick('tours')}
                className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
                data-testid="mobile-nav-tours"
              >
                Tours
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              
              <div className="border-t pt-4 mt-4 space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleNavClick('contact')}
                  data-testid="mobile-button-contact"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Us
                </Button>
                <Button 
                  className="w-full"
                  onClick={() => handleNavClick('book-now')}
                  data-testid="mobile-button-book-now"
                >
                  Book Your Tour
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => handleNavClick('language')}
                  data-testid="mobile-button-language"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Language: English
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
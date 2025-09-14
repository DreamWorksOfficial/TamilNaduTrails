import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Globe, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const handleContactClick = (type: string) => {
    console.log(`Contact clicked: ${type}`);
  };

  const handleSocialClick = (platform: string) => {
    console.log(`Social media clicked: ${platform}`);
  };

  return (
    <footer className="bg-muted/50 border-t mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold font-serif">Tamil Heritage Tours</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Authentic cultural experiences with verified local guides. 
              Discover Tamil Nadu's rich heritage through expert storytelling 
              and immersive tours.
            </p>
            <div className="flex space-x-3">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('facebook')}
                data-testid="social-facebook"
              >
                <Facebook className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('instagram')}
                data-testid="social-instagram"
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('twitter')}
                data-testid="social-twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="space-y-2">
              {['Destinations', 'Our Guides', 'Tour Packages', 'About Us', 'Blog'].map((link) => (
                <button
                  key={link}
                  onClick={() => console.log(`Navigate to: ${link}`)}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`footer-link-${link.toLowerCase().replace(' ', '-')}`}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div className="space-y-4">
            <h4 className="font-semibold">Destinations</h4>
            <div className="space-y-2">
              {['Mahabalipuram', 'Kanchipuram', 'Vellore', 'Custom Tours'].map((destination) => (
                <button
                  key={destination}
                  onClick={() => console.log(`Navigate to: ${destination}`)}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`footer-destination-${destination.toLowerCase()}`}
                >
                  {destination}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <button
                onClick={() => handleContactClick('phone')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-contact-phone"
              >
                <Phone className="h-4 w-4" />
                +91 98765 43210
              </button>
              <button
                onClick={() => handleContactClick('email')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-contact-email"
              >
                <Mail className="h-4 w-4" />
                info@tamilheritagetours.com
              </button>
              <button
                onClick={() => handleContactClick('whatsapp')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-contact-whatsapp"
              >
                <Phone className="h-4 w-4" />
                WhatsApp: +91 98765 43210
              </button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="h-4 w-4" />
                Tamil Nadu, India
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-muted-foreground mb-4 md:mb-0">
            © 2024 Tamil Heritage Tours. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => console.log('Privacy Policy clicked')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="footer-privacy"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => console.log('Terms clicked')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="footer-terms"
            >
              Terms of Service
            </button>
            <button
              onClick={() => console.log('Cancellation clicked')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="footer-cancellation"
            >
              Cancellation Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
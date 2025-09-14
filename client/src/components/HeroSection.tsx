import { Button } from "@/components/ui/button";
import { MapPin, Star, Users } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('/attached_assets/generated_images/Shore_Temple_Mahabalipuram_sunset_56ef003b.png')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif">
          Discover Tamil Nadu's
          <span className="block text-primary">Sacred Heritage</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
          Experience authentic cultural tours with verified local guides. 
          Explore ancient temples, royal forts, and timeless traditions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="text-lg px-8 py-4 bg-primary hover:bg-primary/90"
            data-testid="button-explore-tours"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Explore Tours
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-4 border-white text-white hover:bg-white/10 backdrop-blur-sm"
            data-testid="button-meet-guides"
          >
            <Users className="mr-2 h-5 w-5" />
            Meet Our Guides
          </Button>
        </div>
        
        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm opacity-90">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            <span>4.9/5 from 2,000+ tourists</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-400" />
            <span>50+ Verified Guides</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-green-400" />
            <span>3 Heritage Destinations</span>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Users } from "lucide-react";

interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
  duration: string;
  groupSize: string;
}

const destinations: Destination[] = [
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    description: "Ancient port city with UNESCO World Heritage shore temples and rock-cut sculptures",
    image: "/attached_assets/generated_images/Shore_Temple_Mahabalipuram_sunset_56ef003b.png",
    highlights: ["Shore Temple", "Five Rathas", "Arjuna's Penance", "Coastal views"],
    duration: "6-8 hours",
    groupSize: "2-12 people"
  },
  {
    id: "kanchipuram",
    name: "Kanchipuram",
    description: "City of thousand temples and traditional silk weaving heritage",
    image: "/attached_assets/generated_images/Kanchipuram_temple_and_silk_bc7977d2.png",
    highlights: ["Ekambareswarar Temple", "Silk weaving workshops", "Kailasanathar Temple", "Traditional crafts"],
    duration: "7-9 hours", 
    groupSize: "2-15 people"
  },
  {
    id: "vellore",
    name: "Vellore",
    description: "Historic fort city with Indo-Islamic architecture and royal heritage",
    image: "/attached_assets/generated_images/Vellore_Fort_heritage_site_bc03af78.png",
    highlights: ["Vellore Fort", "Tipu Sultan Palace", "Archaeological Museum", "Jalakandeswarar Temple"],
    duration: "5-7 hours",
    groupSize: "2-10 people"
  }
];

export default function DestinationSelector() {
  const [selectedDestination, setSelectedDestination] = useState<string>("");

  const handleDestinationSelect = (destinationId: string) => {
    setSelectedDestination(destinationId);
    console.log(`Selected destination: ${destinationId}`);
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
            Choose Your Heritage Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore three magnificent destinations, each offering unique cultural experiences 
            and stories spanning centuries of Tamil heritage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <Card 
              key={destination.id}
              className={`cursor-pointer transition-all hover-elevate ${
                selectedDestination === destination.id 
                  ? 'ring-2 ring-primary shadow-lg' 
                  : ''
              }`}
              onClick={() => handleDestinationSelect(destination.id)}
              data-testid={`card-destination-${destination.id}`}
            >
              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-white text-xl font-semibold font-serif">
                  {destination.name}
                </h3>
              </div>
              
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  {destination.description}
                </p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{destination.groupSize}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Key Highlights:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {destination.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <MapPin className="h-3 w-3 text-primary flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button 
                  className="w-full"
                  variant={selectedDestination === destination.id ? "default" : "outline"}
                  data-testid={`button-select-${destination.id}`}
                >
                  {selectedDestination === destination.id ? "Selected" : "Select Destination"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {selectedDestination && (
          <div className="mt-8 text-center">
            <Button 
              size="lg" 
              className="px-8"
              data-testid="button-view-guides"
            >
              View Available Guides
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
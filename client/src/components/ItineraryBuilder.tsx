import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Camera, Users, Utensils } from "lucide-react";

interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  duration: string;
  type: "temple" | "museum" | "cultural" | "meal" | "travel";
  icon: React.ReactNode;
}

interface ItineraryOption {
  id: string;
  name: string;
  duration: string;
  groupSize: string;
  price: number;
  highlights: string[];
  items: ItineraryItem[];
}

// TODO: remove mock functionality - replace with dynamic itinerary generation
const itineraryOptions: ItineraryOption[] = [
  {
    id: "mahabalipuram-full",
    name: "Mahabalipuram Heritage Experience",
    duration: "8 hours",
    groupSize: "2-8 people",
    price: 3500,
    highlights: ["UNESCO World Heritage Sites", "Stone Carving Workshops", "Coastal Temple Views"],
    items: [
      {
        time: "9:00 AM",
        title: "Shore Temple Visit",
        description: "Explore the iconic 8th-century shore temple with stunning Bay of Bengal views",
        duration: "90 minutes",
        type: "temple",
        icon: <MapPin className="h-4 w-4" />
      },
      {
        time: "10:45 AM", 
        title: "Five Rathas Complex",
        description: "Discover monolithic rock-cut temples representing different architectural styles",
        duration: "75 minutes",
        type: "temple",
        icon: <MapPin className="h-4 w-4" />
      },
      {
        time: "12:15 PM",
        title: "Traditional Lunch",
        description: "Authentic Tamil cuisine at a local family restaurant",
        duration: "60 minutes",
        type: "meal",
        icon: <Utensils className="h-4 w-4" />
      },
      {
        time: "1:30 PM",
        title: "Arjuna's Penance",
        description: "Marvel at the world's largest bas-relief carving depicting ancient epics",
        duration: "45 minutes",
        type: "cultural",
        icon: <Camera className="h-4 w-4" />
      },
      {
        time: "2:30 PM",
        title: "Stone Carving Workshop",
        description: "Meet local artisans and try traditional Pallava stone carving techniques",
        duration: "90 minutes",
        type: "cultural",
        icon: <Users className="h-4 w-4" />
      },
      {
        time: "4:15 PM",
        title: "Lighthouse & Beach",
        description: "Panoramic views from historic lighthouse and relaxing beach time",
        duration: "75 minutes",
        type: "cultural",
        icon: <Camera className="h-4 w-4" />
      }
    ]
  }
];

export default function ItineraryBuilder() {
  const [selectedItinerary, setSelectedItinerary] = useState<string>("");
  const [customizations, setCustomizations] = useState<string[]>([]);

  const handleItinerarySelect = (itineraryId: string) => {
    setSelectedItinerary(itineraryId);
    console.log(`Selected itinerary: ${itineraryId}`);
  };

  const handleCustomization = (option: string) => {
    setCustomizations(prev => 
      prev.includes(option) 
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
    console.log(`Toggled customization: ${option}`);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "temple": return "bg-orange-100 text-orange-800";
      case "cultural": return "bg-purple-100 text-purple-800";
      case "meal": return "bg-green-100 text-green-800";
      case "museum": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
            Your Perfect Day Itinerary
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Carefully crafted experiences that balance cultural immersion, authentic interactions, 
            and comfortable pacing for international visitors.
          </p>
        </div>

        {itineraryOptions.map((itinerary) => (
          <Card 
            key={itinerary.id}
            className={`mb-8 transition-all ${
              selectedItinerary === itinerary.id 
                ? 'ring-2 ring-primary shadow-lg' 
                : ''
            }`}
            data-testid={`card-itinerary-${itinerary.id}`}
          >
            <CardHeader>
              <CardTitle className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-xl font-serif">{itinerary.name}</h3>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {itinerary.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {itinerary.groupSize}
                    </div>
                    <div className="font-semibold text-foreground">
                      ₹{itinerary.price} per person
                    </div>
                  </div>
                </div>
                <Button 
                  variant={selectedItinerary === itinerary.id ? "default" : "outline"}
                  onClick={() => handleItinerarySelect(itinerary.id)}
                  data-testid={`button-select-itinerary-${itinerary.id}`}
                >
                  {selectedItinerary === itinerary.id ? "Selected" : "Select Itinerary"}
                </Button>
              </CardTitle>
              
              <div className="space-y-2">
                <h4 className="font-medium">Tour Highlights:</h4>
                <div className="flex flex-wrap gap-2">
                  {itinerary.highlights.map((highlight, index) => (
                    <Badge key={index} variant="secondary">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <h4 className="font-semibold">Daily Schedule:</h4>
                <div className="space-y-4">
                  {itinerary.items.map((item, index) => (
                    <div 
                      key={index}
                      className="flex gap-4 p-4 rounded-lg border hover-elevate"
                      data-testid={`itinerary-item-${index}`}
                    >
                      <div className="flex-shrink-0">
                        <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                          {item.icon}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-2">
                          <div>
                            <h5 className="font-medium">{item.title}</h5>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <div>{item.time}</div>
                            <div>({item.duration})</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {selectedItinerary === itinerary.id && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-3">Customize Your Experience:</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["Photography focus", "Vegetarian meals", "Private transport", "Extended temple time"].map((option) => (
                      <Button
                        key={option}
                        variant={customizations.includes(option) ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleCustomization(option)}
                        data-testid={`button-customize-${option.replace(' ', '-').toLowerCase()}`}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                  <Button className="w-full" data-testid="button-proceed-booking">
                    Proceed to Booking
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
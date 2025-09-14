import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, MapPin, Languages, Calendar, CheckCircle } from "lucide-react";

interface Guide {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
  languages: string[];
  experience: string;
  location: string;
  isVerified: boolean;
  price: number;
  availability: string;
  description: string;
}

// TODO: remove mock functionality - replace with real guide data
const guides: Guide[] = [
  {
    id: "guide-1",
    name: "Raghavan Kumar",
    avatar: "/attached_assets/generated_images/Heritage_guide_portrait_4e747219.png",
    rating: 4.9,
    reviewCount: 156,
    specialties: ["Temple Architecture", "Ancient History", "Photography"],
    languages: ["English", "Tamil", "Hindi"],
    experience: "12 years",
    location: "Mahabalipuram",
    isVerified: true,
    price: 2500,
    availability: "Available today",
    description: "Specialized in Pallava dynasty architecture and UNESCO heritage sites. Expert storyteller with deep knowledge of ancient Tamil culture."
  },
  {
    id: "guide-2", 
    name: "Priya Lakshmi",
    avatar: "/attached_assets/generated_images/Female_heritage_guide_c40dffb1.png",
    rating: 4.8,
    reviewCount: 203,
    specialties: ["Silk Weaving", "Cultural Heritage", "Traditional Arts"],
    languages: ["English", "Tamil", "French"],
    experience: "8 years",
    location: "Kanchipuram",
    isVerified: true,
    price: 2200,
    availability: "Available tomorrow",
    description: "Expert in traditional silk weaving and temple crafts. Connects tourists with local artisan families for authentic cultural experiences."
  },
  {
    id: "guide-3",
    name: "Arjun Krishnan", 
    avatar: "/attached_assets/generated_images/Heritage_guide_portrait_4e747219.png",
    rating: 4.7,
    reviewCount: 128,
    specialties: ["Fort Architecture", "Tipu Sultan History", "Archaeology"],
    languages: ["English", "Tamil", "Urdu"],
    experience: "10 years",
    location: "Vellore",
    isVerified: true,
    price: 2300,
    availability: "Available today",
    description: "Historian specializing in Indo-Islamic architecture and Tipu Sultan's legacy. Former archaeology department researcher."
  }
];

export default function GuideProfiles() {
  const [selectedGuide, setSelectedGuide] = useState<string>("");

  const handleGuideSelect = (guideId: string) => {
    setSelectedGuide(guideId);
    console.log(`Selected guide: ${guideId}`);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-yellow-400' 
            : 'text-gray-300'
        }`} 
      />
    ));
  };

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
            Meet Your Expert Guides
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            All our guides are locally verified experts with deep cultural knowledge 
            and years of experience creating authentic heritage experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Card 
              key={guide.id}
              className={`transition-all hover-elevate ${
                selectedGuide === guide.id 
                  ? 'ring-2 ring-primary shadow-lg' 
                  : ''
              }`}
              data-testid={`card-guide-${guide.id}`}
            >
              <CardHeader className="text-center pb-4">
                <div className="relative mx-auto mb-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={guide.avatar} alt={guide.name} />
                    <AvatarFallback>{guide.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {guide.isVerified && (
                    <div className="absolute -bottom-1 -right-1">
                      <CheckCircle className="h-6 w-6 text-blue-500 bg-white rounded-full" />
                    </div>
                  )}
                </div>
                
                <h3 className="font-semibold text-lg">{guide.name}</h3>
                
                <div className="flex items-center justify-center gap-2">
                  <div className="flex">{renderStars(guide.rating)}</div>
                  <span className="text-sm text-muted-foreground">
                    {guide.rating} ({guide.reviewCount} reviews)
                  </span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {guide.description}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{guide.location} • {guide.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-primary" />
                    <span>{guide.languages.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-green-600">{guide.availability}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Specialties:</h4>
                  <div className="flex flex-wrap gap-1">
                    {guide.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-2xl font-bold">₹{guide.price}</span>
                    <span className="text-sm text-muted-foreground">/day</span>
                  </div>
                  <Button 
                    variant={selectedGuide === guide.id ? "default" : "outline"}
                    onClick={() => handleGuideSelect(guide.id)}
                    data-testid={`button-select-guide-${guide.id}`}
                  >
                    {selectedGuide === guide.id ? "Selected" : "Select Guide"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {selectedGuide && (
          <div className="mt-8 text-center">
            <Button 
              size="lg" 
              className="px-8"
              data-testid="button-book-guide"
            >
              Book Selected Guide
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
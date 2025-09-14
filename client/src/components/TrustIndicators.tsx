import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Shield, Users, Award, CheckCircle } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  text: string;
  avatar: string;
  verified: boolean;
}

// TODO: remove mock functionality - replace with real testimonial data
const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah & Mark Johnson",
    country: "United Kingdom",
    rating: 5,
    text: "Incredible experience! Our guide Raghavan was so knowledgeable about temple architecture. The Shore Temple at sunset was magical.",
    avatar: "/attached_assets/generated_images/Tourist_family_heritage_tour_e12359c0.png",
    verified: true
  },
  {
    id: "test-2", 
    name: "Klaus Weber",
    country: "Germany",
    rating: 5,
    text: "Perfect organization and authentic cultural immersion. Priya showed us traditional silk weaving - something you can't find in guidebooks!",
    avatar: "/attached_assets/generated_images/Tourist_family_heritage_tour_e12359c0.png",
    verified: true
  },
  {
    id: "test-3",
    name: "Emma & David Chen",
    country: "Australia", 
    rating: 5,
    text: "As first-time visitors to India, we felt completely safe and welcomed. The guides made history come alive with their storytelling.",
    avatar: "/attached_assets/generated_images/Tourist_family_heritage_tour_e12359c0.png",
    verified: true
  }
];

const trustStats = [
  { icon: Users, label: "Happy Tourists", value: "2,000+", color: "text-blue-600" },
  { icon: CheckCircle, label: "Verified Guides", value: "50+", color: "text-green-600" },
  { icon: Star, label: "Average Rating", value: "4.9/5", color: "text-yellow-600" },
  { icon: Award, label: "Years Experience", value: "8+", color: "text-purple-600" }
];

export default function TrustIndicators() {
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
        
        {/* Trust Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {trustStats.map((stat, index) => (
            <Card key={index} className="text-center hover-elevate">
              <CardContent className="p-6">
                <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Verification Badges */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Trusted by International Travelers
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="outline" className="px-4 py-2 text-sm">
              <Shield className="h-4 w-4 mr-2 text-green-600" />
              Government Verified Guides
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm">
              <CheckCircle className="h-4 w-4 mr-2 text-blue-600" />
              Tourist Safety Certified
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm">
              <Star className="h-4 w-4 mr-2 text-yellow-600" />
              UNESCO Site Experts
            </Badge>
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-center mb-8">What Our Tourists Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover-elevate" data-testid={`testimonial-${testimonial.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {testimonial.name}
                        {testimonial.verified && (
                          <CheckCircle className="h-4 w-4 text-blue-500" />
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{testimonial.country}</div>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">{renderStars(testimonial.rating)}</div>
                  
                  <p className="text-sm italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Safety & Support */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Your Safety is Our Priority</h3>
              <p className="text-muted-foreground mb-6">
                24/7 tourist support, emergency contacts, and GPS tracking for your peace of mind. 
                All guides undergo background verification and cultural sensitivity training.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge variant="outline" className="px-3 py-1">
                  Emergency Support: +91-9876543210
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  WhatsApp: +91-9876543210
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
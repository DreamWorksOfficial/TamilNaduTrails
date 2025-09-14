import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarDays, Users, Clock, CreditCard, ArrowRight } from "lucide-react";
import { format } from "date-fns";

export default function QuickBooking() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [groupSize, setGroupSize] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [contactInfo, setContactInfo] = useState({ name: "", email: "", phone: "" });
  const [isBookingStep, setIsBookingStep] = useState(false);

  const handleQuickCheck = () => {
    if (selectedDate && groupSize && duration) {
      setIsBookingStep(true);
      console.log("Quick availability check completed");
    }
  };

  const handleBookingSubmit = () => {
    console.log("Booking submitted:", { selectedDate, groupSize, duration, contactInfo });
    // TODO: remove mock functionality - integrate with real booking system
    alert("Booking request submitted! We'll confirm availability within 2 hours.");
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
            Quick Booking & Availability
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Check real-time availability and secure your heritage tour in just a few steps. 
            Get instant confirmation for your Tamil Nadu cultural experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick Availability Check */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Quick Availability Check
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Date Selection */}
              <div className="space-y-2">
                <Label>Preferred Tour Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start text-left font-normal"
                      data-testid="button-select-date"
                    >
                      <CalendarDays className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Select tour date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Group Size */}
              <div className="space-y-2">
                <Label>Group Size</Label>
                <Select value={groupSize} onValueChange={setGroupSize}>
                  <SelectTrigger data-testid="select-group-size">
                    <Users className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Number of people" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 person</SelectItem>
                    <SelectItem value="2">2 people</SelectItem>
                    <SelectItem value="3-4">3-4 people</SelectItem>
                    <SelectItem value="5-8">5-8 people</SelectItem>
                    <SelectItem value="9-12">9-12 people</SelectItem>
                    <SelectItem value="13+">13+ people (contact us)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tour Duration */}
              <div className="space-y-2">
                <Label>Tour Duration</Label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger data-testid="select-duration">
                    <Clock className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="half-day">Half Day (4-5 hours)</SelectItem>
                    <SelectItem value="full-day">Full Day (8-9 hours)</SelectItem>
                    <SelectItem value="multi-day">Multi-day (2-3 days)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                className="w-full" 
                onClick={handleQuickCheck}
                disabled={!selectedDate || !groupSize || !duration}
                data-testid="button-check-availability"
              >
                Check Availability
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              {selectedDate && groupSize && duration && (
                <div className="p-4 bg-green-50 rounded-lg text-sm">
                  <div className="font-medium text-green-800 mb-2">✓ Great news! Tours available on your selected date</div>
                  <div className="text-green-700">
                    Estimated price: <span className="font-semibold">₹2,800 - ₹3,500 per person</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Instant Booking Form */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Instant Booking
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {!isBookingStep ? (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Complete availability check to proceed with instant booking
                  </p>
                </div>
              ) : (
                <>
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name"
                        value={contactInfo.name}
                        onChange={(e) => setContactInfo(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your full name"
                        data-testid="input-name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email"
                        type="email"
                        value={contactInfo.email}
                        onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="Enter your email"
                        data-testid="input-email"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (with country code)</Label>
                      <Input 
                        id="phone"
                        value={contactInfo.phone}
                        onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="+44 7123 456789"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  {/* Booking Summary */}
                  <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                    <h4 className="font-medium">Booking Summary:</h4>
                    <div className="text-sm space-y-1">
                      <div>Date: {selectedDate ? format(selectedDate, "PPP") : ""}</div>
                      <div>Group Size: {groupSize}</div>
                      <div>Duration: {duration?.replace('-', ' ')}</div>
                      <div className="font-semibold pt-2 border-t">
                        Total: ₹3,200 per person
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleBookingSubmit}
                    disabled={!contactInfo.name || !contactInfo.email || !contactInfo.phone}
                    data-testid="button-confirm-booking"
                  >
                    Confirm Booking
                    <CreditCard className="ml-2 h-4 w-4" />
                  </Button>
                  
                  <p className="text-xs text-muted-foreground text-center">
                    No payment required now. Pay your guide directly on the tour day. 
                    Free cancellation up to 24 hours before tour.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Booking Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-medium mb-2">Instant Confirmation</h4>
              <p className="text-sm text-muted-foreground">
                Get immediate booking confirmation with guide details
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-medium mb-2">No Hidden Fees</h4>
              <p className="text-sm text-muted-foreground">
                Transparent pricing with all costs included upfront
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <CalendarDays className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-medium mb-2">Free Cancellation</h4>
              <p className="text-sm text-muted-foreground">
                Cancel free up to 24 hours before your tour starts
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
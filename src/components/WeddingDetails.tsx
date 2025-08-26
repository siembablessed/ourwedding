import { MapPin, Clock, Users, Utensils } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import venueImage from "@/assets/venue-image.jpg";
import scheduleImage from "@/assets/schedule-card.jpg";
import dressCodeImage from "@/assets/dress-code.jpg";
import menuImage from "@/assets/menu-card.jpg";

export const WeddingDetails = () => {
  const details = [
    {
      icon: MapPin,
      title: "Venue",
      subtitle: "Cardinals, Kwekwe",
      description: "A beautiful venue in the heart of Kwekwe, perfect for our special celebration.",
      image: venueImage,
      content: [
        "Cardinals Restaurant & Events",
        "Kwekwe, Zimbabwe",
        "Elegant dining with beautiful gardens",
        "Full accessibility available"
      ]
    },
    {
      icon: Clock,
      title: "Schedule",
      subtitle: "December 13th, 2025",
      description: "Join us for a day filled with love, laughter, and celebration.",
      image: scheduleImage,
      content: [
        "2:00 PM - Guest Arrival",
        "2:30 PM - Ceremony Begins",
        "3:30 PM - Photos & Cocktails",
        "5:00 PM - Reception & Dinner",
        "8:00 PM - Dancing & Celebration"
      ]
    },
    {
      icon: Users,
      title: "Dress Code",
      subtitle: "Cocktail Attire",
      description: "Please join us in cocktail attire to celebrate this special occasion.",
      image: dressCodeImage,
      content: [
        "Cocktail dresses for ladies",
        "Suits or dress shirts for gentlemen", 
        "Colors: Sage green & cream encouraged",
        "Comfortable shoes for dancing"
      ]
    },
    {
      icon: Utensils,
      title: "Menu",
      subtitle: "Culinary Delights",
      description: "Enjoy a carefully curated menu featuring the finest local and international cuisine.",
      image: menuImage,
      content: [
        "Welcome cocktails & canapés",
        "Three-course plated dinner",
        "Vegetarian options available",
        "Wedding cake & desserts",
        "Full bar service"
      ]
    }
  ];

  return (
    <section id="wedding-details" className="section-spacing bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-wedding text-4xl md:text-5xl text-foreground mb-4">
            Wedding Details
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our special day.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((detail, index) => (
            <Card key={index} className="wedding-card group hover:scale-105">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={detail.image} 
                  alt={detail.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <detail.icon className="w-6 h-6 mb-2" />
                  <h3 className="font-semibold text-lg">{detail.title}</h3>
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-primary text-lg">
                  {detail.subtitle}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {detail.description}
                </p>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2">
                  {detail.content.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
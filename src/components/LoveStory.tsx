import { Calendar, MapPin, Heart } from "lucide-react";
import loveStoryImage from "@/assets/love-story.jpg";

export const LoveStory = () => {
  const milestones = [
    {
      icon: Calendar,
      title: "First Meeting",
      date: "August 2023",
      description: "We met in August and instantly knew there was something special between us."
    },
    {
      icon: MapPin,
      title: "First Date",
      date: "A few days later",
      description: "Our first date at 5 Avenue was magical - filled with laughter, conversation, and the beginning of our beautiful journey together."
    },
    {
      icon: Heart,
      title: "Adventures Together",
      date: "Ongoing",
      description: "From there it was a journey filled with adventure and a lot of trips and traveling, creating memories that will last a lifetime."
    },
    {
      icon: Heart,
      title: "The Proposal", 
      date: "Recently",
      description: "We had a beautiful engagement at Moongate in Belgravia. It was a beautiful night when Simba went down on his knee and asked Peace to be his forever."
    }
  ];

  return (
    <section id="love-story" className="section-spacing bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-wedding text-4xl md:text-5xl text-foreground mb-4">
            Our Love Story
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every love story is beautiful, but ours is our favorite. Here's how our journey began.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={loveStoryImage} 
              alt="Our love story illustration" 
              className="w-full h-96 object-cover rounded-2xl shadow-romantic"
            />
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="love-story-item">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <milestone.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      {milestone.title}
                    </h3>
                    <p className="text-primary font-medium mb-2">
                      {milestone.date}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

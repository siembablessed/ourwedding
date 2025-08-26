import { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  onRSVPClick: () => void;
}

export const Navigation = ({ onRSVPClick }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navItems = [
    { label: "Our Story", id: "love-story" },
    { label: "Details", id: "wedding-details" },
    { label: "Gallery", id: "gallery" },
    { label: "Venue", id: "venue-info" },
    { label: "FAQ", id: "faq" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-card/95 backdrop-blur-md shadow-elegant' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <span className="font-wedding text-xl">S & P</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </button>
            ))}
            <Button 
              onClick={onRSVPClick}
              className="bg-primary hover:bg-primary-soft text-primary-foreground font-medium px-6 py-2 rounded-full transition-all duration-300 hover:scale-105"
            >
              RSVP
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border/20 shadow-lg animate-fade-in">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-foreground hover:text-primary transition-colors font-medium py-3 px-4 rounded-lg hover:bg-primary/5"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-border/20 mt-4 pt-4">
                  <Button 
                    onClick={() => {
                      onRSVPClick();
                      setIsOpen(false);
                    }}
                    className="w-full bg-primary hover:bg-primary-soft text-primary-foreground font-medium py-3 rounded-lg"
                  >
                    RSVP Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface TourCardProps {
  title: string;
  image: string;
  duration: string;
  location: string;
  groupSize: string;
  price?: string;
  date?: string;
}

const TourCard = ({ title, image, duration, location, groupSize, price, date }: TourCardProps) => {
  const handleBookNow = () => {
    const phoneNumber = "917678296843";
    const message = encodeURIComponent(`Hi! I'm interested in the ${title} tour.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <Card className="overflow-hidden group hover:shadow-hover transition-all duration-300 animate-fade-in">
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
        {date && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
            {date}
          </div>
        )}
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <span>{groupSize}</span>
          </div>
        </div>
        
        {price && (
          <div className="mt-4">
            <span className="text-2xl font-bold text-primary">{price}</span>
            <span className="text-muted-foreground"> per person</span>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button 
          onClick={handleBookNow}
          className="w-full bg-gradient-accent hover:opacity-90"
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TourCard;

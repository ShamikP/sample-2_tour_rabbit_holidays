import { Link } from "react-router-dom";
import { ArrowRight, Compass, Shield, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TourCard from "@/components/TourCard";
import heroImage from "@/assets/hero-travel.jpg";
import tirthanImage from "@/assets/tirthan-valley.jpg";
import tungnathImage from "@/assets/tungnath.jpg";
import malaysiaImage from "@/assets/malaysia-beach.jpg";

const Index = () => {
  const featuredTours = [
    {
      title: "Tirthan Valley",
      image: tirthanImage,
      duration: "5 Days / 4 Nights",
      location: "Himachal Pradesh, India",
      groupSize: "Small Groups",
    },
    {
      title: "Tungnath Chandrashila",
      image: tungnathImage,
      duration: "4 Days / 3 Nights",
      location: "Uttarakhand, India",
      groupSize: "Adventure Groups",
    },
    {
      title: "Malaysia Paradise",
      image: malaysiaImage,
      duration: "7 Days / 6 Nights",
      location: "Malaysia",
      groupSize: "Family Friendly",
      date: "29 Nov 2025",
    },
  ];

  const features = [
    {
      icon: Compass,
      title: "Expert Planning",
      description: "Carefully curated itineraries for unforgettable experiences",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your safety is our top priority on every journey",
    },
    {
      icon: Users,
      title: "Small Groups",
      description: "Intimate group sizes for personalized attention",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Delhi",
      text: "Amazing experience with Travelogy! The Tirthan Valley trip was perfectly organized.",
      rating: 5,
    },
    {
      name: "Rahul Mehta",
      location: "Mumbai",
      text: "Professional service and great value for money. Highly recommended!",
      rating: 5,
    },
    {
      name: "Anjali Singh",
      location: "Bangalore",
      text: "The Malaysia tour exceeded all expectations. Thank you Travelogy!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-overlay" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Turning Your Travel Dreams <br />into Reality ✈️
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Discover amazing destinations with affordable and well-planned tours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/domestic-tours">
                Explore Tours <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-background/20 backdrop-blur-sm text-primary-foreground border-primary-foreground hover:bg-background/30">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-card shadow-card hover:shadow-hover transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-4 bg-gradient-hero rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Tours</h2>
            <p className="text-xl text-muted-foreground">
              Discover our handpicked selection of amazing destinations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.map((tour, index) => (
              <TourCard key={index} {...tour} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-gradient-accent hover:opacity-90">
              <Link to="/domestic-tours">
                View All Tours <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Travelers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-xl shadow-card animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Next Adventure?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us help you create unforgettable memories. Get in touch today!
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
            <Link to="/contact">Start Planning</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

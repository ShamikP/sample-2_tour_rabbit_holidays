import { Star, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Delhi",
      tour: "Tirthan Valley",
      rating: 5,
      text: "Amazing experience with Travelogy! The Tirthan Valley trip was perfectly organized. Our guide was knowledgeable and the accommodations were comfortable. The entire journey felt safe and well-planned. Highly recommend for nature lovers!",
      date: "March 2024",
    },
    {
      name: "Rahul Mehta",
      location: "Mumbai",
      tour: "Tungnath Chandrashila Trek",
      rating: 5,
      text: "Professional service and great value for money. The trek was challenging but incredibly rewarding. The team ensured everyone's safety throughout. The views from Chandrashila peak were absolutely breathtaking. Will definitely book again!",
      date: "February 2024",
    },
    {
      name: "Anjali Singh",
      location: "Bangalore",
      tour: "Malaysia 7 Days",
      rating: 5,
      text: "The Malaysia tour exceeded all expectations. Thank you Travelogy! From Kuala Lumpur's skyline to the pristine beaches, everything was perfectly timed. The local cuisine experiences were a highlight. Great for families!",
      date: "January 2024",
    },
    {
      name: "Vikram Patel",
      location: "Ahmedabad",
      tour: "Zanskar Budget Trip",
      rating: 5,
      text: "Best budget trip ever! Despite being affordable, we never felt like we compromised on quality. The group was amazing, and we made lifelong friends. The stark beauty of Zanskar is something I'll never forget.",
      date: "April 2024",
    },
    {
      name: "Sneha Reddy",
      location: "Hyderabad",
      tour: "Kuala Lumpur Getaway",
      rating: 5,
      text: "Perfect short vacation for couples! The 4-day itinerary was well-balanced with sightseeing and leisure time. Hotels were excellent, and the city tour was comprehensive. Travelogy made our anniversary special!",
      date: "December 2023",
    },
    {
      name: "Arjun Kapoor",
      location: "Pune",
      tour: "Zanskar Luxury Trip",
      rating: 5,
      text: "Luxury done right! Every detail was carefully curated. From premium accommodations to private transfers, everything was top-notch. The small group size made it feel exclusive. Worth every penny!",
      date: "May 2024",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            What Our Travelers Say
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Real experiences from real travelers who embarked on unforgettable journeys with us
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-card hover:shadow-hover transition-shadow animate-fade-in relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <p className="text-sm text-primary font-medium mt-2">{testimonial.tour}</p>
                  <p className="text-xs text-muted-foreground mt-1">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-xl">Happy Travelers</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-xl">Tours Completed</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-5xl font-bold mb-2">4.9/5</div>
              <div className="text-xl">Average Rating</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-xl">Destinations</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Create Your Own Story?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied travelers and embark on your dream adventure
          </p>
          <a
            href="https://wa.me/917678296843?text=Hi!%20I%27d%20like%20to%20book%20a%20tour"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Start Your Journey
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;

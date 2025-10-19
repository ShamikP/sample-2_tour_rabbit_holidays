import { Heart, Target, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">About Travelogy India</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            We're passionate about creating unforgettable travel experiences that turn your dreams into reality
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p className="animate-fade-in">
                Tour Rabbit Holidays was born from a simple belief: everyone deserves to explore the world without breaking the bank. We understand that travel is not just about visiting new places—it's about creating memories, discovering yourself, and experiencing the beauty of our diverse planet.
              </p>
              <p className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Our journey began with a group of passionate travelers who wanted to share their love for exploration with others. We've carefully crafted each tour package to offer authentic experiences, from the serene valleys of the Himalayas to the vibrant streets of Malaysia.
              </p>
              <p className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Today, we're proud to be a trusted travel partner for hundreds of adventurers, helping them discover both domestic and international destinations with confidence and affordability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-card rounded-xl shadow-card animate-fade-in">
              <div className="inline-flex p-4 bg-gradient-hero rounded-full mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Passion for Travel</h3>
              <p className="text-muted-foreground">
                We live and breathe travel. Our enthusiasm drives us to create extraordinary experiences for every traveler.
              </p>
            </div>

            <div className="text-center p-8 bg-card rounded-xl shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex p-4 bg-gradient-hero rounded-full mb-4">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Commitment to Quality</h3>
              <p className="text-muted-foreground">
                Every detail matters. We meticulously plan each tour to ensure safety, comfort, and unforgettable moments.
              </p>
            </div>

            <div className="text-center p-8 bg-card rounded-xl shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex p-4 bg-gradient-hero rounded-full mb-4">
                <Award className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Affordable Excellence</h3>
              <p className="text-muted-foreground">
                We believe great experiences shouldn't cost a fortune. Quality travel should be accessible to everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
            <p className="text-xl text-muted-foreground mb-6">
              To make travel accessible, affordable, and unforgettable for everyone. We strive to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-12">
              <div className="p-6 bg-secondary/50 rounded-lg animate-fade-in">
                <h3 className="font-semibold text-lg mb-2">Create Authentic Experiences</h3>
                <p className="text-muted-foreground">Connect you with local cultures and hidden gems</p>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <h3 className="font-semibold text-lg mb-2">Ensure Safety First</h3>
                <p className="text-muted-foreground">Your well-being is our top priority</p>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <h3 className="font-semibold text-lg mb-2">Build Lasting Memories</h3>
                <p className="text-muted-foreground">Create moments you'll cherish forever</p>
              </div>
              <div className="p-6 bg-secondary/50 rounded-lg animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <h3 className="font-semibold text-lg mb-2">Offer Great Value</h3>
                <p className="text-muted-foreground">Premium experiences at affordable prices</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

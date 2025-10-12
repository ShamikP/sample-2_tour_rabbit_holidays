import { useState } from "react";
import { Phone, Mail, Instagram, Youtube, MapPin, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    tour: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    // Create WhatsApp message
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0ATour Interest: ${formData.tour || "Not specified"}%0A%0AMessage: ${formData.message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/917678296843?text=${whatsappMessage}`, "_blank");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      tour: "",
      message: "",
    });

    toast({
      title: "Redirecting to WhatsApp",
      description: "We'll respond to your inquiry shortly!",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Get in Touch
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <div className="bg-card p-8 rounded-xl shadow-card">
                <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="tour" className="block text-sm font-medium mb-2">
                      Tour Interest (Optional)
                    </label>
                    <Input
                      id="tour"
                      name="tour"
                      value={formData.tour}
                      onChange={handleChange}
                      placeholder="e.g., Tirthan Valley, Malaysia Tour"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Your Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your travel plans..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-gradient-accent hover:opacity-90">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message via WhatsApp
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div>
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8">
                  Reach out to us through any of these channels. We're here to help you plan your perfect journey.
                </p>
              </div>

              <div className="space-y-6">
                <a
                  href="tel:+917678296843"
                  className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-card hover:shadow-hover transition-shadow"
                >
                  <div className="bg-gradient-hero p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-muted-foreground">+91 76782 96843</p>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Sat, 9 AM - 8 PM</p>
                  </div>
                </a>

                <a
                  href="mailto:info@travelogyindia.co.in"
                  className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-card hover:shadow-hover transition-shadow"
                >
                  <div className="bg-gradient-hero p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-muted-foreground">info@travelogyindia.co.in</p>
                    <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-card">
                  <div className="bg-gradient-hero p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-muted-foreground">Serving travelers across India</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/travelogyofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-hero p-4 rounded-lg hover:opacity-90 transition-opacity"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-6 w-6 text-primary-foreground" />
                  </a>
                  <a
                    href="https://www.youtube.com/@travelogy8261"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-hero p-4 rounded-lg hover:opacity-90 transition-opacity"
                    aria-label="YouTube"
                  >
                    <Youtube className="h-6 w-6 text-primary-foreground" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

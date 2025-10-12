import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import tirthanImage from "@/assets/tirthan-valley.jpg";
import tungnathImage from "@/assets/tungnath.jpg";
import zanskarImage from "@/assets/zanskar.jpg";
import kualaLumpurImage from "@/assets/kuala-lumpur.jpg";
import malaysiaBeachImage from "@/assets/malaysia-beach.jpg";
import heroImage from "@/assets/hero-travel.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: heroImage, title: "Mountain Adventure", category: "Adventure" },
    { src: tirthanImage, title: "Tirthan Valley", category: "Nature" },
    { src: tungnathImage, title: "Tungnath Temple", category: "Spiritual" },
    { src: zanskarImage, title: "Zanskar Valley", category: "Adventure" },
    { src: kualaLumpurImage, title: "Kuala Lumpur", category: "City" },
    { src: malaysiaBeachImage, title: "Malaysia Beach", category: "Beach" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Travel Gallery
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Get inspired by stunning destinations and unforgettable moments from our tours
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-xl animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="text-primary-foreground">
                    <p className="text-sm font-medium mb-1">{image.category}</p>
                    <h3 className="text-xl font-bold">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Create Your Own Memories?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join us on an unforgettable journey and capture your own stunning moments
          </p>
          <a
            href="https://wa.me/917678296843?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20tours"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Book Your Tour Now
          </a>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery image"
              className="w-full h-auto"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Gallery;

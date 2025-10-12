import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TourCard from "@/components/TourCard";
import tirthanImage from "@/assets/tirthan-valley.jpg";
import tungnathImage from "@/assets/tungnath.jpg";
import zanskarImage from "@/assets/zanskar.jpg";

const DomesticTours = () => {
  const tours = [
    {
      title: "Tirthan Valley",
      image: tirthanImage,
      duration: "5 Days / 4 Nights",
      location: "Himachal Pradesh, India",
      groupSize: "Small Groups (8-12)",
      price: "₹12,999",
    },
    {
      title: "Tungnath Chandrashila Trek",
      image: tungnathImage,
      duration: "4 Days / 3 Nights",
      location: "Uttarakhand, India",
      groupSize: "Adventure Groups (10-15)",
      price: "₹9,999",
    },
    {
      title: "Zanskar Budget Trip",
      image: zanskarImage,
      duration: "7 Days / 6 Nights",
      location: "Ladakh, India",
      groupSize: "Medium Groups (12-20)",
      price: "₹18,999",
    },
    {
      title: "Zanskar Luxury Trip",
      image: zanskarImage,
      duration: "7 Days / 6 Nights",
      location: "Ladakh, India",
      groupSize: "Small Groups (6-10)",
      price: "₹29,999",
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
            Domestic Tours
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Explore the incredible beauty of India with our carefully curated domestic tour packages
          </p>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour, index) => (
              <TourCard key={index} {...tour} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Domestic Tours */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Why Choose Domestic Tours?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in">
                <h3 className="text-xl font-semibold mb-3">Diverse Landscapes</h3>
                <p className="text-muted-foreground">
                  From Himalayan peaks to serene valleys, India offers incredible diversity in a single journey.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <h3 className="text-xl font-semibold mb-3">Rich Culture</h3>
                <p className="text-muted-foreground">
                  Experience authentic local traditions, cuisine, and hospitality unique to each region.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-xl font-semibold mb-3">Budget-Friendly</h3>
                <p className="text-muted-foreground">
                  Explore stunning destinations without the high costs of international travel.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <h3 className="text-xl font-semibold mb-3">Easy Accessibility</h3>
                <p className="text-muted-foreground">
                  No visa hassles, familiar language, and convenient connectivity to most destinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DomesticTours;

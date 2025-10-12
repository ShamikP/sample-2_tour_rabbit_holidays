import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TourCard from "@/components/TourCard";
import kualaLumpurImage from "@/assets/kuala-lumpur.jpg";
import malaysiaBeachImage from "@/assets/malaysia-beach.jpg";

const InternationalTours = () => {
  const tours = [
    {
      title: "Malaysia 7 Days Package",
      image: malaysiaBeachImage,
      duration: "7 Days / 6 Nights",
      location: "Malaysia",
      groupSize: "Family Groups (15-25)",
      price: "₹45,999",
      date: "29 Nov 2025",
    },
    {
      title: "Kuala Lumpur Getaway",
      image: kualaLumpurImage,
      duration: "4 Days / 3 Nights",
      location: "Kuala Lumpur, Malaysia",
      groupSize: "Couple Friendly (10-15)",
      price: "₹32,999",
    },
    {
      title: "Malaysia 8 Days Deluxe",
      image: malaysiaBeachImage,
      duration: "8 Days / 7 Nights",
      location: "Malaysia Multi-City",
      groupSize: "Premium Groups (10-15)",
      price: "₹54,999",
      date: "29 Nov 2025",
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
            International Tours
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Discover the world beyond borders with our exciting international tour packages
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

      {/* Malaysia Highlights */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Why Malaysia?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in">
                <h3 className="text-xl font-semibold mb-3">Multicultural Experience</h3>
                <p className="text-muted-foreground">
                  Experience a beautiful blend of Malay, Chinese, and Indian cultures in one destination.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <h3 className="text-xl font-semibold mb-3">Modern & Traditional</h3>
                <p className="text-muted-foreground">
                  From futuristic skyscrapers to ancient temples, Malaysia offers the best of both worlds.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-xl font-semibold mb-3">Tropical Paradise</h3>
                <p className="text-muted-foreground">
                  Pristine beaches, lush rainforests, and crystal-clear waters await your discovery.
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <h3 className="text-xl font-semibold mb-3">Affordable Luxury</h3>
                <p className="text-muted-foreground">
                  Enjoy world-class amenities and experiences without breaking the bank.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-card p-8 rounded-xl shadow-card">
            <h2 className="text-3xl font-bold mb-6 text-center">What's Included</h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Round-trip flights from major Indian cities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Comfortable accommodation in 3-4 star hotels</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Daily breakfast and select meals</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Airport transfers and local transportation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Experienced tour guide throughout the trip</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Entry to major attractions and activities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Travel insurance and visa assistance</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InternationalTours;

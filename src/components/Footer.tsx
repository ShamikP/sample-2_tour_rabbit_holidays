import { Link } from "react-router-dom";
import { Instagram, Youtube, Phone, Mail } from "lucide-react";
import travelogyLogo from "@/assets/travelogy-logo.jpg";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Domestic Tours", path: "/domestic-tours" },
    { name: "International Tours", path: "/international-tours" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={travelogyLogo} 
                alt="Travelogy India" 
                className="h-14 w-auto bg-white rounded-lg p-1"
              />
              <span className="text-xl font-bold">Travelogy India</span>
            </div>
            <p className="text-primary-foreground/90 mb-4">
              Turning your travel dreams into reality with affordable and well-planned tours across domestic and international destinations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <a
                href="tel:+917678296843"
                className="flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>+91 76782 96843</span>
              </a>
              <a
                href="mailto:info@travelogyindia.co.in"
                className="flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>info@travelogyindia.co.in</span>
              </a>
              <div className="flex gap-4 mt-4">
                <a
                  href="https://www.instagram.com/travelogyofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background/20 p-2 rounded-lg hover:bg-background/30 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.youtube.com/@travelogy8261"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background/20 p-2 rounded-lg hover:bg-background/30 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Travelogy India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

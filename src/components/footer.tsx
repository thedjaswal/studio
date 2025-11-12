
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { href: "#", icon: Twitter, label: "Twitter" },
  { href: "#", icon: Facebook, label: "Facebook" },
  { href: "#", icon: Instagram, label: "Instagram" },
];

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/doctors", label: "Doctors" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
  { href: "/admin", label: "Admin" },
];

const serviceLinks = [
    { href: "/services", label: "Cardiology" },
    { href: "/services", label: "Dental Care" },
    { href: "/services", label: "Neurology" },
    { href: "/services", label: "Pediatrics" },
    { href: "/services", label: "Orthopedics" },
    { href: "/services", label: "Therapeutics" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t text-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo and About */}
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground">
              We offer a wide range of healthcare services to meet your needs.
            </p>
            <div className="flex gap-2 mt-4">
                {socialLinks.map(link => (
                    <Button key={link.label} variant="outline" size="icon" asChild>
                        <Link href={link.href} aria-label={link.label}><link.icon className="h-5 w-5" /></Link>
                    </Button>
                ))}
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map(link => (
                <li key={link.label}><Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-1" />
                <span>info@lifecarest.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1" />
                <span>+91 72890 01150</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1" />
                <span>Shahin Bagh, Jamia Nagar, Okhla, New Delhi 110025</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-muted-foreground">&copy; {currentYear} Lifecarest. All Rights Reserved.</p>
          <div className="flex gap-x-4 mt-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <span className="text-muted-foreground">•</span>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

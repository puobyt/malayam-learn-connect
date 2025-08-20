import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-foreground/10 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold">മലയാളം യൂണിവേഴ്സിറ്റി</h3>
                <p className="text-sm opacity-80">Malayalam University</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Empowering the global Malayalee community through quality education 
              in our mother tongue. Join thousands of learners worldwide.
            </p>
            <div className="flex space-x-3">
              <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Home
              </a>
              <a href="/courses" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                All Courses
              </a>
              <a href="/instructors" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Become an Instructor
              </a>
              <a href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </a>
              <a href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Course Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Popular Categories</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="/category/real-estate" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Real Estate
              </a>
              <a href="/category/bible-studies" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Bible Studies
              </a>
              <a href="/category/arts" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Arts & Culture
              </a>
              <a href="/category/ayurveda" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Ayurveda
              </a>
              <a href="/category/business" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Business
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">info@malayalamuniversity.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">Serving Malayalees Worldwide</span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="space-y-2 pt-4">
              <h5 className="font-medium">Stay Updated</h5>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-primary-foreground/10 border border-primary-foreground/20 rounded-md text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                />
                <Button size="sm" variant="secondary" className="bg-primary-foreground text-primary">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-primary-foreground/60">
              © 2024 Malayalam University. All rights reserved.
            </div>
            <div className="flex items-center space-x-1 text-sm text-primary-foreground/80">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>for the Malayalam community</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
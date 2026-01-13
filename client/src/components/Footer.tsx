import { Link } from "wouter";
import { Leaf, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border/40 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="w-5 h-5 text-primary" />
              <span className="font-serif text-lg font-bold">Noor Nurturing</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Raising grounded, emotionally resilient Muslim youth for today’s world through faith-based education.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Programs</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/programs/noor-within" className="hover:text-primary transition-colors">Noor Within</Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors">Ramadan Prep</Link>
              </li>
              <li>
                <span className="opacity-50">Adolescence (Coming Soon)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">Our Vision</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="mailto:hello@noornurturing.com" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Noor Nurturing Club. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

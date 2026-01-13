import { Link } from "wouter";
import { Leaf, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary/5 pt-20 pb-10 border-t border-primary/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="font-serif text-2xl font-bold text-primary">
                Noor Nurturing Club
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Bridging the gap between emotional literacy and Islamic
              spirituality. Raising grounded, resilient youth for the modern
              world.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-primary">
              Explore
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  All Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/programs/noor-within"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Noor Within
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-primary">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>noor.nurturing@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Instagram className="w-4 h-4" />
                <span>@noor.nurturing.club</span>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-accent font-medium hover:underline"
                >
                  Join the Waitlist
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Noor Nurturing Club. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-sm text-muted-foreground">
              Privacy Policy
            </span>
            <span className="text-sm text-muted-foreground">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

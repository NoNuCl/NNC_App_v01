import { WaitlistForm } from "@/components/WaitlistForm";
import { Mail, Instagram, Phone, MessageSquareText } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Have questions about our curriculum? Want to request a private cohort for your community? 
              We're here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Email Us</h3>
                  <p className="text-muted-foreground">noor.nurturing@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <MessageSquareText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">WhatsApp</h3>
                  <p className="text-muted-foreground">+1 304-917-2841</p>
                  <p className="text-sm text-muted-foreground mt-1">Mon-Fri, 9am - 5pm PKT</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Follow Us</h3>
                  <p className="text-muted-foreground">@noor.nurturing.club</p>
                </div>
              </div>
            </div>
            
             <div className="mt-12 rounded-2xl overflow-hidden shadow-lg h-64 relative">
                 {/* calm peaceful desk or writing */}
                <img 
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop"
                  alt="Contact us desk"
                  className="w-full h-full object-cover"
                />
             </div>
          </div>

          <div>
            <WaitlistForm 
              title="Send us a Message"
              description="Fill in the form below and we'll get back to you as soon as possible."
              buttonText="Send Message"
              successDescription="Your message has been sent. We'll be in touch soon."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

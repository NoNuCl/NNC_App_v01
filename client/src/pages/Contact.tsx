import { GeneralContactForm } from "@/components/forms/GeneralContactForm";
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
              Have questions about our curriculum? <br/>
              Interested in hosting a private cohort for your community?<br/>
              We are here to help.<br/>
              We also welcome feedback — your insights help us grow and serve better.
            </p>

            <div className="space-y-8">
              <div className="mt-12 rounded-2xl overflow-hidden shadow-lg h-64 relative">
                   {/* calm peaceful desk or writing */}
                  <img 
                    src="/ContactUs.png"
                    alt="Contact us desk"
                    className="w-full h-full object-cover"
                  />
               </div>
              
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
            
            
          </div>

          <div>
            <GeneralContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

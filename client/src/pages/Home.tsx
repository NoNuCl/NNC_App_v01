import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Heart, Shield, Sparkles } from "lucide-react";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            <div className="flex-1 text-center lg:text-left">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold tracking-wide mb-6"
              >
                For Parents and Guardians
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif text-primary leading-[1.1] mb-8"
              >
                Raising grounded, <br className="hidden md:block"/>
                <span className="text-accent italic">emotionally resilient</span> <br className="hidden md:block"/>
                Muslim youth.
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                Bridging the gap between emotional education and faith. 
                Equipping the next generation with the tools to navigate a complex world with Heart and Iman.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/programs/noor-within">
                  <button className="px-8 py-4 rounded-full bg-[#a5cbe5] text-primary font-semibold shadow-lg shadow-primary/25 hover:bg-accent hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                    Join Next Cohort <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
                <Link href="/about">
                  <button className="px-8 py-4 rounded-full bg-accent text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:bg-[#a5cbe5] hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                    Our Vision
                  </button>
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex-1 w-full max-w-md lg:max-w-none"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/5 rounded-[3rem] rotate-3 translate-x-4 translate-y-4" />
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop" 
                  alt="Calm morning atmosphere" 
                  className="relative z-10 rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/5]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Gap Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Using Unsplash with descriptive comment for nature/calm imagery */}
              {/* nature leaves sunlight aesthetic minimalist */}
              <img 
                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1200&auto=format&fit=crop" 
                alt="Sunlight filtering through leaves" 
                className="rounded-[2rem] shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-[2rem] shadow-lg md:block">
                <p className="font-serif text-2xl font-bold text-secondary-foreground">
                  "Verily, with hardship <br/> comes ease."<br/> (Quran; 94:5-6)
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
                The Gap We Are Bridging
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Today’s youth face unprecedented challenges: anxiety, identity crises, and a digital world that never sleeps. 
                  Too often, emotional struggles are dismissed, or faith is taught as a set of rules without connection.
                </p>
                <p>
                  At Noor Nurturing Club, we believe that emotional intelligence is sunnah. 
                  Understanding one's self is the first step to understanding one's Lord.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {[
                  { icon: Heart, label: "Emotional Awareness" },
                  { icon: Shield, label: "Identity Building" },
                  { icon: Star, label: "Faith Integration" },
                  { icon: Sparkles, label: "Life Skills" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/15 rounded-lg text-secondary">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Program */}
      <section className="py-24 bg-background text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Currently Enrolling</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Noor Within - Finding Your Feelings</h2>
          <p className="text-primary/90 max-w-2xl mx-auto text-lg mb-10">
            A 4-week transformative journey for girls aged 8-13. 
            Connecting heart, mind, and soul through interactive workshops.
          </p>
          
          <Link href="/programs/noor-within">
            <button className="px-8 py-4 rounded-full bg-[#a5cbe5] text-primary-foreground font-bold shadow-lg hover:bg-accent hover:text-white transition-all duration-300">
              View Program Details
            </button>
          </Link>
        </div>
      </section>

      {/* Quick Contact / Newsletter */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Join Our Community
            </h2>
            <p className="text-muted-foreground text-lg">
              Be the first to know about upcoming workshops, parenting resources, and youth programs.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}

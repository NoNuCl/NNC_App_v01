import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, Calendar, Clock, Users, ArrowLeft } from "lucide-react";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function ProgramNoorWithin() {
  const curriculum = [
    {
      title: "Week 1: The Inner Self",
      desc: "Understanding emotions, self-awareness, and how Allah created us perfectly."
    },
    {
      title: "Week 2: Emotional Regulation",
      desc: "Tools for anxiety and anger. The concept of Sabr (patience) as active resilience."
    },
    {
      title: "Week 3: Connection & Gratitude",
      desc: "Building relationships with empathy. The healing power of Shukr (gratitude)."
    },
    {
      title: "Week 4: The Anchored Heart",
      desc: "Dua as a conversation. Creating a personal toolkit for life's ups and downs."
    }
  ];

  const pricing = [
    { size: "Large", price: "6,000 PKR", desc: "Group of 15-20 students" },
    { size: "Medium", price: "12,000 PKR", desc: "Group of 8-12 students" },
    { size: "Small", price: "17,500 PKR", desc: "Intimate group of 4-6", recommended: true },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        <div className="mb-10">
          <Link href="/programs" className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Programs
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Featured Workshop</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mt-2 mb-6">
              Noor Within
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              A 4-week interactive online workshop designed to help young girls (ages 10-16) 
              connect with their emotions through the lens of faith.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Clock className="w-5 h-5" />
                </div>
                4 Weeks
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Users className="w-5 h-5" />
                </div>
                Ages 10-16
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Calendar className="w-5 h-5" />
                </div>
                Online (Zoom)
              </div>
            </div>
            
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h3 className="font-serif text-xl font-bold text-primary mb-4">Sibling Discount</h3>
              <p className="text-muted-foreground">
                Register two or more siblings and receive a <span className="font-bold text-accent">25% discount</span> on the second registration.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-full min-h-[400px]"
          >
             {/* abstract art calming blue green */}
             <img 
              src="https://pixabay.com/get/g292eeca4a529a499978f111207a2a8b37b670042ab370b0dbf38e984b0f5b1ca1fda50c012dc5c202921993533763e5b5faaa0f7ea1d00b026ed40f23595928c_1280.jpg" 
              alt="Calm abstract nature texture" 
              className="w-full h-full object-cover rounded-[2rem] shadow-2xl"
            />
          </motion.div>
        </div>

        {/* Curriculum */}
        <div className="mb-24 max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Program Curriculum</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {curriculum.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-accent/50 transition-colors"
              >
                <div className="text-accent font-bold text-lg mb-2">0{idx + 1}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-24">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Choose Your Cohort Size</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative bg-white rounded-2xl p-8 border ${plan.recommended ? 'border-accent shadow-xl scale-105 z-10' : 'border-border shadow-sm'}`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-primary mb-2">{plan.size} Group</h3>
                <div className="text-3xl font-serif font-bold text-foreground mb-4">{plan.price}</div>
                <p className="text-muted-foreground mb-8 pb-8 border-b">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-secondary-foreground" /> 4 Live Sessions
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-secondary-foreground" /> Digital Workbook
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-secondary-foreground" /> Parent Summary
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Registration */}
        <div className="max-w-2xl mx-auto" id="register">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-8">Secure Your Spot</h2>
          <WaitlistForm programInterest="Noor Within" />
        </div>
      </div>
    </div>
  );
}

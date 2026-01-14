import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Check, Calendar, Clock, Users, ArrowLeft } from "lucide-react";
import { WaitlistForm } from "@/components/WaitlistForm";
import { useQuery } from "@tanstack/react-query";

interface CohortStatus {
  id: string;
  name: string;
  price: string;
  capacity: number;
  currentCount: number;
  isFull: boolean;
}

export default function ProgramNoorWithin() {
  const { data: cohorts } = useQuery<CohortStatus[]>({
    queryKey: ["/api/cohorts/status"],
  });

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

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        <div className="mb-10">
          <Link href="/programs" className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Programs
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Featured Workshop</span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mt-2 mb-6 leading-tight">
              Noor Within - Finding Your Feelings
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              A 4-week interactive online workshop designed to help young girls (ages 8-13) 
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
                Ages 8-13
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Calendar className="w-5 h-5" />
                </div>
                Online (Zoom)
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative lg:max-h-[300px]"
          >
             <img 
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1200&auto=format&fit=crop" 
              alt="Calm abstract nature texture" 
              className="w-full h-[300px] object-cover rounded-[2rem] shadow-xl"
            />
          </motion.div>
        </div>

        {/* Detailed Description */}
        <div className="max-w-4xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-muted-foreground"
          >
            <h2 className="text-3xl font-serif font-bold text-primary mb-6">About the Program</h2>
            <p className="mb-6 leading-relaxed">
              The "Noor Within" workshop is more than just an educational program; it is a journey of self-discovery and emotional literacy. In a world that often feels overwhelming, we provide young girls with a safe, faith-centered space to explore their inner landscape.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-secondary/30 p-8 rounded-2xl border border-secondary/50">
                <h3 className="text-xl font-bold text-primary mb-4">Why Emotional Literacy?</h3>
                <p className="text-base leading-relaxed">
                  Understanding emotions is the first step toward resilience. By naming their feelings and understanding their purpose, girls learn that every emotion is a gift from Allah, designed to help them navigate life.
                </p>
              </div>
              <div className="bg-secondary/30 p-8 rounded-2xl border border-secondary/50">
                <h3 className="text-xl font-bold text-primary mb-4">Faith-Centered Approach</h3>
                <p className="text-base leading-relaxed">
                  We integrate Islamic concepts like Sabr (patience), Shukr (gratitude), and Dua (supplication) into modern psychological frameworks, creating a holistic toolkit for mental and spiritual well-being.
                </p>
              </div>
            </div>
            <div className="mt-12 space-y-4">
              <h3 className="text-2xl font-serif font-bold text-primary">Key Benefits</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-border">
                  <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <span>Develop a healthy vocabulary for complex emotions</span>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-border">
                  <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <span>Learn practical calming techniques rooted in Sunnah</span>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-border">
                  <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <span>Build confidence and positive self-identity</span>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-border">
                  <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <span>Connect with a supportive community of peers</span>
                </li>
              </ul>
            </div>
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

        {/* Pricing & Cohort Size */}
        <div className="mb-24">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Choose Your Cohort Size</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {cohorts?.map((cohort, idx) => (
              <div 
                key={cohort.id} 
                className={`relative bg-white rounded-2xl p-8 border ${cohort.id === 'small' ? 'border-accent shadow-xl scale-105 z-10' : 'border-border shadow-sm'} ${cohort.isFull ? 'opacity-60' : ''}`}
              >
                {cohort.id === 'small' && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-primary mb-2">{cohort.name}</h3>
                <div className="text-3xl font-serif font-bold text-foreground mb-4">{cohort.price} PKR</div>
                <p className="text-muted-foreground mb-8 pb-8 border-b">
                  {cohort.isFull ? (
                    <span className="text-destructive font-semibold text-sm">This cohort is currently full</span>
                  ) : (
                    <span>Limited spots available ({cohort.capacity - cohort.currentCount} remaining)</span>
                  )}
                </p>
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

          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 max-w-4xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-primary mb-4">Sibling Discount</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Register two or more siblings and receive a <span className="font-bold text-accent">25% discount</span> on the second registration.
            </p>
          </div>
        </div>

        {/* Registration */}
        <div className="max-w-2xl mx-auto" id="register">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-8">Secure Your Spot</h2>
          <WaitlistForm programInterest="Noor Within" showCohortSelection />
        </div>
      </div>
    </div>
  );
}

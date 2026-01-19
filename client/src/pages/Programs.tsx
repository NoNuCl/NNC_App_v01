import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    id: "noor-within",
    title: "Noor Within",
    status: "enrolling",
    desc: "Our flagship 4-week workshop for girls 8-13. Connecting emotional literacy with Islamic values.",
    link: "/programs/noor-within"
  },
  {
    id: "ramadan",
    title: "Ramadan Program",
    status: "enrolling",
    desc: "Specialized program designed to enrich your spiritual journey during the blessed month of Ramadan.",
    link: "/programs/ramadan"
  },
  {
    id: "puberty",
    title: "Puberty & Adolescence",
    status: "coming_soon",
    desc: "Navigating physical and emotional changes with dignity, modesty, and confidence.",
    link: "/programs/puberty"
  }
];

const getStatusDetails = (status: string) => {
  switch (status) {
    case "enrolling":
      return { 
        label: "Enrolling Now", 
        color: "bg-primary text-white",
        badge: "bg-white/10 text-white"
      };
    case "coming_soon":
      return { 
        label: "Coming Soon", 
        color: "bg-white border border-border text-foreground",
        badge: "bg-primary/10 text-primary"
      };
    default:
      return { 
        label: "Seasonal", 
        color: "bg-accent text-white",
        badge: "bg-white/20 text-white"
      };
  }
};

export default function Programs() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Our Programs</h1>
          <p className="text-xl text-muted-foreground">
            Thoughtfully designed experiences to nurture the hearts and minds of the next generation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => {
            const details = getStatusDetails(program.status);
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-2xl p-8 flex flex-col h-full ${program.status === 'coming_soon' ? 'shadow-sm' : 'shadow-xl'} ${details.color}`}
              >
                <div className={`
                  ${details.badge}
                  self-start px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-6
                `}>
                  {details.label}
                </div>
                
                <h3 className={`text-2xl font-serif font-bold mb-4 ${program.status === 'coming_soon' ? 'text-primary' : 'text-inherit'}`}>
                  {program.title}
                </h3>
                <p className={`mb-8 leading-relaxed ${program.status === 'coming_soon' ? 'text-muted-foreground' : 'text-white/80'}`}>
                  {program.desc}
                </p>
                
                <div className="mt-auto">
                  <Link href={program.link}>
                    <button className={`
                      flex items-center gap-2 font-bold transition-all hover:gap-3
                      ${program.status === 'coming_soon' ? 'text-accent' : 'text-white'}
                    `}>
                      {program.status === 'coming_soon' ? "Notify Me When Ready" : "Learn More"} <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    id: "noor-within",
    title: "Noor Within",
    status: ["enrolling"],
    desc: "Our flagship 4-week workshop for girls 8-13. Connecting emotional literacy with Islamic values.",
    link: "/programs/noor-within"
  },
  {
    id: "ramadan",
    title: "Anchored in Ramadan",
    status: ["coming_soon", "seasonal"],
    desc: "Specialized program designed to enrich your spiritual journey during the blessed month of Ramadan.",
    link: "/programs/ramadan"
  },
  {
    id: "puberty",
    title: "Puberty & Adolescence",
    status: ["coming_soon"],
    desc: "Navigating physical and emotional changes with dignity, modesty, and confidence.",
    link: "/programs/puberty"
  }
];

const getStatusDetails = (status: string) => {
  switch (status) {
    case "enrolling":
      return { 
        label: "Enrolling Now", 
        badge: "bg-green-200 text-green-600 border-green-600"
      };
    case "coming_soon":
      return { 
        label: "Coming Soon", 
        badge: "bg-accent/80 text-primary border-primary/80"
      };
    case "seasonal":
      return { 
        label: "Seasonal", 
        badge: "bg-amber-100 text-amber-500 border-amber-500"
      };
    default:
      return { 
        label: status, 
        badge: "bg-secondary/10 text-primary/80"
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
            const isComingSoon = program.status.includes("coming_soon");
            const cardBg = isComingSoon 
              ? "bg-primary/30 text-primary" 
              : "bg-white border border-border text-primary";

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-2xl p-8 flex flex-col h-full shadow-lg ${cardBg}`}
              >
                <div className="flex flex-wrap gap-2 mb-6">
                  {program.status.map(s => {
                    const details = getStatusDetails(s);
                    return (
                      <div 
                        key={s}
                        className={`
                          ${isComingSoon ? details.badge : details.badge}
                          px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border
                        `}
                      >
                        {details.label}
                      </div>
                    );
                  })}
                </div>
                
                <h3 className={`text-2xl font-serif font-bold mb-4 ${isComingSoon ? 'text-primary' : 'text-inherit'}`}>
                  {program.title}
                </h3>
                <p className={`mb-8 leading-relaxed ${isComingSoon ? 'text-muted-foreground' : 'text-primary/90'}`}>
                  {program.desc}
                </p>
                
                <div className="mt-auto">
                  <Link href={program.link}>
                    <button className={`
                      flex items-center gap-2 font-bold transition-all hover:gap-3
                      ${isComingSoon ? 'text-primary' : 'text-primary'}
                    `}>
                      {isComingSoon ? "Notify Me When Ready" : "Enroll Now"} <ArrowRight className="w-4 h-4" />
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

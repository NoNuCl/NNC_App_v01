import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    id: "noor-within",
    title: "Noor Within",
    status: "Enrolling Now",
    desc: "Our flagship 4-week workshop for girls 8-13. Connecting emotional literacy with Islamic values.",
    color: "bg-accent text-primary-foreground",
    link: "/programs/noor-within"
  },
  {
    id: "ramadan",
    title: "Ramadan Program",
    status: "Enrolling Now",
    desc: "Specialized program designed to enrich your spiritual journey during the blessed month of Ramadan.",
    color: "bg-accent text-primary",
    link: "/programs/ramadan"
  },
  {
    id: "puberty",
    title: "Puberty & Adolescence",
    status: "Coming Soon",
    desc: "Navigating physical and emotional changes with dignity, modesty, and confidence.",
    color: "bg-white border border-border text-foreground",
    link: null
  }
];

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
          {programs.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-2xl p-8 flex flex-col h-full ${program.color === 'bg-white border border-border text-foreground' ? 'shadow-sm' : 'shadow-xl'}`}
            >
              <div className={`
                ${program.color.includes('bg-primary') ? 'bg-white/10' : 'bg-primary/10 text-primary'} 
                ${program.color.includes('bg-accent') ? 'bg-white/20' : ''}
                self-start px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-6
              `}>
                {program.status}
              </div>
              
              <h3 className={`text-2xl font-serif font-bold mb-4 ${program.color.includes('bg-white') ? 'text-primary' : 'text-inherit'}`}>
                {program.title}
              </h3>
              <p className={`mb-8 leading-relaxed ${program.color.includes('bg-white') ? 'text-muted-foreground' : 'text-white/80'}`}>
                {program.desc}
              </p>
              
              <div className="mt-auto">
                {program.link ? (
                  <Link href={program.link}>
                    <button className={`
                      flex items-center gap-2 font-bold transition-all hover:gap-3
                      ${program.color.includes('bg-white') ? 'text-accent' : 'text-white'}
                    `}>
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                ) : (
                  <button disabled className="opacity-50 font-medium cursor-not-allowed">
                    Notify Me When Ready
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

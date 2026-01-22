import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, Calendar, Award } from "lucide-react";
import { GeneralContactForm } from "@/components/forms/GeneralContactForm";

export default function ProgramPuberty() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        <div className="mb-10">
          <Link
            href="/programs"
            className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Programs
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm">
              Coming Soon
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mt-2 mb-6 leading-tight">
              Puberty & Adolescence
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Navigating physical and emotional changes with dignity, modesty,
              and confidence. A comprehensive program designed to support youth
              through their transition into adulthood.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Clock className="w-5 h-5" />
                </div>
                8 Weeks
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Users className="w-5 h-5" />
                </div>
                Teens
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
            className="relative lg:h-[400px]"
          >
            <img
              src="/puberty flowers with logo.png"
              alt="Teens learning and growing"
              className="w-full h-full object-cover rounded-[2rem] shadow-xl"
            />
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-8">
            Notify Me When Ready
          </h2>
          <GeneralContactForm />
        </div>
      </div>
    </div>
  );
}

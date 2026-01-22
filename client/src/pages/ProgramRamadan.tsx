import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, Calendar, Clock, Users, ArrowLeft, Award } from "lucide-react";
import { ProgramRegistrationForm } from "@/components/forms/ProgramRegistrationForm";
import { useQuery } from "@tanstack/react-query";

// Cohort definitions managed locally on the page
// Status options: 'open', 'full', 'closed', 'coming_soon'
const COHORTS = [
  {
    id: "ramadan-small",
    name: "Ramadan (Weekend)",
    price: "100",
    capacity: 6,
    status: "coming_soon",
    isPopular: false,
    offerings: [
      "Ramadan Live Weekly Sessions",
      "Digital Guidebook",
      "Digital Resources",
    ],
  },
  {
    id: "ramadan-medium",
    name: "Ramadan (Weekday)",
    price: "100",
    capacity: 12,
    status: "coming_soon",
    isPopular: false,
    offerings: [
      "Ramadan Daily Sessions",
      "Digital Guidebook",
      "Digital Resources",
    ],
  },
];

interface CohortStatus {
  id: string;
  name: string;
  price: string;
  capacity: number;
  currentCount: number;
  isFull: boolean;
}

const getGridClass = (count: number) => {
  if (count === 1) return "grid-cols-1 max-w-2xl mx-auto";
  if (count === 2) return "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto";
  if (count === 3) return "grid-cols-1 md:grid-cols-3";
  if (count === 4) return "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto";
  return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
};

const FlexibleGrid = ({
  children,
  count,
}: {
  children: React.ReactNode[];
  count: number;
}) => {
  if (count === 5) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {children.slice(0, 2)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {children.slice(2)}
        </div>
      </div>
    );
  }
  return <div className={`grid gap-8 ${getGridClass(count)}`}>{children}</div>;
};

// Update these styles to change the look of the status badges
const getStatusDisplay = (cohortStatus: string, isFull: boolean) => {
  if (cohortStatus === "closed")
    return {
      text: "Registrations Closed",
      color: "text-destructive",
      bg: "bg-destructive/10",
    };
  if (cohortStatus === "coming_soon")
    return { text: "Coming Soon", color: "text-accent", bg: "bg-accent/10" };
  if (isFull || cohortStatus === "full")
    return {
      text: "Cohort Full",
      color: "text-orange-600",
      bg: "bg-orange-50",
    };
  return {
    text: "Registrations Open",
    color: "text-green-600",
    bg: "bg-green-50",
  };
};

export default function ProgramRamadan() {
  const { data: cohortsStatus } = useQuery<CohortStatus[]>({
    queryKey: ["/api/cohorts/status"],
  });

  const descriptionBlocks = [
    {
      title: "Ramadan Preparation",
      content:
        "Make the most of the holy month with guided spiritual and emotional preparation.",
    },
    {
      title: "Faith-Centered Approach",
      content:
        "Deepen your connection with Allah through specialized Ramadan themes.",
    },
  ];

  const benefits = [
    "Develop spiritual habits",
    "Learn Ramadan-specific calming techniques",
    "Build a supportive Ramadan community",
    "Interactive learning sessions",
  ];

  const curriculum = [
    {
      title: "Week 1: Intention & Prep",
      desc: "Setting goals and preparing the heart for Ramadan.",
    },
    {
      title: "Week 2: The Fasting Heart",
      desc: "Emotional regulation and spiritual depth during fasting.",
    },
    {
      title: "Week 3: Connection with Quran",
      desc: "Building a living relationship with the Word of Allah.",
    },
    {
      title: "Week 4: Last Ten Nights",
      desc: "Maximizing the most blessed nights of the year.",
    },
  ];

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
              Special Program
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mt-2 mb-6 leading-tight">
              Ramadan Program
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              A specialized program designed to enrich your spiritual journey
              during the blessed month of Ramadan.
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
                Girls Ages 8-13
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Calendar className="w-5 h-5" />
                </div>
                Online (Zoom)
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                  <Award className="w-5 h-5" />
                </div>
                Certificate
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative lg:h-[320px]"
          >
            <img
              src="/RamadanLogo.png"
              alt="Ramadan themed image"
              className="w-full h-full object-cover rounded-[2rem] shadow-xl"
            />
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-muted-foreground"
          >
            <h2 className="text-3xl font-serif font-bold text-primary mb-6 text-center">
              About the Program
            </h2>
            <p className="mb-12 leading-relaxed text-center max-w-3xl mx-auto">
              This program is dedicated to helping you find inner peace and
              spiritual growth during Ramadan.
            </p>

            <FlexibleGrid count={descriptionBlocks.length}>
              {descriptionBlocks.map((block, idx) => (
                <div
                  key={idx}
                  className="bg-secondary/30 p-8 rounded-2xl border border-secondary/50 h-full"
                >
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {block.title}
                  </h3>
                  <p className="text-base leading-relaxed">{block.content}</p>
                </div>
              ))}
            </FlexibleGrid>

            <div className="mt-20">
              <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">
                Key Benefits
              </h3>
              <FlexibleGrid count={benefits.length}>
                {benefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-white p-6 rounded-xl shadow-sm border border-border h-full"
                  >
                    <Check className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </FlexibleGrid>
            </div>
          </motion.div>
        </div>

        <div className="mb-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">
            Program Curriculum
          </h2>
          <FlexibleGrid count={curriculum.length}>
            {curriculum.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-accent/50 transition-colors h-full"
              >
                <div className="text-accent font-bold text-lg mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </FlexibleGrid>
        </div>

        <div className="mb-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">
            Choose Your Cohort
          </h2>
          <FlexibleGrid count={COHORTS.length}>
            {COHORTS.map((cohort, idx) => {
              const statusData = cohortsStatus?.find((s) => s.id === cohort.id);
              const isFull = statusData?.isFull || false;
              const display = getStatusDisplay(cohort.status, isFull);
              const isDisabled =
                cohort.status === "closed" ||
                cohort.status === "coming_soon" ||
                isFull;

              return (
                <div
                  key={cohort.id}
                  className={`relative bg-white rounded-2xl p-8 border h-full flex flex-col transition-all ${cohort.isPopular && !isDisabled ? "border-accent shadow-xl scale-105 z-10" : "border-border shadow-sm"} ${isDisabled ? "opacity-75 grayscale-[0.5]" : ""}`}
                >
                  {cohort.isPopular && !isDisabled && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${display.bg} ${display.color}`}
                    >
                      {display.text}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold text-primary mb-2">
                    {cohort.name}
                  </h3>
                  <div className="text-xl font-serif font-bold text-foreground mb-4">
                    {cohort.price} USD
                  </div>
                  <div className="text-muted-foreground mb-8 pb-8 border-b">
                    {cohort.status === "open" && !isFull ? (
                      <span>
                        Spots available (
                        {cohort.capacity - (statusData?.currentCount || 0)}{" "}
                        remaining)
                      </span>
                    ) : (
                      <span className="italic">{display.text}</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {cohort.offerings.map((offering, oIdx) => (
                      <li
                        key={oIdx}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <Check className="w-4 h-4 text-secondary-foreground mt-0.5 shrink-0" />
                        <span>{offering}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </FlexibleGrid>
        </div>

        <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 max-w-4xl mx-auto mt-20">
          <h3 className="font-serif text-2xl font-bold text-primary mb-4">
            Registration Process
          </h3>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            1. Fill the application form below.
            <br />
            2. Receive registration/payment details via email.
            <br />
            3. Upon successful registration, participants will receive workshop
            materials.
          </p>
          <div className="pt-6 border-t border-primary/10">
            <h4 className="font-bold text-primary mb-2">Sibling Discount</h4>
            <p className="text-muted-foreground">
              Register two or more siblings and receive a{" "}
              <span className="font-bold text-accent">25% discount</span> on
              additional registrations.
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mt-20" id="register">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-8">
            Secure Your Spot
          </h2>
          <ProgramRegistrationForm
            programInterest="Ramadan Program"
            cohorts={COHORTS}
          />
        </div>
      </div>
    </div>
  );
}

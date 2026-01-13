import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6">
            Our Story & Vision
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are educators, psychologists, and parents who realized something was missing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 md:order-1 prose prose-lg prose-headings:font-serif prose-headings:text-primary text-muted-foreground">
            <h3>Why We Started</h3>
            <p>
              In our work with youth, we noticed a disconnect. Young people were either receiving secular emotional education that ignored their spiritual reality, or religious education that ignored their emotional reality.
            </p>
            <p>
              We created Noor Nurturing Club to weave these two threads back together. To show that Islam is not just a list of do's and don'ts, but a complete framework for emotional wellness.
            </p>
            <h3>Our Methodology</h3>
            <p>
              Our programs are built on the intersection of modern psychology and Islamic spirituality (Tazkiyah). We use storytelling, interactive reflection, and practical tools to make deep concepts accessible to young minds.
            </p>
          </div>
          <div className="order-1 md:order-2">
            {/* calm water ripples reflection */}
            <img 
              src="https://pixabay.com/get/g286decb07bb9c630d2180d9d120cc12c53b39ca8e4b30164431982f0ad4884b196cb200d2540eda74b07e867489d647e6cbd5a6666e6cba2c5e3dc42829a12a3_1280.jpg" 
              alt="Calm water reflecting nature" 
              className="rounded-[2rem] shadow-2xl rotate-2"
            />
          </div>
        </div>

        <div className="bg-secondary/20 rounded-3xl p-12 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-serif font-bold text-primary mb-6">Our Promise</h3>
          <p className="text-lg text-foreground/80 leading-relaxed italic">
            "To provide a safe, nurturing space where your child feels heard, understood, and connected to their Creator through the language of their own heart."
          </p>
        </div>
      </div>
    </div>
  );
}

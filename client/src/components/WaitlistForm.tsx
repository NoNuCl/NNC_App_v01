import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function WaitlistForm({ programInterest = "general" }: { programInterest?: string }) {
  const { mutate, isPending } = useCreateLead();
  
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      parentName: "",
      email: "",
      childAge: undefined,
      phone: "",
      message: "",
      programInterest,
    },
  });

  const onSubmit = (data: InsertLead) => {
    mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/10 p-8 md:p-10"
    >
      <div className="mb-8">
        <h3 className="text-2xl font-serif font-bold text-primary mb-2">Start Your Journey</h3>
        <p className="text-muted-foreground">
          Join our waiting list or inquire about upcoming cohorts. We'd love to hear from you.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Parent's Name</label>
          <input
            {...form.register("parentName")}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="e.g. Sarah Khan"
          />
          {form.formState.errors.parentName && (
            <p className="text-sm text-destructive">{form.formState.errors.parentName.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email Address</label>
            <input
              type="email"
              {...form.register("email")}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="sarah@example.com"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Phone Number</label>
            <input
              {...form.register("phone")}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="+92 300 1234567"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Child's Age</label>
          <input
            type="number"
            {...form.register("childAge", { valueAsNumber: true })}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="e.g. 12"
          />
          {form.formState.errors.childAge && (
            <p className="text-sm text-destructive">{form.formState.errors.childAge.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Message (Optional)</label>
          <textarea
            {...form.register("message")}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
            placeholder="Any specific questions or concerns?"
          />
        </div>

        <input type="hidden" {...form.register("programInterest")} />

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </>
          ) : (
            "Submit Inquiry"
          )}
        </button>
      </form>
    </motion.div>
  );
}

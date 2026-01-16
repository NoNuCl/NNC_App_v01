import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";

export function GeneralContactForm() {
  const { toast } = useToast();
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      parentName: "",
      email: "",
      childAge: null,
      phone: "",
      message: "",
      programInterest: "general",
      cohortId: null,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertLead) => {
      await apiRequest("POST", "/api/leads", data);
    },
    onSuccess: () => {
      toast({ title: "Message Sent", description: "Thank you for reaching out. We'll be in touch soon." });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
    },
    onError: (error: Error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/10 p-8 md:p-10">
      <div className="mb-8">
        <h3 className="text-2xl font-serif font-bold text-primary mb-2">Get in Touch</h3>
        <p className="text-muted-foreground">Have a question? We're here to help.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField control={form.control} name="parentName" render={({ field }) => (
              <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} value={field.value || ""} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="email@example.com" {...field} value={field.value || ""} /></FormControl><FormMessage /></FormItem>
            )} />
          </div>
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="Your phone number" {...field} value={field.value || ""} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="message" render={({ field }) => (
            <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea placeholder="How can we help you?" className="resize-none rounded-xl" {...field} value={field.value || ""} /></FormControl><FormMessage /></FormItem>
          )} />
          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-accent transition-all py-6 rounded-xl text-lg font-bold" disabled={mutation.isPending}>
            {mutation.isPending ? <><Loader2 className="w-5 h-5 animate-spin mr-2" />Sending...</> : "Send Message"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
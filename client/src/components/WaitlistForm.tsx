import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2 } from "lucide-react";
import { z } from "zod";

interface WaitlistFormProps {
  programInterest?: string;
  showCohortSelection?: boolean;
  cohorts?: Array<{ id: string; name: string; status?: string }>;
  title?: string;
  description?: string;
  buttonText?: string;
  successDescription?: string;
}

export function WaitlistForm({ 
  programInterest = "general", 
  showCohortSelection = false,
  cohorts: localCohorts,
  title = "Secure Your Spot",
  description = "Select your preferred cohort and fill in your details to join the next session.",
  buttonText = "Join the Next Cohort",
  successDescription = "You've been added to our list. We'll be in touch soon."
}: WaitlistFormProps) {
  const { toast } = useToast();
  
  const { data: cohortsStatus } = useQuery<any[]>({
    queryKey: ["/api/cohorts/status"],
    enabled: showCohortSelection,
  });

  const customSchema = insertLeadSchema.extend({
    childAge: showCohortSelection ? z.number().min(1, "Age is required") : z.number().optional().nullable(),
    cohortId: showCohortSelection ? z.string().min(1, "Please select a cohort size") : z.string().optional().nullable(),
  });

  const form = useForm<InsertLead>({
    resolver: zodResolver(customSchema),
    defaultValues: {
      parentName: "",
      email: "",
      childAge: undefined as any,
      phone: "",
      message: "",
      programInterest,
      cohortId: undefined as any,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertLead) => {
      await apiRequest("POST", "/api/leads", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: successDescription,
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/cohorts/status"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/10 p-8 md:p-10">
      <div className="mb-8">
        <h3 className="text-2xl font-serif font-bold text-primary mb-2">{title}</h3>
        <p className="text-muted-foreground">
          {description}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="parentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{showCohortSelection ? "Parent's Name" : "Full Name"}</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Sarah Khan" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="sarah@example.com" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+92 300 1234567" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="childAge"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{showCohortSelection ? "Child's Age" : "Child's Age (Optional)"}</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="e.g. 10" 
                      {...field} 
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(e.target.value === "" ? undefined : parseInt(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {showCohortSelection && (
            <FormField
              control={form.control}
              name="cohortId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Cohort Size</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || undefined}>
                    <FormControl>
                      <SelectTrigger className="py-6 rounded-xl bg-white">
                        <SelectValue placeholder="Select a cohort" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white z-[9999]">
                      {(localCohorts || []).map((cohort) => {
                        const statusData = cohortsStatus?.find(s => s.id === cohort.id);
                        const isFull = statusData?.isFull || false;
                        const isClosed = cohort.status === 'closed';
                        const isComingSoon = cohort.status === 'coming_soon';
                        const isDisabled = isFull || isClosed || isComingSoon;

                        let label = cohort.name;
                        if (isFull) label += " (Full)";
                        else if (isClosed) label += " (Closed)";
                        else if (isComingSoon) label += " (Coming Soon)";

                        return (
                          <SelectItem 
                            key={cohort.id} 
                            value={cohort.id}
                            disabled={isDisabled}
                          >
                            {label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{showCohortSelection ? "Additional Message (Optional)" : "Your Message"}</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder={showCohortSelection ? "Anything else you'd like to share?" : "Tell us how we can help you."}
                    className="resize-none rounded-xl"
                    {...field} 
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-primary text-primary-foreground hover:bg-accent transition-all py-6 rounded-xl text-lg font-bold"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Processing...
              </>
            ) : (
              buttonText
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}

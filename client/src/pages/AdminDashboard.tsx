import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Lead } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle, Mail, Lock } from "lucide-react";

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "OK") {
      setIsAuthenticated(true);
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Incorrect password.",
      });
    }
  };

  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    enabled: isAuthenticated,
  });

  const { data: cohortsStatus } = useQuery<any[]>({
    queryKey: ["/api/cohorts/status"],
    enabled: isAuthenticated,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number, status: string }) => {
      await apiRequest("PATCH", `/api/admin/leads/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/cohorts/status"] });
      toast({ title: "Status Updated" });
    }
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/10 px-6">
        <Card className="w-full max-w-md shadow-2xl border-primary/10">
          <CardHeader className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-serif">Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="py-6 text-center text-lg tracking-widest"
                />
              </div>
              <Button type="submit" className="w-full py-6 text-lg font-bold">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container mx-auto pt-24 pb-20 px-6">
      <h1 className="text-4xl font-serif font-bold text-primary mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {cohortsStatus?.map(cohort => (
          <Card key={cohort.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{cohort.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cohort.currentCount} / {cohort.capacity}</div>
              <p className="text-sm text-muted-foreground">Spots Filled</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Registrations</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Cohort</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads?.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="font-medium">{lead.parentName}</TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-secondary/20">
                      {lead.programInterest}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {lead.cohortId ? (
                      <Badge variant="outline" className="bg-primary/5">
                        {lead.cohortId}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground italic text-sm">General Inquiry</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={lead.status === 'confirmed' ? 'default' : lead.status === 'paid' ? 'outline' : 'secondary'}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    {lead.status === 'pending' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => updateStatusMutation.mutate({ id: lead.id, status: 'paid' })}
                      >
                        <Mail className="w-4 h-4 mr-2" /> Mark Paid
                      </Button>
                    )}
                    {lead.status === 'paid' && (
                      <Button 
                        size="sm"
                        onClick={() => updateStatusMutation.mutate({ id: lead.id, status: 'confirmed' })}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" /> Confirm Spot
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

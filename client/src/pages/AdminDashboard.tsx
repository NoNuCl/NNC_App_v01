import { useState, useMemo } from "react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle, Mail, Lock, Trash2, ArrowUpDown, Search, ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 10;

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortConfig, setSortConfig] = useState<{ key: keyof Lead; direction: 'asc' | 'desc' } | null>(null);
  const [pages, setPages] = useState<Record<string, number>>({
    registrations: 1,
    contact: 1,
    general: 1
  });
  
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

  const deleteLeadMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/leads/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/cohorts/status"] });
      toast({ title: "Lead Deleted" });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  });

  const requestSort = (key: keyof Lead) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const processLeads = (leadsToProcess: Lead[]) => {
    let result = leadsToProcess.filter(lead => {
      const matchesSearch = lead.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.programInterest?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.cohortId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.message?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (aValue === bValue) return 0;
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;
        
        const comparison = aValue < bValue ? -1 : 1;
        return sortConfig.direction === 'asc' ? comparison : -comparison;
      });
    }
    
    return result;
  };

  const categorizedLeads = useMemo(() => {
    if (!leads) return { registrations: [], contactInquiries: [], generalInquiries: [] };
    
    return {
      registrations: processLeads(leads.filter(l => l.cohortId !== null)),
      contactInquiries: processLeads(leads.filter(l => l.cohortId === null && l.programInterest === 'general')),
      generalInquiries: processLeads(leads.filter(l => l.cohortId === null && l.programInterest !== 'general')),
    };
  }, [leads, searchTerm, sortConfig, statusFilter]);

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

  const Pagination = ({ totalItems, currentPage, onPageChange }: { totalItems: number, currentPage: number, onPageChange: (page: number) => void }) => {
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-between px-2 py-4 border-t">
        <div className="text-sm text-muted-foreground">
          Showing {Math.min(totalItems, (currentPage - 1) * ITEMS_PER_PAGE + 1)} to {Math.min(totalItems, currentPage * ITEMS_PER_PAGE)} of {totalItems} entries
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  };

  const LeadTable = ({ data, showCohort = true, tabKey }: { data: Lead[], showCohort?: boolean, tabKey: string }) => {
    const currentPage = pages[tabKey] || 1;
    const paginatedData = data.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    return (
      <div className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead onClick={() => requestSort('parentName')} className="cursor-pointer hover:text-primary">
                <div className="flex items-center gap-2">Name <ArrowUpDown className="h-4 w-4" /></div>
              </TableHead>
              <TableHead onClick={() => requestSort('email')} className="cursor-pointer hover:text-primary">
                <div className="flex items-center gap-2">Email <ArrowUpDown className="h-4 w-4" /></div>
              </TableHead>
              <TableHead onClick={() => requestSort('programInterest')} className="cursor-pointer hover:text-primary">
                <div className="flex items-center gap-2">Program <ArrowUpDown className="h-4 w-4" /></div>
              </TableHead>
              {showCohort && (
                <TableHead onClick={() => requestSort('cohortId')} className="cursor-pointer hover:text-primary">
                  <div className="flex items-center gap-2">Cohort <ArrowUpDown className="h-4 w-4" /></div>
                </TableHead>
              )}
              <TableHead onClick={() => requestSort('status')} className="cursor-pointer hover:text-primary">
                <div className="flex items-center gap-2">Status <ArrowUpDown className="h-4 w-4" /></div>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.parentName}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-secondary/20">
                    {lead.programInterest}
                  </Badge>
                </TableCell>
                {showCohort && (
                  <TableCell>
                    {lead.cohortId ? (
                      <Badge variant="outline" className="bg-primary/5">
                        {lead.cohortId}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground italic text-sm">N/A</span>
                    )}
                  </TableCell>
                )}
                <TableCell>
                  <Select 
                    value={lead.status || 'pending'} 
                    onValueChange={(value) => updateStatusMutation.mutate({ id: lead.id, status: value })}
                  >
                    <SelectTrigger className="w-[130px] h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this entry?")) {
                        deleteLeadMutation.mutate(lead.id);
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination 
          totalItems={data.length} 
          currentPage={currentPage} 
          onPageChange={(page) => setPages(prev => ({ ...prev, [tabKey]: page }))} 
        />
      </div>
    );
  };

  return (
    <div className="container mx-auto pt-24 pb-20 px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <h1 className="text-4xl font-serif font-bold text-primary">Admin Dashboard</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search all tables..." 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPages({ registrations: 1, contact: 1, general: 1 });
              }}
              className="pl-9"
            />
          </div>
          <Select 
            value={statusFilter} 
            onValueChange={(value) => {
              setStatusFilter(value);
              setPages({ registrations: 1, contact: 1, general: 1 });
            }}
          >
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {cohortsStatus?.map(cohort => (
          <Card key={cohort.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{cohort.name || cohort.id}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cohort.currentCount} / {cohort.capacity}</div>
              <p className="text-sm text-muted-foreground">Spots Filled</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="registrations" className="space-y-6">
        <TabsList className="bg-secondary/10 p-1 rounded-xl">
          <TabsTrigger value="registrations" className="rounded-lg px-6">
            Program Registrations ({categorizedLeads.registrations.length})
          </TabsTrigger>
          <TabsTrigger value="contact" className="rounded-lg px-6">
            Contact Inquiries ({categorizedLeads.contactInquiries.length})
          </TabsTrigger>
          <TabsTrigger value="general" className="rounded-lg px-6">
            Other Inquiries ({categorizedLeads.generalInquiries.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="registrations">
          <Card>
            <CardHeader>
              <CardTitle>Cohort Enrollments</CardTitle>
            </CardHeader>
            <CardContent>
              <LeadTable data={categorizedLeads.registrations} tabKey="registrations" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle>General Contact Form Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <LeadTable data={categorizedLeads.contactInquiries} showCohort={false} tabKey="contact" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Other Leads & Inquiries</CardTitle>
            </CardHeader>
            <CardContent>
              <LeadTable data={categorizedLeads.generalInquiries} showCohort={false} tabKey="general" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  Search,
  User,
  LayoutDashboard,
  Ticket,
  Users,
  Building2,
  BarChart3,
  Settings,
  MoreVertical,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  Plus,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "General", active: false },
  { icon: Ticket, label: "Tickets", active: true },
  { icon: Users, label: "Contacts", active: false },
  { icon: Building2, label: "Companies", active: false },
  { icon: BarChart3, label: "Reports", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const TABS = [
  "Dashboard",
  "Tickets",
  "Contacts",
  "Companies",
  "Reports",
  "Settings",
];

const TICKETS = [
  {
    id: "TKT-001",
    subject: "Website Login Issue",
    status: "Open",
    priority: "Medium",
    assignee: "John Doe",
    createdAt: "5h ago",
  },
  {
    id: "TKT-002",
    subject: "Server Performance",
    status: "In Progress",
    priority: "High",
    assignee: "Aman",
    createdAt: "3h ago",
  },
  {
    id: "TKT-003",
    subject: "Billing Inquiry",
    status: "Open",
    priority: "Medium",
    assignee: "Sarah",
    createdAt: "3h ago",
  },
  {
    id: "TKT-004",
    subject: "Mobile App Bug",
    status: "Backlog",
    priority: "Low",
    assignee: "Sarah",
    createdAt: "1d ago",
  },
  {
    id: "TKT-005",
    subject: "Feature Request",
    status: "Open",
    priority: "Medium",
    assignee: "Michael",
    createdAt: "1d ago",
  },
  {
    id: "TKT-006",
    subject: "Data Sync Issue",
    status: "In Progress",
    priority: "High",
    assignee: "John",
    createdAt: "1h ago",
  },
  {
    id: "TKT-007",
    subject: "Account Recovery",
    status: "Open",
    priority: "Low",
    assignee: "Emma",
    createdAt: "3d ago",
  },
];

function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ email: string; name: string } | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState("Tickets");
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/");
    } else {
      setUser({ email: "admin@proto-crm.com", name: "Aman" });
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-slate-50/50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside
        className={cn(
          "border-r bg-white dark:bg-slate-900 hidden lg:flex flex-col transition-all duration-300 relative group shrink-0",
          isCollapsed ? "w-20" : "w-64",
        )}
      >
        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 z-50 h-6 w-6 bg-white dark:bg-slate-800 border rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm transition-all opacity-0 group-hover:opacity-100"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>

        <div className={cn("p-6", isCollapsed && "px-4 flex justify-center")}>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shrink-0">
              P
            </div>
            {!isCollapsed && (
              <span className="font-bold text-xl tracking-tight animate-in fade-in duration-500 whitespace-nowrap overflow-hidden">
                Proto CRM
              </span>
            )}
          </div>
        </div>

        <nav className={cn("flex-1 px-4 space-y-1", isCollapsed && "px-2")}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative group/item",
                item.active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
                isCollapsed && "justify-center px-0",
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!isCollapsed && (
                <span className="animate-in fade-in slide-in-from-left-2 duration-300">
                  {item.label}
                </span>
              )}
              {isCollapsed && (
                <div className="absolute left-14 bg-slate-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover/item:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className={cn("p-4 border-t", isCollapsed && "px-2")}>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className={cn(
              "w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 transition-all",
              isCollapsed && "justify-center px-0 h-10 w-10 mx-auto",
            )}
          >
            {isCollapsed ? (
              <div className="relative group/logout">
                <Menu className="h-4 w-4 rotate-90" />
                <div className="absolute left-12 bg-red-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover/logout:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
                  Logout
                </div>
              </div>
            ) : (
              "Logout"
            )}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b bg-white dark:bg-slate-900 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-8 flex-1">
            <div className="relative w-96 hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search anything..."
                className="pl-10 bg-slate-50/50 border-none focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Gift className="h-5 w-5" />
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2" />
            <button className="flex items-center gap-2 pl-2 pr-1 py-1 hover:bg-slate-100 rounded-lg transition-colors group">
              <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                <User className="h-5 w-5 text-slate-500" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-semibold leading-tight">
                  {user.name}
                </p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </button>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-white dark:bg-slate-900 border-b px-8 overflow-x-auto shrink-0 scrollbar-hide">
          <div className="flex gap-8">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "py-4 text-sm font-medium transition-all relative border-b-2 border-transparent whitespace-nowrap",
                  activeTab === tab
                    ? "text-primary border-primary"
                    : "text-slate-500 hover:text-slate-900",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
            {/* Tickets Section */}
            <div className="flex-1 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Tickets</h2>
                  <p className="text-slate-500 mt-1">
                    Manage and track your customer support requests
                  </p>
                </div>
                <Button className="shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4 mr-2" />
                  New Ticket
                </Button>
              </div>

              <Card className="border-none shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50/50 border-b">
                      <tr>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Ticket ID
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Subject
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Priority
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Assignee
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                          Created
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {TICKETS.map((ticket) => (
                        <tr
                          key={ticket.id}
                          className="hover:bg-slate-50/50 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <span className="font-mono text-sm font-medium text-slate-900">
                              #{ticket.id}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors cursor-pointer">
                              {ticket.subject}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                              className={cn(
                                ticket.status === "Open" &&
                                  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
                                ticket.status === "In Progress" &&
                                  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                                ticket.status === "Backlog" &&
                                  "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
                              )}
                            >
                              {ticket.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div
                                className={cn(
                                  "w-2 h-2 rounded-full",
                                  ticket.priority === "High" && "bg-red-500",
                                  ticket.priority === "Medium" &&
                                    "bg-amber-500",
                                  ticket.priority === "Low" && "bg-slate-300",
                                )}
                              />
                              <span className="text-sm text-slate-600">
                                {ticket.priority}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                                {ticket.assignee.charAt(0)}
                              </div>
                              <span className="text-sm text-slate-600">
                                {ticket.assignee}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-xs text-slate-400 font-medium">
                              {ticket.createdAt}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* Side Stats Section */}
            <div className="w-full lg:w-80 space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
              <Card className="border-none shadow-xl shadow-slate-200/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-md font-semibold flex items-center justify-between">
                    Quick Stats
                    <MoreVertical className="h-4 w-4 text-slate-400 cursor-pointer" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Total Open Tickets
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold italic">15</span>
                      <span className="text-xs text-emerald-600 font-semibold">
                        +2 today
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-1">
                      Upcoming Follow-ups
                    </p>
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group"
                      >
                        <div className="h-2 w-2 mt-2 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            Follow up with Client #{i + 100}
                          </p>
                          <p className="text-[11px] text-slate-400 font-medium">
                            Today at {10 + i}:00 AM
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Ticket className="h-24 w-24 rotate-12" />
                </div>
                <CardContent className="p-6 relative z-10">
                  <h3 className="font-bold text-lg mb-1">Weekly Report</h3>
                  <p className="text-primary-foreground/70 text-xs mb-4">
                    Your team resolved 142 tickets this week. That's 12% more
                    than last week!
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full bg-white text-primary hover:bg-white/90"
                  >
                    View Insights
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-12 border-t bg-white dark:bg-slate-900 flex items-center justify-center px-8 shrink-0">
          <p className="text-xs text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} Aman. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}

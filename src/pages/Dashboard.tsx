import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { TopNavigation } from "@/components/layout/TopNavigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Plus, Users, FileText, BookOpen, TrendingUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Exams Shared",
    value: "156",
    description: "+12% from last month",
    icon: FileText,
    trend: "+12%",
    trendUp: true
  },
  {
    title: "Students Active",
    value: "2,847",
    description: "+5% from last week",
    icon: Users,
    trend: "+5%",
    trendUp: true
  },
  {
    title: "Documents Uploaded",
    value: "1,294",
    description: "+18% from last month",
    icon: BookOpen,
    trend: "+18%",
    trendUp: true
  },
  {
    title: "Total Growth",
    value: "89.2%",
    description: "+2.4% from last week",
    icon: TrendingUp,
    trend: "+2.4%",
    trendUp: true
  }
];

export default function Dashboard() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar />
        <main className="flex-1 flex flex-col">
          <TopNavigation />
          
          <div className="flex-1 p-6 space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
                <p className="text-muted-foreground mt-2">Welcome back! Here's what's happening today.</p>
              </div>
              <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                <SidebarTrigger className="lg:hidden" />
                <Link to="/flashcards/new">
                  <Button className="bg-gradient-primary hover:shadow-medium transition-all duration-300 rounded-2xl">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Flashcard
                  </Button>
                </Link>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="bg-gradient-card border-0 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 group">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2 bg-primary/10 rounded-xl">
                        <stat.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <ArrowUpRight className={`w-4 h-4 ${stat.trendUp ? 'text-success' : 'text-destructive'}`} />
                        <span className={`font-medium ${stat.trendUp ? 'text-success' : 'text-destructive'}`}>
                          {stat.trend}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{stat.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions Only */}
            <div className="grid lg:grid-cols-1 gap-6 max-w-md mx-auto">
              <Card className="bg-gradient-card border-0 rounded-2xl shadow-soft">
                <CardHeader>
                  <CardTitle className="text-foreground">Actions Rapides</CardTitle>
                  <CardDescription>Fonctionnalités fréquemment utilisées</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { title: "Créer un Examen", description: "Configurer un nouvel examen", icon: FileText },
                    { title: "Gérer les Étudiants", description: "Voir les progrès des étudiants", icon: Users },
                    { title: "Télécharger du Contenu", description: "Ajouter de nouveaux matériaux", icon: BookOpen },
                  ].map((action, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start p-4 h-auto rounded-2xl hover:bg-muted/50 transition-all duration-200"
                    >
                      <action.icon className="w-5 h-5 mr-3 text-primary" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">{action.title}</p>
                        <p className="text-xs text-muted-foreground">{action.description}</p>
                      </div>
                    </Button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Plus, Play, Edit, Trash2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const flashcardSets = [
  {
    id: 1,
    title: "Spanish Vocabulary",
    description: "Essential Spanish words and phrases",
    cardCount: 50,
    category: "Language",
    difficulty: "Beginner",
    lastStudied: "2 hours ago",
    accuracy: 92
  },
  {
    id: 2,
    title: "Biology Terms",
    description: "Key biology concepts and definitions",
    cardCount: 75,
    category: "Science",
    difficulty: "Intermediate",
    lastStudied: "5 hours ago",
    accuracy: 76
  },
  {
    id: 3,
    title: "Math Formulas",
    description: "Important mathematical formulas",
    cardCount: 30,
    category: "Mathematics",
    difficulty: "Advanced",
    lastStudied: "Yesterday",
    accuracy: 88
  },
  {
    id: 4,
    title: "History Dates",
    description: "Important historical events and dates",
    cardCount: 42,
    category: "History",
    difficulty: "Intermediate",
    lastStudied: "2 days ago",
    accuracy: 82
  },
  {
    id: 5,
    title: "Programming Terms",
    description: "Computer science and programming concepts",
    cardCount: 68,
    category: "Technology",
    difficulty: "Advanced",
    lastStudied: "3 days ago",
    accuracy: 94
  },
  {
    id: 6,
    title: "French Verbs",
    description: "Common French verb conjugations",
    cardCount: 35,
    category: "Language",
    difficulty: "Intermediate",
    lastStudied: "1 week ago",
    accuracy: 71
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner": return "bg-green-100 text-green-800";
    case "Intermediate": return "bg-yellow-100 text-yellow-800";
    case "Advanced": return "bg-red-100 text-red-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

const getAccuracyColor = (accuracy: number) => {
  if (accuracy >= 90) return "text-success";
  if (accuracy >= 75) return "text-warning";
  return "text-destructive";
};

export default function Flashcards() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSets = flashcardSets.filter(set =>
    set.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    set.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar />
        <main className="flex-1">
          <header className="h-16 border-b bg-background/95 backdrop-blur flex items-center px-4">
            <SidebarTrigger />
            <div className="ml-4 flex-1">
              <h1 className="text-2xl font-bold">My Flashcards</h1>
              <p className="text-muted-foreground">Manage and study your flashcard collections</p>
            </div>
            <Link to="/flashcards/new">
              <Button variant="hero">
                <Plus className="w-4 h-4 mr-2" />
                Create New Set
              </Button>
            </Link>
          </header>

          {/* MindStudy Section */}
          <div className="mx-6 mt-6 mb-6 rounded-lg p-6 flex items-center" style={{ backgroundColor: '#4B61D1' }}>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                style={{ color: '#4B61D1' }}
              >
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 1v6m0 6v6" stroke="currentColor" strokeWidth="2"/>
                <path d="M3 12h6m6 0h6" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">MindStudy</h2>
          </div>

          <div className="p-6 space-y-6">
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Search flashcard sets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Flashcard Sets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSets.map((set) => (
                <Card key={set.id} className="shadow-soft hover:shadow-medium transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{set.title}</CardTitle>
                        <CardDescription>{set.description}</CardDescription>
                      </div>
                      <Badge className={getDifficultyColor(set.difficulty)}>
                        {set.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{set.cardCount} cards</span>
                      <span className="text-muted-foreground">{set.category}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last studied: {set.lastStudied}</span>
                      <span className={`font-medium ${getAccuracyColor(set.accuracy)}`}>
                        {set.accuracy}% accuracy
                      </span>
                    </div>

                    <div className="flex space-x-2 pt-2">
                      <Link to={`/review/${set.id}`} className="flex-1">
                        <Button variant="hero" className="w-full">
                          <Play className="w-4 h-4 mr-2" />
                          Study
                        </Button>
                      </Link>
                      <Button variant="outline" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredSets.length === 0 && (
              <div className="text-center py-12">
                <div className="text-muted-foreground mb-4">
                  {searchTerm ? "No flashcard sets match your search." : "No flashcard sets found."}
                </div>
                <Link to="/flashcards/new">
                  <Button variant="hero">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Set
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
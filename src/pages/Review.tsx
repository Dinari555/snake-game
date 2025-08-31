import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, RotateCcw, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";

// Mock flashcard data
const flashcards = [
  { id: 1, front: "¿Cómo te llamas?", back: "What is your name?" },
  { id: 2, front: "Gracias", back: "Thank you" },
  { id: 3, front: "Por favor", back: "Please" },
  { id: 4, front: "¿Dónde está el baño?", back: "Where is the bathroom?" },
  { id: 5, front: "No hablo español", back: "I don't speak Spanish" },
  { id: 6, front: "¿Cuánto cuesta?", back: "How much does it cost?" },
  { id: 7, front: "Buenos días", back: "Good morning" },
  { id: 8, front: "Buenas noches", back: "Good night" },
  { id: 9, front: "Lo siento", back: "I'm sorry" },
  { id: 10, front: "¿Habla inglés?", back: "Do you speak English?" }
];

export default function Review() {
  const { id } = useParams();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [completedCards, setCompletedCards] = useState(0);
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  const currentCard = flashcards[currentCardIndex];
  const progress = (completedCards / flashcards.length) * 100;

  const handleRemember = () => {
    setCorrectAnswers(prev => prev + 1);
    nextCard();
  };

  const handleForgot = () => {
    nextCard();
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCompletedCards(prev => prev + 1);
    
    if (currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      setIsSessionComplete(true);
    }
  };

  const resetSession = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setCorrectAnswers(0);
    setCompletedCards(0);
    setIsSessionComplete(false);
  };

  const accuracy = completedCards > 0 ? Math.round((correctAnswers / completedCards) * 100) : 0;

  if (isSessionComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-large text-center">
          <CardContent className="p-8 space-y-6">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">🎉</span>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-2">Session Complete!</h2>
              <p className="text-muted-foreground">Great job on completing your study session.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-secondary rounded-lg p-3">
                  <div className="text-2xl font-bold text-success">{correctAnswers}</div>
                  <div className="text-sm text-muted-foreground">Remembered</div>
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <div className="text-2xl font-bold">{accuracy}%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button onClick={resetSession} className="w-full" variant="hero">
                <RotateCcw className="w-4 h-4 mr-2" />
                Study Again
              </Button>
              <Link to="/flashcards" className="block">
                <Button variant="outline" className="w-full">
                  Back to Flashcards
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container flex items-center justify-between h-16 px-4">
          <Link to="/flashcards">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          
          <div className="text-center">
            <div className="text-sm text-muted-foreground">
              Card {currentCardIndex + 1} of {flashcards.length}
            </div>
            <div className="text-xs text-muted-foreground">
              {accuracy}% accuracy
            </div>
          </div>

          <Link to="/flashcards">
            <Button variant="ghost" size="sm">
              <X className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 py-2">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <Card 
            className="min-h-[300px] shadow-large cursor-pointer transition-all duration-300 hover:shadow-medium"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <CardContent className="flex items-center justify-center p-8 h-full">
              <div className="text-center space-y-4">
                <div className="text-sm text-muted-foreground mb-4">
                  {isFlipped ? "Back" : "Front"} - Click to flip
                </div>
                <div className="text-2xl md:text-3xl font-medium">
                  {isFlipped ? currentCard.back : currentCard.front}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {isFlipped && (
            <div className="flex space-x-4 mt-6">
              <Button 
                onClick={handleForgot}
                variant="destructive"
                size="lg"
                className="flex-1"
              >
                I Forgot
              </Button>
              <Button 
                onClick={handleRemember}
                variant="success"
                size="lg"
                className="flex-1"
              >
                I Remembered
              </Button>
            </div>
          )}

          {!isFlipped && (
            <div className="text-center mt-6">
              <p className="text-muted-foreground">
                Click the card to reveal the answer
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
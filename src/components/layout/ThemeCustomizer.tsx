import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Palette, Check, Paintbrush } from "lucide-react";
import { motion } from "framer-motion";

const colorThemes = [
  { name: "Bleu Océan", primary: "220 100% 50%", secondary: "221 83% 53%", class: "theme-blue" },
  { name: "Violet Moderne", primary: "262 83% 58%", secondary: "262 73% 48%", class: "theme-purple" },
  { name: "Vert Émeraude", primary: "142 76% 36%", secondary: "141 84% 25%", class: "theme-green" },
  { name: "Orange Vibrant", primary: "21 90% 48%", secondary: "24 100% 50%", class: "theme-orange" },
  { name: "Rose Élégant", primary: "330 81% 60%", secondary: "335 78% 42%", class: "theme-pink" },
  { name: "Indigo Profond", primary: "231 48% 48%", secondary: "230 57% 40%", class: "theme-indigo" }
];

const designStyles = [
  { name: "Moderne", description: "Coins arrondis, ombres douces", class: "style-modern" },
  { name: "Minimal", description: "Lignes nettes, espaces ouverts", class: "style-minimal" },
  { name: "Glassmorphism", description: "Effets de verre, transparence", class: "style-glass" },
  { name: "Néomorphisme", description: "Reliefs subtils, contrastes doux", class: "style-neomorphism" }
];

export function ThemeCustomizer() {
  const [selectedTheme, setSelectedTheme] = useState(colorThemes[0]);
  const [selectedStyle, setSelectedStyle] = useState(designStyles[0]);
  const [isOpen, setIsOpen] = useState(false);

  const applyTheme = (theme: typeof colorThemes[0], style: typeof designStyles[0]) => {
    // Appliquer les couleurs au root
    document.documentElement.style.setProperty('--primary', theme.primary);
    document.documentElement.style.setProperty('--secondary', theme.secondary);
    
    // Supprimer les anciennes classes de thème
    document.documentElement.classList.remove(...colorThemes.map(t => t.class));
    document.documentElement.classList.remove(...designStyles.map(s => s.class));
    
    // Ajouter les nouvelles classes
    document.documentElement.classList.add(theme.class, style.class);
    
    setSelectedTheme(theme);
    setSelectedStyle(style);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="bg-background/80 backdrop-blur-sm border-border/50 hover:bg-background/90"
        >
          <Palette className="w-4 h-4 mr-2" />
          Personnaliser
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-background/95 backdrop-blur-xl border-border/50" align="end">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="border-0 shadow-none">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Paintbrush className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Personnalisation</CardTitle>
              </div>
              <CardDescription>
                Choisissez votre couleur et style préférés
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Couleurs */}
              <div>
                <h4 className="text-sm font-medium mb-3">Couleur principale</h4>
                <div className="grid grid-cols-3 gap-2">
                  {colorThemes.map((theme) => (
                    <motion.button
                      key={theme.name}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => applyTheme(theme, selectedStyle)}
                      className={`relative p-3 rounded-xl border-2 transition-all duration-200 ${
                        selectedTheme.name === theme.name 
                          ? 'border-primary bg-primary/10' 
                          : 'border-border hover:border-border/80 bg-background'
                      }`}
                    >
                      <div
                        className="w-full h-6 rounded-lg"
                        style={{ backgroundColor: `hsl(${theme.primary})` }}
                      />
                      <p className="text-xs font-medium mt-2 truncate">{theme.name}</p>
                      {selectedTheme.name === theme.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
                        >
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Styles */}
              <div>
                <h4 className="text-sm font-medium mb-3">Style de design</h4>
                <div className="space-y-2">
                  {designStyles.map((style) => (
                    <motion.button
                      key={style.name}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => applyTheme(selectedTheme, style)}
                      className={`w-full p-3 text-left rounded-xl border-2 transition-all duration-200 ${
                        selectedStyle.name === style.name
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-border/80 bg-background'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{style.name}</p>
                          <p className="text-xs text-muted-foreground">{style.description}</p>
                        </div>
                        {selectedStyle.name === style.name && (
                          <Badge variant="secondary" className="text-xs">
                            Actif
                          </Badge>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <Separator />

              <Button 
                onClick={() => setIsOpen(false)}
                className="w-full bg-gradient-primary hover:shadow-medium transition-all duration-300"
              >
                Appliquer les changements
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </PopoverContent>
    </Popover>
  );
}
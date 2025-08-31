import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, Target, Star, ArrowRight, CheckCircle, Sparkles, Users, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/animations/PageTransition";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { AnimatedCard } from "@/components/animations/AnimatedCard";
import { AnimatedButton } from "@/components/animations/AnimatedButton";

const features = [
  {
    icon: Brain,
    title: "IA Adaptative",
    description: "Des algorithmes intelligents s'adaptent à vos habitudes d'apprentissage et optimisent vos sessions de révision."
  },
  {
    icon: Zap,
    title: "Création Rapide",
    description: "Créez des flashcards instantanément avec l'assistance IA. Saisissez votre contenu et nous l'optimisons."
  },
  {
    icon: Target,
    title: "Répétition Espacée",
    description: "Méthodologie d'apprentissage scientifique qui vous montre les cartes juste avant que vous les oubliiez."
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Étudiante en Médecine",
    content: "MindStudy m'a aidé à mémoriser des milliers de termes médicaux efficacement. L'IA est incroyable !",
    rating: 5
  },
  {
    name: "Marcus Rodriguez",
    role: "Apprenant en Langues",
    content: "J'ai appris le vocabulaire espagnol 3x plus vite avec le système de répétition espacée de MindStudy.",
    rating: 5
  },
  {
    name: "Emma Thompson",
    role: "Étudiante en Droit",
    content: "Les flashcards intelligentes ont rendu l'étude pour l'examen du barreau beaucoup plus gérable.",
    rating: 5
  }
];

const pricingPlans = [
  {
    name: "Gratuit",
    price: "0€",
    description: "Parfait pour commencer",
    features: [
      "Jusqu'à 100 flashcards",
      "Répétition espacée basique",
      "Accès application mobile",
      "Suivi des progrès"
    ],
    cta: "Commencer Gratuitement",
    popular: false
  },
  {
    name: "Pro",
    price: "9€",
    description: "Potentiel d'apprentissage illimité",
    features: [
      "Flashcards illimitées",
      "Fonctionnalités IA avancées",
      "Plans d'étude personnalisés",
      "Support prioritaire",
      "Capacités d'export",
      "Analytics avancées"
    ],
    cta: "Passer à Pro",
    popular: true
  }
];

export default function Landing() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <PageTransition className="min-h-screen bg-background">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
        className="border-b glass sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onClick={scrollToTop}
          >
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-2xl shadow-soft">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MindStudy
            </span>
          </motion.div>
          <nav className="hidden md:flex items-center space-x-8">
            <motion.a 
              href="#features" 
              className="text-muted-foreground hover:text-foreground transition-smooth"
              whileHover={{ y: -2 }}
            >
              Fonctionnalités
            </motion.a>
            <motion.a 
              href="#testimonials" 
              className="text-muted-foreground hover:text-foreground transition-smooth"
              whileHover={{ y: -2 }}
            >
              Témoignages
            </motion.a>
            <motion.a 
              href="#pricing" 
              className="text-muted-foreground hover:text-foreground transition-smooth"
              whileHover={{ y: -2 }}
            >
              Tarifs
            </motion.a>
          </nav>
          <div className="flex items-center space-x-4">
            <Link to="/login">
              <AnimatedButton variant="ghost">Connexion</AnimatedButton>
            </Link>
            <Link to="/signup">
              <AnimatedButton>Commencer gratuitement</AnimatedButton>
            </Link>
          </div>
        </div>
      </motion.header>
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-hero opacity-10"
          animate={{ 
            background: [
              "linear-gradient(135deg, hsl(221 83% 53%) 0%, hsl(271 81% 56%) 50%, hsl(262 83% 58%) 100%)",
              "linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(221 83% 53%) 50%, hsl(271 81% 56%) 100%)",
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <FadeInUp delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Badge variant="secondary" className="mb-6 px-4 py-2 glass">
                <Sparkles className="w-4 h-4 mr-2" />
                🚀 Plateforme d'apprentissage IA
              </Badge>
            </motion.div>
          </FadeInUp>
          
          <FadeInUp delay={0.4}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Maîtrisez Tout Sujet avec
              </motion.span>
              <motion.span 
                className="bg-gradient-hero bg-clip-text text-transparent block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8, type: "spring" }}
              >
                Smart Flashcards
              </motion.span>
            </h1>
          </FadeInUp>
          
          <FadeInUp delay={0.6}>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Créez, étudiez et révisez des flashcards avec la répétition espacée alimentée par l'IA. 
              Boostez votre efficacité d'apprentissage et vos taux de rétention comme jamais auparavant.
            </p>
          </FadeInUp>
          
          <FadeInUp delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <AnimatedButton size="lg" className="text-lg px-8 py-6">
                  Commencer Gratuitement
                  <ArrowRight className="ml-2 w-5 h-5" />
                </AnimatedButton>
              </Link>
              <AnimatedButton variant="outline" size="lg" className="text-lg px-8 py-6 glass">
                Voir la Démo
              </AnimatedButton>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 px-4">
        <div className="container max-w-7xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Tableau de Bord Intelligent</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Suivez vos progrès, analysez vos performances et optimisez votre apprentissage avec notre interface moderne
              </p>
            </div>
          </FadeInUp>
          
          <FadeInUp delay={0.3}>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-3xl"></div>
                <motion.img
                  src="/lovable-uploads/e166f5a6-cbc8-4701-8529-965f2d2c669b.png"
                  alt="Tableau de bord MindStudy"
                  className="w-full rounded-3xl shadow-elegant glass relative z-10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-6xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Pourquoi Choisir MindStudy ?</h2>
              <p className="text-xl text-muted-foreground">
                Fonctionnalités avancées conçues pour maximiser votre potentiel d'apprentissage
              </p>
            </div>
          </FadeInUp>
          
          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <StaggerItem key={index}>
                <AnimatedCard className="text-center p-8" hover3D glass>
                  <CardHeader>
                    <motion.div 
                      className="w-16 h-16 bg-gradient-primary rounded-2xl mx-auto mb-4 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </motion.div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Aimé par les Étudiants du Monde Entier</h2>
              <p className="text-xl text-muted-foreground">
                Découvrez ce que nos utilisateurs disent de leur parcours d'apprentissage
              </p>
            </div>
          </FadeInUp>
          
          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <StaggerItem key={index}>
                <AnimatedCard className="h-full" glass hover3D delay={index * 0.1}>
                  <CardHeader>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">"{testimonial.content}"</p>
                  </CardContent>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-4xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Tarification Simple et Transparente</h2>
              <p className="text-xl text-muted-foreground">
                Choisissez le plan qui correspond à vos besoins d'apprentissage
              </p>
            </div>
          </FadeInUp>
          
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <StaggerItem key={index}>
                <AnimatedCard 
                  className={`relative ${plan.popular ? 'border-primary shadow-large' : 'shadow-soft'}`}
                  glass
                  hover3D
                  delay={index * 0.1}
                >
                  {plan.popular && (
                    <motion.div 
                      className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Badge className="bg-gradient-primary text-white">Plus Populaire</Badge>
                    </motion.div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <motion.div 
                      className="text-4xl font-bold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                    >
                      {plan.price}
                      <span className="text-base font-normal text-muted-foreground">/mois</span>
                    </motion.div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + featureIndex * 0.1 }}
                        >
                          <CheckCircle className="w-5 h-5 text-success" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <Link to="/signup" className="block">
                      <AnimatedButton 
                        className="w-full" 
                        variant={plan.popular ? "default" : "outline"}
                      >
                        {plan.cta}
                      </AnimatedButton>
                    </Link>
                  </CardContent>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="py-12 px-4 bg-muted glass"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-primary rounded-lg">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">MindStudy</span>
              </div>
              <p className="text-muted-foreground">
                Flashcards alimentées par l'IA pour un apprentissage plus intelligent
              </p>
            </motion.div>
            
            {[
              {
                title: "Produit",
                links: [
                  { name: "Fonctionnalités", href: "/features" },
                  { name: "Tarifs", href: "/pricing" },
                  { name: "Démo", href: "/demo" }
                ]
              },
              {
                title: "Entreprise",
                links: [
                  { name: "À propos", href: "/about" },
                  { name: "Blog", href: "/blog" },
                  { name: "Carrières", href: "/careers" }
                ]
              },
              {
                title: "Support",
                links: [
                  { name: "Centre d'aide", href: "/help" },
                  { name: "Contact", href: "/contact" },
                  { name: "Confidentialité", href: "/privacy" }
                ]
              }
            ].map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold mb-4">{section.title}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.href} 
                        className="hover:text-foreground transition-smooth"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="border-t mt-8 pt-8 text-center text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2024 MindStudy. Tous droits réservés.</p>
          </motion.div>
        </div>
      </motion.footer>
    </PageTransition>
  );
}
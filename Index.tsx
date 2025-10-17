import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Target } from "lucide-react";
import StudentCard from "@/components/StudentCard";
import GroupCard from "@/components/GroupCard";
import heroImage from "@/assets/hero-sports.jpg";
import volleyballIcon from "@/assets/volleyball-icon.jpg";
import soccerIcon from "@/assets/soccer-icon.jpg";
import rugbyIcon from "@/assets/rugby-icon.jpg";

const Index = () => {
  const navigate = useNavigate();

  const featuredStudents = [
    { name: "Martina García", group: "6A", sport: "Voleibol", highlight: "MVP del mes" },
    { name: "Luna Totena", group: "6A", sport: "Voleibol", highlight: "Mejor saque" },
    { name: "Manuel Posada", group: "6B", sport: "Fútbol", highlight: "Goleador" },
    { name: "Salomé Martínez", group: "6B", sport: "Fútbol", highlight: "Mejor jugadora" },
    { name: "Violeta López", group: "8B", sport: "Fútbol", highlight: "Capitana" },
    { name: "José David Cuello", group: "8B", sport: "Fútbol", highlight: "Fair Play" },
  ];

  const groups = [
    {
      id: "6a",
      title: "6A",
      sport: "Voleibol Básico",
      track: "Track A",
      level: "Principiante",
      image: volleyballIcon,
      color: "hsl(199, 100%, 36%)",
    },
    {
      id: "6b",
      title: "6B",
      sport: "Fútbol Básico",
      track: "Track B",
      level: "Principiante",
      image: soccerIcon,
      color: "hsl(39, 100%, 50%)",
    },
    {
      id: "7a",
      title: "7A",
      sport: "Rip Rugby",
      track: "Track A",
      level: "Intermedio",
      image: rugbyIcon,
      color: "hsl(89, 75%, 69%)",
    },
    {
      id: "7b",
      title: "7B",
      sport: "Rip Rugby",
      track: "Track A",
      level: "Intermedio",
      image: rugbyIcon,
      color: "hsl(89, 75%, 69%)",
    },
    {
      id: "8b",
      title: "8B",
      sport: "Fútbol Intermedio",
      track: "Track B",
      level: "Avanzado",
      image: soccerIcon,
      color: "hsl(199, 100%, 36%)",
    },
  ];

  const weeklyChallenge = "Mejora tu técnica de pase: practica 20 minutos diarios esta semana 🎯";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src={heroImage} 
          alt="Students playing sports"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-6 drop-shadow-lg">
            Jason Puerto <span className="text-primary">PE Class</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-8 font-medium">
            ¡Aprende, juega y destaca en educación física! 🏆⚽🏐
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              className="btn-hero"
              onClick={() => document.getElementById('groups')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Users className="mr-2 h-5 w-5" />
              Explorar Grupos
            </Button>
            <Button 
              className="btn-energy"
              onClick={() => navigate('/games')}
            >
              <Trophy className="mr-2 h-5 w-5" />
              Juegos Interactivos
            </Button>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="card-sport p-8 md:p-12 animate-scale-in">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white">
                JP
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground">Bienvenidos Atletas 🎉</h2>
                <p className="text-muted-foreground">Profesor Jason Puerto</p>
              </div>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Esta es tu plataforma para aprender, practicar y demostrar todo lo que sabes sobre educación física. 
              Aquí encontrarás juegos interactivos, desafíos semanales y podrás ver tu progreso. 
              ¡Recuerda: el esfuerzo y la actitud son tan importantes como las habilidades! 💪
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Challenge */}
      <section className="py-16 px-4 bg-gradient-to-br from-accent/10 to-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="card-sport p-8 bg-gradient-to-br from-accent to-[hsl(39,100%,60%)] text-white animate-bounce-in">
            <div className="flex items-center gap-4">
              <Target className="h-12 w-12 shrink-0" />
              <div>
                <h3 className="text-2xl font-bold mb-2">🔥 Reto de la Semana</h3>
                <p className="text-lg opacity-95">{weeklyChallenge}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Students */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-8 text-center">
            ⭐ Estudiantes Destacados del Mes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredStudents.map((student, index) => (
              <div 
                key={student.name}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <StudentCard {...student} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Groups Section */}
      <section id="groups" className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">
            🏃 Grupos y Deportes
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Selecciona tu grupo para acceder a recursos, juegos y desafíos específicos
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {groups.map((group, index) => (
              <div 
                key={group.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <GroupCard {...group} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-4">
            Jason Puerto PE Class - Educación Física Gamificada
          </p>
          <p className="text-sm text-muted-foreground">
            💪 Esfuerzo • 🤝 Trabajo en Equipo • 🎯 Superación Personal
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

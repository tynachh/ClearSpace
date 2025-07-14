import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, SkipBack, SkipForward, Wind, Brain, Moon, Leaf, GraduationCap, Heart, Shield } from "lucide-react";

const quickSessions = [
  {
    id: "quick-calm",
    title: "Quick Calm",
    duration: "5 minutes",
    description: "Perfect for between classes or when you need a quick reset",
    icon: Wind,
    color: "from-sage/20 to-mint/20",
    borderColor: "border-sage/30",
    buttonColor: "bg-sage hover:bg-sage-dark"
  },
  {
    id: "focus-flow",
    title: "Focus Flow",
    duration: "10 minutes", 
    description: "Boost concentration before studying or important tasks",
    icon: Brain,
    color: "from-sky-custom/20 to-sky-light/20",
    borderColor: "border-sky-custom/30",
    buttonColor: "bg-sky-custom hover:bg-sky-light"
  },
  {
    id: "sleep-prep",
    title: "Sleep Prep",
    duration: "15 minutes",
    description: "Wind down and prepare for restful sleep",
    icon: Moon,
    color: "from-lavender/20 to-pink-soft/20",
    borderColor: "border-lavender/30",
    buttonColor: "bg-lavender hover:bg-pink-soft"
  }
];

const meditationLibrary = [
  {
    id: "morning-energy",
    title: "Morning Energy",
    description: "Start your day with intention",
    duration: "8 min",
    icon: Leaf,
    color: "from-sage to-mint"
  },
  {
    id: "study-focus",
    title: "Study Focus", 
    description: "Clear your mind for learning",
    duration: "12 min",
    icon: GraduationCap,
    color: "from-sky-custom to-sky-light"
  },
  {
    id: "self-compassion",
    title: "Self-Compassion",
    description: "Be kind to yourself",
    duration: "10 min",
    icon: Heart,
    color: "from-pink-soft to-lavender"
  },
  {
    id: "anxiety-relief",
    title: "Anxiety Relief",
    description: "Find your calm center",
    duration: "7 min", 
    icon: Shield,
    color: "from-lavender to-mint"
  }
];

const MeditationPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(154); // 2:34 in seconds
  const [totalTime] = useState(300); // 5:00 in seconds
  const [breathText, setBreathText] = useState("Breathe");

  useEffect(() => {
    // Breathing animation cycle
    const breathingCycle = setInterval(() => {
      setBreathText(prev => {
        switch(prev) {
          case "Breathe": return "Inhale";
          case "Inhale": return "Hold";
          case "Hold": return "Exhale";
          case "Exhale": return "Breathe";
          default: return "Breathe";
        }
      });
    }, 4000);

    return () => clearInterval(breathingCycle);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const progressPercentage = (currentTime / totalTime) * 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 relative">
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-12 w-16 h-16 rounded-full animate-float" style={{backgroundColor: 'hsl(195, 100%, 51%)', opacity: 0.35}}></div>
      <div className="absolute top-48 right-8 w-10 h-10 rounded-full animate-float" style={{backgroundColor: 'hsl(280, 90%, 86%)', opacity: 0.45, animationDelay: '1s'}}></div>
      <div className="absolute bottom-24 left-8 w-12 h-12 rounded-full animate-float" style={{backgroundColor: 'hsl(163, 78%, 85%)', opacity: 0.4, animationDelay: '2s'}}></div>
      <div className="absolute top-72 right-16 w-8 h-8 rounded-full animate-float" style={{backgroundColor: 'hsl(326, 78%, 83%)', opacity: 0.5, animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-48 right-20 w-14 h-14 rounded-full animate-float" style={{backgroundColor: 'hsl(163, 55%, 68%)', opacity: 0.35, animationDelay: '1.5s'}}></div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-soft-charcoal mb-4">Guided Meditation & Breathing</h1>
        <p className="text-lg text-soft-charcoal/80">Ground yourself with soothing sessions tailored for students</p>
      </div>

      {/* Quick Sessions */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {quickSessions.map((session) => {
          const IconComponent = session.icon;
          return (
            <Card key={session.id} className={`bg-gradient-to-br ${session.color} rounded-3xl border ${session.borderColor}`}>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-soft-charcoal mb-2">{session.title}</h3>
                  <p className="text-soft-charcoal/80 text-sm">{session.duration}</p>
                </div>
                <p className="text-soft-charcoal/80 mb-6 text-center">{session.description}</p>
                <Button className={`w-full ${session.buttonColor} text-white py-3 rounded-full font-medium transition-colors`}>
                  <Play className="w-4 h-4 mr-2" />
                  Start Session
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Session Player */}
      <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10 mb-8">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-soft-charcoal mb-2">Breathing Exercise</h3>
            <p className="text-soft-charcoal/80">Follow the rhythm and breathe deeply</p>
          </div>

          {/* Breathing Animation */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-sage to-mint rounded-full animate-pulse-gentle flex items-center justify-center">
                <div className="w-20 h-20 bg-warm-white rounded-full flex items-center justify-center">
                  <span className="text-sage font-semibold">{breathText}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Session Controls */}
          <div className="flex justify-center items-center space-x-6 mb-8">
            <Button variant="outline" size="icon" className="w-12 h-12 bg-sage/20 rounded-full hover:bg-sage/30">
              <SkipBack className="w-5 h-5 text-sage" />
            </Button>
            <Button 
              onClick={togglePlayPause}
              className="w-16 h-16 bg-gradient-to-r from-sage to-sage-dark rounded-full hover:shadow-lg transition-all duration-200"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-1" />
              )}
            </Button>
            <Button variant="outline" size="icon" className="w-12 h-12 bg-sage/20 rounded-full hover:bg-sage/30">
              <SkipForward className="w-5 h-5 text-sage" />
            </Button>
          </div>

          {/* Progress */}
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-soft-charcoal/80">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalTime)}</span>
            </div>
            <div className="w-full bg-sage/20 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-sage to-sage-dark h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meditation Library */}
      <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
        <CardContent className="p-8">
          <h3 className="text-xl font-semibold text-soft-charcoal mb-6">Meditation Library</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {meditationLibrary.map((meditation) => {
              const IconComponent = meditation.icon;
              return (
                <div 
                  key={meditation.id}
                  className="p-4 border border-sage/20 rounded-2xl hover:border-sage transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${meditation.color} rounded-xl flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-soft-charcoal">{meditation.title}</h4>
                      <p className="text-sm text-soft-charcoal/80">{meditation.description} • {meditation.duration}</p>
                    </div>
                    <Button variant="outline" size="icon" className="w-8 h-8 bg-sage/20 rounded-full hover:bg-sage/30">
                      <Play className="w-3 h-3 text-sage" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MeditationPage;

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { usePlanner } from "@/hooks/usePlanner";
import { format } from "date-fns";
import { Plus, Play, RotateCcw, Heart, Pause } from "lucide-react";

const PlannerPage = () => {
  const [timerTime, setTimerTime] = useState(25 * 60); // 25 minutes in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const { tasks, wellness, toggleTask, addTask } = usePlanner();

  // Daily motivational quotes
  const dailyQuotes = [
    "Planning isn't about perfection - it's about intention and self-care 💙",
    "Your energy is precious - plan to protect and nurture it ✨",
    "Small, mindful steps create sustainable progress 🌱",
    "It's okay to adjust your plans as your needs change 💜",
    "You don't have to do everything today - prioritize what matters most 🤗",
    "Rest and breaks are productive parts of your plan 💪",
    "You're capable of creating a day that serves your wellbeing 🌟"
  ];

  const getDailyQuote = () => {
    const day = new Date().getDate();
    return dailyQuotes[day % dailyQuotes.length];
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerTime > 0) {
      interval = setInterval(() => {
        setTimerTime((prev) => prev - 1);
      }, 1000);
    } else if (timerTime === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerTime]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerTime(25 * 60);
  };

  const scheduleItems = [
    { time: "8:00 AM", title: "Morning Routine", description: "Meditation + Breakfast", color: "bg-sage" },
    { time: "9:30 AM", title: "History Class", description: "Room 204 • Presentation Day", color: "bg-sky-custom" },
    { time: "12:00 PM", title: "Lunch with Sarah", description: "Cafeteria • Catch up time!", color: "bg-pink-soft" },
    { time: "3:00 PM", title: "Study Session", description: "Math homework • 90 minutes", color: "bg-sage", active: true },
    { time: "7:00 PM", title: "Family Dinner", description: "Share about the day", color: "bg-lavender" },
  ];

  const waterGoal = 8;
  const exerciseGoal = 45;
  const currentWater = wellness.data?.water || 5;
  const currentExercise = wellness.data?.exercise || 30;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 relative">
      {/* Floating decorative elements */}
      <div className="absolute top-8 left-16 w-12 h-12 bg-mint/40 rounded-full animate-float"></div>
      <div className="absolute top-32 right-12 w-16 h-16 bg-pink-soft/35 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-24 left-8 w-10 h-10 bg-lavender/45 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-56 right-24 w-8 h-8 bg-sage/40 rounded-full animate-float" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-40 right-8 w-14 h-14 bg-sky-custom/35 rounded-full animate-float" style={{animationDelay: '1.5s'}}></div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-soft-charcoal mb-4">Your Personal Planner</h1>
        <p className="text-lg text-soft-charcoal/80">Plan your day with intention and track your wellness goals</p>
      </div>

      {/* Today's Overview */}
      <Card className="bg-gradient-to-r from-sage/10 to-mint/10 rounded-3xl border border-sage/20 mb-8">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-soft-charcoal mb-2">
                Today, {format(new Date(), "MMMM d")}
              </h2>
              <p className="text-soft-charcoal/80">{format(new Date(), "EEEE")} • Week {format(new Date(), "w")} of {format(new Date(), "yyyy")}</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-sage">😊</div>
                <div className="text-xs text-soft-charcoal/80">Mood</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-sky-custom">8/10</div>
                <div className="text-xs text-soft-charcoal/80">Energy</div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-warm-white rounded-2xl p-4 text-center">
              <div className="text-lg font-bold text-sky-custom">{currentWater}/{waterGoal}</div>
              <div className="text-sm text-soft-charcoal/80">Water Glasses</div>
            </div>
            <div className="bg-warm-white rounded-2xl p-4 text-center">
              <div className="text-lg font-bold text-pink-soft">{currentExercise}/{exerciseGoal}</div>
              <div className="text-sm text-soft-charcoal/80">Exercise Min</div>
            </div>
            <div className="bg-warm-white rounded-2xl p-4 text-center">
              <div className="text-lg font-bold text-lavender">7.5/8</div>
              <div className="text-sm text-soft-charcoal/80">Sleep Hours</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Schedule & Tasks */}
        <div className="lg:col-span-2 space-y-8">
          {/* Today's Schedule */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-soft-charcoal">Today's Schedule</h3>
                <Button className="bg-sage/20 text-sage px-4 py-2 rounded-full text-sm font-medium hover:bg-sage/30 transition-colors">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </div>
              <div className="space-y-4">
                {scheduleItems.map((item, index) => (
                  <div 
                    key={index}
                    className={`flex items-center space-x-4 p-4 rounded-2xl ${
                      item.active ? 'bg-sage/10 border border-sage/30' : 'bg-light-gray'
                    }`}
                  >
                    <div className="text-sm font-medium text-soft-charcoal w-20">{item.time}</div>
                    <div className="flex-1">
                      <div className="font-medium text-soft-charcoal">{item.title}</div>
                      <div className="text-sm text-soft-charcoal/80">{item.description}</div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${item.color} ${item.active ? 'animate-pulse-gentle' : ''}`}></div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Wellness Reflection */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-soft-charcoal mb-6">Wellness Check-In</h3>
              <div className="space-y-4">
                <div className="p-4 bg-sage/10 rounded-2xl">
                  <h4 className="font-medium text-soft-charcoal mb-2">How are you feeling right now?</h4>
                  <p className="text-sm text-soft-charcoal/80">Take a moment to acknowledge your current state - physically, mentally, and emotionally.</p>
                </div>
                <div className="p-4 bg-sky-custom/10 rounded-2xl">
                  <h4 className="font-medium text-soft-charcoal mb-2">What does your body need today?</h4>
                  <p className="text-sm text-soft-charcoal/80">Movement, rest, nourishment, or something else?</p>
                </div>
                <div className="p-4 bg-pink-soft/10 rounded-2xl">
                  <h4 className="font-medium text-soft-charcoal mb-2">One thing you're grateful for:</h4>
                  <p className="text-sm text-soft-charcoal/80">Even small moments of appreciation can shift your day.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Trackers & Wellness */}
        <div className="space-y-8">
          {/* Pomodoro Timer */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-soft-charcoal mb-4">Focus Timer</h3>
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-sky-custom to-sky-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{formatTimer(timerTime)}</span>
                </div>
                <div className="text-sm text-soft-charcoal/80">Study Session</div>
              </div>
              <div className="flex justify-center space-x-3">
                <Button
                  onClick={toggleTimer}
                  className="bg-sky-custom text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-sky-light transition-colors"
                >
                  {isTimerRunning ? <Pause /> : <Play className="w-4 h-4 mr-1" />}
                  {isTimerRunning ? "Pause" : "Start"}
                </Button>
                <Button 
                  onClick={resetTimer}
                  variant="outline"
                  className="bg-sage/20 text-sage px-4 py-2 rounded-full text-sm font-medium hover:bg-sage/30 transition-colors"
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Water Tracker */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-soft-charcoal mb-4">Water Intake</h3>
              <div className="flex justify-center mb-4">
                <div className="grid grid-cols-4 gap-2">
                  {Array.from({ length: waterGoal }, (_, i) => (
                    <button
                      key={i}
                      className={`w-8 h-8 rounded-full transition-colors ${
                        i < currentWater 
                          ? 'bg-sky-custom' 
                          : i === currentWater 
                            ? 'bg-sky-custom/30 border-2 border-sky-custom border-dashed' 
                            : 'bg-sage/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="text-center text-sm text-soft-charcoal/80">{currentWater} out of {waterGoal} glasses today</div>
            </CardContent>
          </Card>

          {/* Exercise Tracker */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-soft-charcoal mb-4">Exercise</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-soft-charcoal">Morning walk</span>
                  <span className="text-sm font-medium text-pink-soft">20 min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-soft-charcoal">Yoga session</span>
                  <span className="text-sm font-medium text-pink-soft">10 min</span>
                </div>
                <div className="w-full bg-pink-soft/20 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-pink-soft to-lavender h-2 rounded-full"
                    style={{ width: `${(currentExercise / exerciseGoal) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center text-sm text-soft-charcoal/80">{currentExercise}/{exerciseGoal} minutes goal</div>
              </div>
              <Button className="w-full bg-pink-soft/20 text-pink-soft py-2 rounded-full text-sm font-medium hover:bg-pink-soft/30 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Log Activity
              </Button>
            </CardContent>
          </Card>

          {/* Sleep Tracker */}
          <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-soft-charcoal mb-4">Sleep</h3>
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-lavender">7.5h</div>
                <div className="text-sm text-soft-charcoal/80">Last night</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-soft-charcoal/80">Bedtime:</span>
                  <span className="text-soft-charcoal">10:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-soft-charcoal/80">Wake up:</span>
                  <span className="text-soft-charcoal">6:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-soft-charcoal/80">Quality:</span>
                  <span className="text-sage">Good ✨</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Daily Affirmation */}
          <Card className="bg-gradient-to-br from-lavender/20 to-pink-soft/20 rounded-3xl border border-lavender/30">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-soft-charcoal mb-4">Today's Affirmation</h3>
              <p className="text-soft-charcoal text-center italic mb-4">
                "I am capable of handling whatever today brings with grace and confidence."
              </p>
              <Button className="w-full bg-lavender/30 text-lavender py-2 rounded-full text-sm font-medium hover:bg-lavender/40 transition-colors">
                <Heart className="w-4 h-4 mr-2" />
                Save to Favorites
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Daily Quote */}
      <div className="text-center mt-16 mb-8">
        <Card className="bg-gradient-to-r from-sky-custom/10 to-mint/10 rounded-3xl border border-sky-custom/20 inline-block">
          <CardContent className="p-6">
            <p className="text-soft-charcoal/80 italic text-lg">
              {getDailyQuote()}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PlannerPage;

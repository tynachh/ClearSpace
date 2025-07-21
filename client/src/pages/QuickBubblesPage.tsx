import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, X, Edit3 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { ThoughtBubble } from "@shared/schema";

const QuickBubblesPage = () => {
  const [newBubbleContent, setNewBubbleContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const bubbleColors = [
    { name: "sage", bg: "hsl(163, 55%, 68%)", light: "hsl(163, 55%, 85%)" },
    { name: "pink-soft", bg: "hsl(326, 78%, 83%)", light: "hsl(326, 78%, 90%)" },
    { name: "lavender", bg: "hsl(280, 90%, 86%)", light: "hsl(280, 90%, 92%)" },
    { name: "mint", bg: "hsl(163, 78%, 85%)", light: "hsl(163, 78%, 92%)" },
    { name: "sky-custom", bg: "hsl(195, 100%, 51%)", light: "hsl(195, 100%, 75%)" }
  ];

  // Daily motivational quotes
  const dailyQuotes = [
    "Every small step forward is progress worth celebrating ✨",
    "Your thoughts are just thoughts - you get to choose which ones to believe 💜",
    "Today is a fresh start, and you've got this 🌱",
    "Remember: it's okay to not be okay sometimes 🤗",
    "You're braver than you believe and stronger than you feel 💪"
  ];

  const getDailyQuote = () => {
    const day = new Date().getDate();
    return dailyQuotes[day % dailyQuotes.length];
  };

  const { data: thoughtBubbles = [], isLoading } = useQuery<ThoughtBubble[]>({
    queryKey: ["/api/thought-bubbles"],
  });

  const createBubble = useMutation({
    mutationFn: async (content: string) => {
      const randomColor = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
      return apiRequest("POST", "/api/thought-bubbles", { content, color: randomColor.name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/thought-bubbles"] });
      setNewBubbleContent("");
      toast({
        title: "Bubble created!",
        description: "Your thought has been saved.",
      });
    },
    onError: (error) => {
      console.error("Error creating bubble:", error);
      toast({
        title: "Oops!",
        description: "Couldn't create bubble. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateBubble = useMutation({
    mutationFn: async ({ id, content }: { id: number; content: string }) => {
      return apiRequest("PATCH", `/api/thought-bubbles/${id}`, { content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/thought-bubbles"] });
      setEditingId(null);
      setEditingContent("");
      toast({
        title: "Bubble updated!",
        description: "Your thought has been saved.",
      });
    },
    onError: (error) => {
      console.error("Error updating bubble:", error);
      toast({
        title: "Oops!",
        description: "Couldn't update bubble. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteBubble = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/thought-bubbles/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/thought-bubbles"] });
      toast({
        title: "Bubble deleted!",
        description: "Your thought has been removed.",
      });
    },
    onError: (error) => {
      console.error("Error deleting bubble:", error);
      toast({
        title: "Oops!",
        description: "Couldn't delete bubble. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateBubble = () => {
    if (newBubbleContent.trim()) {
      try {
        createBubble.mutate(newBubbleContent.trim());
      } catch (error) {
        console.error("Error in handleCreateBubble:", error);
      }
    }
  };

  const handleEditBubble = (bubble: ThoughtBubble) => {
    setEditingId(bubble.id);
    setEditingContent(bubble.content);
  };

  const handleSaveEdit = () => {
    if (editingId && editingContent.trim()) {
      updateBubble.mutate({ id: editingId, content: editingContent.trim() });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingContent("");
  };

  const getColorForBubble = (colorName: string) => {
    return bubbleColors.find(c => c.name === colorName) || bubbleColors[0];
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 relative">
      {/* Floating decorative elements */}
      <div className="absolute top-16 left-8 w-12 h-12 rounded-full animate-float" style={{backgroundColor: 'hsl(326, 78%, 83%)', opacity: 0.3}}></div>
      <div className="absolute top-32 right-12 w-8 h-8 rounded-full animate-float" style={{backgroundColor: 'hsl(280, 90%, 86%)', opacity: 0.4, animationDelay: '1s'}}></div>
      <div className="absolute bottom-24 left-16 w-16 h-16 rounded-full animate-float" style={{backgroundColor: 'hsl(163, 78%, 85%)', opacity: 0.35, animationDelay: '2s'}}></div>
      <div className="absolute top-48 right-24 w-10 h-10 rounded-full animate-float" style={{backgroundColor: 'hsl(195, 100%, 51%)', opacity: 0.3, animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-48 right-8 w-14 h-14 rounded-full animate-float" style={{backgroundColor: 'hsl(163, 55%, 68%)', opacity: 0.4, animationDelay: '1.5s'}}></div>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-soft-charcoal mb-4">Quick Bubbles</h1>
        <p className="text-lg text-soft-charcoal/80">Capture your thoughts, ideas, and reminders in colorful bubbles</p>
      </div>

      {/* Add New Bubble */}
      <Card className="bg-warm-white rounded-3xl shadow-sm border border-sage/10 mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="What's on your mind? Jot it down quickly..."
              value={newBubbleContent}
              onChange={(e) => setNewBubbleContent(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreateBubble()}
              className="flex-1 p-3 border border-sage/20 rounded-2xl focus:outline-none focus:border-sage transition-colors text-soft-charcoal"
            />
            <Button
              onClick={handleCreateBubble}
              disabled={!newBubbleContent.trim() || createBubble.isPending}
              className="bg-gradient-to-r from-sage to-sage-dark text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-200"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Bubble
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Thought Bubbles Grid */}
      {isLoading ? (
        <div className="text-center py-12 text-soft-charcoal/60">Loading your bubbles...</div>
      ) : thoughtBubbles.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-soft-charcoal/60 mb-4">No bubbles yet! Add your first thought above.</div>
          <div className="text-sm text-soft-charcoal/50">Perfect for quick notes, reminders, or random thoughts</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {thoughtBubbles.map((bubble) => {
            const colorInfo = getColorForBubble(bubble.color);
            return (
              <Card
                key={bubble.id}
                className="relative rounded-3xl border shadow-sm transition-all duration-200 hover:shadow-md"
                style={{
                  backgroundColor: colorInfo.light,
                  borderColor: colorInfo.bg,
                }}
              >
                <CardContent className="p-4">
                  {editingId === bubble.id ? (
                    <div className="space-y-3">
                      <textarea
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                        className="w-full p-2 border border-sage/20 rounded-xl resize-none focus:outline-none focus:border-sage transition-colors text-soft-charcoal bg-white/80"
                        rows={3}
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={handleSaveEdit}
                          size="sm"
                          className="bg-sage text-white px-3 py-1 rounded-full text-xs"
                        >
                          Save
                        </Button>
                        <Button
                          onClick={handleCancelEdit}
                          size="sm"
                          variant="outline"
                          className="px-3 py-1 rounded-full text-xs border-sage/30"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-soft-charcoal leading-relaxed mb-3 min-h-[60px]">
                        {bubble.content}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-soft-charcoal/60">
                          {new Date(bubble.date).toLocaleDateString()}
                        </div>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleEditBubble(bubble)}
                            size="sm"
                            variant="ghost"
                            className="w-8 h-8 p-0 hover:bg-white/60 rounded-full"
                          >
                            <Edit3 className="w-3 h-3 text-soft-charcoal/60" />
                          </Button>
                          <Button
                            onClick={() => deleteBubble.mutate(bubble.id)}
                            size="sm"
                            variant="ghost"
                            className="w-8 h-8 p-0 hover:bg-white/60 rounded-full"
                          >
                            <X className="w-3 h-3 text-soft-charcoal/60" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Daily Quote */}
      <div className="text-center mt-16 mb-8">
        <Card className="bg-gradient-to-r from-sage/10 to-mint/10 rounded-3xl border border-sage/20 inline-block">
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

export default QuickBubblesPage;
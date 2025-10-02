import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from '@/contexts/AuthContext';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  MessageCircle,
  Headphones,
  Lock,
  Wind,
  Dumbbell,
  BookOpen,
  User,
  Heart
} from 'lucide-react';
import bunnyImage from "@/assets/bunny-avatar.png";

export const Chat = () => {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceInput, setVoiceInput] = useState(false);
  const [textToSpeech, setTextToSpeech] = useState(false);
  const { user } = useAuth();
  
  const [chatHistory, setChatHistory] = useState([
    {
      id: '1',
      type: 'bunny',
      content: 'Hello! I\'m your SERENE companion. I\'m here to listen and support you. How are you feeling today?',
      timestamp: '2:30 PM',
      mood: 'supportive'
    },
    {
      id: '2',
      type: 'user',
      content: 'Hi, I\'ve been feeling a bit stressed about my upcoming exams.',
      timestamp: '2:31 PM'
    },
    {
      id: '3',
      type: 'bunny',
      content: 'I understand exam stress can feel overwhelming. It\'s completely normal to feel this way. Would you like to talk about what specifically is worrying you, or would you prefer some relaxation techniques to help you feel calmer right now?',
      timestamp: '2:31 PM',
      mood: 'empathetic'
    }
  ]);

  const quickResponses = [
    'I\'m feeling anxious',
    'Help me with study stress',
    'I can\'t sleep well',
    'I need motivation',
    'Breathing exercises',
    'I\'m feeling lonely'
  ];

  const suggestedActivities = [
    { activity: 'Deep breathing exercise', time: '3 min', icon: Wind },
    { activity: 'Mindful meditation', time: '10 min', icon: User },
    { activity: 'Gratitude journaling', time: '5 min', icon: BookOpen },
    { activity: 'Progressive muscle relaxation', time: '15 min', icon: Dumbbell }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        type: 'user',
        content: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatHistory([...chatHistory, newMessage]);
      setMessage('');
      
      // Simulate bunny response
      setTimeout(() => {
        const responses = [
          'Thank you for sharing that with me. It takes courage to express your feelings.',
          'I hear you, and your feelings are valid. Let\'s work through this together.',
          'That sounds challenging. What would feel most helpful for you right now?',
          'I\'m here to support you. Would you like to explore some coping strategies?'
        ];
        
        const bunnyResponse = {
          id: (Date.now() + 1).toString(),
          type: 'bunny',
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          mood: 'supportive'
        };
        
        setChatHistory(prev => [...prev, bunnyResponse]);
      }, 1500);
    }
  };

  const handleQuickResponse = (response: string) => {
    setMessage(response);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex h-screen">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col p-6">
          {/* Chat Interface Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-primary p-2">
                <img 
                  src={bunnyImage} 
                  alt="SERENE Bunny" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground flex items-center space-x-2">
                  <span>SERENE Companion</span>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </h2>
                <p className="text-sm text-muted-foreground">
                  AI-powered mental health support • Multilingual • Voice-enabled
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={togglePlayback}
                className="text-muted-foreground hover:text-foreground"
              >
                {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Select defaultValue="en">
                <SelectTrigger className="w-32 bg-card border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="en">🇺🇸 English</SelectItem>
                  <SelectItem value="es">🇪🇸 Español</SelectItem>
                  <SelectItem value="fr">🇫🇷 Français</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 bg-card rounded-lg p-6 mb-4 overflow-y-auto border border-border">

            <div className="space-y-4">
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                    {msg.type === 'bunny' && (
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-primary p-1">
                          <img 
                            src={bunnyImage} 
                            alt="Bunny" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">SERENE Companion</span>
                      </div>
                    )}
                    <div
                      className={`p-4 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-primary text-primary-foreground ml-4'
                          : 'bg-muted mr-4'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`text-xs ${
                          msg.type === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                        }`}>
                          {msg.timestamp}
                        </span>
                        {msg.type === 'bunny' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-foreground"
                          >
                            <Headphones className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Prompts */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {quickResponses.map((response, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickResponse(response)}
                  className="text-xs bg-card border-border text-foreground hover:bg-accent"
                >
                  {response}
                </Button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Share what's on your mind..."
                className="bg-card border-border text-foreground placeholder-muted-foreground pr-12 rounded-full h-12"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleListening}
                className={`absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-full ${
                  isListening ? 'text-destructive animate-pulse' : 'text-muted-foreground'
                }`}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
            </div>
            <Button 
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="bg-primary hover:bg-primary-dark text-primary-foreground rounded-full h-12 w-12"
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-card p-6 space-y-6 border-l border-border">
          {/* How are you feeling? */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">How are you feeling?</h3>
            <div className="grid grid-cols-5 gap-2">
              {['😊', '😐', '😮', '😰', '😴'].map((emoji, index) => (
                <button
                  key={index}
                  className="p-3 text-2xl hover:bg-accent rounded-lg transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Features */}
          <div className="bg-muted rounded-lg p-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Chat Features</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Voice Input</span>
                <Switch 
                  checked={voiceInput} 
                  onCheckedChange={setVoiceInput}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Text-to-Speech</span>
                <Switch 
                  checked={textToSpeech} 
                  onCheckedChange={setTextToSpeech}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Language</span>
                <span className="text-sm text-muted-foreground">🇺🇸 English</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Privacy Mode</span>
                <div className="flex items-center space-x-1">
                  <Lock className="h-3 w-3 text-success" />
                  <span className="text-sm text-success">Secure</span>
                </div>
              </div>
            </div>
          </div>

          {/* Suggested Activities */}
          <div className="bg-muted rounded-lg p-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Suggested Activities</h3>
            <div className="space-y-3">
              {suggestedActivities.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-3 bg-accent hover:bg-accent/80 text-foreground"
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm">{item.activity}</div>
                      <div className="text-xs text-muted-foreground">{item.time}</div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Crisis Support */}
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-destructive mb-4">Need Immediate Help?</h3>
            <Button 
              variant="destructive" 
              className="w-full"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Crisis Support
            </Button>
            <p className="text-xs text-destructive/80 mt-2">
              Available 24/7 for urgent mental health support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;




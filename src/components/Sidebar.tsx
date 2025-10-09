import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  MessageCircle, 
  Users, 
  Calendar,
  User,
  Heart,
  Bot,
  Send,
  X
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from '@/contexts/AuthContext';
import BunnyCheerleader from "@/components/BunnyCheerleader";

export const Sidebar = () => {
  const [moodInput, setMoodInput] = useState('');
  const [showBunnyPopup, setShowBunnyPopup] = useState(false);
  const [mood, setMood] = useState('neutral');
  const [eyeBlink, setEyeBlink] = useState(false);
  const [earWiggle, setEarWiggle] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const location = useLocation();
  const { user } = useAuth();

  // Mood-specific messages
  const messages = {
    sad: [
      "I'm here for you 🤗",
      "It's okay to feel sad sometimes",
      "You're not alone in this",
      "Tomorrow is a new day",
      "Your feelings are valid"
    ],
    happy: [
      "Yay! I love seeing you smile! 🎉",
      "Your happiness makes me bounce!",
      "Keep shining bright!",
      "You're absolutely wonderful!",
      "This energy is contagious!"
    ],
    demotivated: [
      "You've got this! 💪",
      "Every small step counts",
      "I believe in your strength",
      "You're stronger than you know",
      "Progress, not perfection!"
    ],
    neutral: [
      "I'm here whenever you need me",
      "How are you feeling today?",
      "Take a deep breath with me",
      "You're doing great",
      "I'm proud of you"
    ]
  };

  // Blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 150);
    }, 3000 + Math.random() * 2000);
    
    return () => clearInterval(blinkInterval);
  }, []);

  // Ear wiggling animation
  useEffect(() => {
    const wiggleInterval = setInterval(() => {
      setEarWiggle(true);
      setTimeout(() => setEarWiggle(false), 500);
    }, 5000 + Math.random() * 3000);
    
    return () => clearInterval(wiggleInterval);
  }, []);

  // Update message when mood changes
  useEffect(() => {
    const moodMessages = messages[mood];
    setCurrentMessage(moodMessages[Math.floor(Math.random() * moodMessages.length)]);
  }, [mood]);

  // Close modal on Escape key
  useEffect(() => {
    if (!showBunnyPopup) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowBunnyPopup(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showBunnyPopup]);

  // Navigation based on the image
  const menuNavigation = [
    { name: 'Wellness Dashboard', href: '/dashboard', icon: Home },
    { name: 'Student Dashboard', href: '/student-dashboard', icon: User },
    { name: 'AI Chat', href: '/', icon: Bot },
    { name: 'Relaxation Hub', href: '/relaxation-hub', icon: Heart },
    { name: 'Peer Forum', href: '/forum', icon: Users },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleMoodSubmit = () => {
    if (moodInput.trim()) {
      // Handle mood submission
      console.log('Mood submitted:', moodInput);
      setMoodInput('');
    }
  };

  const handleBunnyDoubleClick = () => {
    setShowBunnyPopup(true);
    // Trigger a happy wiggle when clicked
    setEarWiggle(true);
    setTimeout(() => setEarWiggle(false), 500);
  };

  const getMoodColor = () => {
    switch (mood) {
      case 'sad': return 'text-blue-400';
      case 'happy': return 'text-yellow-400';
      case 'demotivated': return 'text-green-400';
      default: return 'text-pink-300';
    }
  };

  const getMoodAnimation = () => {
    switch (mood) {
      case 'happy': return 'animate-bounce';
      case 'demotivated': return 'animate-pulse';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground overflow-y-auto w-64">
      {/* SERENE Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-sidebar-primary">SERENE</span>
          </div>
        </div>
      </div>

      {/* MENU Section */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-sidebar-foreground mb-3 uppercase tracking-wide">MENU</h3>
        <nav className="space-y-1">
          {menuNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => `
                flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-smooth
                ${isActive 
                  ? 'bg-primary text-primary-foreground font-medium' 
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }
              `}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Wellness Buddy Section */}
      <div className="mt-auto p-4">
        <Card className="bg-accent border-border">
          <CardContent className="p-4 text-center">
            <div className="mb-3">
              {/* Bunny Character */}
              <div 
                className={`w-20 h-20 mx-auto mb-2 relative cursor-pointer transition-transform duration-200 hover:scale-105 ${getMoodAnimation()}`}
                onDoubleClick={handleBunnyDoubleClick}
              >
                <svg 
                  width="80" 
                  height="80" 
                  viewBox="0 0 100 100" 
                  className="w-full h-full"
                >
                  {/* Bunny ears */}
                  <ellipse 
                    cx="30" cy="25" rx="8" ry="20" 
                    fill="#f8f8f8" stroke="#e5e5e5" strokeWidth="1"
                    className={`transform-gpu transition-transform duration-300 ${
                      earWiggle ? 'rotate-12' : 'rotate-6'
                    }`}
                    style={{ transformOrigin: '30px 45px' }}
                  />
                  <ellipse 
                    cx="70" cy="25" rx="8" ry="20" 
                    fill="#f8f8f8" stroke="#e5e5e5" strokeWidth="1"
                    className={`transform-gpu transition-transform duration-300 ${
                      earWiggle ? '-rotate-12' : '-rotate-6'
                    }`}
                    style={{ transformOrigin: '70px 45px' }}
                  />
                  
                  {/* Inner ears */}
                  <ellipse cx="30" cy="25" rx="4" ry="12" fill="#ffc0cb" />
                  <ellipse cx="70" cy="25" rx="4" ry="12" fill="#ffc0cb" />
                  
                  {/* Body (drawn first so head renders on top) */}
                  <ellipse cx="50" cy="90" rx="20" ry="18" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Head (brought forward) */}
                  <circle cx="50" cy="50" r="28" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Eyes */}
                  <circle cx="42" cy="43" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="58" cy="43" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Eye closed lines (when blinking) */}
                  <line x1="38" y1="43" x2="46" y2="43" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  <line x1="54" y1="43" x2="62" y2="43" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  
                  {/* Eye shine */}
                  <circle cx="44" cy="41" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="60" cy="41" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Nose */}
                  <ellipse cx="50" cy="53" rx="2" ry="3" fill="#ff69b4" />
                  
                  {/* Mouth - changes based on mood */}
                  {mood === 'sad' && (
                    <path d="M 45 60 Q 50 57 55 60" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {mood === 'happy' && (
                    <path d="M 45 58 Q 50 63 55 58" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {(mood === 'neutral' || mood === 'demotivated') && (
                    <line x1="47" y1="60" x2="53" y2="60" stroke="#666" strokeWidth="2" strokeLinecap="round" />
                  )}
                  
                  {/* Whiskers */}
                  <line x1="35" y1="50" x2="42" y2="52" stroke="#ccc" strokeWidth="1" />
                  <line x1="35" y1="55" x2="42" y2="55" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="52" x2="65" y2="50" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="55" x2="65" y2="55" stroke="#ccc" strokeWidth="1" />
                  
                  {/* Arms/Hands (bigger) */}
                  <ellipse cx="30" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  <ellipse cx="70" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Legs/Feet (bigger) */}
                  <ellipse cx="40" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  <ellipse cx="60" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                </svg>
              </div>
              <h4 className="font-medium text-sidebar-foreground text-sm mb-1">Wellness Buddy</h4>
              <p className="text-xs text-sidebar-foreground/70 mb-3">Here to support you!</p>
              <p className="text-xs text-sidebar-foreground/50 italic">Double click me</p>
            </div>
          </CardContent>
        </Card>

        {/* Mood Input */}
        <div className="mt-4">
          <div className="relative">
            <Input
              value={moodInput}
              onChange={(e) => setMoodInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleMoodSubmit()}
              placeholder="Share what's on your mind"
              className="pr-10 bg-background/50 border-border text-sm"
            />
            <Button
              onClick={handleMoodSubmit}
              size="icon"
              className="absolute right-1 top-1 h-6 w-6 bg-primary hover:bg-primary/90"
            >
              <Send className="h-3 w-3 text-primary-foreground" />
            </Button>
          </div>
        </div>
      </div>

      {/* Bunny Popup Modal */}
      {showBunnyPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70" onClick={() => setShowBunnyPopup(false)}>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-600 p-8 w-[450px] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            {/* Top-right close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBunnyPopup(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Close popup"
            >
              <X className="h-6 w-6" />
            </button>
            {/* Header */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Your Wellness Buddy</h3>
            </div>
            
            <div className="text-center">
              <div className={`mb-6 ${getMoodAnimation()}`}>
                <svg 
                  width="120" 
                  height="120" 
                  viewBox="0 0 100 100" 
                  className="w-full h-full mx-auto"
                >
                  {/* Bunny ears */}
                  <ellipse 
                    cx="30" cy="25" rx="8" ry="20" 
                    fill="#f8f8f8" stroke="#e5e5e5" strokeWidth="1"
                    className={`transform-gpu transition-transform duration-300 ${
                      earWiggle ? 'rotate-12' : 'rotate-6'
                    }`}
                    style={{ transformOrigin: '30px 45px' }}
                  />
                  <ellipse 
                    cx="70" cy="25" rx="8" ry="20" 
                    fill="#f8f8f8" stroke="#e5e5e5" strokeWidth="1"
                    className={`transform-gpu transition-transform duration-300 ${
                      earWiggle ? '-rotate-12' : '-rotate-6'
                    }`}
                    style={{ transformOrigin: '70px 45px' }}
                  />
                  
                  {/* Inner ears */}
                  <ellipse cx="30" cy="25" rx="4" ry="12" fill="#ffc0cb" />
                  <ellipse cx="70" cy="25" rx="4" ry="12" fill="#ffc0cb" />
                  
                  {/* Head */}
                  <circle cx="50" cy="55" r="28" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Eyes */}
                  <circle cx="42" cy="48" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="58" cy="48" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Eye closed lines (when blinking) */}
                  <line x1="38" y1="48" x2="46" y2="48" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  <line x1="54" y1="48" x2="62" y2="48" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  
                  {/* Eye shine */}
                  <circle cx="44" cy="46" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="60" cy="46" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Nose */}
                  <ellipse cx="50" cy="58" rx="2" ry="3" fill="#ff69b4" />
                  
                  {/* Mouth - changes based on mood */}
                  {mood === 'sad' && (
                    <path d="M 45 65 Q 50 62 55 65" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {mood === 'happy' && (
                    <path d="M 45 63 Q 50 68 55 63" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {(mood === 'neutral' || mood === 'demotivated') && (
                    <line x1="47" y1="65" x2="53" y2="65" stroke="#666" strokeWidth="2" strokeLinecap="round" />
                  )}
                  
                  {/* Whiskers */}
                  <line x1="35" y1="55" x2="42" y2="57" stroke="#ccc" strokeWidth="1" />
                  <line x1="35" y1="60" x2="42" y2="60" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="57" x2="65" y2="55" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="60" x2="65" y2="60" stroke="#ccc" strokeWidth="1" />
                  
                  {/* Body (drawn first so head renders on top) */}
                  <ellipse cx="50" cy="90" rx="20" ry="18" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Head (brought forward) */}
                  <circle cx="50" cy="50" r="28" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  
                  {/* Eyes */}
                  <circle cx="42" cy="43" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="58" cy="43" r="4" fill="#333" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Eye closed lines (when blinking) */}
                  <line x1="38" y1="43" x2="46" y2="43" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  <line x1="54" y1="43" x2="62" y2="43" stroke="#333" strokeWidth="2" strokeLinecap="round" className={eyeBlink ? 'opacity-100' : 'opacity-0'} />
                  
                  {/* Eye shine */}
                  <circle cx="44" cy="41" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  <circle cx="60" cy="41" r="1" fill="white" className={eyeBlink ? 'opacity-0' : 'opacity-100'} />
                  
                  {/* Nose */}
                  <ellipse cx="50" cy="53" rx="2" ry="3" fill="#ff69b4" />
                  
                  {/* Mouth - changes based on mood */}
                  {mood === 'sad' && (
                    <path d="M 45 60 Q 50 57 55 60" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {mood === 'happy' && (
                    <path d="M 45 58 Q 50 63 55 58" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />
                  )}
                  {(mood === 'neutral' || mood === 'demotivated') && (
                    <line x1="47" y1="60" x2="53" y2="60" stroke="#666" strokeWidth="2" strokeLinecap="round" />
                  )}
                  
                  {/* Whiskers */}
                  <line x1="35" y1="50" x2="42" y2="52" stroke="#ccc" strokeWidth="1" />
                  <line x1="35" y1="55" x2="42" y2="55" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="52" x2="65" y2="50" stroke="#ccc" strokeWidth="1" />
                  <line x1="58" y1="55" x2="65" y2="55" stroke="#ccc" strokeWidth="1" />
                  
                  {/* Arms/Hands (bigger) */}
                  <ellipse cx="30" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" className={mood === 'happy' ? 'animate-bounce' : ''} />
                  <ellipse cx="70" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" className={mood === 'happy' ? 'animate-bounce' : ''} />
                  
                  {/* Legs/Feet (bigger) */}
                  <ellipse cx="40" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  <ellipse cx="60" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                </svg>
              </div>
              
              {/* Message bubble */}
              <div className="mb-6">
                <div className="bg-pink-100 rounded-lg p-3 relative inline-block">
                  <div className="absolute -top-2 left-8 w-4 h-4 bg-pink-100 transform rotate-45"></div>
                  <p className={`text-sm font-medium text-center ${getMoodColor()}`}>
                    {currentMessage}
                  </p>
                </div>
              </div>
              
              {/* Mood selector buttons */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  onClick={(e) => { e.stopPropagation(); setMood('happy'); }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                    mood === 'happy' 
                      ? 'bg-yellow-200 text-yellow-800 shadow-sm' 
                      : 'bg-gray-100 text-gray-600 hover:bg-yellow-100'
                  }`}
                >
                  😊 Happy
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setMood('sad'); }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                    mood === 'sad' 
                      ? 'bg-blue-200 text-blue-800 shadow-sm' 
                      : 'bg-gray-100 text-gray-600 hover:bg-blue-100'
                  }`}
                >
                  😢 Sad
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setMood('demotivated'); }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                    mood === 'demotivated' 
                      ? 'bg-green-200 text-green-800 shadow-sm' 
                      : 'bg-gray-100 text-gray-600 hover:bg-green-100'
                  }`}
                >
                  😞 Demotivated
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setMood('neutral'); }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                    mood === 'neutral' 
                      ? 'bg-pink-200 text-pink-800 shadow-sm' 
                      : 'bg-gray-100 text-gray-600 hover:bg-pink-100'
                  }`}
                >
                  😐 Neutral
                </button>
              </div>
              
              <div className="flex gap-3">
                <Input
                  placeholder="Share what's on your mind..."
                  value={moodInput}
                  onChange={(e) => setMoodInput(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleMoodSubmit()}
                />
                <Button 
                  onClick={handleMoodSubmit}
                  className="bg-green-600 hover:bg-green-700 text-white border-0 px-6"
                >
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
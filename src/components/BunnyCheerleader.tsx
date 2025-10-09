import React, { useState, useEffect } from 'react';

const BunnyCheerleader = () => {
  const [mood, setMood] = useState('neutral');
  const [isExpanded, setIsExpanded] = useState(false);
  const [eyeBlink, setEyeBlink] = useState(false);
  const [earWiggle, setEarWiggle] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');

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

  const handleBunnyClick = () => {
    setIsExpanded(!isExpanded);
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
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50">
      {/* Main Bunny Container */}
      <div 
        className={`transition-all duration-500 ease-in-out cursor-pointer ${
          isExpanded ? 'w-80' : 'w-20'
        }`}
        onClick={handleBunnyClick}
      >
        <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-pink-200 p-4 ${getMoodAnimation()}`}>
          
          {/* Bunny SVG */}
          <div className="relative flex justify-center">
            <svg 
              width={isExpanded ? "80" : "60"} 
              height={isExpanded ? "80" : "60"} 
              viewBox="0 0 100 100" 
              className="transition-all duration-300"
            >
              {/* Ears */}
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
              {isExpanded && (
                <ellipse cx="50" cy="90" rx="20" ry="18" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
              )}
              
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
              
              {/* Arms/Hands (bigger) - only when expanded */}
              {isExpanded && (
                <>
                  <ellipse cx="30" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" className={mood === 'happy' ? 'animate-bounce' : ''} />
                  <ellipse cx="70" cy="85" rx="8" ry="10" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" className={mood === 'happy' ? 'animate-bounce' : ''} />
                  
                  {/* Legs/Feet (bigger) */}
                  <ellipse cx="40" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                  <ellipse cx="60" cy="105" rx="10" ry="8" fill="#ffffff" stroke="#f0f0f0" strokeWidth="1" />
                </>
              )}
            </svg>
          </div>
          
          {/* Message bubble */}
          {isExpanded && (
            <div className={`mt-4 transition-all duration-500 transform ${isExpanded ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              <div className="bg-pink-100 rounded-lg p-3 relative">
                <div className="absolute -top-2 left-8 w-4 h-4 bg-pink-100 transform rotate-45"></div>
                <p className={`text-sm font-medium text-center ${getMoodColor()}`}>
                  {currentMessage}
                </p>
              </div>
              
              {/* Mood selector buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2">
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
            </div>
          )}
          
          {/* Collapse hint */}
          {!isExpanded && (
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-500">Click me!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BunnyCheerleader;
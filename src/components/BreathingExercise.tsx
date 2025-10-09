import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Play, 
  Pause, 
  Square, 
  Heart
} from 'lucide-react';

interface BreathingExerciseProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const BreathingExercise: React.FC<BreathingExerciseProps> = ({ onClose, isModal = false }) => {
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [breathingTime, setBreathingTime] = useState(4);
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingProgress, setBreathingProgress] = useState(0);

  // Auto-start breathing animation when component loads
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBreathingActive(true);
    }, 1000); // Start after 1 second delay
    
    return () => clearTimeout(timer);
  }, []);

  // Breathing exercise
  const breathingPhases = ['inhale', 'hold', 'exhale', 'hold'];
  const breathingLabels = ['Inhale', 'Hold', 'Exhale', 'Hold'];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathingTime(prev => {
          if (prev <= 1) {
            const currentIndex = breathingPhases.indexOf(breathingPhase);
            const nextIndex = (currentIndex + 1) % breathingPhases.length;
            setBreathingPhase(breathingPhases[nextIndex]);
            return 4; // Reset to 4 seconds for next phase
          }
          return prev - 0.1; // Decrease by 0.1 seconds every 100ms
        });
        
        setBreathingProgress(prev => {
          if (prev >= 100) {
            return 0; // Reset progress for next phase
          }
          return prev + (100 / 40); // 100% over 4 seconds (40 * 100ms intervals)
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isBreathingActive, breathingPhase]);

  const resetBreathing = () => {
    setIsBreathingActive(false);
    setBreathingProgress(0);
    setBreathingPhase('inhale');
    setBreathingTime(4);
    // Restart after reset
    setTimeout(() => setIsBreathingActive(true), 500);
  };

  const content = (
    <div className="space-y-6">
      <div className="text-center">
        {/* Box Breathing Animation */}
        <div className="w-80 h-80 mx-auto relative flex items-center justify-center">
          {/* Main breathing square */}
          <div className="relative">
            {/* Animated square with box-style breathing */}
            <div 
              className={`border-4 border-white rounded-lg relative overflow-hidden w-64 h-64 ${
                isBreathingActive ? 'breathing-square' : 'transition-all duration-1000 ease-in-out'
              }`}
              style={{
                transform: !isBreathingActive ? (
                  breathingPhase === 'inhale' ? 'scale(1.0)' :
                  breathingPhase === 'hold' ? 'scale(1.1)' :
                  breathingPhase === 'exhale' ? 'scale(0.9)' :
                  'scale(0.8)'
                ) : undefined
              }}
            >
              {/* Progress fill effect - bottom to top */}
              <div 
                className={`absolute bottom-0 left-0 w-full bg-primary/20 ${
                  isBreathingActive ? 'breathing-fill' : 'transition-all duration-100 ease-linear'
                }`}
                style={{
                  height: !isBreathingActive ? `${breathingProgress}%` : undefined,
                  opacity: !isBreathingActive ? (
                    breathingPhase === 'inhale' ? 0.8 :
                    breathingPhase === 'hold' ? 1.0 :
                    breathingPhase === 'exhale' ? 0.6 : 0.4
                  ) : undefined
                }}
              />
              
              {/* Inner content */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                <div className="text-4xl font-bold text-white mb-3">
                  {breathingLabels[breathingPhases.indexOf(breathingPhase)]}
                </div>
                <div className="text-6xl font-bold text-white">
                  {Math.ceil(breathingTime)}
                </div>
              </div>
              
              {/* Border progress indicator - clockwise around edges */}
              <div className="absolute inset-0">
                {/* Top border */}
                <div 
                  className="absolute top-0 left-0 h-1 bg-primary transition-all duration-100 ease-linear"
                  style={{
                    width: breathingPhase === 'inhale' ? `${breathingProgress}%` : '100%',
                    opacity: breathingPhase === 'inhale' ? 1 : 0.3
                  }}
                />
                {/* Right border */}
                <div 
                  className="absolute top-0 right-0 w-1 bg-primary transition-all duration-100 ease-linear"
                  style={{
                    height: breathingPhase === 'hold' ? `${breathingProgress}%` : '100%',
                    opacity: breathingPhase === 'hold' ? 1 : 0.3
                  }}
                />
                {/* Bottom border */}
                <div 
                  className="absolute bottom-0 right-0 h-1 bg-primary transition-all duration-100 ease-linear"
                  style={{
                    width: breathingPhase === 'exhale' ? `${breathingProgress}%` : '100%',
                    opacity: breathingPhase === 'exhale' ? 1 : 0.3
                  }}
                />
                {/* Left border */}
                <div 
                  className="absolute bottom-0 left-0 w-1 bg-primary transition-all duration-100 ease-linear"
                  style={{
                    height: breathingPhase === 'hold' && breathingPhases.indexOf(breathingPhase) === 3 ? `${breathingProgress}%` : '100%',
                    opacity: breathingPhase === 'hold' && breathingPhases.indexOf(breathingPhase) === 3 ? 1 : 0.3
                  }}
                />
              </div>
            </div>
          </div>
          
          {/* Phase indicator dots */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {breathingPhases.map((phase, index) => (
              <div
                key={phase}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  breathingPhase === phase 
                    ? 'bg-primary scale-125 shadow-lg shadow-primary/50' 
                    : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-center space-x-6">
        <Button
          onClick={() => setIsBreathingActive(!isBreathingActive)}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
            isBreathingActive 
              ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25' 
              : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
          }`}
        >
          {isBreathingActive ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
          {isBreathingActive ? 'Pause' : 'Start'}
        </Button>
        <Button
          onClick={resetBreathing}
          className="px-8 py-3 rounded-full font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-300"
        >
          <Square className="h-5 w-5 mr-2" />
          Reset
        </Button>
        {onClose && (
          <Button
            onClick={onClose}
            className="px-8 py-3 rounded-full font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-300"
          >
            Close
          </Button>
        )}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <Card className="shadow-card max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-primary" />
            <span>Box Breathing Exercise</span>
          </CardTitle>
          <CardDescription>4-4-4-4 breathing pattern for relaxation</CardDescription>
        </CardHeader>
        <CardContent>
          {content}
        </CardContent>
      </Card>
    );
  }

  return content;
};

export default BreathingExercise;

"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Smile, Play, Pause, RotateCcw } from "lucide-react";

export default function MeditationPage() {
  const [duration, setDuration] = useState(10 * 60); // 10 minutes default
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(duration);
  };

  const changeDuration = (mins: number) => {
    setIsActive(false);
    const newDuration = mins * 60;
    setDuration(newDuration);
    setTimeLeft(newDuration);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const percentage = 100 - ((timeLeft / duration) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Smile className="h-8 w-8 text-blue-600" />
          Daily Meditation
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Take a moment for your mental well-being.</p>
      </div>

      <Card>
        <CardContent className="p-8 sm:p-12 flex flex-col items-center justify-center min-h-[500px]">
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[5, 10, 15, 20].map((mins) => (
              <Button 
                key={mins}
                variant={duration === mins * 60 ? "primary" : "outline"}
                onClick={() => changeDuration(mins)}
                className="px-6 rounded-full"
                disabled={isActive}
              >
                {mins} min
              </Button>
            ))}
          </div>

          <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#f3f4f6" strokeWidth="4" />
              <circle 
                cx="50" 
                cy="50" 
                r="48" 
                fill="none" 
                stroke="#2563eb" 
                strokeWidth="4" 
                strokeDasharray="301.59" 
                strokeDashoffset={301.59 - (301.59 * percentage) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-6xl font-extrabold text-gray-900 tabular-nums tracking-tight">{formatTime(timeLeft)}</span>
            </div>
            
            {/* Pulse effect when active */}
            {isActive && (
              <div className="absolute inset-0 rounded-full bg-blue-500 opacity-10 animate-ping" style={{ animationDuration: '3s' }}></div>
            )}
          </div>

          <div className="flex items-center gap-6">
            <Button 
              size="lg" 
              variant="outline" 
              className="h-16 w-16 rounded-full p-0 flex items-center justify-center"
              onClick={resetTimer}
            >
              <RotateCcw className="h-6 w-6 text-gray-600" />
            </Button>
            
            <Button 
              size="lg" 
              className="h-20 w-20 rounded-full p-0 flex items-center justify-center shadow-lg hover:shadow-xl"
              onClick={toggleTimer}
            >
              {isActive ? (
                <Pause className="h-8 w-8 text-white fill-current" />
              ) : (
                <Play className="h-8 w-8 text-white fill-current ml-2" />
              )}
            </Button>
          </div>
          
        </CardContent>
      </Card>
    </div>
  );
}

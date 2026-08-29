"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Droplet, Plus } from "lucide-react";

export default function HydrationPage() {
  const goal = 2500;
  const [current, setCurrent] = useState(1800);
  const [history, setHistory] = useState([
    { time: "08:00 AM", amount: 500 },
    { time: "11:30 AM", amount: 250 },
    { time: "01:00 PM", amount: 500 },
    { time: "03:45 PM", amount: 250 },
    { time: "05:15 PM", amount: 300 },
  ]);

  const addWater = (amount: number) => {
    setCurrent(prev => Math.min(prev + amount, goal));
    setHistory(prev => [
      { 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
        amount 
      },
      ...prev
    ]);
  };

  const percentage = Math.min(Math.round((current / goal) * 100), 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Droplet className="h-8 w-8 text-blue-600" />
          Hydration Tracker
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Keep track of your daily water intake.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#eff6ff" strokeWidth="8" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="45" 
                    fill="none" 
                    stroke="#3b82f6" 
                    strokeWidth="8" 
                    strokeDasharray="283" 
                    strokeDashoffset={283 - (283 * percentage) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <Droplet className="h-8 w-8 text-blue-500 mb-1" strokeWidth={1.5} />
                  <span className="text-3xl font-bold text-gray-900">{(current/1000).toFixed(1)} L</span>
                  <span className="text-sm font-medium text-gray-500">/ {(goal/1000).toFixed(1)} L</span>
                </div>
              </div>

              <div className="w-full">
                <div className="flex justify-between text-sm font-medium text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{percentage}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-4">
                  <div className="bg-blue-600 h-4 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <Button variant="outline" className="flex flex-col h-auto py-3 gap-1" onClick={() => addWater(250)}>
                <Plus className="h-4 w-4 text-blue-600" />
                <span>250 ml</span>
              </Button>
              <Button variant="outline" className="flex flex-col h-auto py-3 gap-1" onClick={() => addWater(500)}>
                <Plus className="h-4 w-4 text-blue-600" />
                <span>500 ml</span>
              </Button>
              <Button variant="outline" className="flex flex-col h-auto py-3 gap-1" onClick={() => addWater(1000)}>
                <Plus className="h-4 w-4 text-blue-600" />
                <span>1 L</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0 flex flex-col h-full">
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-semibold text-gray-900">Today's History</h2>
            </div>
            <div className="flex-1 overflow-y-auto max-h-[400px]">
              <div className="divide-y divide-gray-100">
                {history.map((record, idx) => (
                  <div key={idx} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Droplet className="h-5 w-5" />
                      </div>
                      <span className="font-medium text-gray-900">{record.time}</span>
                    </div>
                    <span className="font-bold text-gray-900">+{record.amount} ml</span>
                  </div>
                ))}
                {history.length === 0 && (
                  <div className="px-6 py-12 text-center text-gray-500">
                    No water logged yet today.
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

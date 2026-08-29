"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ClipboardList, Filter, Search, Activity, Utensils, MapPin, Smile, HeartPulse } from "lucide-react";
import { mockHistory } from "@/lib/mockData";

export default function HealthHistoryPage() {
  const [filter, setFilter] = useState("All");

  const getIcon = (type: string) => {
    switch (type) {
      case "Symptom Check": return <Activity className="h-5 w-5" />;
      case "Diet Plan": return <Utensils className="h-5 w-5" />;
      case "Doctor Search": return <MapPin className="h-5 w-5" />;
      case "Meditation": return <Smile className="h-5 w-5" />;
      default: return <HeartPulse className="h-5 w-5" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ClipboardList className="h-8 w-8 text-blue-600" />
          Health History
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Your chronological health and wellness records.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input placeholder="Search records..." className="pl-10 bg-gray-50 border-transparent focus:bg-white focus:border-blue-500" />
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
              <Filter className="h-5 w-5 text-gray-500 shrink-0" />
              <div className="flex gap-2">
                {["All", "Symptoms", "Diet", "Doctors"].map(f => (
                  <button 
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      filter === f 
                        ? "bg-blue-600 text-white" 
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative border-l-2 border-blue-100 ml-4 md:ml-6 space-y-8 pb-4">
            {mockHistory.map((item) => (
              <div key={item.id} className="relative pl-8 md:pl-10">
                <div className="absolute -left-[21px] md:-left-[21px] top-1 bg-white p-1 rounded-full">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                    {getIcon(item.type)}
                  </div>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">{item.type}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-500">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

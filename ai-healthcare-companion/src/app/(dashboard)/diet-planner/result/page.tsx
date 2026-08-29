"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Utensils, ArrowLeft, Droplets, Activity } from "lucide-react";
import Link from "next/link";
import { mockDietPlan } from "@/lib/mockData";

export default function DietResult() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <Link href="/diet-planner" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Diet Planner
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Utensils className="h-8 w-8 text-blue-600" />
          Weekly Wellness Plan
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Your personalized 7-day plan for General Wellness.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-sm text-gray-600 shadow-sm">
        <div className="font-semibold text-gray-900">Disclaimer:</div>
        <p>For medical conditions, allergies, or therapeutic diets, consult a qualified healthcare professional or registered dietitian. This is mock frontend data.</p>
      </div>

      <div className="space-y-6">
        {mockDietPlan.map((dayPlan, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{dayPlan.day}</h2>
              <div className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                ~1800 kcal
              </div>
            </div>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Breakfast</h3>
                    <p className="text-gray-900">{dayPlan.breakfast}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Lunch</h3>
                    <p className="text-gray-900">{dayPlan.lunch}</p>
                  </div>
                </div>
                <div className="p-6 space-y-6 bg-gray-50/50">
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Snack</h3>
                    <p className="text-gray-900">{dayPlan.snack}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Dinner</h3>
                    <p className="text-gray-900">{dayPlan.dinner}</p>
                  </div>
                  
                  <div className="pt-4 mt-4 border-t border-gray-200 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Droplets className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium uppercase">Water Goal</p>
                        <p className="text-sm font-semibold text-gray-900">{dayPlan.water}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Activity className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium uppercase">Activity</p>
                        <p className="text-sm font-semibold text-gray-900">{dayPlan.activity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <Button size="lg" variant="outline" className="px-8">
          Load More Days
        </Button>
      </div>
    </div>
  );
}

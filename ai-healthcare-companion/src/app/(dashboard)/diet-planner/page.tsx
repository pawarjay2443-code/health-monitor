"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Utensils, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DietPlanner() {
  const router = useRouter();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/diet-planner/result");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Utensils className="h-8 w-8 text-blue-600" />
          Personalized Wellness Plan
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Generate a personalized wellness-oriented meal plan.</p>
      </div>

      <form onSubmit={handleGenerate} className="space-y-8">
        {/* Personal Info */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" placeholder="Years" defaultValue="28" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" placeholder="cm" defaultValue="170" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" placeholder="kg" defaultValue="65" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Diet Preferences */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Diet & Allergies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Diet Preference</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Vegetarian</option>
                  <option>Non-Vegetarian</option>
                  <option>Vegan</option>
                  <option>Pescatarian</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Food Allergies</Label>
                <Input placeholder="E.g., Peanuts, Dairy..." />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Foods to Avoid</Label>
                <Textarea placeholder="Any foods you dislike or prefer to avoid?" className="min-h-[80px]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lifestyle & Goals */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Lifestyle & Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Activity Level</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Sedentary</option>
                  <option>Light Activity</option>
                  <option>Gym</option>
                  <option>Yoga</option>
                  <option>Walking/Running</option>
                  <option>Sports</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Goal</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Weight Loss</option>
                  <option>Weight Gain</option>
                  <option>Maintain Weight</option>
                  <option>General Wellness</option>
                  <option>Fitness</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Plan Duration</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>7 Days</option>
                  <option>14 Days</option>
                  <option>30 Days</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button type="submit" size="lg" className="w-full sm:w-auto px-8">
            Generate Plan
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}

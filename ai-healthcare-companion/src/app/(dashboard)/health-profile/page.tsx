"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { User, Save } from "lucide-react";

export default function HealthProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <User className="h-8 w-8 text-blue-600" />
          Health Profile
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Manage your personal health information.</p>
      </div>

      <form className="space-y-8">
        <Card>
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" defaultValue="28" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <select id="gender" className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" defaultValue="170" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" defaultValue="65" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Lifestyle & Diet</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Exercise Routine</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Gym (3-4 times/week)</option>
                  <option>Yoga</option>
                  <option>Walking/Running</option>
                  <option>Sedentary</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Average Sleep (hours)</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>7-8 hours</option>
                  <option>Less than 6 hours</option>
                  <option>More than 8 hours</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Diet Preference</Label>
                <select className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Non-Vegetarian</option>
                  <option>Vegetarian</option>
                  <option>Vegan</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Food Allergies</Label>
                <Input defaultValue="None" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Health & Medical</h2>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label>Existing Health Conditions</Label>
                <Textarea defaultValue="Mild asthma" className="min-h-[80px]" />
              </div>
              <div className="space-y-2">
                <Label>Current Medications</Label>
                <Textarea defaultValue="Albuterol inhaler as needed" className="min-h-[80px]" />
              </div>
              <div className="space-y-2 md:w-1/2">
                <Label>Emergency Contact</Label>
                <Input defaultValue="+1 (555) 987-6543" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button type="button" size="lg" className="w-full sm:w-auto px-8">
            <Save className="mr-2 h-5 w-5" />
            Save Profile
          </Button>
        </div>
      </form>
    </div>
  );
}

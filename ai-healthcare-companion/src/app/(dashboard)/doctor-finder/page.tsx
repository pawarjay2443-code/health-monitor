"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { MapPin, Search, Navigation, User } from "lucide-react";
import { mockDoctors } from "@/lib/mockData";
import Link from "next/link";

export default function DoctorFinder() {
  const [specialty, setSpecialty] = useState("General Physician");
  
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <MapPin className="h-8 w-8 text-blue-600" />
          Find the Right Doctor
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Locate relevant healthcare specialists near you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Filters Panel */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input defaultValue="Use My Current Location" className="pl-10 text-blue-600 font-medium bg-blue-50/50 border-blue-200" readOnly />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Specialty</label>
                <select 
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 h-11"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                >
                  <option>General Physician</option>
                  <option>Cardiologist</option>
                  <option>Orthopedic</option>
                  <option>Dermatologist</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">Automatically selected based on your recent symptom check.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Distance</label>
                <select className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 h-11">
                  <option>Within 5 km</option>
                  <option>Within 10 km</option>
                  <option>Within 25 km</option>
                  <option>Any distance</option>
                </select>
              </div>

              <Button className="w-full">
                <Search className="mr-2 h-4 w-4" />
                Update Search
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map Placeholder */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl h-64 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <MapPin className="h-10 w-10 text-blue-400 mb-3 relative z-10" />
            <p className="text-blue-800 font-medium relative z-10">Map View</p>
            <p className="text-blue-600 text-sm mt-1 relative z-10">Showing {specialty} specialists within 5 km of your location.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Found {mockDoctors.filter(d => d.specialty === specialty).length || 1} Specialist(s)</h2>
            
            {mockDoctors.map((doctor) => (
              <Card key={doctor.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                  <div className="bg-gray-100 p-4 rounded-full">
                    <User className="h-8 w-8 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                    <p className="text-blue-600 font-medium mb-1">{doctor.specialty}</p>
                    <p className="text-gray-600 text-sm">{doctor.clinic} &bull; {doctor.distance} away</p>
                    <p className="text-gray-500 text-sm mt-1">{doctor.address}</p>
                  </div>
                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    <Link href={`/doctor/${doctor.id}`} className="w-full">
                      <Button variant="outline" className="w-full">View Doctor</Button>
                    </Link>
                    <Button className="w-full bg-blue-50 text-blue-700 hover:bg-blue-100 shadow-none border border-transparent">
                      <Navigation className="mr-2 h-4 w-4" />
                      Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Edge Case Mock Behavior UI */}
            {specialty === "Orthopedic" && (
              <div className="mt-8 text-center p-8 bg-gray-50 border border-gray-200 rounded-xl">
                <p className="text-gray-600 mb-4">No suitable specialist found within 5 km.</p>
                <Button variant="outline">View Orthopedic specialists in your city</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

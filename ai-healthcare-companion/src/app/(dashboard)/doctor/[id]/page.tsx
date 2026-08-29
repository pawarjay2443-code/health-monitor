"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ArrowLeft, User, MapPin, Phone, Mail, Navigation, BookmarkPlus } from "lucide-react";
import { mockDoctors } from "@/lib/mockData";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function DoctorDetails() {
  const params = useParams();
  const id = params.id as string;
  
  // Use mock data
  const doctor = mockDoctors.find(d => d.id === id) || mockDoctors[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <Link href="/doctor-finder" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Search Results
        </Link>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-gray-100 p-8 rounded-2xl flex-shrink-0">
              <User className="h-20 w-20 text-gray-500" />
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{doctor.name}</h1>
                <p className="text-xl text-blue-600 font-medium mt-1">{doctor.specialty}</p>
                <p className="text-gray-600 text-lg mt-1">{doctor.clinic}</p>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                  <span>{doctor.distance} away</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="h-5 w-5 mr-2 text-blue-500" />
                  <span>+1 (555) 000-0000</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail className="h-5 w-5 mr-2 text-blue-500" />
                  <span>contact@clinic.example</span>
                </div>
              </div>
              
              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="flex-1">
                  <Navigation className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  <BookmarkPlus className="mr-2 h-5 w-5" />
                  Save Doctor
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Doctor</h2>
            <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Services</h2>
            <ul className="space-y-3">
              {doctor.services.map((service, idx) => (
                <li key={idx} className="flex items-center text-gray-600">
                  <div className="h-2 w-2 rounded-full bg-blue-500 mr-3"></div>
                  {service}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="text-center text-sm text-gray-400 mt-8">
        <p>This is mock development data. No real medical claims are being made.</p>
      </div>
    </div>
  );
}

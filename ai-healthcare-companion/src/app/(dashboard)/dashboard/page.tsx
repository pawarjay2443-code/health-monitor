import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { 
  HeartPulse, 
  Activity, 
  Droplet, 
  Smile, 
  Weight, 
  MessageSquare,
  Search,
  MapPin,
  Utensils
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Good Morning</h1>
        <p className="text-gray-600 mt-2 text-lg">How are you feeling today?</p>
      </div>

      {/* Quick AI Input */}
      <Card className="bg-white shadow-sm border-blue-100 border-2">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-full relative">
              <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-blue-400" />
              <Input 
                placeholder="Describe how you're feeling..." 
                className="pl-10 h-12 text-base w-full border-gray-300"
              />
            </div>
            <Link href="/symptom-checker" className="w-full sm:w-auto shrink-0">
              <Button size="lg" className="w-full sm:w-auto">Analyze Symptoms</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Health Overview */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Health Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="hover:border-blue-200 transition-colors cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
              <HeartPulse className="h-8 w-8 text-blue-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-gray-500 font-medium">Heart Rate</p>
              <p className="text-xl font-bold text-gray-900 mt-1">72 BPM</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-blue-200 transition-colors cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
              <Activity className="h-8 w-8 text-blue-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-gray-500 font-medium">Blood Pressure</p>
              <p className="text-xl font-bold text-gray-900 mt-1">120 / 80</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-blue-200 transition-colors cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
              <Droplet className="h-8 w-8 text-blue-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-gray-500 font-medium">Hydration</p>
              <p className="text-xl font-bold text-gray-900 mt-1">1.8 L</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-blue-200 transition-colors cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
              <Weight className="h-8 w-8 text-blue-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-gray-500 font-medium">Weight</p>
              <p className="text-xl font-bold text-gray-900 mt-1">58 kg</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-blue-200 transition-colors cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
              <Smile className="h-8 w-8 text-blue-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-gray-500 font-medium">Meditation</p>
              <p className="text-xl font-bold text-gray-900 mt-1">10 min</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/symptom-checker">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-transparent hover:border-blue-200 group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div className="font-medium text-gray-900">Check Symptoms</div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/doctor-finder">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-transparent hover:border-blue-200 group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <div className="font-medium text-gray-900">Find a Doctor</div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/diet-planner">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-transparent hover:border-blue-200 group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Utensils className="h-6 w-6 text-blue-600" />
                </div>
                <div className="font-medium text-gray-900">Create Diet Plan</div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/health-metrics">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-transparent hover:border-blue-200 group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <HeartPulse className="h-6 w-6 text-blue-600" />
                </div>
                <div className="font-medium text-gray-900">Track Health</div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}

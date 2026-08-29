"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { HeartPulse, Activity, Droplet, Smile, Weight } from "lucide-react";
import Link from "next/link";
import { mockHealthMetrics } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function HealthMetrics() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Activity className="h-8 w-8 text-blue-600" />
          Health Metrics
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Track your vitals and daily health goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/health-metrics/heart-rate" className="block h-full">
          <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer h-full border-gray-200">
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <HeartPulse className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-500">Today</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">Heart Rate</h2>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold text-gray-900">72</span>
                <span className="text-sm font-medium text-gray-500">BPM</span>
              </div>
              
              <div className="mt-auto h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockHealthMetrics.heartRate}>
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/health-metrics/blood-pressure" className="block h-full">
          <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer h-full border-gray-200">
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Activity className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-500">Latest</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">Blood Pressure</h2>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold text-gray-900">120/80</span>
                <span className="text-sm font-medium text-gray-500">mmHg</span>
              </div>
              
              <div className="mt-auto h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockHealthMetrics.bloodPressure}>
                    <Line type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/hydration" className="block h-full">
          <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer h-full border-gray-200">
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Droplet className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-500">Today</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">Hydration</h2>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-gray-900">1.8</span>
                <span className="text-sm font-medium text-gray-500">/ 2.5 L</span>
              </div>
              
              <div className="mt-auto">
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
        
        <Link href="/meditation" className="block h-full">
          <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer h-full border-gray-200">
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Smile className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-500">Today</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">Meditation</h2>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-gray-900">10</span>
                <span className="text-sm font-medium text-gray-500">/ 15 min</span>
              </div>
              
              <div className="mt-auto">
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full" style={{ width: '66%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}

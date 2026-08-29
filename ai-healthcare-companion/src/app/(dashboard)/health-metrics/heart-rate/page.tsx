"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { ArrowLeft, HeartPulse, AlertCircle } from "lucide-react";
import Link from "next/link";
import { mockHealthMetrics } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function HeartRatePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <Link href="/health-metrics" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Metrics
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <HeartPulse className="h-8 w-8 text-blue-600" />
          Heart Rate
        </h1>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-sm text-gray-600 shadow-sm">
        <AlertCircle className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-gray-900 mb-1">Important Notice</p>
          <p>This dashboard displays health data provided by supported devices or services. It does not claim to measure heart rate accurately using the phone camera or web browser.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col items-center justify-center mb-8 border-b border-gray-100 pb-8">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Current Heart Rate</span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold text-gray-900">72</span>
              <span className="text-xl font-medium text-gray-500">BPM</span>
            </div>
            <span className="text-sm text-gray-400 mt-2">Last updated: Today, 10:00 AM</span>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Today's Trend</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockHealthMetrics.heartRate} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#111827', fontWeight: 600 }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 6, fill: '#1d4ed8' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Readings</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {mockHealthMetrics.heartRate.slice().reverse().map((reading, idx) => (
              <div key={idx} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{reading.time}</p>
                  <p className="text-sm text-gray-500">Today</p>
                </div>
                <div className="font-bold text-gray-900">{reading.value} BPM</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { ArrowLeft, Activity, AlertCircle } from "lucide-react";
import Link from "next/link";
import { mockHealthMetrics } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function BloodPressurePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <Link href="/health-metrics" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Metrics
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Activity className="h-8 w-8 text-blue-600" />
          Blood Pressure
        </h1>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col items-center justify-center mb-8 border-b border-gray-100 pb-8">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Latest Reading</span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold text-gray-900">120 / 80</span>
              <span className="text-xl font-medium text-gray-500">mmHg</span>
            </div>
            <div className="flex gap-6 mt-4 text-sm font-medium">
              <div className="text-gray-600">Systolic <span className="text-gray-900 ml-1">120</span></div>
              <div className="text-gray-600">Diastolic <span className="text-gray-900 ml-1">80</span></div>
            </div>
            <span className="text-sm text-gray-400 mt-4">Last updated: Oct 29, 2026</span>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Trend</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockHealthMetrics.bloodPressure} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 10', 'dataMax + 10']} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" name="Systolic" dataKey="systolic" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }} />
                  <Line type="monotone" name="Diastolic" dataKey="diastolic" stroke="#60a5fa" strokeWidth={3} dot={{ r: 4, fill: '#60a5fa', strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">History</h2>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-6 py-3 bg-gray-50 flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <span>Date</span>
              <span>Measurement (mmHg)</span>
            </div>
            {mockHealthMetrics.bloodPressure.slice().reverse().map((reading, idx) => (
              <div key={idx} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                <span className="font-medium text-gray-900">{reading.date}</span>
                <span className="font-bold text-gray-900">{reading.systolic} / {reading.diastolic}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

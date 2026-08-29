import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ClipboardList, MapPin, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SymptomResult() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <Link href="/symptom-checker" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Symptom Checker
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ClipboardList className="h-8 w-8 text-blue-600" />
          Analysis Result
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Based on the symptoms you provided.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Your Symptoms</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Cough</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Headache</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Fever</span>
              </div>
              
              <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2 mt-8">Suggested Care</h2>
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
                <p className="text-xl font-bold text-blue-900 mb-2">General Physician</p>
                <p className="text-blue-800 mb-4">
                  Medical consultation recommended if symptoms persist or worsen.
                </p>
                
                <Link href="/doctor-finder">
                  <Button className="w-full sm:w-auto">
                    <MapPin className="mr-2 h-4 w-4" />
                    Find General Physicians Near Me
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <div className="bg-white border border-gray-200 rounded-lg p-4 flex gap-3 text-sm text-gray-600 shadow-sm">
            <AlertCircle className="h-5 w-5 text-gray-400 shrink-0" />
            <div>
              <p className="font-semibold text-gray-900 mb-1">Important Disclaimer</p>
              <p>This tool provides general healthcare guidance and does not replace a qualified healthcare professional. Do not use this tool for a definitive diagnosis. If symptoms are severe, sudden, or potentially life-threatening, seek urgent medical attention immediately.</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-3">Next Steps</h3>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold">1.</span>
                  Monitor your symptoms closely.
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold">2.</span>
                  Stay hydrated and rest.
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold">3.</span>
                  Consult a General Physician if symptoms do not improve within 3 days.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

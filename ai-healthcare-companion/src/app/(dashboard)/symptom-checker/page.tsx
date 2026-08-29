"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { Activity, ArrowRight, Check } from "lucide-react";
import { commonSymptoms } from "@/lib/mockData";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SymptomChecker() {
  const router = useRouter();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) => 
      prev.includes(symptom) 
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleAnalyze = () => {
    // In a real app, this would pass data to a state manager or context
    router.push("/symptom-result");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Activity className="h-8 w-8 text-blue-600" />
          Symptom Checker
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Select or describe what you are experiencing to get AI-powered guidance.</p>
      </div>

      <div className="space-y-6">
        {/* Step 1 */}
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 h-6 w-6 rounded-full inline-flex items-center justify-center text-sm">1</span>
            What are you experiencing?
          </h2>
          
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => {
                  const isSelected = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                        isSelected 
                          ? "bg-blue-600 border-blue-600 text-white" 
                          : "bg-white border-gray-300 text-gray-700 hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      {symptom}
                      {isSelected && <Check className="inline-block ml-2 h-4 w-4" />}
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your symptoms in detail (Optional)
                </label>
                <Textarea 
                  placeholder="E.g., I've had a headache for 2 days and I'm feeling very tired..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Step 2 */}
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 h-6 w-6 rounded-full inline-flex items-center justify-center text-sm">2</span>
            Additional Information
          </h2>
          
          <Card>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Less than 1 day</option>
                  <option>1-3 days</option>
                  <option>4-7 days</option>
                  <option>More than a week</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pain level (1-10)</label>
                <select className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Mild (1-3)</option>
                  <option>Moderate (4-6)</option>
                  <option>Severe (7-10)</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Submit */}
        <div className="pt-4 flex justify-end">
          <Button size="lg" className="w-full sm:w-auto px-8" onClick={handleAnalyze}>
            Analyze Symptoms
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

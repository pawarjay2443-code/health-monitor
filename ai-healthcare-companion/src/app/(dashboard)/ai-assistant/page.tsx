"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { MessageSquare, Send, Trash2, MapPin } from "lucide-react";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
  isActionable?: boolean;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      content: "Hello! I am your AI Health Assistant. How are you feeling today? Please describe any symptoms you are experiencing.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "Thanks for sharing your symptoms. I can help you understand what type of healthcare professional may be appropriate and what information you should consider before seeking care.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isActionable: true
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "ai",
        content: "Hello! I am your AI Health Assistant. How can I help you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-blue-600" />
            AI Health Assistant
          </h1>
          <p className="text-gray-500 text-sm mt-1">Healthcare guidance powered by AI</p>
        </div>
        <Button variant="ghost" size="sm" onClick={clearChat} className="text-gray-500">
          <Trash2 className="h-4 w-4 mr-2" />
          Clear
        </Button>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-white">
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div 
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 ${
                  msg.role === "user" 
                    ? "bg-blue-600 text-white rounded-br-none" 
                    : "bg-gray-100 text-gray-900 rounded-bl-none"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
              <span className="text-xs text-gray-400 mt-1 mx-1">{msg.timestamp}</span>

              {msg.isActionable && (
                <div className="mt-4 w-full sm:w-2/3 border border-blue-100 rounded-xl p-4 bg-blue-50/50">
                  <h4 className="font-semibold text-gray-900 mb-1">Recommended Care</h4>
                  <p className="text-blue-700 font-medium mb-3">General Physician</p>
                  
                  <h4 className="font-semibold text-gray-900 mb-1">Next Step</h4>
                  <p className="text-sm text-gray-600 mb-4">Consider consulting a qualified healthcare professional if symptoms persist or worsen.</p>
                  
                  <Link href="/doctor-finder">
                    <Button className="w-full">
                      <MapPin className="h-4 w-4 mr-2" />
                      Find Doctors Near Me
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </CardContent>

        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <div className="text-center mb-3 text-xs text-gray-500 font-medium bg-blue-50 py-1.5 rounded-md border border-blue-100">
            This assistant provides general healthcare guidance and does not replace a qualified healthcare professional.
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
            className="flex gap-2 relative"
          >
            <Input 
              placeholder="Type your symptoms here..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="pr-12 h-12"
            />
            <Button 
              type="submit" 
              size="sm" 
              className="absolute right-1 top-1 bottom-1 h-10 w-10 p-0"
              disabled={!input.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}

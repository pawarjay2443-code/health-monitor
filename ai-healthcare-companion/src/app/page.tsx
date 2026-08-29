import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { 
  Stethoscope, 
  MapPin, 
  Utensils, 
  Activity, 
  Smile, 
  ClipboardList,
  MessageSquare
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-24 md:py-32 max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="absolute top-0 w-full h-full bg-blue-50/30 -z-10 blur-3xl opacity-50 pointer-events-none rounded-full transform -translate-y-1/2"></div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight max-w-4xl leading-tight">
            Your Intelligent <span className="text-blue-600">Healthcare Companion</span>
          </h1>
          
          <p className="mt-6 text-xl text-gray-600 max-w-2xl leading-relaxed">
            Understand your symptoms, find the right healthcare specialist near you, and manage your everyday wellness with AI-powered guidance.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/symptom-checker" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8">
                Check Your Symptoms
              </Button>
            </Link>
            <Link href="/doctor-finder" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8">
                Find a Doctor
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Comprehensive Health Tools</h2>
              <p className="mt-4 text-lg text-gray-600">Everything you need to take control of your well-being.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "AI Symptom Checker", desc: "Understand symptoms and get healthcare guidance.", icon: MessageSquare },
                { title: "Find the Right Doctor", desc: "Find relevant doctors near your location.", icon: MapPin },
                { title: "Personalized Diet", desc: "Generate personalized wellness-oriented meal plans.", icon: Utensils },
                { title: "Health Tracking", desc: "Track heart rate, blood pressure, hydration and other health information.", icon: Activity },
                { title: "Meditation", desc: "Create simple daily meditation routines.", icon: Smile },
                { title: "Health History", desc: "Keep your health-related records organized.", icon: ClipboardList },
              ].map((feature, i) => (
                <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <feature.icon className="w-10 h-10 text-blue-600 mb-6" strokeWidth={1.5} />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { step: "01", title: "Tell us how you feel" },
                { step: "02", title: "AI understands your symptoms" },
                { step: "03", title: "Get healthcare guidance" },
                { step: "04", title: "Find a suitable doctor near you" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border-2 border-blue-600 flex items-center justify-center text-xl font-bold text-blue-600 mb-6 bg-blue-50/50">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-gray-50 border-t border-gray-200 py-12 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} AI Healthcare Companion. All rights reserved.</p>
        <p className="mt-2">For general healthcare guidance only. Does not replace professional medical advice.</p>
      </footer>
    </div>
  );
}

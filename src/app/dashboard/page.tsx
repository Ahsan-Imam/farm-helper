"use client";

import { useState } from "react";
import { UploadCloud, Leaf, Droplet, Sprout, AlertCircle, CheckCircle2, Menu, X, Mic } from "lucide-react";
import Image from "next/image";

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ disease: string; suggestion: string; confidence: number } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null); // reset result
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setResult(null);
    
    // Mock the API response
    setTimeout(() => {
      setResult({
        disease: "Apple Scab",
        suggestion: "Apply a fungicide like Captan or Mancozeb. Ensure proper spacing between plants for air circulation to prevent fungal growth.",
        confidence: 94,
      });
      setAnalyzing(false);
    }, 2500);
  };

  const navItemClass = (tab: string) => 
    `flex w-full items-center gap-3 px-3 py-2 rounded-xl font-medium transition-colors cursor-pointer ` + 
    (activeTab === tab 
      ? `bg-primary/10 text-primary` 
      : `text-foreground hover:bg-black/5 dark:hover:bg-white/5`);

  const renderContent = () => {
    if (activeTab === "health") {
      return (
        <div className="max-w-4xl">
          <div className="bg-surface rounded-3xl border border-border p-6 shadow-sm h-full flex flex-col">
            <h2 className="text-xl font-bold text-foreground mb-4">Crop Health & Disease Detection</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Upload a clear image of a diseased leaf. Our AI model will analyze it instantly.
            </p>
            
            {!previewUrl ? (
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl flex-1 flex flex-col items-center justify-center p-16 bg-gray-50/50 dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group cursor-pointer relative">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleFileChange} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                />
                <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-10 w-10 text-primary" />
                </div>
                <span className="font-medium text-foreground text-lg">Tap to upload a leaf photo</span>
                <span className="text-sm text-muted-foreground mt-2">JPG, PNG up to 10MB</span>
              </div>
            ) : (
              <div className="flex-1 flex flex-col gap-6">
                <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-border bg-black/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previewUrl} alt="Leaf Preview" className="w-full h-full object-cover" />
                  {analyzing && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                      <span className="text-primary font-medium text-lg">Analyzing with Sarvam AI vision...</span>
                    </div>
                  )}
                </div>

                {!analyzing && !result && (
                  <div className="flex gap-4">
                    <button onClick={() => setPreviewUrl(null)} className="flex-1 py-4 justify-center rounded-xl font-medium border border-border hover:bg-gray-50 dark:hover:bg-gray-900 transition">
                      Choose Another Image
                    </button>
                    <button onClick={handleAnalyze} className="flex-1 py-4 justify-center rounded-xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition shadow-md">
                      Analyze Leaf Disease
                    </button>
                  </div>
                )}

                {result && (
                  <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 rounded-2xl p-8 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                    <CheckCircle2 className="absolute top-6 right-6 h-16 w-16 text-green-500/20" />
                    <h4 className="text-green-800 dark:text-green-400 font-bold text-2xl flex items-center gap-2 mb-2">
                      Disease Identified: {result.disease}
                    </h4>
                    <div className="inline-block bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200 text-sm font-bold px-3 py-1 rounded-md mb-6 mt-2">
                      {result.confidence}% Confidence Match
                    </div>
                    <p className="text-green-700 dark:text-green-300 text-base leading-relaxed">
                      {result.suggestion}
                    </p>
                    <div className="mt-8 flex gap-4">
                      <button className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition shadow-sm">
                        Order Treatment
                      </button>
                      <button onClick={() => { setPreviewUrl(null); setResult(null); }} className="flex-1 py-3 bg-transparent hover:bg-green-100 dark:hover:bg-green-800 border border-green-600 text-green-700 dark:text-green-300 font-medium rounded-lg transition">
                        Scan New Leaf
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }
    
    if (activeTab === "irrigation") {
      return (
        <div className="max-w-4xl space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/40 dark:to-blue-900/20 p-8 rounded-3xl border border-blue-200 dark:border-blue-800 relative overflow-hidden shadow-sm">
            <Droplet className="absolute -right-4 -top-4 h-32 w-32 text-blue-500/10" />
            <h3 className="font-bold text-blue-900 dark:text-blue-300 text-2xl mb-4 relative z-10">Smart Irrigation Planner</h3>
            <p className="text-blue-800 dark:text-blue-400 text-lg mb-6 relative z-10 max-w-2xl">
              Based on your soil type and current local weather conditions, here is your personalized watering schedule.
            </p>
            <div className="grid grid-cols-2 gap-4 relative z-10 mb-8">
              <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl border border-blue-200/50">
                <div className="text-sm text-blue-700 dark:text-blue-400 font-medium mb-1">Current Soil Moisture</div>
                <div className="text-3xl font-bold text-blue-900 dark:text-blue-300">24%</div>
              </div>
              <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl border border-blue-200/50">
                <div className="text-sm text-blue-700 dark:text-blue-400 font-medium mb-1">Next Expected Rain</div>
                <div className="text-3xl font-bold text-blue-900 dark:text-blue-300">In 3 Days</div>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-lg font-medium transition-colors relative z-10 shadow-md">
              Start Pump (30 mins)
            </button>
          </div>
        </div>
      );
    }

    if (activeTab === "voice") {
      return (
        <div className="max-w-4xl space-y-6">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/20 p-8 rounded-3xl border border-yellow-200 dark:border-yellow-800 relative shadow-sm">
            <Mic className="absolute right-8 top-8 h-16 w-16 text-yellow-500/50" />
            <h3 className="font-bold text-yellow-900 dark:text-yellow-400 text-2xl mb-2">Multilingual Voice Guide</h3>
            <p className="text-yellow-800 dark:text-yellow-500 text-lg mb-8 max-w-xl">
              No internet required. Call our toll-free IVR to speak to our AI agricultural experts in your native language.
            </p>
            <div className="bg-white/60 dark:bg-black/20 p-6 rounded-2xl border border-yellow-200/50 inline-block mb-6">
              <div className="text-sm text-yellow-800 dark:text-yellow-500 font-medium mb-2 uppercase tracking-wide">Toll-Free Number</div>
              <div className="text-4xl font-black text-orange-600 dark:text-orange-400 tracking-tight">1800-123-AGRI</div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 rounded-full text-sm font-medium">English</span>
              <span className="px-3 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 rounded-full text-sm font-medium">हिंदी (Hindi)</span>
              <span className="px-3 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 rounded-full text-sm font-medium">मराठी (Marathi)</span>
              <span className="px-3 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 rounded-full text-sm font-medium">ગુજરાતી (Gujarati)</span>
            </div>
          </div>
        </div>
      );
    }

    // Default Dashboard Tab
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface rounded-3xl border border-border p-6 shadow-sm flex flex-col justify-between" style={{ minHeight: "280px" }}>
            <div>
               <h2 className="text-xl font-bold text-foreground mb-2">Recent Farm Activity</h2>
               <p className="text-sm text-muted-foreground mb-6">Overview of your land</p>
               <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-4 p-3 bg-secondary/10 rounded-xl">
                   <div className="bg-secondary p-2 rounded-lg text-secondary-foreground"><Sprout className="h-5 w-5"/></div>
                   <div>
                     <p className="font-semibold text-sm">Wheat planted exactly 14 days ago</p>
                     <p className="text-xs text-muted-foreground">Expected maturity in 90 days</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-3 bg-primary/10 rounded-xl">
                   <div className="bg-primary p-2 rounded-lg text-primary-foreground"><AlertCircle className="h-5 w-5"/></div>
                   <div>
                     <p className="font-semibold text-sm">Apple Scab alert resolved</p>
                     <p className="text-xs text-muted-foreground">Treatment tracked last week</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/40 dark:to-blue-900/20 p-6 rounded-3xl border border-blue-200 dark:border-blue-800 relative overflow-hidden shadow-sm">
            <Droplet className="absolute -right-4 -top-4 h-24 w-24 text-blue-500/10" />
            <h3 className="font-semibold text-blue-900 dark:text-blue-300 text-lg mb-2 relative z-10">Smart Irrigation</h3>
            <p className="text-blue-700 dark:text-blue-400 text-sm mb-4 relative z-10">
              Low moisture (24%). Light irrigation needed today.
            </p>
            <button onClick={() => setActiveTab("irrigation")} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors relative z-10">
              View Planner
            </button>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/20 p-6 rounded-3xl border border-yellow-200 dark:border-yellow-800 relative shadow-sm">
            <Mic className="absolute right-4 top-4 h-8 w-8 text-yellow-500/50" />
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-400 text-lg mb-2">Expert Advice</h3>
            <p className="text-yellow-800 dark:text-yellow-500 text-sm mb-4">
              Call our toll-free IVR for native language support.
            </p>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 tracking-tight">1800-123-AGRI</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-border h-screen sticky top-0">
        <div className="p-6 flex items-center gap-2 border-b border-border">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl text-primary">Bluenova</span>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-2 px-3">
            <button onClick={() => setActiveTab("dashboard")} className={navItemClass("dashboard")}>
              <Sprout className="h-5 w-5" /> Dashboard
            </button>
            <button onClick={() => setActiveTab("health")} className={navItemClass("health")}>
              <Leaf className="h-5 w-5" /> Crop Health
            </button>
            <button onClick={() => setActiveTab("irrigation")} className={navItemClass("irrigation")}>
              <Droplet className="h-5 w-5" /> Irrigation
            </button>
            <button onClick={() => setActiveTab("voice")} className={navItemClass("voice")}>
              <Mic className="h-5 w-5" /> Voice Guide
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        {/* Header - Mobile */}
        <header className="md:hidden flex items-center justify-between p-4 bg-surface border-b border-border sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl text-primary">Bluenova</span>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-foreground">
            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </header>

        {/* Content Area */}
        <div className="p-4 md:p-8 flex-1 overflow-y-auto z-10 w-full max-w-6xl mx-auto">
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground capitalize">
              {activeTab === "dashboard" ? "Welcome back, Ramesh" : activeTab.replace("-", " ")}
            </h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === "dashboard" && "Here is the latest update on your crops."}
              {activeTab === "health" && "Manage crop health and scan for diseases."}
              {activeTab === "irrigation" && "Your AI-powered watering recommendations."}
              {activeTab === "voice" && "Off-grid farming assistance."}
            </p>
          </div>

          {renderContent()}

        </div>
      </main>
    </div>
  );
}

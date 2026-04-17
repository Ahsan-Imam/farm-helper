import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Sprout, Droplets, Mic } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Navigation */}
      <nav className="w-full bg-surface/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl text-primary">Bluenova Agri</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Log in
            </Link>
            <Link href="/register" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden flex-1 flex flex-col justify-center">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-50 to-white dark:from-[#08130B] dark:to-background -z-10" />
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-8">
            <Sprout className="h-4 w-4" />
            <span>Empowering farmers with AI</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6">
            Smart Farming, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Accessible to All</span>
          </h1>
          
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-gray-600 dark:text-gray-300">
            Overcome language and technology barriers. Get instant crop disease detection, personalized irrigation advice, and talk to our AI voice assistant in your regional language.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Join the Platform <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="#features" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface text-foreground border border-border px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Everything you need to thrive</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Simple, intuitive, and built for the real challenges of farming.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-12 w-12 rounded-2xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Disease Detection</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Snap a photo of a diseased leaf and our AI will instantly identify the problem and suggest treatments.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-12 w-12 rounded-2xl bg-yellow-100 dark:bg-yellow-900/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Mic className="h-6 w-6 text-yellow-600 dark:text-yellow-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Voice Assistant (IVR)</h3>
              <p className="text-gray-600 dark:text-gray-400">
                No smartphone? No problem. Call our toll-free number and speak to an AI expert in over 10 regional languages.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-background rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Irrigation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get personalized watering schedules based on your specific crop type, soil conditions, and local weather.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

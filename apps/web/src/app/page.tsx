import Link from 'next/link';
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  CreditCard,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <LayoutDashboard className="h-6 w-6 text-indigo-600" />
            <span>Hotelify<span className="text-indigo-600">.io</span></span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
            <Link href="#about" className="hover:text-indigo-600 transition-colors">About</Link>
          </nav>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="font-semibold">Log In</Button>
            </Link>
            <Link href="/book-demo">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20">
              Get Started
            </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-white to-white dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-950" />
          
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600 mb-6 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-400">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
              v1.0 is now live
            </div>
            
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl mb-6">
              Manage Your Hotel Empire <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                With Elegance & Speed
              </span>
            </h1>
            
            <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
              Streamline bookings, manage staff, handle finances, and delight guests—all from one beautiful, centralized dashboard.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/dashboard">
                <Button size="lg" className="h-12 px-8 text-base bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all hover:scale-105">
                  Access Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900">
                View Live Demo
              </Button>
            </div>

            {/* Mock Dashboard Preview */}
            <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-2xl overflow-hidden aspect-[16/9]">
               <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400">
                  <span className="text-sm font-mono">Interactive Dashboard Preview Image Placeholder</span>
                  {/* Ideally, put a real screenshot here */}
               </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-4">
                Everything You Need to Run a Modern Hotel
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Replace fragmented tools with a single powerful platform designed for efficiency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, idx) => (
                <div key={idx} className="group relative p-8 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all hover:shadow-lg dark:hover:shadow-indigo-900/10">
                  <div className={`p-3 rounded-lg w-fit mb-6 ${feature.bg} ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Start CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-900">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Ready to Upgrade Your Experience?
            </h2>
            <p className="text-indigo-100 max-w-xl mx-auto mb-10 text-lg">
              Join forward-thinking hoteliers who trust Hotelify.io to manage their daily operations.
            </p>
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 h-12 px-8 font-semibold shadow-2xl">
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg text-slate-700 dark:text-slate-300">
            <LayoutDashboard className="h-5 w-5" />
            <span>Hotelify.io</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 Antigravity Systems. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="#" className="hover:text-indigo-600">Privacy Policy</Link>
            <Link href="#" className="hover:text-indigo-600">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: "Real-time Analytics",
    description: "Track revenue, occupancy rates, and RevPAR instantly with interactive charts.",
    icon: LayoutDashboard,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/30"
  },
  {
    title: "Smart Booking Engine",
    description: "Visual timeline for managing reservations, avoiding conflicts and overbooking.",
    icon: CalendarDays,
    color: "text-indigo-600",
    bg: "bg-indigo-50 dark:bg-indigo-950/30"
  },
  {
    title: "Staff Management",
    description: "Digital employee directory, shift scheduling, and role-based access control.",
    icon: Users,
    color: "text-purple-600",
    bg: "bg-purple-50 dark:bg-purple-950/30"
  },
  {
    title: "Financial Control",
    description: "Automated GST invoicing, payment tracking, and partial payment support.",
    icon: CreditCard,
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/30"
  },
  {
    title: "Enterprise Security",
    description: "Detailed audit logs, secure authentication, and database backups.",
    icon: ShieldCheck,
    color: "text-rose-600",
    bg: "bg-rose-50 dark:bg-rose-950/30"
  },
  {
    title: "Instant Automation",
    description: "Send automated booking confirmations and get daily report summaries.",
    icon: Zap,
    color: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/30"
  }
];

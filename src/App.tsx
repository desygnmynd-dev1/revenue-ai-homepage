import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RevenueAIHomepage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Forecasting");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [loadingDemo, setLoadingDemo] = useState(false);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "VP of Sales",
      company: "ScaleOps",
      quote:
        "RevenueAI improved our forecast accuracy by 34% within one quarter.",
      metric: "+34% Forecast Accuracy",
    },
    {
      name: "Marcus Hill",
      role: "Head of RevOps",
      company: "GrowthLab",
      quote:
        "We finally have real-time pipeline visibility across the org.",
      metric: "3x Faster Reporting",
    },
    {
      name: "Elena Torres",
      role: "Sales Director",
      company: "CloudMetric",
      quote:
        "The AI risk alerts helped us recover multiple at-risk deals.",
      metric: "+21% Win Rate",
    },
  ];

  const pricing = [
    { name: "Growth", price: "$49", features: ["Forecasting", "Pipeline Insights", "Email Support"] },
    { name: "Pro", price: "$99", features: ["Everything in Growth", "Rep Analytics", "AI Alerts"] },
    { name: "Enterprise", price: "Custom", features: ["All Features", "SSO", "Dedicated Support"] },
  ];

  const tabsData = {
    Forecasting: [
      { label: "ARR", value: "$2.4M" },
      { label: "Accuracy", value: "92%" },
      { label: "Confidence", value: "High" },
    ],
    Pipeline: [
      { label: "Open Deals", value: "128" },
      { label: "Risk Score", value: "Low" },
      { label: "Velocity", value: "18 days" },
    ],
    Performance: [
      { label: "Win Rate", value: "31%" },
      { label: "Quota Attainment", value: "87%" },
      { label: "Activities", value: "1,248" },
    ],
  };

  const handleDemo = () => {
    setLoadingDemo(true);
    setTimeout(() => {
      setLoadingDemo(false);
      setToast("Demo request submitted successfully.");
    }, 1200);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 overflow-x-hidden">

      {/* NAVBAR */}
      <header className="w-full sticky top-0 bg-white/80 backdrop-blur border-b border-slate-200 z-50">
        <div className="px-8 lg:px-16 xl:px-24 py-4 flex justify-between items-center">
          <div className="text-xl font-semibold">RevenueAI</div>

          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#product" className="hover:text-blue-600 transition">Product</a>
            <a href="#pricing" className="hover:text-blue-600 transition">Pricing</a>
            <a href="#resources" className="hover:text-blue-600 transition">Resources</a>
          </nav>

          <div className="hidden md:flex gap-4">
            <button className="text-sm hover:text-blue-600 transition">Login</button>
            <button
              onClick={handleDemo}
              disabled={loadingDemo}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm shadow hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loadingDemo ? "Submitting..." : "Book Demo"}
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
        </div>
      </header>

      {/* HERO FULL BLEED */}
      <section className="w-full py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="px-8 lg:px-16 xl:px-24 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
              AI for Modern Revenue Teams
            </span>

            <h1 className="text-6xl font-bold mt-6 leading-tight">
              Predict Revenue with AI-Powered Sales Intelligence
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Real-time forecasting, pipeline insights, and performance analytics — powered by advanced predictive models.
            </p>

            <div className="mt-8 flex gap-4">
              <button
                onClick={handleDemo}
                className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition"
              >
                Book a Demo
              </button>

              <button className="border border-slate-300 px-6 py-3 rounded-2xl hover:bg-slate-100 transition">
                Start Free Trial
              </button>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
            <div className="grid grid-cols-3 gap-6">
              {tabsData[activeTab].map((item) => (
                <div key={item.label} className="bg-slate-100 p-6 rounded-xl text-center">
                  <div className="text-sm text-slate-500">{item.label}</div>
                  <div className="text-xl font-semibold mt-2">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DASHBOARD SECTION */}
      <section id="product" className="w-full py-24 bg-white">
        <div className="px-8 lg:px-16 xl:px-24">
          <h2 className="text-3xl font-semibold text-center">Interactive Dashboard Preview</h2>

          <div className="flex justify-center gap-6 mt-10">
            {Object.keys(tabsData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl transition ${
                  activeTab === tab ? "bg-blue-600 text-white" : "bg-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-12 bg-slate-50 p-12 rounded-3xl shadow-inner border border-slate-200 grid md:grid-cols-3 gap-8">
            {tabsData[activeTab].map((item) => (
              <div key={item.label} className="bg-white p-8 rounded-2xl shadow text-center">
                <div className="text-sm text-slate-500">{item.label}</div>
                <div className="text-2xl font-semibold mt-2">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS FULL BLEED DARK */}
      <section className="w-full py-28 bg-slate-900 text-white">
        <div className="px-8 lg:px-16 xl:px-24">
          <h2 className="text-3xl font-semibold text-center">What Revenue Leaders Say</h2>

          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-800 p-10 rounded-2xl shadow-lg hover:scale-[1.02] transition">
                <p className="text-slate-300">“{t.quote}”</p>
                <div className="mt-6 font-semibold">{t.name}</div>
                <div className="text-sm text-slate-400">{t.role}, {t.company}</div>
                <div className="mt-4 text-blue-400 text-sm">{t.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="w-full py-28 bg-slate-50">
        <div className="px-8 lg:px-16 xl:px-24">
          <h2 className="text-3xl font-semibold text-center">Simple Pricing</h2>

          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {pricing.map((plan) => (
              <div key={plan.name} className="bg-white border border-slate-200 p-10 rounded-3xl shadow-md hover:shadow-xl transition">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="text-3xl font-bold mt-4">{plan.price}</div>

                <ul className="mt-6 space-y-3 text-slate-600 text-sm">
                  {plan.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>

                <button className="mt-10 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-white border-t border-slate-200 py-12">
        <div className="px-8 lg:px-16 xl:px-24 flex flex-col md:flex-row justify-between gap-6 text-sm text-slate-500">
          <div>© 2026 RevenueAI</div>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
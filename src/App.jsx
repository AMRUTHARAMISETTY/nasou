import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import Features from "./components/Features";
import BackgroundFX3D from "./components/BackgroundFX3D";

const Hero3DScene = lazy(() => import("./components/Hero3DScene"));
const SupplyChainAnimation = lazy(() => import("./components/SupplyChainAnimation"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const CTA = lazy(() => import("./components/CTA"));

function SceneFallback({ compact = false }) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
        compact ? "py-14" : "py-10"
      }`}
    >
      <div
        className={`section-shell overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] ${
          compact ? "h-[380px]" : "h-[620px]"
        }`}
      >
        <div className="h-full w-full animate-pulse bg-[radial-gradient(circle_at_20%_20%,rgba(229,216,199,0.18),transparent_38%),radial-gradient(circle_at_78%_18%,rgba(31,92,74,0.4),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
      </div>
    </div>
  );
}

const brands = ["Flow Density", "Nova Retail", "Astra Foods", "Gridline", "Terminal 8"];
const languages = ["English", "Hindi", "Telugu", "Tamil", "Kannada"];

function OnboardingModal({ open, onClose }) {
  const [step, setStep] = useState("language");
  const [activeTab, setActiveTab] = useState("signin");
  const [language, setLanguage] = useState("English");

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-[24px] border border-white/15 bg-[#EFEAE1] text-[#1F5C4A] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between border-b border-[#E5D8C7] px-5 py-4">
          <h3 className="font-display text-2xl">
            {step === "language" ? "Choose Language" : "Welcome to Nasou Hive"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E5D8C7] px-3 py-1 text-sm hover:bg-[#E5D8C7]"
          >
            Close
          </button>
        </div>

        {step === "language" ? (
          <div className="space-y-5 px-5 py-6">
            <p className="text-sm text-[#255849]">Select your preferred language to continue.</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {languages.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLanguage(item)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
                    language === item
                      ? "border-[#255849] bg-[#255849] text-[#FFFFFF]"
                      : "border-[#E5D8C7] bg-[#FFFFFF] text-[#1F5C4A]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep("auth")}
                className="rounded-full bg-[#255849] px-5 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#1F5C4A]"
              >
                Continue
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 px-5 py-6">
            <p className="text-sm text-[#255849]">Language: {language}</p>
            <div className="grid grid-cols-2 rounded-xl border border-[#E5D8C7] bg-[#FFFFFF] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("signin")}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  activeTab === "signin" ? "bg-[#E5D8C7] text-[#1F5C4A]" : "text-[#255849]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("signup")}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  activeTab === "signup" ? "bg-[#E5D8C7] text-[#1F5C4A]" : "text-[#255849]"
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-3">
              <input
                className="w-full rounded-xl border border-[#E5D8C7] bg-[#FFFFFF] px-4 py-3 text-sm outline-none focus:border-[#255849]"
                placeholder="Email or phone number"
              />
              <input
                className="w-full rounded-xl border border-[#E5D8C7] bg-[#FFFFFF] px-4 py-3 text-sm outline-none focus:border-[#255849]"
                placeholder="Password"
                type="password"
              />
              {activeTab === "signup" ? (
                <>
                  <input
                    className="w-full rounded-xl border border-[#E5D8C7] bg-[#FFFFFF] px-4 py-3 text-sm outline-none focus:border-[#255849]"
                    placeholder="Full name"
                  />
                  <input
                    className="w-full rounded-xl border border-[#E5D8C7] bg-[#FFFFFF] px-4 py-3 text-sm outline-none focus:border-[#255849]"
                    placeholder="Phone number"
                  />
                </>
              ) : null}
            </div>

            <button
              type="button"
              className="w-full rounded-full bg-[#255849] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#1F5C4A]"
            >
              {activeTab === "signin" ? "Sign In" : "Create Account"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundFX3D />

      <header className="relative z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <div className="glass-panel flex items-center gap-3 rounded-full px-4 py-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#255849] shadow-[0_0_20px_rgba(122,226,186,0.9)]" />
            <span className="font-display text-sm uppercase tracking-[0.38em] text-white/75">
              Nasou Hive
            </span>
          </div>
          <nav className="glass-panel hidden items-center gap-6 rounded-full px-5 py-2.5 text-sm text-white/75 md:flex">
            <a href="#story" className="transition hover:text-white">
              Workflow
            </a>
            <a href="#features" className="transition hover:text-white">
              Platform
            </a>
            <a href="#dashboard" className="transition hover:text-white">
              Visibility
            </a>
            <a href="#cta" className="transition hover:text-white">
              Launch
            </a>
            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              className="rounded-full bg-[#255849] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition hover:bg-[#1F5C4A]"
            >
              Get Started
            </button>
          </nav>
          <button
            type="button"
            onClick={() => setShowOnboarding(true)}
            className="rounded-full bg-[#255849] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] md:hidden"
          >
            Get Started
          </button>
        </div>
      </header>

      <main className="relative pb-12">
        <Suspense fallback={<SceneFallback />}>
          <Hero3DScene />
        </Suspense>

        <section className="mx-auto -mt-3 max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="section-shell rounded-[28px] border border-white/10 bg-white/[0.03] px-6 py-5 backdrop-blur-2xl sm:px-8"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-label mb-4">Network Velocity</p>
                <h2 className="font-display text-2xl text-white sm:text-3xl">
                  Every handoff becomes visible before it becomes expensive.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {brands.map((brand, index) => (
                  <motion.span
                    key={brand}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/75"
                  >
                    {brand}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <Suspense fallback={<SceneFallback />}>
          <SupplyChainAnimation />
        </Suspense>

        <Features />

        <Suspense fallback={<SceneFallback compact />}>
          <Dashboard />
        </Suspense>

        <Suspense fallback={<SceneFallback compact />}>
          <CTA />
        </Suspense>
      </main>

      <OnboardingModal open={showOnboarding} onClose={() => setShowOnboarding(false)} />
    </div>
  );
}

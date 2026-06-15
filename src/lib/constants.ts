import { DomainMeta, LanguageMeta, SupportedLanguage } from "../types";

export const LANGUAGES: Record<SupportedLanguage, LanguageMeta> = {
  English: { code: "en", name: "English", nativeName: "English", speechCode: "en-US" },
  Hindi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", speechCode: "hi-IN" },
  Bengali: { code: "bn", name: "Bengali", nativeName: "বাংলা", speechCode: "bn-IN" },
  Tamil: { code: "ta", name: "Tamil", nativeName: "தமிழ்", speechCode: "ta-IN" },
  Telugu: { code: "te", name: "Telugu", nativeName: "తెలుగు", speechCode: "te-IN" },
  Marathi: { code: "mr", name: "Marathi", nativeName: "मराठी", speechCode: "mr-IN" },
  Spanish: { code: "es", name: "Spanish", nativeName: "Español", speechCode: "es-ES" },
  French: { code: "fr", name: "French", nativeName: "Français", speechCode: "fr-FR" },
};

export const DOMAINS: DomainMeta[] = [
  {
    id: "Mechanical",
    icon: "Wrench",
    color: "text-amber-500",
    bgLight: "bg-amber-50/80 dark:bg-amber-950/10",
    borderCol: "border-amber-200/50 dark:border-amber-900/30",
    desc: "Thermodynamics, pulleys, heat exchangers, gear transmission, fluid systems, and mechanics.",
    keywords: ["How do planetary gear systems transfer torque?", "Explain Otto Cycle thermodynamic efficiency", "What is Euler's column buckling formula?", "Describe Bernoulli's Equation for fluid dynamics"]
  },
  {
    id: "Electrical",
    icon: "Zap",
    color: "text-sky-500",
    bgLight: "bg-sky-50/80 dark:bg-sky-950/10",
    borderCol: "border-sky-200/50 dark:border-sky-900/30",
    desc: "AC circuits, magnetic induction, power transformers, power grids, and transmission lines.",
    keywords: ["How do 3-phase transformers transmit energy?", "Derive impedance in RLC resonance networks", "What are Maxwell's Equations for wave propagation?", "Explain the working principle of synchronous generators"]
  },
  {
    id: "Electronics",
    icon: "Cpu",
    color: "text-emerald-500",
    bgLight: "bg-emerald-50/80 dark:bg-emerald-950/10",
    borderCol: "border-emerald-200/50 dark:border-emerald-900/30",
    desc: "Operational amplifiers, semiconductor diodes, logic gates, MOSFET transistor analysis.",
    keywords: ["How does a Zener diode function as an active regulator?", "Explain negative feedback in interactive op-amps", "How are boolean logic circuits constructed with NAND gates?", "Describe low-pass RC filter frequency response"]
  },
  {
    id: "Civil",
    icon: "Layers",
    color: "text-rose-500",
    bgLight: "bg-rose-50/80 dark:bg-rose-950/10",
    borderCol: "border-rose-200/50 dark:border-rose-900/30",
    desc: "Support beams, shear-moment forces, truss structural static loads, concrete, soil friction.",
    keywords: ["Explain Shear & Bending Moment Diagrams for cantilever beams", "How is ultimate soil bearing capacity calculated?", "Describe force distribution in standard Pratt Truss structures", "Detail concrete compression strength hydration processes"]
  },
  {
    id: "Computer Science",
    icon: "FileCode",
    color: "text-indigo-500",
    bgLight: "bg-indigo-50/80 dark:bg-indigo-950/10",
    borderCol: "border-indigo-200/50 dark:border-indigo-900/30",
    desc: "Big-O search bounds, structural stacks, balancing trees, state machines, IPv4 frame headers.",
    keywords: ["How do Red-Black tree algorithms rebalance on insertion?", "Explain Dijkstra's shortest path routing logic", "Contrast stack vs heap allocation and memory leak risks", "Describe TCP three-way handshake packet headers"]
  }
];

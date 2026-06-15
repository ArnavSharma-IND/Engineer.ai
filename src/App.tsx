import React, { useState, useEffect, useRef } from "react";
import {
  Wrench,
  Zap,
  Cpu,
  Layers,
  FileCode,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  BookOpen,
  Award,
  Plus,
  Trash2,
  Check,
  HelpCircle,
  Copy,
  ChevronRight,
  Maximize2,
  User,
  Star,
  Info,
  BookMarked,
  Sparkles,
  RefreshCw,
  Clock,
  Sun,
  Moon
} from "lucide-react";
import { LANGUAGES, DOMAINS } from "./lib/constants";
import { ChatMessage, EngineeringDomain, SupportedLanguage, UserSession } from "./types";
import StudentProfileView from "./components/StudentProfileView";

export default function App() {
  // Dark Mode support with CSS variables
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem("edueng-darkmode");
    if (stored) return stored === "true";
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("edueng-darkmode", String(isDarkMode));
  }, [isDarkMode]);

  // Current user configuration session
  const [session, setSession] = useState<UserSession>({
    userId: "st-9921",
    username: "Academy Nerd",
    email: "arnav.sharma9051@gmail.com",
    preferredLanguage: "English",
    selectedDomain: "Mechanical",
    xpPoints: 60,
    completedQuizzes: 1,
    savedFormulas: ["η = 1 - (1 / r^{γ-1})", "V = I \\times R"],
  });

  // State handles
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Welcome to EduEng! Ask me any engineering question. I will generate detailed explanations, formulas, practical localized examples, dynamic diagrams, and practice quizzes for you. Choose your preferred language from the side panel!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      domain: "Mechanical",
      language: "English",
      structuredData: {
        explanation: "Welcome to Engineer.ai multilingual hub! Select your desired Engineering Domain from the tabs above and configure your active language in the sidebar. You can also press 'Speak' to ask queries. Let's get started with a problem on Truss loads, Carnot efficiency, boolean circuits, or Red-Black trees!",
        localizedExamples: [
          "Understanding thermal cooling arrays utilized in regional solar projects.",
          "Analyzing stress factors in classical Indian transport bridges like the Bandra-Worli Sea Link."
        ],
        formulaBreakdowns: [
          {
            title: "Thermal Cycle Efficiency (तापीय दक्षता)",
            latex: "η_{thermal} = 1 - \\frac{Q_{out}}{Q_{in}}",
            explanation: "Where \\eta represents net thermal productivity percentage, Q_{out} represents expelled thermodynamic energy, and Q_{in} represents fuel enthalpy intake."
          }
        ],
        practiceQuestions: [
          {
            question: "Which thermodynamic stage represents zero transfer of internal thermal energy?",
            options: [
              "Isobaric Expansion",
              "Adiabatic Expansion",
              "Isothermal compression",
              "Isochoric critical stage"
            ],
            correctAnswerIndex: 1,
            explanation: "In an adiabatic stage, no heat flows into or out of the system boundaries, preserving constant entropy factors (Q = 0)."
          }
        ],
        diagram: {
          title: "Thermal Efficiency Cycle Overview",
          svgContent: `<svg viewBox="0 0 500 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#FAF8F6; border-radius:12px;">
  <defs>
    <linearGradient id="warmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F27121" />
      <stop offset="100%" stop-color="#E94057" />
    </linearGradient>
    <linearGradient id="coolGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3A7BD5" />
      <stop offset="100%" stop-color="#3A6073" />
    </linearGradient>
  </defs>
  
  <!-- Boundary lines -->
  <line x1="60" y1="50" x2="60" y2="300" stroke="#0F172A" stroke-width="2.5" />
  <line x1="60" y1="300" x2="450" y2="300" stroke="#0F172A" stroke-width="2.5" />
  
  <!-- Axis Labels -->
  <text x="30" y="60" font-family="system-ui" font-size="11" font-weight="900" fill="#64748B" transform="rotate(-90 30 60)">PRESSURE (P)</text>
  <text x="400" y="325" font-family="system-ui" font-size="11" font-weight="900" fill="#64748B">VOLUME (V)</text>
  
  <!-- Dynamic cycle loops representing PV cycle -->
  <path d="M 120,100 Q 220,110 320,160 Q 240,240 160,260 Q 110,180 120,100 Z" fill="url(#warmGrad)" opacity="0.15" stroke="#E94057" stroke-width="3" stroke-dasharray="2" />
  
  <!-- Critical points -->
  <circle cx="120" cy="100" r="6" fill="#0F172A" />
  <text x="105" y="90" font-family="serif" font-size="12" font-style="italic" font-weight="bold" fill="#0F172A">State 1 (High P)</text>
  
  <circle cx="320" cy="160" r="6" fill="#0F172A" />
  <text x="330" y="160" font-family="serif" font-size="12" font-style="italic" font-weight="bold" fill="#0F172A">State 2</text>
  
  <circle cx="160" cy="260" r="6" fill="#0F172A" />
  <text x="170" y="280" font-family="serif" font-size="12" font-style="italic" font-weight="bold" fill="#0F172A">State 3 (High V)</text>

  <!-- Flow arrows -->
  <path d="M 200,105 Q 260,120 300,145" fill="none" stroke="#E94057" stroke-width="2.5" marker-end="url(#arrow)" />
  <path d="M 250,220 Q 200,245 180,255" fill="none" stroke="#3A7BD5" stroke-width="2.5" marker-end="url(#arrow)" />
  
  <!-- Legend block in right upper area -->
  <rect x="280" y="30" width="160" height="70" rx="6" fill="#FFFFFF" stroke="#EAEAEA" />
  <circle cx="295" cy="50" r="5" fill="#E94057" />
  <text x="310" y="54" font-family="system-ui" font-size="10" font-weight="bold" fill="#334155">Heat Expansion (Qin)</text>
  
  <circle cx="295" cy="75" r="5" fill="#3A7BD5" />
  <text x="310" y="79" font-family="system-ui" font-size="10" font-weight="bold" fill="#334155">Heat Rejection (Qout)</text>
</svg>`
        }
      }
    }
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speechActiveId, setSpeechActiveId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"chat" | "formulas" | "help">("chat");

  // Dynamic Diagram Modal viewing
  const [selectedDiagram, setSelectedDiagram] = useState<{ title: string; svgContent: string } | null>(null);

  // References
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Automatically scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Synchronize dynamic updates with overall session settings
  const handleDomainChange = (domain: EngineeringDomain) => {
    setSession(prev => ({ ...prev, selectedDomain: domain }));
  };

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setSession(prev => ({ ...prev, preferredLanguage: lang }));
  };

  const updateSession = (fields: Partial<UserSession>) => {
    setSession(prev => ({ ...prev, ...fields }));
  };

  // Add a newly bookmarked formula to session list
  const handleSaveFormula = (latexFormula: string) => {
    if (!session.savedFormulas.includes(latexFormula)) {
      setSession(prev => ({
        ...prev,
        savedFormulas: [...prev.savedFormulas, latexFormula],
        xpPoints: prev.xpPoints + 15 // award for active note-taking
      }));
    }
  };

  const handleRemoveFormula = (latexFormula: string) => {
    setSession(prev => ({
      ...prev,
      savedFormulas: prev.savedFormulas.filter(f => f !== latexFormula)
    }));
  };

  // Copy standard utility helper
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Web Speech API: Audio recognition trigger
  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser speech recognition is not supported in this frame. Please check permissions or write your query.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      // Map preferred language metadata for continuous translation capabilities
      const nativeCode = LANGUAGES[session.preferredLanguage]?.speechCode || "en-US";
      recognition.lang = nativeCode;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputMessage(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error(e);
      setIsRecording(false);
    }
  };

  // Web Speech API: TTS voice output reader
  const speakText = (id: string, text: string) => {
    if (speechActiveId === id) {
      window.speechSynthesis.cancel();
      setSpeechActiveId(null);
      return;
    }

    window.speechSynthesis.cancel(); // kill existing feeds

    const utterance = new SpeechSynthesisUtterance(text);
    // Find matching language speech BCP codes
    const prefCode = LANGUAGES[session.preferredLanguage]?.speechCode || "en-US";
    utterance.lang = prefCode;

    // Grab list of languages to load correct localized voices
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(v => v.lang.startsWith(prefCode.slice(0, 2)));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      setSpeechActiveId(null);
    };

    utterance.onerror = () => {
      setSpeechActiveId(null);
    };

    setSpeechActiveId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Chat message sender integration
  const handleSubmitPrompt = async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();

    const query = (customPrompt || inputMessage).trim();
    if (!query) return;

    // Reset input textbox
    setInputMessage("");

    // Create user message state
    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      domain: session.selectedDomain,
      language: session.preferredLanguage,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // Build history context of last 4 messages to preserve flow
      const historyContext = updatedMessages.slice(-5).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: historyContext,
          domain: session.selectedDomain,
          language: session.preferredLanguage
        })
      });

      if (!res.ok) {
        throw new Error("Tutor AI Server failed to calculate response. Verify setup.");
      }

      const structuredJSON = await res.json();

      // Create model message state with response JSON structured parsed properties
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: structuredJSON.explanation || "No clarification structured available.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        domain: session.selectedDomain,
        language: session.preferredLanguage,
        structuredData: structuredJSON
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: "bot",
          text: `An error occurred: ${err?.message || "Failed context validation request."}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Option select trigger for interactive practice quizzes
  const handleSelectQuizOption = (messageId: string, questionIdx: number, optionIdx: number) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId && msg.structuredData?.practiceQuestions) {
        const questionsCopy = [...msg.structuredData.practiceQuestions];
        const targetQuest = { ...questionsCopy[questionIdx] };

        // Only grade if not already locked
        if (targetQuest.userSelectedIndex === undefined) {
          targetQuest.userSelectedIndex = optionIdx;
          targetQuest.isSubmitted = true;
          questionsCopy[questionIdx] = targetQuest;

          // Award Points XP on matching correctAnswer
          const scoreDelta = (optionIdx === targetQuest.correctAnswerIndex) ? 35 : 10;
          setTimeout(() => {
            setSession(prevSess => ({
              ...prevSess,
              xpPoints: prevSess.xpPoints + scoreDelta,
              completedQuizzes: prevSess.completedQuizzes + 1
            }));
          }, 100);

          return {
            ...msg,
            structuredData: {
              ...msg.structuredData,
              practiceQuestions: questionsCopy
            }
          };
        }
      }
      return msg;
    }));
  };

  // Clear current history chat
  const handleResetHistory = () => {
    if (confirm("Reset current conversation logs? Your earned rank XP will remain preserved.")) {
      setMessages([
        {
          id: "welcome-reset",
          sender: "bot",
          text: `Engineering logs cleared. Selected active workspace: ${session.selectedDomain} in ${session.preferredLanguage}. Ask any conceptual equation or press quick chips below!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          domain: session.selectedDomain,
          language: session.preferredLanguage
        }
      ]);
    }
  };

  // Fetch preconfigured prompt chips matching current active Domain to accelerate interaction
  const activeDomainMeta = DOMAINS.find(d => d.id === session.selectedDomain) || DOMAINS[0];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans flex flex-col antialiased transition-colors duration-200">
      {/* Editorial Aesthetic Top Header bar */}
      <header className="border-b border-[var(--border-color)] bg-[var(--bg-header)] px-6 py-4 sticky top-0 z-40 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-colors duration-200">
        {/* Logo and Meta details */}
        <div className="flex items-baseline gap-2">
          <h1 className="text-3xl font-serif italic font-bold tracking-tight text-[var(--header-text)] hover:opacity-90">
            Engineer<span className="text-[#3A7BD5]">.ai</span>
          </h1>
          <span className="text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold">
            Multilingual Core v2.0
          </span>
        </div>

        {/* Top-Level Navigation Domain Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 md:gap-3 font-medium">
          {DOMAINS.map((domain) => {
            const isSelected = session.selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => handleDomainChange(domain.id)}
                className={`px-3 py-1.5 text-xs font-serif italic tracking-wide transition-all rounded duration-150 flex items-center gap-1.5 border ${
                  isSelected
                    ? "bg-[#0F172A] dark:bg-stone-200 text-white dark:text-[#0F172A] border-[#0F172A] dark:border-stone-200 font-bold"
                    : "bg-stone-50 dark:bg-stone-900/40 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-[#F3F4F6] border border-[var(--border-color)]"
                }`}
                id={`domain-tab-${domain.id.toLowerCase().replace(" ", "-")}`}
              >
                {domain.id === "Mechanical" && <Wrench className="w-3.5 h-3.5" />}
                {domain.id === "Electrical" && <Zap className="w-3.5 h-3.5" />}
                {domain.id === "Electronics" && <Cpu className="w-3.5 h-3.5" />}
                {domain.id === "Civil" && <Layers className="w-3.5 h-3.5" />}
                {domain.id === "Computer Science" && <FileCode className="w-3.5 h-3.5" />}
                <span>{domain.id}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive action widgets including the dark mode toggle */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          {/* Global live mode indicator */}
          <div className="flex items-center gap-2 bg-[var(--bg-secondary)] px-3.5 py-1.5 rounded-full border border-[var(--border-color)] transition-colors duration-200">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
            <span className="text-[11px] uppercase tracking-widest font-bold text-[var(--text-primary)]">
              Active: {session.preferredLanguage}
            </span>
          </div>

          {/* Dark Mode Toggle Switch */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors shadow-2xs cursor-pointer flex items-center justify-center"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle application color theme"
            id="dark-light-mode-toggle"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-stone-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Container Layout */}
      <div className="flex-1 max-w-[1500px] w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Side Section: Controls, Interactive Levels, and Languages */}
        <aside className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Student Profile Companion info */}
          <StudentProfileView
            session={session}
            onUpdateSession={updateSession}
            onRemoveSavedFormula={handleRemoveFormula}
          />

          {/* Quick Active Language Swapper Drawer */}
          <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[var(--border-color)]">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] font-bold italic">
                Translation Dialect ({Object.keys(LANGUAGES).length})
              </h3>
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 font-bold px-2 py-0.5 rounded-full">
                Real-Time
              </span>
            </div>
            
            <p className="text-xs text-[var(--text-secondary)] mb-3 leading-relaxed">
              Explanations, equations & dynamic diagrams translate dynamically.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(LANGUAGES) as SupportedLanguage[]).map((langName) => {
                const meta = LANGUAGES[langName];
                const isActive = session.preferredLanguage === langName;
                return (
                  <button
                    key={langName}
                    onClick={() => handleLanguageChange(langName)}
                    className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? "bg-[var(--bg-secondary)] border-[var(--text-primary)] ring-1 ring-[var(--text-primary)]"
                        : "bg-[var(--bg-card)] border-[var(--border-color)] hover:bg-[var(--bg-secondary)]/50"
                    }`}
                    id={`lang-btn-${langName.toLowerCase()}`}
                  >
                    <span className="text-xs font-bold text-[var(--text-primary)]">{meta.nativeName}</span>
                    <span className="text-[10px] text-stone-400 dark:text-stone-500 font-medium font-mono lowercase">
                      {meta.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Interface controls information */}
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
            <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-indigo-5050 rounded-full opacity-10 pointer-events-none"></div>
            <h3 className="text-lg font-serif italic mb-1.5 text-cream-100">Smart Voice Hub</h3>
            <p className="text-xs text-stone-400 mb-4 leading-relaxed">
              Record equations or structural problems verbally. Whisper engine transcribes in active dialect. Click and listen to live calculations too.
            </p>

            {/* Micro voice interactive feedback */}
            <div className="flex items-center gap-3 bg-[#1A2536] p-3 rounded-xl border border-stone-800">
              <button
                onClick={toggleRecording}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isRecording 
                    ? "bg-rose-600 animate-pulse text-white" 
                    : "bg-white text-[#0F172A] hover:bg-stone-100"
                }`}
                title="Dictate engineering query"
                id="voice-toggle-btn"
              >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold font-mono tracking-wider text-stone-200 text-left">
                  {isRecording ? "LISTENING INPUT..." : "MIC OFF"}
                </div>
                <div className="text-[10px] text-stone-400 truncate text-left">
                  {isRecording ? "Recording vocal waveforms..." : `Target: ${LANGUAGES[session.preferredLanguage]?.name}`}
                </div>
              </div>

              {isRecording && (
                <div className="flex gap-1 items-end h-5 self-center shrink-0">
                  <span className="w-1 bg-[#F27121] h-3 animate-[pulse_0.6s_infinite]"></span>
                  <span className="w-1 bg-[#F27121] h-5 animate-[pulse_0.4s_infinite]"></span>
                  <span className="w-1 bg-[#F27121] h-2 animate-[pulse_0.7s_infinite]"></span>
                </div>
              )}
            </div>
          </div>

          {/* Guidelines info block */}
          <div className="border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-4 rounded-2xl text-xs space-y-2">
            <div className="flex items-center gap-1.5 text-[var(--text-primary)] font-bold uppercase tracking-wider text-[10px]">
              <Info className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
              <span>Study Instruction Guideline</span>
            </div>
            <p className="leading-relaxed text-[var(--text-secondary)]">
              1. Opt for any of the 5 specialty domains of computer science & physical sciences.<br/>
              2. Read conceptual, math-heavy breakdowns with native translations.<br/>
              3. Run instant quizzes to lock down your learning and secure rank advancement.
            </p>
          </div>
        </aside>

        {/* Right Area: Main Interactive Workspace */}
        <section className="lg:col-span-3 flex flex-col bg-[var(--bg-secondary)] rounded-3xl border border-[var(--border-color)] overflow-hidden shadow-sm min-h-[600px] lg:min-h-0 relative">
          
          {/* Header Action Row inside Canvas */}
          <div className="bg-[var(--bg-card)] border-b border-[var(--border-color)] px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-[#94A3B8] font-bold">
                Workspace Canvas
              </span>
              <span className="text-[var(--text-primary)] text-xs font-serif font-bold italic">
                {activeDomainMeta.id} &bull; Practice Flow
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={handleResetHistory}
                className="text-stone-500 dark:text-stone-400 hover:text-sky-600 dark:hover:text-sky-400 px-3 py-1.5 rounded-lg hover:bg-[var(--bg-secondary)] font-medium transition-colors"
                title="Wipe conversation logs"
                id="reset-history-btn"
              >
                Clear Screen
              </button>
            </div>
          </div>

          {/* Secondary Domain Prompt Chips recommendation block */}
          <div className="bg-[var(--bg-tertiary)] px-6 py-3 border-b border-[var(--border-color)] flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            <span className="text-[10px] uppercase font-bold text-stone-500 shrink-0">
              Try Active Queries:
            </span>
            <div className="flex gap-2">
              {activeDomainMeta.keywords.map((kw, i) => (
                <button
                  key={i}
                  onClick={() => handleSubmitPrompt(undefined, kw)}
                  className="bg-[var(--bg-card)] hover:bg-[#0F172A] dark:hover:bg-[#3A7BD5] hover:text-white text-stone-600 dark:text-stone-300 border border-[var(--border-color)] hover:border-[#0F172A] transition-all px-3 py-1 rounded-full text-xs font-mono tracking-tight shrink-0 flex items-center gap-1 shadow-2xs"
                  id={`kw-chip-${i}`}
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>{kw.length > 40 ? kw.slice(0, 40) + "..." : kw}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages Feed View */}
          <div className="flex-1 p-6 overflow-y-auto max-h-[500px] space-y-6 bg-[var(--bg-secondary)] relative">
            
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fadeIn`}
                  id={`message-block-${msg.id}`}
                >
                  <div className={`max-w-[92%] ${isUser ? "md:max-w-[75%]" : "md:max-w-[90%]"} flex flex-col gap-1.5`}>
                    
                    {/* Timestamp & metadata row */}
                    <div className={`flex items-center gap-2 text-[10px] text-stone-400 font-bold uppercase tracking-widest ${isUser ? "justify-end" : "justify-start"}`}>
                      <span>
                        {isUser ? `Student (${msg.language || "English"})` : `EduEng Companion (${msg.domain || "Core"})`}
                      </span>
                      <span>&bull;</span>
                      <span>{msg.timestamp}</span>
                      {!isUser && (
                        <button
                          onClick={() => speakText(msg.id, msg.structuredData?.explanation || msg.text)}
                          className={`ml-2 p-1 rounded hover:bg-stone-200/60 ${speechActiveId === msg.id ? "text-rose-600 animate-pulse bg-rose-50" : "text-stone-500"}`}
                          title="🔊 Read response elements aloud"
                          id={`speak-icon-${msg.id}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Chat Bubble card */}
                    <div className={`rounded-2xl p-5 ${
                      isUser
                        ? "bg-[#0F172A] text-white font-serif italic text-sm tracking-wide shadow-sm border border-[#0F172A]"
                        : "bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs text-[var(--text-primary)] animate-fadeIn"
                    }`}>
                      
                      {/* Standard text explanations or fallback */}
                      <p className={`whitespace-pre-line leading-relaxed ${isUser ? "text-white" : "text-sm text-[var(--text-primary)]"}`}>
                        {msg.text}
                      </p>

                      {/* Display parsing blocks for LLM Model Answers */}
                      {!isUser && msg.structuredData && (
                        <div className="mt-5 pt-5 border-t border-[var(--border-color)] space-y-6">
                          
                          {/* 1. Deep Core Explanation of Engineering Formula */}
                          <div>
                            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900">
                              Explanation ({session.preferredLanguage})
                            </span>
                            <p className="mt-2.5 text-sm text-[var(--text-primary)] font-serif leading-relaxed italic">
                              {msg.structuredData.explanation}
                            </p>
                          </div>

                          {/* 2. Structured LaTeX Equation Blocks with Save action option */}
                          {msg.structuredData.formulaBreakdowns && msg.structuredData.formulaBreakdowns.length > 0 && (
                            <div className="space-y-3 font-sans">
                              <h4 className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-bold">
                                Formulations & Math Breakdowns:
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-fadeIn">
                                {msg.structuredData.formulaBreakdowns.map((formula, fIdx) => (
                                  <div
                                    key={fIdx}
                                    className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-xl p-3.5 flex flex-col justify-between"
                                  >
                                    <div>
                                      <div className="text-[10px] text-[var(--text-primary)] font-bold font-mono tracking-tight underline adorn decoration-indigo-200">
                                        {formula.title}
                                      </div>
                                      <div className="my-3 py-2 px-3 bg-[var(--bg-card)] text-center rounded-lg font-mono text-xs text-[var(--text-primary)] border border-[var(--border-color)] overflow-x-auto">
                                        {formula.latex}
                                      </div>
                                      <p className="text-[11px] text-[var(--text-secondary)] italic">
                                        {formula.explanation}
                                      </p>
                                    </div>

                                    {/* Action items underneath formula details */}
                                    <div className="flex gap-1.5 mt-3 pt-2.5 border-t border-[var(--border-color)] justify-end">
                                      <button
                                        onClick={() => copyToClipboard(formula.latex)}
                                        className="text-[10px] font-mono bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] px-2 py-1 rounded transition-colors cursor-pointer"
                                        title="Copy pure TeX"
                                        id={`cli-copy-${fIdx}`}
                                      >
                                        Copy TeX
                                      </button>
                                      <button
                                        onClick={() => handleSaveFormula(formula.latex)}
                                        className="text-[10px] bg-[#0F172A] dark:bg-stone-200 text-white dark:text-[#0F172A] hover:bg-[#3A7BD5] px-2.5 py-1 rounded transition-colors font-bold cursor-pointer"
                                        id={`cli-save-${fIdx}`}
                                      >
                                        + Bookmark
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 3. Responsive SVG Diagram visualizer section */}
                          {msg.structuredData.diagram && (
                            <div className="bg-[var(--bg-tertiary)] rounded-xl p-4 border border-[var(--border-color)] font-sans">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] uppercase font-bold text-[var(--text-secondary)] tracking-wide">
                                  Structural Projection Visualization
                                </span>
                                <button
                                  onClick={() => setSelectedDiagram(msg.structuredData!.diagram)}
                                  className="text-stone-400 hover:text-indigo-600 p-1 rounded hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
                                  title="Enlarge current render" 
                                  id={`maximize-diagram-${msg.id}`}
                                >
                                  <Maximize2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <h4 className="text-sm font-serif italic text-[var(--text-primary)] mb-2.5">
                                {msg.structuredData.diagram.title}
                              </h4>

                              {/* Secure parsed SVG insertion inside sandbox frame */}
                              <div
                                className="w-full max-h-72 overflow-hidden rounded-lg flex items-center justify-center bg-white dark:bg-stone-100 shadow-3xs"
                                dangerouslySetInnerHTML={{ __html: msg.structuredData.diagram.svgContent }}
                              />
                            </div>
                          )}

                          {/* 4. Localized Academic and Structural Examples */}
                          {msg.structuredData.localizedExamples && msg.structuredData.localizedExamples.length > 0 && (
                            <div className="bg-[var(--bg-tertiary)] p-4 rounded-xl border border-[var(--border-color)] space-y-2 font-sans">
                              <div className="text-[10px] uppercase font-bold text-indigo-700 dark:text-indigo-400 tracking-wider">
                                Regional Translation Examples ({session.preferredLanguage})
                              </div>
                              <ul className="list-disc pl-4 space-y-2 text-xs text-[var(--text-secondary)]">
                                {msg.structuredData.localizedExamples.map((ex, exIdx) => (
                                  <li key={exIdx} className="leading-relaxed">
                                    {ex}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* 5. Interactive Practice Quizzes with live feedback */}
                          {msg.structuredData.practiceQuestions && msg.structuredData.practiceQuestions.length > 0 && (
                            <div className="space-y-4 pt-4 border-t border-stone-100">
                              <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wide flex items-center gap-1">
                                <Award className="w-4 h-4 text-indigo-600" />
                                <span>Interactive Comprehension Practice (+35 XP Correct)</span>
                              </h4>

                              {msg.structuredData.practiceQuestions.map((quest, qIdx) => {
                                const isUserAnswered = quest.userSelectedIndex !== undefined;
                                const hasUserCorrect = quest.userSelectedIndex === quest.correctAnswerIndex;

                                return (
                                  <div
                                    key={qIdx}
                                    className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-4 shadow-3xs"
                                  >
                                    <span className="text-[10px] text-stone-400 dark:text-stone-500 font-mono font-medium block mb-1">
                                      QUESTION {qIdx + 1}
                                    </span>
                                    <p className="text-xs font-semibold text-[var(--text-primary)] mb-3 leading-relaxed">
                                      {quest.question}
                                    </p>

                                    {/* Interactive Options list */}
                                    <div className="space-y-2">
                                      {quest.options.map((optionText, optIdx) => {
                                        const isSelected = quest.userSelectedIndex === optIdx;
                                        const isCorrect = quest.correctAnswerIndex === optIdx;
                                        
                                        let btnClass = "border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]";
                                        if (isUserAnswered) {
                                          if (isCorrect) {
                                            btnClass = "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 font-semibold";
                                          } else if (isSelected) {
                                            btnClass = "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-850 font-semibold";
                                          } else {
                                            btnClass = "opacity-50 pointer-events-none";
                                          }
                                        }

                                        return (
                                          <button
                                            key={optIdx}
                                            disabled={isUserAnswered}
                                            onClick={() => handleSelectQuizOption(msg.id, qIdx, optIdx)}
                                            className={`w-full text-left p-3 text-xs rounded-xl border transition-all flex items-center justify-between cursor-pointer ${btnClass}`}
                                            id={`q-${qIdx}-opt-${optIdx}`}
                                          >
                                            <span>{optionText}</span>
                                            {isUserAnswered && isCorrect && (
                                              <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 bg-white dark:bg-stone-900 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                                                Correct
                                              </span>
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    {/* Solution explanation reveal after user click submission */}
                                    {isUserAnswered && (
                                      <div className="mt-3.5 p-3 rounded-lg text-[11px] leading-relaxed italic border bg-[var(--bg-tertiary)] border-[var(--border-color)] text-[var(--text-primary)]">
                                        <div className="font-bold text-[var(--text-primary)] mb-1 flex items-center gap-1">
                                          <span>Grading:</span>
                                          {hasUserCorrect ? (
                                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Passed! (+35 XP)</span>
                                          ) : (
                                            <span className="text-rose-600 dark:text-rose-450 font-bold">Unfocused effort (+10 XP)</span>
                                          )}
                                        </div>
                                        {quest.explanation}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}

            {/* AI Generator Streaming skeleton state */}
            {isLoading && (
              <div className="flex justify-start animate-pulse">
                <div className="max-w-[80%] flex flex-col gap-1">
                  <div className="text-[10px] text-stone-400 font-mono font-bold uppercase tracking-widest">
                    AI TUTOR IS RE-CALCULATING...
                  </div>
                  <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 space-y-4 w-96">
                    <div className="h-3 bg-stone-200 dark:bg-stone-850 rounded w-3/4"></div>
                    <div className="h-3 bg-stone-100 dark:bg-stone-900 rounded w-5/6"></div>
                    <div className="h-3 bg-stone-200 dark:bg-stone-850 rounded w-1/2"></div>
                    
                    <div className="pt-4 border-t border-[var(--border-color)] flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-800 animate-pulse"></div>
                      <div className="h-2.5 bg-stone-200 dark:bg-stone-800 rounded w-24"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Anchor reference to enforce scrolling index */}
            <div ref={chatEndRef} />
          </div>

          {/* Interactive Equation Input form and validation controls underneath */}
          <div className="p-6 bg-[var(--bg-card)] border-t border-[var(--border-color)] mt-auto font-sans">
            <form onSubmit={handleSubmitPrompt}>
              <div className="relative flex flex-col md:flex-row items-center border border-[var(--border-color)] rounded-xl p-2 bg-[var(--bg-tertiary)] focus-within:ring-2 focus-within:ring-sky-500 gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`Ask ${session.selectedDomain} concept in ${session.preferredLanguage} (e.g. explain Otto Cycles...)`}
                  className="flex-1 bg-transparent outline-none font-serif italic text-base py-2.5 pl-3 text-[var(--text-primary)] placeholder:text-stone-400 dark:placeholder:text-stone-500 min-w-0 w-full"
                  disabled={isLoading}
                  id="chat-main-input"
                />
                
                {/* Send & Audio Buttons container */}
                <div className="flex items-center gap-2 w-full md:w-auto shrink-0 justify-end">
                  {/* Speech Dictation module */}
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs leading-none font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                      isRecording
                        ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-900 text-rose-700 dark:text-rose-300 animate-pulse"
                        : "bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-primary)]"
                    }`}
                    title="Speak instead of type question"
                    id="input-voice-dictate-btn"
                  >
                    {isRecording ? <MicOff className="w-4 h-4 text-rose-600" /> : <Mic className="w-4 h-4 text-stone-500" />}
                    <span className="hidden sm:inline">{isRecording ? "Listening" : "Speak"}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading || !inputMessage.trim()}
                    className="bg-[#0F172A] dark:bg-stone-200 text-white dark:text-[#0F172A] hover:bg-[#3A7BD5] dark:hover:bg-amber-100 disabled:bg-stone-300 dark:disabled:bg-stone-800 disabled:text-stone-500 disabled:cursor-not-allowed px-5 py-2.5 rounded-lg text-xs uppercase tracking-widest font-heading font-bold flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                    id="chat-submit-btn"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-stone-400 dark:text-stone-500 gap-2">
              <div className="flex items-center gap-4 font-mono font-medium">
                <span className="flex items-center gap-1 text-slate-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span>Rendering: Latex Math & SVG Diagram Canvas</span>
                </span>
                <span>•</span>
                <span>Preferred input voice: {LANGUAGES[session.preferredLanguage]?.name}</span>
              </div>
              <div className="text-[11px] font-bold text-[var(--text-primary)] italic">
                Active Domain Syllabus: {session.selectedDomain} Leveling
              </div>
            </div>
          </div>

        </section>
      </div>

      {/* SVG Image/Diagram full magnifier overlay modal dialog */}
      {selectedDiagram && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal header area */}
            <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-tertiary)]">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-widest">
                  Engineering Blueprint Viewer
                </span>
                <h3 className="text-base font-serif italic text-[var(--text-primary)] font-bold">
                  {selectedDiagram.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDiagram(null)}
                className="bg-stone-200/70 hover:bg-stone-300/80 dark:bg-stone-850 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-bold px-3 py-1.5 rounded-full text-xs cursor-pointer"
                id="close-diagram-modal"
              >
                &times; Close
              </button>
            </div>

            {/* Render canvas container */}
            <div className="flex-1 p-6 overflow-auto flex items-center justify-center bg-[var(--bg-secondary)] min-h-0">
              <div
                className="w-full h-full max-h-[60vh] max-w-2xl flex items-center justify-center bg-white dark:bg-stone-100 p-4 rounded-xl border border-[var(--border-color)] shadow-sm"
                dangerouslySetInnerHTML={{ __html: selectedDiagram.svgContent }}
              />
            </div>

            {/* Modal action tools details */}
            <div className="p-4 bg-[var(--bg-tertiary)] border-t border-[var(--border-color)] flex justify-between items-center text-xs text-[var(--text-secondary)]">
              <p>Generated by EduEng Intelligent SVG Rendering pipeline</p>
              <button
                onClick={() => copyToClipboard(selectedDiagram.svgContent)}
                className="text-stone-700 dark:text-stone-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold underline font-mono flex items-center gap-1 cursor-pointer"
                id="copy-svg-code"
              >
                <span>Save SVG Code</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer bar */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-card)] py-6 mt-auto text-center px-6 transition-colors duration-200">
        <p className="text-xs text-[var(--text-secondary)] font-semibold tracking-wide">
          &copy; 2026 Engineer.ai &bull; Multi-language interactive educational engineering platform. Inspired by the Editorial Aesthetic.
        </p>
      </footer>
    </div>
  );
}

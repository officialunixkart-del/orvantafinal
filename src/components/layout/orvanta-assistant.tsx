"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Code2,
  MessageCircle,
  RotateCcw,
  SendHorizontal,
  ShoppingBag,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { AssistantSearchResult } from "@/app/api/assistant/search/route";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  results?: AssistantSearchResult[];
  showQuickActions?: boolean;
  showWhatsAppCta?: boolean;
}

interface DefaultQuestion {
  id: string;
  label: string;
  answer: string;
  category?: "services" | "products" | "portfolio" | "all";
  showWhatsAppCta?: boolean;
}

const DEFAULT_QUESTIONS: Record<Locale, DefaultQuestion[]> = {
  en: [
    {
      id: "q-services",
      label: "What services do you offer?",
      answer:
        "We build fast Next.js websites, iOS & Android mobile apps, AI automation systems, social media growth engines, and 4K video edits. Here are services from our live catalog:",
      category: "services",
    },
    {
      id: "q-products",
      label: "Show digital products & source code",
      answer:
        "Explore ready-to-deploy templates, courses, video packs, and production source code from the Orvanta Store:",
      category: "products",
    },
    {
      id: "q-portfolio",
      label: "Show recent portfolio projects",
      answer:
        "Here are recent client projects & case studies from our database:",
      category: "portfolio",
    },
    {
      id: "q-pricing",
      label: "Pricing & delivery timeline?",
      answer:
        "Most websites launch in 1–3 weeks and custom SaaS/mobile apps in 3–6 weeks. Check starting prices across our live services below or request a tailored quote:",
      category: "services",
    },
    {
      id: "q-contact",
      label: "How to book a free call?",
      answer:
        "You can submit your project details on our Contact page or message our team directly on WhatsApp for an instant discovery call.",
      showWhatsAppCta: true,
    },
  ],
  hi: [
    {
      id: "q-services",
      label: "Aap kaun-kaun si services dete hain?",
      answer:
        "Hum Next.js websites, iOS & Android mobile apps, AI automation bots, aur 4K video editing banate hain. Hamare live database se services dekhein:",
      category: "services",
    },
    {
      id: "q-products",
      label: "Digital products & source code dikhaiye",
      answer:
        "Orvanta Store ke ready-to-use templates, courses aur source code products yahan dekhein:",
      category: "products",
    },
    {
      id: "q-portfolio",
      label: "Portfolio projects dikhaiye",
      answer:
        "Hamare database mein maujood recent client projects aur case studies:",
      category: "portfolio",
    },
    {
      id: "q-pricing",
      label: "Pricing aur timeline kya hai?",
      answer:
        "Websites 1–3 weeks mein aur custom SaaS/Mobile apps 3–6 weeks mein launch ho jate hain. Live services ke starting rates neeche dekhein:",
      category: "services",
    },
    {
      id: "q-contact",
      label: "Free call ya WhatsApp par kaise connect karein?",
      answer:
        "Aap Contact page par project details bhej sakte hain ya neeche WhatsApp button se seedha team se baat kar sakte hain.",
      showWhatsAppCta: true,
    },
  ],
};

function getResultIcon(type: AssistantSearchResult["type"]) {
  if (type === "Service") {
    return <Briefcase className="h-3.5 w-3.5 text-[#C2004F]" />;
  }
  if (type === "Product") {
    return <ShoppingBag className="h-3.5 w-3.5 text-[#D80A52]" />;
  }
  return <Code2 className="h-3.5 w-3.5 text-[#FF5E3A]" />;
}

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function OrvantaAssistant({ locale = "en" }: { locale?: Locale }) {
  const isClient = useIsClient();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const questions = DEFAULT_QUESTIONS[locale] ?? DEFAULT_QUESTIONS.en;

  const welcomeMessage: ChatMessage = {
    id: "welcome",
    sender: "bot",
    text:
      locale === "hi"
        ? "Namaste! Main Orvanta Assistant hoon. Neeche diye default questions par click karein ya kuch bhi search karein (jaise website, app, SaaS, course):"
        : "Hi! I'm the Orvanta Assistant. Tap a quick question below or search anything from our live services, store & portfolio:",
    showQuickActions: true,
  };

  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isSearching, isOpen]);

  async function fetchDbResults(
    query: string,
    category: "services" | "products" | "portfolio" | "all" = "all"
  ): Promise<AssistantSearchResult[]> {
    try {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (category) params.set("category", category);

      const res = await fetch(`/api/assistant/search?${params.toString()}`);
      if (!res.ok) return [];
      const json = (await res.json()) as { results?: AssistantSearchResult[] };
      return json.results ?? [];
    } catch {
      return [];
    }
  }

  async function handleDefaultQuestion(qItem: DefaultQuestion) {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: qItem.label,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsSearching(true);

    let results: AssistantSearchResult[] = [];
    if (qItem.category) {
      results = await fetchDbResults("", qItem.category);
    }

    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: qItem.answer,
      results,
      showWhatsAppCta: qItem.showWhatsAppCta,
    };

    setIsSearching(false);
    setMessages((prev) => [...prev, botMsg]);
  }

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSearching) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setInput("");
    setMessages((prev) => [...prev, userMsg]);
    setIsSearching(true);

    const lower = trimmed.toLowerCase();

    if (/^(hi|hello|hey|namaste|hii)\b/.test(lower)) {
      setIsSearching(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text:
            locale === "hi"
              ? "Hello! Aap kya dhundh rahe hain? Website, Mobile App, Digital Products ya Portfolio search karke dekhein:"
              : "Hello! What would you like to explore today? Choose a topic below or type a keyword to search our database:",
          showQuickActions: true,
        },
      ]);
      return;
    }

    if (
      lower.includes("whatsapp") ||
      lower.includes("contact") ||
      lower.includes("call") ||
      lower.includes("number")
    ) {
      setIsSearching(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text:
            locale === "hi"
              ? "Aap hamari team se WhatsApp (+91 86780 18600) par baat kar sakte hain ya Contact page par free discovery call book kar sakte hain."
              : "You can connect directly with our team on WhatsApp (+91 86780 18600) or book a free discovery call via our Contact page.",
          showWhatsAppCta: true,
        },
      ]);
      return;
    }

    const results = await fetchDbResults(trimmed, "all");
    setIsSearching(false);

    if (results.length > 0) {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text:
            locale === "hi"
              ? `"${trimmed}" ke liye hamare database mein ${results.length} matching results mile:`
              : `Found ${results.length} matching ${
                  results.length === 1 ? "result" : "results"
                } in our database for "${trimmed}":`,
          results,
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now() + 1}`,
          sender: "bot",
          text:
            locale === "hi"
              ? `"${trimmed}" ke liye exact match nahi mila. Kripya koi aur keyword try karein (jaise Web, App, AI, SaaS) ya in quick options ko dekhein:`
              : `No exact match found for "${trimmed}". Try searching "Web", "App", "AI", or "SaaS" — or pick a quick option below:`,
          showQuickActions: true,
          showWhatsAppCta: true,
        },
      ]);
    }
  }

  function handleReset() {
    setMessages([welcomeMessage]);
    setInput("");
  }

  if (!isClient) return null;

  return createPortal(
    <div className="fixed right-4 bottom-4 z-[9999] flex flex-col items-end sm:right-6 sm:bottom-6">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[min(520px,74dvh)] w-[calc(100vw-2rem)] max-w-[395px] flex-col overflow-hidden rounded-[26px] border border-[#F5B7CB]/80 bg-white/95 shadow-[0_28px_70px_-15px_rgba(26,11,18,0.32)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F5B7CB]/40 bg-gradient-to-r from-[#FFF0F5] via-white to-[#FFF5F8] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D80A52] to-[#FF5E3A] text-white shadow-[0_8px_18px_-6px_rgba(216,10,82,0.55)]">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold text-[#1A0B12]">
                    Orvanta Assistant
                  </h3>
                  <p className="text-[11px] font-medium text-[#5C4D54]">
                    Instant Answers • Live Database
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-[#5C4D54] transition-colors hover:bg-[#FFF0F5] hover:text-[#D80A52]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-[#5C4D54] transition-colors hover:bg-[#FFF0F5] hover:text-[#D80A52]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3.5 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.sender === "user"
                        ? "rounded-br-md bg-gradient-to-r from-[#D80A52] to-[#C2004F] font-medium text-white shadow-xs"
                        : "rounded-bl-md border border-[#F5B7CB]/50 bg-[#FFF8FA] font-medium text-[#1A0B12]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Live Database Result Cards */}
                  {msg.results && msg.results.length > 0 && (
                    <div className="mt-2 w-full space-y-2">
                      {msg.results.map((item) => (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F5B7CB]/60 bg-white p-2.5 shadow-2xs transition-all hover:border-[#D80A52]/50 hover:bg-[#FFF5F8]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F5]">
                              {getResultIcon(item.type)}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate font-display text-xs font-bold text-[#1A0B12] group-hover:text-[#D80A52]">
                                  {item.title}
                                </span>
                                <span className="shrink-0 rounded-full bg-[#FFF0F5] px-1.5 py-0.5 text-[9px] font-bold text-[#C2004F]">
                                  {item.type}
                                </span>
                              </div>
                              <p className="truncate text-[11px] text-[#5C4D54]">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            {item.meta && (
                              <span className="text-[11px] font-extrabold text-[#D80A52]">
                                {item.meta}
                              </span>
                            )}
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#8E7E85] group-hover:text-[#D80A52]" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Default Preset Question Chips */}
                  {msg.showQuickActions && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {questions.map((qItem) => (
                        <button
                          key={qItem.id}
                          type="button"
                          onClick={() => handleDefaultQuestion(qItem)}
                          className="rounded-full border border-[#F5B7CB]/80 bg-white px-3 py-1.5 text-left text-[11px] font-semibold text-[#C2004F] shadow-2xs transition-all hover:border-[#D80A52] hover:bg-[#D80A52] hover:text-white"
                        >
                          {qItem.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Direct Contact / WhatsApp CTA inside Assistant */}
                  {msg.showWhatsAppCta && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a
                        href="https://wa.me/918678018600?text=Hi%20Orvanta%2C%20I%20would%20like%20to%20discuss%20a%20project."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-transform hover:scale-[1.02]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D80A52]/40 bg-[#FFF0F5] px-3.5 py-1.5 text-[11px] font-bold text-[#C2004F] transition-colors hover:bg-[#D80A52] hover:text-white"
                      >
                        <span>Book Free Call</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}

              {isSearching && (
                <div className="flex items-center gap-1.5 self-start rounded-2xl border border-[#F5B7CB]/50 bg-[#FFF8FA] px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D80A52]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D80A52] [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D80A52] [animation-delay:240ms]" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSend}
              className="border-t border-[#F5B7CB]/40 bg-white/90 p-3"
            >
              <div className="flex items-center gap-2 rounded-2xl border border-[#F5B7CB]/70 bg-[#FAF9FA] px-3 py-1.5 focus-within:border-[#D80A52] focus-within:bg-white">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    locale === "hi"
                      ? "Koi sawal ya keyword search karein..."
                      : "Ask a question or search anything..."
                  }
                  className="w-full bg-transparent py-1 text-xs font-medium text-[#1A0B12] outline-none placeholder:text-[#8E7E85] sm:text-[13px]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isSearching}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#D80A52] to-[#FF5E3A] text-white shadow-xs transition-all hover:brightness-110 disabled:opacity-45"
                >
                  <SendHorizontal className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Robot Trigger Button (Pop-Pulse Animation + Icon-Only on Mobile) */}
      <div className="relative">
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.95, opacity: 0.55 }}
            animate={{ scale: [1, 1.32, 1.38], opacity: [0.55, 0.18, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#D80A52] to-[#FF5E3A]"
          />
        )}

        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.5, y: 18 }}
          animate={
            isOpen
              ? { opacity: 1, scale: 1, y: 0 }
              : {
                  opacity: 1,
                  scale: [1, 1.05, 1],
                  y: [0, -3, 0],
                }
          }
          transition={
            isOpen
              ? { type: "spring", stiffness: 320, damping: 22 }
              : {
                  opacity: { duration: 0.3 },
                  scale: {
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
          }
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={
            isOpen ? "Close Orvanta Assistant" : "Open Orvanta Assistant"
          }
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#D80A52] via-[#C2004F] to-[#FF5E3A] p-0 text-white shadow-[0_16px_34px_-10px_rgba(216,10,82,0.65)] transition-shadow hover:shadow-[0_20px_42px_-8px_rgba(216,10,82,0.85)] sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            {isOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <>
                <motion.span
                  animate={{ rotate: [0, -10, 10, -5, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: "easeInOut",
                  }}
                  className="inline-flex"
                >
                  <Bot className="h-5 w-5" />
                </motion.span>
                <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-[#C2004F] bg-emerald-400" />
                </span>
              </>
            )}
          </span>

          <span className="hidden font-display text-sm font-bold tracking-wide sm:inline">
            {isOpen ? "Close" : "Orvanta AI"}
          </span>
        </motion.button>
      </div>
    </div>,
    document.body
  );
}
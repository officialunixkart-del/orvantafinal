"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Heart,
  Loader2,
  Lock,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { OrvantaLogo } from "@/components/brand/orvanta-logo";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function switchMode(nextSignUp: boolean) {
    setIsSignUp(nextSignUp);
    setError(null);
    setMessage(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const supabase = createClient();
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (signUpError) throw signUpError;
        setMessage("Check your email for the verification link.");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-x-hidden bg-gradient-to-br from-[#FFF4F7] via-[#FFF9FA] to-[#FFEFF4] px-4 py-8 sm:px-6 sm:py-12">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#FF0A7B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[#FFB89A]/25 blur-3xl"
      />

      <div className="relative w-full max-w-5xl">
        {/* Top Utility Navigation */}
        <div className="mb-5 flex items-center justify-between px-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#1A0B12] shadow-2xs backdrop-blur-xs transition-colors hover:border-[#C2004F]/45 hover:text-[#C2004F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/store"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#C2004F] shadow-2xs backdrop-blur-xs transition-colors hover:bg-[#FFF5F8]"
          >
            <span>Browse Store</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Main Split Auth Card */}
        <div className="grid overflow-hidden rounded-[30px] border border-[#F2D5DF] bg-white shadow-[0_30px_80px_-30px_rgba(194,0,79,0.28)] lg:grid-cols-12">
          {/* Left Brand Showcase Panel (Desktop) */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1A0B12] via-[#4A0522] to-[#C2004F] p-9 text-white lg:col-span-5 lg:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#FF0A7B]/25 blur-3xl"
            />

            <div className="relative">
              <Link
                href="/"
                className="inline-flex rounded-2xl bg-white px-4 py-2.5 shadow-md transition-transform hover:scale-[1.02]"
              >
                <OrvantaLogo size={28} />
              </Link>

              <span className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7AB6]" />
                Client & Creator Portal
              </span>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-white">
                One account for your quotes, wishlist & studio updates.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Sign in to manage project inquiries, view replies from our
                team, and save your favourite digital resources.
              </p>

              <div className="mt-7 space-y-3.5">
                <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FF8BC0]">
                    <MessageSquareText className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Live Inquiry Tracking
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/75">
                      Follow quote statuses and direct replies from Orvanta.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FF8BC0]">
                    <Heart className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Saved Store Wishlist
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/75">
                      Bookmark courses, e-books & starter kits for quick access.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FF8BC0]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Bank-Grade Protection
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/75">
                      Secured with Supabase Auth & Row-Level Security.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/80">
              <span>4.9/5 Client Rating</span>
              <span>•</span>
              <span>24h Quote Reply</span>
            </div>
          </aside>

          {/* Right Form Panel */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
            {/* Mobile / Tablet Logo */}
            <div className="mb-6 flex justify-center lg:hidden">
              <Link href="/">
                <OrvantaLogo size={32} />
              </Link>
            </div>

            {/* Segmented Mode Switcher */}
            <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-1.5 rounded-full bg-[#FFF2F6] p-1">
              <button
                type="button"
                onClick={() => switchMode(false)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  !isSignUp
                    ? "bg-gradient-to-r from-[#D80A52] to-[#A8003C] text-white shadow-xs"
                    : "text-[#5C4D54] hover:text-[#1A0B12]"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => switchMode(true)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isSignUp
                    ? "bg-gradient-to-r from-[#D80A52] to-[#A8003C] text-white shadow-xs"
                    : "text-[#5C4D54] hover:text-[#1A0B12]"
                }`}
              >
                Create account
              </button>
            </div>

            <div className="mx-auto mt-7 w-full max-w-md">
              <div className="text-center lg:text-left">
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#1A0B12] sm:text-3xl">
                  {isSignUp ? "Create your Orvanta account" : "Welcome back"}
                </h1>
                <p className="mt-1.5 text-sm text-[#5C4D54]">
                  {isSignUp
                    ? "Sign up to track inquiries, save store products, and manage your profile."
                    : "Sign in with your email and password to access your dashboard."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-xs font-bold uppercase tracking-wide text-[#1A0B12]/75"
                  >
                    Email Address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8C92]" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E7DCE1] bg-white py-3 pr-4 pl-10 text-sm text-[#1A0B12] outline-none transition-all placeholder:text-[#9A8C92] focus:border-[#C2004F] focus:ring-2 focus:ring-[#C2004F]/15"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-bold uppercase tracking-wide text-[#1A0B12]/75"
                    >
                      Password
                    </label>
                    {isSignUp && (
                      <span className="text-[11px] font-medium text-[#6E5C64]">
                        Min. 8 characters
                      </span>
                    )}
                  </div>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8C92]" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete={
                        isSignUp ? "new-password" : "current-password"
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#E7DCE1] bg-white py-3 pr-11 pl-10 text-sm text-[#1A0B12] outline-none transition-all placeholder:text-[#9A8C92] focus:border-[#C2004F] focus:ring-2 focus:ring-[#C2004F]/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#6E5C64] transition-colors hover:bg-[#FFF5F8] hover:text-[#C2004F]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#C2004F]/25 bg-[#C2004F]/8 px-3.5 py-3 text-xs font-medium text-[#C2004F]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {message && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D80A52] to-[#A8003C] py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(194,0,79,0.45)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Please wait...</span>
                    </>
                  ) : (
                    <>
                      <span>{isSignUp ? "Sign up" : "Sign in"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center text-xs text-[#5C4D54]">
                <button
                  type="button"
                  onClick={() => switchMode(!isSignUp)}
                  className="font-bold text-[#C2004F] hover:underline"
                >
                  {isSignUp
                    ? "Already have an account? Sign in"
                    : "New to Orvanta? Create an account"}
                </button>
              </div>

              <p className="mt-6 border-t border-[#F6E9EE] pt-4 text-center text-[11px] text-[#7D6C73]">
                By continuing, you agree to Orvanta&apos;s{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-[#C2004F] hover:underline"
                >
                  Terms
                </Link>{" "}
                &{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#C2004F] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
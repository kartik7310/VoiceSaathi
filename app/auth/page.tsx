"use client"

import Image from "next/image"
import { Geist } from "next/font/google"
import supabase from "@/services/supabaseClient"
import { motion } from "motion/react"
import { Mic, Shield, Zap } from "lucide-react"

const geist = Geist({
    subsets: ["latin"],
    display: "swap",
})

const PERKS = [
    {
        icon: <Mic className="w-3.5 h-3.5" />,
        text: "AI mock interviews",
    },
    {
        icon: <Zap className="w-3.5 h-3.5" />,
        text: "Instant feedback",
    },
    {
        icon: <Shield className="w-3.5 h-3.5" />,
        text: "Private sessions",
    },
]

export default function Page() {
    const signIn = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        })

        if (error) console.error(error.message)
    }

    return (
        <div
            className={`${geist.className} min-h-screen bg-gradient-to-br from-white via-blue-50/40 to-blue-100/50 flex items-center justify-center px-4 py-8 relative overflow-hidden antialiased`}
        >
            {/* Background glow */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.08, 0.14, 0.08],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[120px] pointer-events-none"
            />

            <motion.div
                animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.06, 0.12, 0.06],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4,
                }}
                className="absolute -bottom-24 -right-24 w-[420px] h-[420px] bg-indigo-400 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Authentication card */}
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full max-w-[440px]"
            >
                <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-[24px] shadow-[0_8px_40px_rgba(15,23,42,0.06)] px-6 py-9 sm:p-10 flex flex-col items-center text-center">

                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                    >
                        <span className="text-[22px] font-semibold tracking-[-0.045em] text-blue-600">
                            VoiceSaathi
                        </span>
                    </motion.div>

                    {/* Illustration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative mt-5 mb-4"
                    >
                        <div className="absolute inset-0 bg-blue-100/60 rounded-full blur-3xl scale-75 pointer-events-none" />

                        <Image
                            src="/login.webp"
                            alt="VoiceSaathi AI interview illustration"
                            width={220}
                            height={220}
                            priority
                            className="relative mx-auto"
                        />
                    </motion.div>

                    {/* Heading and description */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="space-y-3"
                    >
                        <h1 className="text-[30px] sm:text-[32px] font-semibold text-slate-900 tracking-[-0.045em] leading-[1.15]">
                            Your next interview
                            <br />
                            starts here.
                        </h1>

                        <p className="text-[14px] font-normal text-slate-500 leading-[1.7] max-w-[310px] mx-auto">
                            Practice real interviews with AI, get actionable
                            feedback, and build your confidence.
                        </p>
                    </motion.div>

                    {/* Features */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="flex flex-wrap items-center justify-center gap-2 mt-6"
                    >
                        {PERKS.map((perk) => (
                            <span
                                key={perk.text}
                                className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 text-slate-600 text-[11px] font-medium px-2.5 py-1.5 rounded-lg"
                            >
                                <span className="text-blue-600">
                                    {perk.icon}
                                </span>

                                {perk.text}
                            </span>
                        ))}
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.45, duration: 0.5 }}
                        className="w-full h-px bg-slate-200/80 my-7"
                    />

                    {/* Google sign in */}
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="w-full"
                    >
                        <button
                            type="button"
                            onClick={signIn}
                            className="w-full h-12 flex items-center justify-center gap-3 bg-white border border-slate-300/80 hover:bg-slate-50 hover:border-slate-400 text-slate-800 font-medium text-[14px] rounded-xl shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            <svg
                                className="w-[18px] h-[18px] shrink-0"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    fill="#4285F4"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />

                                <path
                                    fill="#34A853"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />

                                <path
                                    fill="#FBBC05"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                />

                                <path
                                    fill="#EA4335"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                />
                            </svg>

                            Continue with Google
                        </button>
                    </motion.div>

                    {/* Terms and privacy */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="text-[11px] font-normal text-slate-500 mt-5 leading-relaxed max-w-[280px]"
                    >
                        By continuing, you agree to our{" "}
                        <span className="text-slate-700 font-medium">
                            Terms of Service
                        </span>
                        {" "}and{" "}
                        <span className="text-slate-700 font-medium">
                            Privacy Policy
                        </span>
                        .
                    </motion.p>
                </div>

                {/* Footer */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="mt-6 text-center text-[12px] font-normal text-slate-500"
                >
                    Prepare better. Interview with confidence.
                </motion.p>
            </motion.div>
        </div>
    )
}
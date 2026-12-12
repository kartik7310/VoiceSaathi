"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, AudioLines, ClipboardList, Link2, Mic, Plus } from "lucide-react"
import { useAuth } from "./provider"
import interview from "../public/Voice Saathi Interview Dashboard.png"

const steps = [
  {
    icon: ClipboardList,
    title: "Set up the role",
    copy: "Add the job description, choose the interview type and duration, then review the generated questions.",
  },
  {
    icon: Link2,
    title: "Share a link",
    copy: "Send the interview link to your candidate. They can open it in their browser and answer the questions out loud.",
  },
  {
    icon: AudioLines,
    title: "Review the feedback",
    copy: "Open the interview in your dashboard to see each candidate’s feedback and decide what to explore in the next round.",
  },
]

const questions = [
  ["Can I use Voice Saathi for mock interviews?", "Yes. Create an interview for the role you want, then open the invite link yourself to practice answering aloud."],
  ["What does a candidate need to join?", "A browser, the interview link and a working microphone. Allow microphone access when the browser asks so the interviewer can hear your answers."],
  ["Where can I find completed interviews?", "Open Scheduled Interviews and select the interview you want to review. You’ll find the candidate list and available feedback there."],
]

function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white">
        <Mic size={21} aria-hidden />
      </span>
      <span>Voice <span className="text-blue-600">Saathi</span></span>
    </Link>
  )
}

export default function Home() {
  const { user } = useAuth()
  const start = user ? "/dashboard/create-interview" : "/auth"
  const button = "inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"

  return (
    <div className="min-h-screen bg-white font-sans text-gray-950">
      <header className="border-b border-gray-100">
        <nav className="mx-auto flex h-19 max-w-6xl items-center justify-between px-5 text-sm font-medium sm:px-8">
          <Brand />
          <div className="hidden gap-9 text-gray-600 md:flex">
            <a className="hover:text-blue-600" href="#how">How it works</a>
            <a className="hover:text-blue-600" href="#faq">FAQs</a>
          </div>
          <div className="flex items-center gap-6">
            {!user && <Link className="hidden hover:text-blue-600 sm:block" href="/auth">Sign in</Link>}
            <Link href={user ? "/dashboard" : "/auth"} className={button + " px-4 py-2.5"}>
              {user ? "Dashboard" : "Get started"}
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-linear-to-b from-white to-blue-50/65">
          <div className="mx-auto grid max-w-6xl items-center px-5 pt-14 text-center sm:px-8 md:grid-cols-[1.15fr_1fr] md:py-12 md:text-left lg:py-16">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                <AudioLines aria-hidden size={22} /> AI voice interviews
              </p>
              <h1 className="text-[clamp(2.55rem,5.25vw,4.65rem)] leading-[1.06] font-semibold tracking-[-0.055em]">
                First interviews,<br />
                <span className="text-blue-600">on their time.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-gray-600 md:mx-0 lg:text-lg">
                Turn a job description into a voice interview. Candidates answer when they’re ready, and you get feedback to guide your next conversation.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 text-sm md:justify-start">
                <Link href={start} className={button + " px-5 py-4"}>
                  Create an interview <ArrowRight size={18} aria-hidden />
                </Link>
                <a href="#how" className="inline-flex items-center gap-2 font-semibold hover:text-blue-600">
                  How it works <ArrowDown size={16} aria-hidden />
                </a>
              </div>
            </div>
            <Image
              src={interview}
              alt="Voice Saathi interview in progress on a phone, showing the interviewer speaking and the candidate listening"
              priority
              sizes="(max-width: 767px) 340px, (max-width: 1100px) 44vw, 472px"
              className="mx-auto mt-8 w-full max-w-[340px] md:mt-0 md:max-w-[472px]"
            />
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-22">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-9 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, copy }, index) => (
              <li key={title}>
                <div className="mb-5 flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={22} aria-hidden />
                  </span>
                  <span className="h-px grow bg-gray-200" />
                  <span className="font-mono text-sm text-gray-500">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 leading-7 text-gray-600">{copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="mx-auto grid max-w-6xl gap-8 border-t border-gray-200 px-5 py-16 sm:px-8 md:grid-cols-[1fr_2fr] lg:py-22">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">FAQs</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question} className="group border-b border-gray-200 py-5 first:pt-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold hover:text-blue-600 [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus className="shrink-0 text-blue-600 group-open:rotate-45" size={20} aria-hidden />
                </summary>
                <p className="mt-3 max-w-xl leading-7 text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          <Brand />
          <Link href={start} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline">
            Create an interview <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </footer>
    </div>
  )
}

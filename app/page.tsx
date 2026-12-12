"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, AudioLines, ClipboardList, Link2, Menu, Mic, Plus, X } from "lucide-react"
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

const examples = [
  { type: "Technical", question: "How would you keep a search box responsive while it fetches results as someone types?" },
  { type: "Behavioral", question: "Tell me about a time you disagreed with a designer. How did you decide what to ship?" },
  { type: "HR", question: "What kind of support would help you do your best work in your first month here?" },
  { type: "Experience", question: "Walk me through a feature you owned from the first sketch to release. What changed along the way?" },
  { type: "Problem Solving", question: "A checkout button works on desktop but fails on some phones. Where would you start looking?" },
]

const ratings = [
  { skill: "Technical skills", score: 8 },
  { skill: "Communication", score: 9 },
  { skill: "Problem solving", score: 7 },
  { skill: "Experience", score: 8 },
]

function InterviewPreview() {
  const [selected, setSelected] = useState(examples[0])

  return (
    <section id="examples" className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-7 sm:gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2 lg:gap-20 lg:py-22">
        <div>
          <p className="mb-4 text-sm font-semibold text-blue-300">Sample interview</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">One role, five ways to ask.</h2>
          <p className="mt-4 max-w-md leading-7 text-slate-300">
            Choose an interview type to see what you could ask a frontend developer.
          </p>
          <div role="group" aria-label="Interview type" className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {examples.map((example) => (
              <button
                key={example.type}
                type="button"
                aria-pressed={selected === example}
                onClick={() => setSelected(example)}
                className="min-h-11 cursor-pointer rounded-xl border border-slate-600 px-2 last:col-span-2 sm:rounded-full sm:px-4 py-2.5 text-sm font-medium transition-colors hover:border-blue-300 aria-pressed:border-blue-600 aria-pressed:bg-blue-600"
              >
                {example.type}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/15 bg-slate-900 p-5 sm:p-9">
          <div className="flex items-center gap-3 text-sm font-medium">
            <span className="grid size-10 place-items-center rounded-full bg-blue-600">
              <AudioLines aria-hidden size={21} />
            </span>
            Frontend developer
          </div>
          <blockquote aria-live="polite" className="mt-5 min-h-[6lh] text-lg sm:text-xl leading-snug font-medium tracking-tight sm:min-h-[4lh] md:min-h-[6lh] lg:min-h-[5lh] lg:text-2xl">
            “{selected.question}”
          </blockquote>
          <div aria-hidden className="mt-6 flex h-10 items-center justify-between">
            {Array.from({ length: 64 }, (_, i) => (
              <span key={i} className="w-[1%] rounded-full bg-blue-400" style={{
                height: 4 + Math.abs(Math.sin(i * 1.2) * Math.sin(i * 0.19)) * 35,
              }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeedbackPreview() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-7 sm:gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2 lg:gap-20 lg:py-22">
      <div className="md:order-last">
        <p className="mb-4 text-sm font-semibold text-blue-700">Candidate feedback</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What would you ask next?</h2>
        <p className="mt-5 leading-7 text-gray-600">
          Read the interview summary alongside four skill ratings. Use the details to plan a follow-up question for the next round.
        </p>
        <div className="mt-7 border-l-2 border-blue-500 pl-5">
          <p className="text-sm font-semibold text-blue-700">Example follow-up</p>
          <p className="mt-2 text-lg leading-relaxed">“What happens if an earlier search request finishes after the latest one?”</p>
        </div>
      </div>
      <figure className="rounded-3xl bg-blue-50 p-3 sm:p-6">
        <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
          <figcaption className="mb-6 text-lg font-semibold tracking-tight">Sample feedback report</figcaption>
          {ratings.map(({ skill, score }) => (
            <div key={skill} className="mt-4">
              <div className="mb-2 flex justify-between text-sm font-medium">
                <span>{skill}</span>
                <span>{score}<span className="text-gray-500">/10</span></span>
              </div>
              <div className="h-1.5 rounded-full bg-blue-50">
                <div className="h-full rounded-full bg-blue-600" style={{ width: score * 10 + "%" }} />
              </div>
            </div>
          ))}
          <p className="mt-6 border-t border-gray-100 pt-5 text-sm leading-6 text-gray-600">
            The candidate clearly explained how waiting for a pause in typing reduces requests. They didn’t cover how to handle results that arrive out of order.
          </p>
        </div>
      </figure>
    </section>
  )
}

function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-lg sm:text-xl min-h-11 font-bold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white">
        <Mic size={21} aria-hidden />
      </span>
      <span>Voice <span className="text-blue-600">Saathi</span></span>
    </Link>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  const start = user ? "/dashboard/create-interview" : "/auth"
  const button = "inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"

  return (
    <div className="min-h-screen bg-white font-sans text-gray-950">
      <header className="border-b border-gray-100">
        <nav aria-label="Main" className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-2 px-4 text-sm font-medium sm:px-8 md:min-h-19"
          onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false)
              event.currentTarget.querySelector("button")?.focus()
            }
          }}
        >
          <Brand />
          <div className="flex items-center gap-1 md:order-last md:gap-5">
            {!user && <Link className="hidden min-h-11 items-center hover:text-blue-600 md:flex" href="/auth">Sign in</Link>}
            <Link href={user ? "/dashboard" : "/auth"} className={button + " min-h-11 px-3 max-[360px]:hidden sm:px-4"}>
              {user ? "Dashboard" : "Get started"}
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="page-links"
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-11 place-items-center rounded-xl text-gray-800 hover:bg-blue-50 md:hidden"
            >
              {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
          <div
            id="page-links"
            className={(menuOpen ? "flex" : "hidden") + " w-full flex-col border-t py-2 text-gray-700 md:flex md:w-auto md:flex-row md:gap-6 md:border-0 md:py-0 [&>a]:flex [&>a]:min-h-12 [&>a]:items-center [&>a:hover]:text-blue-600"}
            onClick={() => setMenuOpen(false)}
          >
            <a href="#how">How it works</a>
            <a href="#examples">Sample interview</a>
            <a href="#faq">FAQs</a>
            <Link className="text-blue-700 md:!hidden" href={user ? "/dashboard" : "/auth"}>
              {user ? "Dashboard" : "Sign in"}
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-linear-to-b from-white to-blue-50/65">
          <div className="mx-auto grid max-w-6xl items-center px-4 pt-9 sm:pt-14 text-center sm:px-8 md:grid-cols-[1.15fr_1fr] md:py-12 md:text-left lg:py-16">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                <AudioLines aria-hidden size={22} /> AI voice interviews
              </p>
              <h1 className="text-[clamp(2rem,10.7vw,3.25rem)] md:text-[clamp(2.55rem,5.25vw,4.65rem)] leading-[1.06] font-semibold tracking-[-0.055em]">
                First interviews,<br />
                <span className="text-blue-600">on their time.</span>
              </h1>
              <p className="mx-auto mt-4 sm:mt-6 max-w-md text-base leading-relaxed text-gray-600 md:mx-0 lg:text-lg">
                Turn a job description into a voice interview. Candidates answer when they’re ready, and you get feedback to guide your next conversation.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-1 sm:mt-8 sm:flex-row sm:gap-5 text-sm md:justify-start">
                <Link href={start} className={button + " w-full max-w-sm sm:w-auto px-5 py-4"}>
                  Create an interview <ArrowRight size={18} aria-hidden />
                </Link>
                <a href="#how" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-blue-600">
                  How it works <ArrowDown size={16} aria-hidden />
                </a>
              </div>
            </div>
            <Image
              src={interview}
              alt="Voice Saathi interview in progress on a phone, showing the interviewer speaking and the candidate listening"
              priority
              sizes="(max-width: 767px) 340px, (max-width: 1100px) 44vw, 472px"
              className="mx-auto mt-2 w-full max-w-[min(78vw,340px)] md:mt-0 md:max-w-[472px]"
            />
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-22">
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

        <InterviewPreview />
        <FeedbackPreview />

        <section id="faq" className="mx-auto grid max-w-6xl gap-8 border-t border-gray-200 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1fr_2fr] lg:py-22">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">FAQs</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question} className="group border-b border-gray-200 py-3 first:pt-0">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-semibold hover:text-blue-600 [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus className="shrink-0 text-blue-600 group-open:rotate-45" size={20} aria-hidden />
                </summary>
                <p className="mt-3 max-w-xl leading-7 text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mx-auto mb-16 max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-600 p-5 text-white sm:p-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Try the first round yourself.</h2>
              <p className="mt-3 max-w-lg leading-7 text-blue-50">Create an interview and open your own link to hear the questions before you invite a candidate.</p>
            </div>
            <Link href={start} className="inline-flex w-full justify-center sm:w-auto shrink-0 items-center gap-3 rounded-xl bg-white px-5 py-4 text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Create an interview <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          <Brand />
          <Link href="#examples" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:underline">
            Sample interview <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </footer>
    </div>
  )
}

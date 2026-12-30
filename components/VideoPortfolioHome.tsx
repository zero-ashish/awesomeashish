'use client'

import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { CONTACT_EMAIL, SOCIALS } from '@/components/contactInfo'
import { projects } from '@/components/projectsData'
import { getYouTubeThumbnailUrl, getYouTubeVideoId } from '@/lib/youtube'
// import afterEffectsIcon from '@/assets/hero/after_effect.png'
// import davinciIcon from '@/assets/hero/davinci.png'
// import photoshopIcon from '@/assets/hero/photoshop.png'
// import premiereIcon from '@/assets/hero/premiore_pro.png'

const aiVideos = [
  { title: 'AI UGC Ad 01', type: 'AI UGC Ads', url: 'https://youtube.com/shorts/8qtH0q5GPUg?feature=share' },
  { title: 'AI UGC Ad 02', type: 'AI UGC Ads', url: 'https://youtube.com/shorts/ntRIaAs8DVI?feature=share' },
  { title: 'AI UGC Ad 03', type: 'AI UGC Ads', url: 'https://youtube.com/shorts/dsZGd7JgGrA?feature=share' },
  { title: 'Story 00', type: 'Story', url: 'https://youtube.com/shorts/U48Y5GNbIhQ?feature=share' },
  { title: 'Story 01', type: 'Story', url: 'https://youtube.com/shorts/7uHJ9H7OdB8' },
  { title: 'Story 02', type: 'Story', url: 'https://youtube.com/shorts/zfXz2QNDdR0' },
  { title: 'Story 03', type: 'Story', url: 'https://youtube.com/shorts/Gke3twjPPiE' },
  { title: 'Story 04', type: 'Story', url: 'https://youtube.com/shorts/SuUFMun3NBg' },
  { title: 'Story 05', type: 'Story', url: 'https://youtube.com/shorts/wiyVQ85TxhE' },
  { title: 'Story 06', type: 'Story', url: 'https://youtube.com/shorts/drVXyXp7ovo' },
  { title: 'High Retention 01', type: 'High Retention', url: 'https://youtube.com/shorts/DBAV968vhmg' },
  { title: 'High Retention 02', type: 'High Retention', url: 'https://youtube.com/shorts/Kmz8_dEllZU' },
  { title: 'High Retention 03', type: 'High Retention', url: 'https://youtube.com/shorts/Rp3DJABwGZE' },
  { title: 'High Retention 04', type: 'High Retention', url: 'https://youtube.com/shorts/c2eVWGA8S_0' },
  { title: 'Ultra Realistic Ad 01', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/D5jzeuSnWsM' },
  { title: 'Ultra Realistic Ad 02', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/uJb7dq_PWnU' },
  { title: 'Ultra Realistic Ad 03', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/eZjEnhg3Elo' },
  { title: 'Ultra Realistic Ad 04', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/QTx9A78fgqg' },
  { title: 'Ultra Realistic Ad 05', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/zdYFd4bNLb8' },
  { title: 'Ultra Realistic Ad 06', type: 'Ultra Realistic Ads', url: 'https://youtube.com/shorts/slWSBOyxk18' },
  { title: 'Cartoon', type: 'Cartoon', url: 'https://youtube.com/shorts/_fiVPyVZLw4' },
  { title: 'Standup', type: 'Cartoon', url: 'https://youtube.com/shorts/X6zqPGa9uok' },
] as const

const timeline = [
  { year: '2026', title: 'Focused on premium brand films', desc: 'Built stronger storytelling systems for ad campaigns, launch videos, and polished social cuts.' },
  { year: '2025', title: 'Scaled short-form editing output', desc: 'Edited consistent reel batches with strong hooks, retention pacing, and platform-native format design.' },
  { year: '2024', title: 'Expanded into motion graphics', desc: 'Started integrating typography animation, transitions, and audio sync for stronger visual rhythm.' },
  { year: '2023', title: 'Started client editing work', desc: 'Shifted from practice edits to paid projects with clear briefs, revisions, and delivery workflows.' },
] as const

const experience = [
  { company: 'IOT-E Entertainment', domain: 'Brand and Ad Films', role: 'Video Editor and Motion Designer', duration: 'March 2024 - July 2026', location: 'Prayagraj, Uttar Pradesh', website: 'https://iot-e.in' },
  { company: 'Freelance', domain: 'Startups, and Agencies', role: 'Video Editor', duration: 'Jan 2023 - present', location: 'Remote', website: 'https://www.linkedin.com/in/awesomeashish/' },
] as const

const testimonials = [
  { quote: 'Ashish completely transformed our raw footage into a high-converting launch video. The pacing and story were exactly what we needed.', name: 'Founder, D2C Fitness Brand' },
  { quote: 'Fast turnaround, clean communication, and excellent creative judgement. Our short-form content quality jumped immediately.', name: 'Marketing Lead, Creator Agency' },
  { quote: 'He understands both emotion and retention. Every revision was thoughtful and aligned with our brand tone.', name: 'YouTube Creator' },
] as const

const editingTools = ['Adobe Premiere Pro', 'Adobe After Effects', 'DaVinci Resolve', 'Final Cut Pro', 'Adobe Audition', 'Color Grading', 'Sound Design', 'Motion Graphics']
const aiTools = ['Google Flow', 'Higgsfield', 'Zyka', 'ElevenLabs', 'ChatGPT', 'Gemini']

const hiddenVideoProjects = new Set(['Product Explainer for SaaS', 'Wedding Highlight Film', 'Performance Ad Variations'])

const longFormWork = projects.filter((project) => !hiddenVideoProjects.has(project.title)).map((project) => ({ title: project.title, type: project.category, url: project.watch ?? '' }))

function SectionTitle({ accent, children, id }: { accent: string; children: ReactNode; id?: string }) {
  return (
    <div id={id} className="py-14 text-center sm:py-20">
      <h2 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
        <span className="video-glow-purple">{accent}</span>
        <span className="ml-3 font-light lowercase italic text-white">{children}</span>
      </h2>
    </div>
  )
}

function VideoCard({ title, type, url, short = false }: { title: string; type: string; url: string; short?: boolean }) {
  const [playing, setPlaying] = useState(false)
  const id = getYouTubeVideoId(url)
  const thumbnail = getYouTubeThumbnailUrl(url)

  return (
    <article className="group overflow-hidden rounded-xl border border-white/10 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-purple-400/50">
      <div className={`relative overflow-hidden bg-black ${short ? 'aspect-[9/14]' : 'aspect-video'}`}>
        {playing && id ? (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`${title} player`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : thumbnail ? (
          <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${thumbnail})` }} />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] bg-[size:16px_16px]" />
        )}
        {!playing && id ? (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 z-10 flex items-center justify-center bg-black/25 transition hover:bg-black/45" aria-label={`Play ${title}`}>
            <span className="rounded-full border border-white/70 bg-black/55 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">Play</span>
          </button>
        ) : null}
        {playing ? (
          <button type="button" onClick={() => setPlaying(false)} className="absolute right-3 top-3 z-20 rounded-full border border-white/50 bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase text-white">Stop</button>
        ) : null}
      </div>
      <h3 className="px-4 py-3 text-sm font-semibold text-white">{title}</h3>
    </article>
  )
}

export default function VideoPortfolioHome() {
  const [fromEmail, setFromEmail] = useState('')
  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('Video editing enquiry')
    const body = encodeURIComponent(`Hi Ashish,\n\nI am reaching out from your portfolio for a video editing project.\n\nFrom: ${fromEmail || '(add your email here)'}\n\nThanks!`)
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }, [fromEmail])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.href = mailtoHref
  }

  return (
    <main className="video-portfolio min-h-screen overflow-hidden bg-black text-white">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-black/90 px-5 py-5 backdrop-blur-md sm:px-8">
        <a href="#home" className="text-lg font-black tracking-wide text-white sm:text-xl">ASHISH<span className="text-purple-500">.</span></a>
        <nav className="hidden items-center gap-7 text-xs font-medium text-gray-300 md:flex">
          <a href="#home" className="text-lime-300 underline decoration-lime-300 underline-offset-8">Home</a>
          <a href="#portfolio" className="transition hover:text-lime-300">Projects</a>
          <a href="#about" className="transition hover:text-lime-300">About</a>
          <a href="#portfolio" className="transition hover:text-lime-300">AI Edits</a>
          <a href="#contact" className="transition hover:text-lime-300">Contact</a>
        </nav>
        <a href="#contact" aria-label="Contact Ashish" className="grid h-10 w-10 place-items-center rounded-full bg-purple-700 text-lg text-white transition hover:bg-purple-600">☰</a>
      </header>

      <section id="home" className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 pb-12 pt-10 sm:px-8 md:min-h-[510px] md:grid-cols-[1.1fr_0.9fr] md:pb-16 md:pt-12">
        <div className="relative z-10 text-center md:text-left">
          <p className="mb-3 font-semibold text-lime-300">Hey, I&apos;m</p>
          <h1 className="text-6xl font-black leading-[0.88] tracking-tight sm:text-7xl lg:text-[7.2rem]">ASHISH<span className="text-lime-300">.</span></h1>
          <p className="mt-6 text-sm font-medium text-gray-200 sm:text-base">Video Editor <span className="text-lime-300">•</span> Motion Designer <span className="text-lime-300">•</span> AI Storyteller</p>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-400 md:mx-0">I turn ideas into bold, story-led edits that make people stop scrolling and keep watching.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start"><a href="#portfolio" className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 text-sm font-bold text-black transition hover:bg-lime-200">▶ Watch my edits</a><a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600/20">Let&apos;s work together ↗</a></div>
        </div>
        <div className="hidden md:block" aria-hidden="true" />
      </section>


      <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div><p className="mb-3 text-sm uppercase tracking-[0.25em] text-purple-400">About me</p><h2 className="text-4xl font-bold sm:text-5xl">Pacing is strategy.</h2></div>
          <div className="max-w-3xl"><p className="text-lg leading-relaxed text-gray-300">I am a video editor who believes pacing is strategy. Every cut, sound cue, and color pass should support the message, not distract from it.</p><p className="mt-4 leading-relaxed text-gray-400">I work with founders, creators, and teams to turn rough footage into clear stories that feel sharp, modern, and emotionally engaging. Outside editing, I study film language, sound design, and visual storytelling trends across ads and digital media.</p></div>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-6 sm:p-7"><div className="mb-5 flex items-center justify-between"><h3 className="text-lg font-semibold text-white">Editing &amp; post-production</h3><span className="text-xs uppercase tracking-widest text-gray-500">01 / craft</span></div><div className="flex flex-wrap gap-2.5">{editingTools.map((tool) => <span key={tool} className="rounded-full border border-purple-400/25 bg-purple-400/5 px-3.5 py-2.5 text-sm text-gray-300">{tool}</span>)}</div></div>
          <div className="rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-950/35 to-zinc-950 p-6 sm:p-7"><div className="mb-5 flex items-center justify-between"><h3 className="text-lg font-semibold text-white">AI creation tools</h3><span className="text-xs uppercase tracking-widest text-purple-300/70">02 / explore</span></div><div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">{aiTools.map((tool, index) => <div key={tool} className="flex min-h-[74px] items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-purple-400/10 text-xs font-bold text-purple-300">{['F', 'H', 'Z', '11', '✳', '✦'][index]}</span><span className="text-sm font-medium text-gray-200">{tool}</span></div>)}</div></div>
        </div>
        {/* Temporarily hidden; original timeline and experience data remain above for later restoration.
        <div className="mt-16 grid gap-4 md:grid-cols-2">{timeline.map((item) => <article key={item.year} className="flex gap-4 rounded-xl border border-white/10 bg-zinc-950 p-5"><span className="text-lg font-bold text-purple-400">{item.year}</span><div><h3 className="font-semibold text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">{item.desc}</p></div></article>)}</div>
        <div className="mt-12 grid gap-4">{experience.map((item) => <article key={item.company} className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950 p-5 sm:flex-row"><div><a href={item.website} target="_blank" rel="noreferrer" className="font-semibold text-white transition hover:text-purple-400">{item.company}</a><p className="mt-1 text-purple-400">{item.role}</p><p className="mt-1 text-sm text-gray-400">{item.domain}</p></div><div className="text-sm text-gray-400 sm:text-right"><p>{item.duration}</p><p>{item.location}</p></div></article>)}</div>
        */}
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">AI video edits</p><h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">Shorts <span className="font-serif italic text-purple-400">that hold attention.</span></h2></div><p className="max-w-md text-sm leading-relaxed text-gray-400">A selection of AI-assisted stories and high-retention edits. Choose a video to watch it here.</p></div>
        {(['AI UGC Ads', 'Ultra Realistic Ads', 'Story', 'High Retention', 'Cartoon'] as const).map((category) => {
          const videos = aiVideos.filter((video) => video.type === category).slice(0, 6)
          return <div key={category} className="mb-12"><div className="mb-5 flex items-center gap-3"><h3 className="text-xl font-bold text-white">{category}</h3><span className="h-px flex-1 bg-white/10"/><span className="text-xs text-gray-500">Showing {videos.length} videos</span></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{videos.map((video) => <VideoCard key={video.url} {...video} short />)}</div><div className="mt-7 text-center"><a href="#contact" className="inline-flex items-center rounded-full border border-purple-400/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600/20">Want to see more? <span className="ml-2 text-lime-300">↗</span></a></div></div>
        })}
      </section>

      <SectionTitle accent="Long-Form">Content</SectionTitle>
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{longFormWork.map((item) => <VideoCard key={item.title} {...item} />)}</div><div className="mt-7 text-center"><a href="#contact" className="inline-flex items-center rounded-full border border-purple-400/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600/20">Want to see more? <span className="ml-2 text-lime-300">↗</span></a></div></section>

      {/* Temporarily hidden; restore this block when short-form content is ready.
      <SectionTitle accent="Short-Form">Content</SectionTitle>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 sm:px-8 sm:grid-cols-2 lg:grid-cols-3">{projects.filter((project) => !hiddenVideoProjects.has(project.title) && (project.category === 'Paid Ads' || project.category === 'Brand Commercial')).map((project) => <VideoCard key={project.title} title={project.title} type={project.category} url={project.watch ?? ''} short />)}</section>
      */}

      <section id="testimonials" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24"><div className="mb-12 text-center"><p className="text-sm uppercase tracking-[0.25em] text-purple-400">Client feedback</p><h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">What my clients say</h2><p className="mt-4 text-gray-400">Real stories from people who have experienced the magic.</p></div><div className="grid gap-6 md:grid-cols-3">{testimonials.map((testimonial, index) => <motion.figure key={testimonial.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className={`rounded-2xl border border-white/10 bg-zinc-900 p-7 shadow-lg ${index % 2 ? 'rotate-2' : '-rotate-2'} transition hover:rotate-0`}><blockquote className="text-lg leading-relaxed text-gray-200">&quot;{testimonial.quote}&quot;</blockquote><figcaption className="mt-8 font-bold text-white">{testimonial.name}</figcaption></motion.figure>)}</div></section>

      <section id="contact" className="border-t border-white/10 bg-zinc-950 px-5 py-20 text-center sm:px-8"><h2 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">Drop us a line or two, we are open for creative minds and collaborations!</h2><p className="mx-auto mt-6 max-w-2xl text-gray-400">Open for freelance projects, long-term editing partnerships, and agency collaborations.</p><div className="mx-auto mt-10 max-w-lg rounded-2xl border border-white/10 bg-black p-6 text-left"><p className="text-sm text-gray-400">Reach me at <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-purple-400 hover:underline">{CONTACT_EMAIL}</a></p><form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row"><input value={fromEmail} onChange={(event) => setFromEmail(event.target.value)} type="email" placeholder="Your email" aria-label="Your email" className="min-w-0 flex-1 rounded-lg border border-white/15 bg-zinc-900 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-400" /><button type="submit" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-purple-300">Send project brief</button></form><div className="mt-6 flex flex-wrap gap-3">{SOCIALS.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-gray-300 hover:border-purple-400 hover:text-white">{social.label}</a>)}</div></div></section>

      <footer className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-8 text-sm text-gray-500 sm:flex-row sm:px-8"><span>Crafted frame by frame by Ashish Kushwaha</span><span>© {new Date().getFullYear()} Ashish Kushwaha</span></footer>
    </main>
  )
}

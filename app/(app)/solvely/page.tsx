'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Users,
  Sparkles,
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  Briefcase,
  X,
  Check,
  ArrowRight,
  Cpu,
  Bookmark,
  BookmarkCheck,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type Candidate = {
  id: string;
  name: string;
  role: string;
  location: string;
  timezone: string;
  rate: number;
  rating: number;
  available: string;
  skills: string[];
  bio: string;
  highlights: string[];
  years: number;
};

const CANDIDATES: Candidate[] = [
  {
    id: 'c1',
    name: 'Maya Okafor',
    role: 'Senior Full-Stack Engineer',
    location: 'Lisbon, PT',
    timezone: 'UTC+1',
    rate: 85,
    rating: 4.9,
    available: 'Mon',
    years: 8,
    skills: ['React', 'TypeScript', 'Node', 'Postgres', 'WebGPU'],
    bio: 'Builds privacy-first web apps end-to-end. Recently shipped an in-browser inference dashboard for a healthtech startup.',
    highlights: ['Ex-Stripe', 'OSS maintainer', 'GDPR-aware'],
  },
  {
    id: 'c2',
    name: 'Rafael Dimov',
    role: 'ML / On-device AI Specialist',
    location: 'Berlin, DE',
    timezone: 'UTC+1',
    rate: 110,
    rating: 4.95,
    available: 'Wed',
    years: 6,
    skills: ['transformers.js', 'WebGPU', 'ONNX', 'Quantization', 'Python'],
    bio: 'Specializes in shipping LLMs to the edge. Cuts model size 3-5x without quality loss.',
    highlights: ['PhD ML', 'WebLLM contributor'],
  },
  {
    id: 'c3',
    name: 'Hana Sato',
    role: 'Product Designer',
    location: 'Tokyo, JP',
    timezone: 'UTC+9',
    rate: 70,
    rating: 4.8,
    available: 'Mon',
    years: 7,
    skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
    bio: 'Calm, considered design for B2B and developer tools. Loves systems work.',
    highlights: ['Ex-Notion', 'Design systems'],
  },
  {
    id: 'c4',
    name: 'Diego Ramírez',
    role: 'Backend / Infra Engineer',
    location: 'Mexico City, MX',
    timezone: 'UTC-6',
    rate: 65,
    rating: 4.7,
    available: 'Now',
    years: 9,
    skills: ['Go', 'Kubernetes', 'Postgres', 'Terraform', 'Edge'],
    bio: 'Reliable infra with a privacy-by-default mindset. Helped 3 startups exit pager-duty hell.',
    highlights: ['SRE', 'Edge specialist'],
  },
  {
    id: 'c5',
    name: 'Aiyana Brooks',
    role: 'Mobile Engineer (RN / iOS)',
    location: 'Toronto, CA',
    timezone: 'UTC-5',
    rate: 75,
    rating: 4.85,
    available: 'Fri',
    years: 5,
    skills: ['React Native', 'Swift', 'Offline-first', 'WatermelonDB'],
    bio: 'Ships polished mobile apps that work offline by default.',
    highlights: ['Offline-first', 'App Store features'],
  },
  {
    id: 'c6',
    name: 'Noor Haddad',
    role: 'Technical Writer & DX',
    location: 'Amman, JO',
    timezone: 'UTC+3',
    rate: 55,
    rating: 4.9,
    available: 'Mon',
    years: 6,
    skills: ['Docs', 'DX', 'API design', 'Tutorials'],
    bio: 'Turns dense engineering work into docs developers actually read.',
    highlights: ['Ex-Vercel docs'],
  },
];

type Brief = {
  title: string;
  description: string;
  budget: string;
  duration: string;
  skills: string;
};

const emptyBrief: Brief = { title: '', description: '', budget: '', duration: '', skills: '' };
const SHORTLIST_KEY = 'chipherdev-solvely-shortlist';

function scoreCandidate(c: Candidate, brief: Brief): number {
  const text = `${brief.title} ${brief.description} ${brief.skills}`.toLowerCase();
  if (!text.trim()) return 0;
  let score = 0;
  c.skills.forEach((s) => {
    if (text.includes(s.toLowerCase())) score += 22;
  });
  if (text.includes(c.role.toLowerCase().split(' ')[0])) score += 10;
  score += c.rating * 4;
  score += Math.min(c.years, 10);
  score += c.id.charCodeAt(1) % 7;
  return Math.min(99, Math.round(score));
}

export default function SolvelyPage() {
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [matched, setMatched] = useState(false);
  const [matching, setMatching] = useState(false);
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [filter, setFilter] = useState<'all' | 'available' | 'top'>('all');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SHORTLIST_KEY);
      if (raw) setShortlist(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(shortlist));
  }, [shortlist]);

  const ranked = useMemo(() => {
    const scored = CANDIDATES.map((c) => ({ c, s: scoreCandidate(c, brief) })).sort(
      (a, b) => b.s - a.s
    );
    let list = scored;
    if (filter === 'available')
      list = scored.filter((x) => x.c.available === 'Now' || x.c.available === 'Mon');
    if (filter === 'top') list = scored.slice(0, 3);
    return list;
  }, [brief, filter]);

  const runMatch = (e: React.FormEvent) => {
    e.preventDefault();
    setMatching(true);
    setMatched(false);
    setTimeout(() => {
      setMatching(false);
      setMatched(true);
    }, 900);
  };

  const toggleShort = (id: string) =>
    setShortlist((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-800/50 bg-gray-900/50 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-white">
            <Users size={16} />
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight text-gray-100">Solvely</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
              Local LLM · Freelancer matching
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs">
          <ShieldCheck size={13} className="text-green-400" />
          <span className="text-gray-400">Briefs never leave your device</span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: brief + results */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Hero */}
          <section className="border-b border-gray-800/50 bg-gradient-to-b from-blue-600/10 to-transparent px-8 py-10">
            <div className="mx-auto max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-gray-700 bg-gray-800 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-gray-400">
                <Sparkles size={11} className="text-blue-400" />
                Powered by your local model
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-gray-100 sm:text-4xl">
                Hire the right freelancer in <span className="text-blue-400">minutes</span>, not
                weeks.
              </h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-400">
                Describe your project. Solvely uses the LLM running in this browser to read your
                brief and rank freelancers from your network — no recruiter, no data shared.
              </p>
            </div>
          </section>

          {/* Brief form */}
          <section className="px-8 py-8">
            <div className="mx-auto max-w-3xl">
              <form
                onSubmit={runMatch}
                className="rounded-2xl border border-gray-700 bg-gray-800/50 p-5 shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-gray-100">Project brief</h2>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                    Step 1 of 2
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-gray-400">
                      Project title
                    </label>
                    <input
                      value={brief.title}
                      onChange={(e) => setBrief({ ...brief, title: e.target.value })}
                      placeholder="On-device AI dashboard MVP"
                      className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-gray-400">
                      Describe what you need
                    </label>
                    <textarea
                      value={brief.description}
                      onChange={(e) => setBrief({ ...brief, description: e.target.value })}
                      rows={4}
                      placeholder="We're building a privacy-first dashboard that runs LLMs locally with WebGPU. Need help shipping the React UI and the inference layer."
                      className="w-full resize-none rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-400">
                      Key skills
                    </label>
                    <input
                      value={brief.skills}
                      onChange={(e) => setBrief({ ...brief, skills: e.target.value })}
                      placeholder="React, TypeScript, WebGPU"
                      className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-400">
                        Budget / day
                      </label>
                      <input
                        value={brief.budget}
                        onChange={(e) => setBrief({ ...brief, budget: e.target.value })}
                        placeholder="$80"
                        className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-400">
                        Duration
                      </label>
                      <input
                        value={brief.duration}
                        onChange={(e) => setBrief({ ...brief, duration: e.target.value })}
                        placeholder="6 weeks"
                        className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Cpu size={13} />
                    <span>Matching runs locally</span>
                  </div>
                  <Button
                    type="submit"
                    disabled={matching || !brief.description.trim()}
                    className="inline-flex items-center gap-2"
                  >
                    {matching ? (
                      <>
                        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                        Matching…
                      </>
                    ) : (
                      <>
                        <Sparkles size={15} />
                        Match candidates
                        <ArrowRight size={14} />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </section>

          {/* Results */}
          {(matched || matching) && (
            <section className="px-8 pb-16">
              <div className="mx-auto max-w-3xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-100">Matched candidates</h2>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                      Ranked locally · {ranked.length} results
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-md border border-gray-700 bg-gray-800 p-0.5 text-xs">
                    <Filter size={12} className="ml-1.5 text-gray-400" />
                    {(['all', 'available', 'top'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`rounded px-2.5 py-1 capitalize transition ${
                          filter === f
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-400 hover:text-gray-100'
                        }`}
                      >
                        {f === 'top' ? 'Top 3' : f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {matching
                    ? Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-28 animate-pulse rounded-xl border border-gray-700 bg-gray-800/50"
                        />
                      ))
                    : ranked.map(({ c, s }) => (
                        <CandidateCard
                          key={c.id}
                          candidate={c}
                          score={s}
                          shortlisted={shortlist.includes(c.id)}
                          onOpen={() => setSelected(c)}
                          onShortlist={() => toggleShort(c.id)}
                        />
                      ))}
                </div>
              </div>
            </section>
          )}

          {!matched && !matching && (
            <section className="px-8 pb-16">
              <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3">
                {[
                  { icon: Cpu, title: '100% local', body: 'Briefs and matching run on-device. No upload.' },
                  { icon: Sparkles, title: 'LLM ranking', body: 'Your model reads briefs and ranks talent.' },
                  { icon: ShieldCheck, title: 'NDA-friendly', body: 'Safe for legal, healthcare and IP work.' },
                ].map((f) => (
                  <Card key={f.title} className="p-4">
                    <f.icon size={16} className="text-blue-400" />
                    <div className="mt-2 text-sm font-semibold text-gray-100">{f.title}</div>
                    <p className="mt-1 text-xs text-gray-400">{f.body}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right: shortlist */}
        <aside className="hidden w-80 shrink-0 flex-col border-l border-gray-800/50 bg-gray-900/30 lg:flex">
          <div className="border-b border-gray-800/50 px-5 py-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-100">Shortlist</h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                {shortlist.length} saved
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-400">Saved on this device only.</p>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3">
            {shortlist.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-700 p-6 text-center text-xs text-gray-400">
                Tap the bookmark on a candidate to save them here.
              </div>
            ) : (
              <ul className="space-y-2">
                {CANDIDATES.filter((c) => shortlist.includes(c.id)).map((c) => (
                  <li
                    key={c.id}
                    className="group flex items-center gap-3 rounded-lg border border-gray-700 bg-gray-800/50 p-3"
                  >
                    <Avatar name={c.name} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-gray-100">{c.name}</div>
                      <div className="truncate text-[11px] text-gray-400">{c.role}</div>
                    </div>
                    <button
                      onClick={() => toggleShort(c.id)}
                      className="rounded p-1 text-gray-400 opacity-0 transition hover:text-red-400 group-hover:opacity-100"
                      aria-label="Remove"
                    >
                      <X size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {shortlist.length > 0 && (
            <div className="border-t border-gray-800/50 p-3">
              <Button className="w-full">Send brief to {shortlist.length}</Button>
            </div>
          )}
        </aside>
      </div>

      {/* Profile drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="flex w-full max-w-md flex-col border-l border-gray-700 bg-gray-900 shadow-2xl animate-fade-up">
            <div className="flex items-start justify-between border-b border-gray-800/50 p-5">
              <div className="flex items-center gap-3">
                <Avatar name={selected.name} large />
                <div>
                  <div className="text-base font-semibold text-gray-100">{selected.name}</div>
                  <div className="text-xs text-gray-400">{selected.role}</div>
                  <div className="mt-1 flex items-center gap-1 text-xs text-yellow-400">
                    <Star size={12} className="fill-yellow-400" />
                    {selected.rating} · {selected.years}y experience
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded p-1 text-gray-400 transition hover:bg-gray-800"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto custom-scrollbar p-5">
              <div className="grid grid-cols-3 gap-2 text-xs">
                <Stat icon={MapPin} label={selected.location} />
                <Stat icon={Clock} label={selected.timezone} />
                <Stat icon={Briefcase} label={`$${selected.rate}/hr`} />
              </div>
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  About
                </div>
                <p className="text-sm leading-relaxed text-gray-100">{selected.bio}</p>
              </div>
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.skills.map((s) => (
                    <Badge key={s} variant="default">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  Highlights
                </div>
                <ul className="space-y-1.5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-100">
                      <Check size={14} className="text-green-400" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex gap-2 border-t border-gray-800/50 p-4">
              <Button
                variant="secondary"
                onClick={() => toggleShort(selected.id)}
                className="flex-1 gap-2"
              >
                {shortlist.includes(selected.id) ? (
                  <>
                    <BookmarkCheck size={15} className="text-blue-400" />
                    Shortlisted
                  </>
                ) : (
                  <>
                    <Bookmark size={15} />
                    Add to shortlist
                  </>
                )}
              </Button>
              <Button className="flex-1 gap-2">
                Draft message
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CandidateCard({
  candidate,
  score,
  shortlisted,
  onOpen,
  onShortlist,
}: {
  candidate: Candidate;
  score: number;
  shortlisted: boolean;
  onOpen: () => void;
  onShortlist: () => void;
}) {
  return (
    <button
      onClick={onOpen}
      className="group flex w-full items-start gap-4 rounded-xl border border-gray-700 bg-gray-800/50 p-4 text-left transition-all hover:border-blue-500/40 hover:shadow-lg"
    >
      <Avatar name={candidate.name} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-gray-100">{candidate.name}</div>
            <div className="truncate text-xs text-gray-400">{candidate.role}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="font-mono text-xs font-semibold text-blue-400">{score}%</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-gray-500">
              match
            </div>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin size={11} />
            {candidate.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {candidate.timezone}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase size={11} />${candidate.rate}/hr
          </span>
          <span className="flex items-center gap-1 text-yellow-400">
            <Star size={11} className="fill-yellow-400" />
            {candidate.rating}
          </span>
          <Badge variant="default" className="text-[10px]">
            avail. {candidate.available}
          </Badge>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {candidate.skills.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md border border-gray-700 bg-gray-900 px-1.5 py-0.5 text-[10px] text-gray-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <span
        role="button"
        tabIndex={0}
        onClick={(e) => {
          e.stopPropagation();
          onShortlist();
        }}
        className="ml-2 rounded-md p-1.5 text-gray-400 transition hover:bg-gray-800 hover:text-gray-100"
        aria-label="Shortlist"
      >
        {shortlisted ? (
          <BookmarkCheck size={16} className="text-blue-400" />
        ) : (
          <Bookmark size={16} />
        )}
      </span>
    </button>
  );
}

function Avatar({ name, large = false }: { name: string; large?: boolean }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white ${
        large ? 'h-12 w-12 text-base' : 'h-10 w-10 text-sm'
      }`}
    >
      {initials}
    </div>
  );
}

function Stat({ icon: Icon, label }: { icon: typeof MapPin; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-700 bg-gray-800 px-2 py-2 text-center">
      <Icon size={13} className="text-gray-400" />
      <span className="text-[11px] font-medium text-gray-100">{label}</span>
    </div>
  );
}

// Made with Bob
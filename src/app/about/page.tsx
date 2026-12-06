'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaGraduationCap, FaMapMarkerAlt, FaCalendar, FaCode, FaServer, FaCloud, FaBrain, FaGamepad, FaMusic, FaBook, FaPlane, FaCoffee } from 'react-icons/fa';
import { HiLightningBolt, HiHeart, HiStar } from 'react-icons/hi';

const timeline = [
  {
    year: '2025 - Present',
    title: 'Software Engineering Intern',
    org: 'Eduniketan Private Limited (TheEduCode)',
    desc: 'Architecting cloud-native platforms on AWS, building scalable code execution engines, and leading real-time streaming infrastructure.',
    type: 'work',
    icon: FaServer,
  },
  {
    year: '2023 - Present',
    title: 'B.Tech Computer Science & Engineering',
    org: 'Lovely Professional University, Punjab',
    desc: 'CGPA: 8.5 — Studying core CS fundamentals, distributed systems, cloud computing, and machine learning.',
    type: 'education',
    icon: FaGraduationCap,
  },
  {
    year: '2025',
    title: 'AWS & Cloud Certifications',
    org: 'Oracle, CipherSchool, NPTEL',
    desc: 'Earned Oracle Cloud Infrastructure Foundations Associate, Cloud Computing AWS (CipherSchool), and NPTEL Cloud Computing certifications.',
    type: 'certification',
    icon: FaCloud,
  },
  {
    year: '2020 - 2022',
    title: '12th Science — 89%',
    org: 'Gyan Peethika School, Ballia',
    desc: 'Completed senior secondary education with Science stream, building strong foundations in Mathematics and Physics.',
    type: 'education',
    icon: FaGraduationCap,
  },
];

const values = [
  {
    icon: HiLightningBolt,
    title: 'Performance First',
    desc: 'Every system I build targets sub-200ms latency. I obsess over optimization, from database queries to CDN cache policies.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
  {
    icon: FaBrain,
    title: 'Systems Thinking',
    desc: 'I approach problems holistically — understanding how components interact in distributed environments at scale.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: HiHeart,
    title: 'Clean Architecture',
    desc: 'Well-structured code and infrastructure that future engineers can maintain, extend, and reason about.',
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
  },
  {
    icon: HiStar,
    title: 'Continuous Learning',
    desc: 'Technology evolves rapidly. I stay ahead through certifications, open-source contributions, and hands-on experimentation.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
];

const interests = [
  { icon: FaCode, label: 'Open Source', color: 'text-emerald-400' },
  { icon: FaGamepad, label: 'Gaming', color: 'text-purple-400' },
  { icon: FaMusic, label: 'Music', color: 'text-pink-400' },
  { icon: FaBook, label: 'Tech Blogs', color: 'text-blue-400' },
  { icon: FaPlane, label: 'Travel', color: 'text-amber-400' },
  { icon: FaCoffee, label: 'Coffee', color: 'text-orange-400' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <span className="chip mb-4">👋 About Me</span>
            <h1 className="section-title mt-4">
              Building the Future  of Devvvvoopsssss with{' '}
              <span className="gradient-text">Code & Cloud</span>
            </h1>
          </AnimatedSection>

          <div className="grid lg:grid-cols-5 gap-12 mt-12">
            {/* Profile Card */}
            <AnimatedSection className="lg:col-span-2">
              <div className="glass-card p-6 sticky top-24">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6">
                  <Image
                    src="/images/saif-profile.png"
                    alt="Saif Siddique"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                </div>
                <h2 className="text-2xl font-display font-bold text-white">Saif Siddique</h2>
                <p className="text-primary-400 font-medium mt-1">Software Engineering Intern</p>
                <p className="text-dark-400 text-sm mt-1">@ Eduniketan (TheEduCode)</p>
                
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-dark-400">
                    <FaMapMarkerAlt className="text-primary-400 shrink-0" />
                    <span>Ballia, Uttar Pradesh, India</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-dark-400">
                    <FaGraduationCap className="text-accent-purple shrink-0" />
                    <span>B.Tech CSE @ LPU (8.5 CGPA)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-dark-400">
                    <FaCalendar className="text-accent-emerald shrink-0" />
                    <span>Active since October 2025</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-dark-700/50">
                  <h3 className="text-sm font-semibold text-white mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((item) => (
                      <div key={item.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-800/50 rounded-lg border border-dark-700/50 text-xs text-dark-300">
                        <item.icon className={item.color} size={12} />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Bio */}
              <AnimatedSection>
                <div className="glass-card p-6 md:p-8">
                  <h3 className="text-xl font-display font-bold text-white mb-4">My Story</h3>
                  <div className="space-y-4 text-dark-300 leading-relaxed">
                    <p>
                      I&apos;m a passionate Software Engineering Intern from Ballia, Uttar Pradesh, currently pursuing 
                      B.Tech in Computer Science & Engineering at Lovely Professional University with a CGPA of 8.5.
                    </p>
                    <p>
                      My journey began with a fascination for how large-scale systems handle millions of requests. 
                      This curiosity led me to dive deep into <span className="text-primary-400">cloud-native architecture</span>, 
                      <span className="text-accent-purple"> distributed systems</span>, and{' '}
                      <span className="text-accent-cyan">DevOps engineering</span>.
                    </p>
                    <p>
                      At <span className="text-white font-medium">Eduniketan (TheEduCode)</span>, I&apos;ve been architecting 
                      production-grade platforms — from self-hosted BaaS alternatives that cut costs by 60%, to code execution 
                      engines handling 10K+ concurrent executions, to real-time streaming platforms on Kubernetes.
                    </p>
                    <p>
                      I believe in building systems that are not just functional, but <span className="text-white font-medium">
                      fault-tolerant, scalable, and elegant</span>. Every line of infrastructure code I write is designed to 
                      withstand real-world production load at scale.
                    </p>
                    <p>
                      When I&apos;m not coding, you&apos;ll find me exploring new AWS services, reading about system design patterns, 
                      or contributing to open-source projects. I&apos;m always eager to learn, experiment, and push the boundaries 
                      of what&apos;s possible with modern cloud technology.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Values */}
              <AnimatedSection>
                <h3 className="text-xl font-display font-bold text-white mb-6">Engineering Philosophy</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {values.map((v, i) => (
                    <AnimatedSection key={i} delay={i * 0.1}>
                      <div className="glass-card-hover p-5 h-full">
                        <div className={`w-10 h-10 ${v.bg} rounded-xl flex items-center justify-center mb-3`}>
                          <v.icon className={v.color} size={20} />
                        </div>
                        <h4 className="text-white font-semibold mb-2">{v.title}</h4>
                        <p className="text-dark-400 text-sm leading-relaxed">{v.desc}</p>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="chip mb-4">📅 Timeline</span>
              <h2 className="section-title mt-4">My Journey</h2>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-purple to-accent-pink" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <AnimatedSection key={i} delay={i * 0.15} direction={i % 2 === 0 ? 'left' : 'right'}>
                  <div className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Dot */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-500 border-2 border-dark-950 z-10" />
                    
                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <div className="glass-card-hover p-5">
                        <span className="text-xs text-primary-400 font-mono">{item.year}</span>
                        <h3 className="text-white font-semibold mt-1">{item.title}</h3>
                        <p className="text-dark-400 text-sm mt-1">{item.org}</p>
                        <p className="text-dark-500 text-sm mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="chip mb-4">💡 Soft Skills</span>
              <h2 className="section-title mt-4">Beyond Technical Skills</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['Leadership', 'Problem-Solving', 'Communication', 'Project Management', 'Adaptability'].map((skill, i) => (
              <AnimatedSection key={skill} delay={i * 0.1}>
                <div className="glass-card-hover p-6 text-center">
                  <div className="text-3xl mb-3">
                    {['👑', '🧩', '💬', '📋', '🔄'][i]}
                  </div>
                  <h3 className="text-white font-semibold text-sm">{skill}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

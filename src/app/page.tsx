'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin, FaEnvelope, FaAws, FaDocker, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiKubernetes, SiFastapi, SiRedis, SiPostgresql } from 'react-icons/si';
import { HiLocationMarker, HiAcademicCap, HiBriefcase } from 'react-icons/hi';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import AnimatedSection from '@/components/AnimatedSection';
import { LiveClock, ServerStatus, GitHubActivity, CloudInfra, TerminalWidget, CoffeeCounter, CodingStats } from '@/components/LiveWidgets';

const techStack = [
  { icon: FaAws, name: 'AWS', color: 'text-amber-400' },
  { icon: SiKubernetes, name: 'K8s', color: 'text-blue-400' },
  { icon: FaDocker, name: 'Docker', color: 'text-cyan-400' },
  { icon: FaPython, name: 'Python', color: 'text-yellow-400' },
  { icon: FaNodeJs, name: 'Node.js', color: 'text-green-400' },
  { icon: SiFastapi, name: 'FastAPI', color: 'text-teal-400' },
  { icon: SiRedis, name: 'Redis', color: 'text-red-400' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: 'text-blue-300' },
];

const stats = [
  { value: 10000, suffix: '+', label: 'Concurrent Executions', prefix: '' },
  { value: 60, suffix: '%', label: 'Cost Reduction', prefix: '~' },
  { value: 200, suffix: 'ms', label: 'P99 Latency', prefix: '<' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', prefix: '' },
];

export default function HomePage() {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center section-padding overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 dot-pattern opacity-40" />

        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/50 rounded-full border border-dark-700/50 mb-6">
                  <span className="status-dot" />
                  <span className="text-sm text-dark-300">Available for opportunities</span>
                </div>

                {/* Name */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-tight mb-4">
                  Hi, I&apos;m{' '}
                  <span className="gradient-text text-glow">Saif</span>
                  <br />
                  <span className="gradient-text-cyan">Siddique</span>
                </h1>

                {/* Typing Animation */}
                <div className="text-xl md:text-2xl text-dark-300 font-light mb-6 h-8">
                  <TypeAnimation
                    sequence={[
                      'Cloud-Native Architect',
                      2000,
                      'DevOps Engineer',
                      2000,
                      'Full Stack Developer',
                      2000,
                      'Distributed Systems Engineer',
                      2000,
                      'AWS Solutions Builder',
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="gradient-text"
                  />
                </div>

                {/* Description */}
                <p className="text-dark-400 text-lg leading-relaxed mb-8 max-w-xl">
                  Co-Founder &amp; CTO / Software Engineering Intern at{' '}
                  <span className="text-primary-400 font-medium">Eduniketan Private Limited (TheEduCode)</span>,
                  architecting cloud-native platforms on AWS. Building fault-tolerant, horizontally scalable
                  distributed systems — from self-hosted BaaS and DevOps PaaS to real-time streaming, serving 10K+ concurrent users.
                </p>

                {/* Info Tags */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <div className="flex items-center gap-2 text-sm text-dark-400">
                    <HiLocationMarker className="text-primary-400" />
                    <span>Ballia, UP, India</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-400">
                    <HiAcademicCap className="text-accent-purple" />
                    <span>B.Tech CSE @ LPU (8.5 CGPA)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-400">
                    <HiBriefcase className="text-accent-emerald" />
                    <span>Since Oct 2025</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href="/projects" className="btn-primary">
                    <span className="flex items-center gap-2">
                      View My Work
                      <FaArrowRight size={14} />
                    </span>
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    Let&apos;s Connect
                  </Link>
                  <a
                    href="/images/Specialized%20CV%20sample%20(1).pdf"
                    download="Saif_Siddique_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <FaDownload size={14} />
                    Resume
                  </a>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-dark-500 uppercase tracking-wider">Find me on</span>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://github.com/Saifshaikh0786"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-dark-800/50 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50 transition-all duration-300 border border-dark-700/50"
                    >
                      <FaGithub size={18} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/saifshaikh0786/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-dark-800/50 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50 transition-all duration-300 border border-dark-700/50"
                    >
                      <FaLinkedin size={18} />
                    </a>
                    <a
                      href="mailto:saifsiddiqui9161412190@gmail.com"
                      className="p-2.5 bg-dark-800/50 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50 transition-all duration-300 border border-dark-700/50"
                    >
                      <FaEnvelope size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Profile Image + Widgets */}
            <div className="order-1 lg:order-2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                {/* Glow behind image */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-accent-purple/20 to-accent-pink/20 rounded-3xl blur-3xl" />

                {/* Profile Image */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-purple to-accent-pink rounded-3xl animate-spin-slow opacity-50 blur-sm" />
                  <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-dark-700/50">
                    <Image
                      src="/images/saif-profile.png"
                      alt="Saif Siddique"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-4 -right-4 chip !bg-dark-900/90 !border-primary-500/30 shadow-lg"
                  >
                    <FaAws className="text-amber-400" size={14} />
                    <span>AWS Certified</span>
                  </motion.div>

                  <motion.div
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute -bottom-4 -left-4 chip !bg-dark-900/90 !border-accent-emerald/30 shadow-lg"
                  >
                    <span className="status-dot" />
                    <span>Open to Work</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECH MARQUEE ===== */}
      <section className="py-8 border-y border-dark-800/50 overflow-hidden">
        <div className="flex animate-marquee">
          {[...techStack, ...techStack].map((tech, i) => (
            <div key={i} className="flex items-center gap-3 mx-8 shrink-0">
              <tech.icon className={`${tech.color}`} size={24} />
              <span className="text-dark-400 font-medium whitespace-nowrap">{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section ref={statsRef} className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="chip mb-4">📊 By the Numbers</span>
              <h2 className="section-title mt-4">Engineering at Scale</h2>
              <p className="section-subtitle mx-auto mt-4">
                Real metrics from production systems I&apos;ve architected and deployed
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card-hover p-6 md:p-8 text-center">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-display font-bold gradient-text mb-2">
                    {statsInView ? (
                      <>
                        {stat.prefix}
                        <CountUp
                          end={stat.value}
                          duration={2.5}
                          decimals={stat.value % 1 !== 0 ? 1 : 0}
                        />
                        {stat.suffix}
                      </>
                    ) : (
                      `${stat.prefix}0${stat.suffix}`
                    )}
                  </div>
                  <div className="text-dark-400 text-sm">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIVE WIDGETS DASHBOARD ===== */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="chip mb-4">⚡ Live Dashboard</span>
              <h2 className="section-title mt-4">Real-Time Insights</h2>
              <p className="section-subtitle mx-auto mt-4">
                Interactive widgets showcasing live system metrics, activity, and infrastructure status
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatedSection delay={0.1}>
              <LiveClock />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <ServerStatus />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <CodingStats />
            </AnimatedSection>
            <AnimatedSection delay={0.1} className="md:col-span-2">
              <TerminalWidget />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <CoffeeCounter />
            </AnimatedSection>
            <AnimatedSection delay={0.1} className="lg:col-span-2">
              <GitHubActivity />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <CloudInfra />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== WHAT I DO ===== */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="chip mb-4">🚀 What I Do</span>
              <h2 className="section-title mt-4">Core Competencies</h2>
              <p className="section-subtitle mx-auto mt-4">
                Specializing in building production-grade, cloud-native systems that scale
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '☁️',
                title: 'Cloud Architecture',
                desc: 'Designing multi-tenant, fault-tolerant architectures on AWS with Aurora, EKS, and Auto Scaling Groups — reducing SaaS costs by ~60%.',
                tags: ['AWS', 'EKS', 'Aurora', 'ASG'],
                gradient: 'from-amber-500/20 to-orange-500/20',
              },
              {
                icon: '⚙️',
                title: 'DevOps & CI/CD',
                desc: 'End-to-end pipelines with blue-green deployments, automated health validation, and zero-downtime releases across multi-AZ microservices.',
                tags: ['Docker', 'K8s', 'GitHub Actions', 'CodeDeploy'],
                gradient: 'from-cyan-500/20 to-blue-500/20',
              },
              {
                icon: '🔧',
                title: 'Backend Engineering',
                desc: 'Building horizontally scalable APIs with FastAPI, Node.js, and distributed job queues backed by Redis and PostgreSQL.',
                tags: ['FastAPI', 'Node.js', 'Redis', 'PostgreSQL'],
                gradient: 'from-emerald-500/20 to-teal-500/20',
              },
              {
                icon: '📡',
                title: 'Real-Time Streaming',
                desc: 'Deploying LiveKit SFU servers on EKS with WebRTC relay, Prometheus-driven HPA, and sub-300ms latency targets.',
                tags: ['WebRTC', 'LiveKit', 'Prometheus', 'HPA'],
                gradient: 'from-purple-500/20 to-pink-500/20',
              },
              {
                icon: '🤖',
                title: 'AI & Machine Learning',
                desc: 'Integrating AI models for real-time screen analysis, productivity assistants, and intelligent automation systems.',
                tags: ['TensorFlow', 'Scikit-learn', 'Hugging Face', 'Pandas'],
                gradient: 'from-pink-500/20 to-rose-500/20',
              },
              {
                icon: '🔐',
                title: 'System Design',
                desc: 'Designing distributed systems with connection pooling, read-replica failover, write-through caches, and lifecycle policies.',
                tags: ['System Design', 'Distributed Systems', 'REST APIs'],
                gradient: 'from-indigo-500/20 to-violet-500/20',
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card-hover p-6 h-full group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 bg-dark-800/50 text-dark-400 rounded-md border border-dark-700/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-accent-purple/10 to-accent-pink/10" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                  Let&apos;s Build Something{' '}
                  <span className="gradient-text">Amazing</span> Together
                </h2>
                <p className="text-dark-400 text-lg mb-8 max-w-2xl mx-auto">
                  I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact" className="btn-primary">
                    <span className="flex items-center gap-2">
                      Get In Touch
                      <FaArrowRight size={14} />
                    </span>
                  </Link>
                  <a
                    href="/images/Specialized%20CV%20sample%20(1).pdf"
                    download="Saif_Siddique_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <FaDownload size={14} />
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

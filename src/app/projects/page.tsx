'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaGithub, FaExternalLinkAlt, FaCheck, FaStar, FaCodeBranch } from 'react-icons/fa';
import { HiLightningBolt, HiEye } from 'react-icons/hi';

const categories = ['All', 'Cloud & DevOps', 'Full Stack', 'AI/ML'];

const projects = [
  {
    title: 'CloudForge — Self-Hosted DevOps PaaS',
    subtitle: 'Automated Git-to-EC2 Deploy Engine',
    category: 'Cloud & DevOps',
    period: 'Nov – Dec 2026',
    status: 'Production',
    description: 'A single-EC2 mini Render/Vercel platform provisioned with Terraform, configured idempotently via Ansible, running isolated user containers behind Nginx + sslip.io wildcard DNS with active Nagios Core monitoring and zero-downtime blue/green rollbacks.',
    image: '☁️',
    gradient: 'from-sky-500/20 via-indigo-500/20 to-purple-500/20',
    borderGradient: 'from-sky-500 to-purple-600',
    highlights: [
      'Auto-detects Dockerfile, Node.js, Python Flask, and Static sites',
      'Zero-downtime blue/green container swap with 30s health probe & auto-rollback',
      'Loopback-only container binding (127.0.0.1:20000+) behind Nginx reverse proxy',
      'Container hardening: --cap-drop ALL, no-new-privileges, memory/CPU/PID caps',
      'Infrastructure as Code via Terraform + idempotent Ansible roles',
      'Live active monitoring with Nagios Core & SSE real-time build logs',
    ],
    tech: ['Terraform', 'Ansible', 'Docker', 'Nginx', 'Nagios', 'GitHub Actions', 'AWS EC2', 'Node.js'],
    metrics: { deployTime: '<60s', recovery: '<3s', downtime: '0' },
    links: { github: 'https://github.com/Dynamicvertos/saif-portfolio' },
  },
  {
    title: 'Self-Hosted Multi-Tenant BaaS Platform',
    subtitle: 'Supabase Alternative on AWS',
    category: 'Cloud & DevOps',
    period: 'Oct 2025 – Present',
    status: 'Production',
    description: 'A self-hosted, multi-tenant Backend-as-a-Service platform on AWS that eliminates vendor lock-in and reduces SaaS costs by ~60%. Integrates Aurora (PostgreSQL) with connection pooling and read-replica failover, Backblaze B2 as S3-compatible object storage with lifecycle policies, and a custom admin control plane secured via reverse-proxied SSH tunneling.',
    image: '🏗️',
    gradient: 'from-amber-500/20 via-orange-500/20 to-red-500/20',
    borderGradient: 'from-amber-500 to-orange-600',
    highlights: [
      'Multi-tenant isolation with row-level security',
      'Aurora PostgreSQL with connection pooling & read replicas',
      'Backblaze B2 object storage with lifecycle management',
      'Custom admin control plane with SSH tunneling',
      'Eliminated vendor lock-in from managed BaaS services',
      '~60% reduction in infrastructure costs',
    ],
    tech: ['AWS Aurora', 'PostgreSQL', 'Backblaze B2', 'Node.js', 'SSH Tunneling', 'Reverse Proxy', 'PM2'],
    metrics: { users: '1000+', uptime: '99.97%', cost: '-60%' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
  {
    title: 'Scalable Code Execution Engine',
    subtitle: 'Judge0 CE at Production Scale',
    category: 'Cloud & DevOps',
    period: 'Oct 2025 – Present',
    status: 'Production',
    description: 'A horizontally scalable, fault-tolerant code execution engine containerizing Judge0 CE behind an ALB with health-check routing. Backed by Aurora for state persistence, Redis as a write-through cache and job queue, with EC2 Auto Scaling Groups sustaining 10K+ concurrent executions at P99 latency under 200ms.',
    image: '⚡',
    gradient: 'from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
    borderGradient: 'from-cyan-500 to-blue-600',
    highlights: [
      '10K+ concurrent code executions',
      'P99 latency under 200ms',
      'ALB with health-check routing for intelligent load distribution',
      'Redis write-through cache for sub-ms request routing',
      'Custom CloudWatch scaling policies',
      'Auto Scaling Groups for demand-based elasticity',
    ],
    tech: ['Judge0 CE', 'Docker', 'AWS ALB', 'Aurora', 'Redis', 'EC2 ASG', 'CloudWatch'],
    metrics: { concurrent: '10K+', latency: '<200ms', availability: '99.9%' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
  {
    title: 'Real-Time AI Screen Assistant',
    subtitle: 'Live Desktop Analysis with AI',
    category: 'AI/ML',
    period: 'Oct – Dec 2025',
    status: 'Completed',
    description: 'A real-time system allowing users to share their screen and receive instant AI-based responses, improving productivity and decision-making. Designed with smooth performance and minimal delay during live interactions, deployed using modern DevOps tools with automatic recovery and consistent user experience.',
    image: '🤖',
    gradient: 'from-purple-500/20 via-pink-500/20 to-rose-500/20',
    borderGradient: 'from-purple-500 to-pink-600',
    highlights: [
      'Real-time screen capture and AI analysis pipeline',
      'Instant AI-powered responses for productivity enhancement',
      'WebSocket-based live interaction with minimal latency',
      'Deployed with automatic failure recovery mechanisms',
      'Modern DevOps practices for stability',
      'Seamless user experience during live sessions',
    ],
    tech: ['Python', 'FastAPI', 'WebSocket', 'AI/ML', 'Docker', 'Gemini API', 'WebRTC'],
    metrics: { response: '<2s', accuracy: '95%+', sessions: '500+' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
  {
    title: 'Scalable Digital Payments Platform',
    subtitle: 'Paytm-Inspired FinTech System',
    category: 'Full Stack',
    period: 'Mar – Jun 2025',
    status: 'Completed',
    description: 'A full-stack digital payment platform enabling secure account management, money transfers, and transaction tracking with an intuitive interface. Implements strong security and authentication mechanisms following industry best practices, built to handle multiple users efficiently while maintaining performance under load.',
    image: '💳',
    gradient: 'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
    borderGradient: 'from-emerald-500 to-teal-600',
    highlights: [
      'Secure user authentication with JWT and bcrypt',
      'Real-time money transfer with transaction history',
      'ACID-compliant transaction processing',
      'Intuitive dashboard with account management',
      'Scalable architecture handling concurrent users',
      'Industry-standard security and data protection',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT', 'REST API', 'Tailwind CSS'],
    metrics: { transactions: '10K+', security: 'A+', uptime: '99.5%' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
  {
    title: 'EduLive — Real-Time Streaming Platform',
    subtitle: 'Cloud-Native on AWS EKS',
    category: 'Cloud & DevOps',
    period: 'Dec 2025 – Present',
    status: 'In Progress',
    description: 'A cloud-native real-time streaming platform on AWS EKS deploying LiveKit SFU servers with Kubernetes HPA driven by custom Prometheus metrics, EBS-backed PVCs for recording persistence, and multi-AZ pod anti-affinity for fault isolation — targeting sub-300ms WebRTC relay latency.',
    image: '📡',
    gradient: 'from-violet-500/20 via-purple-500/20 to-indigo-500/20',
    borderGradient: 'from-violet-500 to-purple-600',
    highlights: [
      'LiveKit SFU servers on AWS EKS for WebRTC media relay',
      'Kubernetes HPA with custom Prometheus metrics',
      'EBS-backed PVCs for recording persistence',
      'Multi-AZ pod anti-affinity for fault isolation',
      'Targeting sub-300ms WebRTC relay latency',
      'Automated self-healing with Kubernetes liveness probes',
    ],
    tech: ['AWS EKS', 'LiveKit', 'Kubernetes', 'Prometheus', 'EBS', 'WebRTC', 'Helm', 'Grafana'],
    metrics: { latency: '<300ms', capacity: '1000+', az: 'Multi-AZ' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
  {
    title: 'Zero-Downtime CI/CD Pipeline',
    subtitle: 'Blue-Green Deployment System',
    category: 'Cloud & DevOps',
    period: 'Nov 2025 – Present',
    status: 'Production',
    description: 'End-to-end CI/CD pipeline from GitHub to production with blue-green deployment strategy, automated health validation, and instant rollback-on-failure — reducing deployment cycles from ~45 minutes to under 3 minutes with zero-downtime releases across multi-AZ Node.js microservices.',
    image: '🚀',
    gradient: 'from-green-500/20 via-emerald-500/20 to-teal-500/20',
    borderGradient: 'from-green-500 to-emerald-600',
    highlights: [
      'GitHub → CodeDeploy → ASG → EC2 → PM2 pipeline',
      'Blue-green deployment for zero-downtime releases',
      'Automated health validation with rollback-on-failure',
      'Deployment time: 45min → under 3min',
      'Multi-AZ Node.js microservices deployment',
      'PM2 cluster mode for maximum CPU utilization',
    ],
    tech: ['GitHub Actions', 'AWS CodeDeploy', 'ASG', 'EC2', 'PM2', 'Node.js', 'CloudWatch'],
    metrics: { speed: '93% faster', downtime: '0', rollback: 'Auto' },
    links: { github: 'https://github.com/Saifshaikh0786' },
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-12">
            <span className="chip mb-4">🚀 Projects</span>
            <h1 className="section-title mt-4">
              Featured{' '}
              <span className="gradient-text">Projects</span>
            </h1>
            <p className="section-subtitle mx-auto mt-4">
              Production-grade systems built to scale — from cloud infrastructure to AI-powered applications
            </p>
          </div>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'bg-dark-800/30 text-dark-400 border border-dark-700/30 hover:text-white hover:border-dark-600/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filteredProjects.map((project, i) => (
              <AnimatedSection key={project.title} delay={i * 0.1}>
                <motion.div
                  onHoverStart={() => setHoveredProject(i)}
                  onHoverEnd={() => setHoveredProject(null)}
                  className="glass-card-hover p-6 md:p-8 h-full group relative overflow-hidden"
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-4xl">{project.image}</span>
                        <h3 className="text-xl font-display font-bold text-white mt-3">{project.title}</h3>
                        <p className="text-dark-400 text-sm mt-1">{project.subtitle}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          project.status === 'Production' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          project.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {project.status}
                        </span>
                        <span className="text-xs text-dark-500 font-mono">{project.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-dark-400 text-sm leading-relaxed mb-4">{project.description}</p>

                    {/* Key Highlights */}
                    <div className="space-y-1.5 mb-4">
                      {project.highlights.slice(0, 4).map((h, j) => (
                        <div key={j} className="flex items-start gap-2 text-xs text-dark-300">
                          <FaCheck className="text-accent-emerald mt-0.5 shrink-0" size={10} />
                          {h}
                        </div>
                      ))}
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="bg-dark-800/50 rounded-lg p-2 text-center">
                          <div className="text-sm font-bold font-mono text-primary-400">{value}</div>
                          <div className="text-[10px] text-dark-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 bg-dark-800/50 text-dark-400 rounded border border-dark-700/50">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-3 pt-4 border-t border-dark-700/50">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-dark-400 hover:text-primary-400 transition-colors"
                      >
                        <FaGithub size={16} />
                        View Source
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <AnimatedSection>
          <div className="mt-16 text-center">
            <div className="glass-card p-8 md:p-12 inline-block">
              <FaGithub className="mx-auto text-white mb-4" size={40} />
              <h3 className="text-xl font-display font-bold text-white mb-2">See More on GitHub</h3>
              <p className="text-dark-400 text-sm mb-6 max-w-md mx-auto">
                Explore all my repositories, open-source contributions, and experimental projects
              </p>
              <a
                href="https://github.com/Saifshaikh0786"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                <span className="flex items-center gap-2">
                  <FaGithub size={18} />
                  Visit GitHub Profile
                </span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

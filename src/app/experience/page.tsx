'use client';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaAws, FaDocker, FaGitAlt, FaServer, FaRocket, FaVideo, FaShieldAlt, FaNetworkWired, FaCheck } from 'react-icons/fa';
import { SiKubernetes, SiRedis, SiPostgresql, SiPrometheus } from 'react-icons/si';
import { HiLightningBolt, HiChip, HiCloud, HiCode } from 'react-icons/hi';

const experiences = [
  {
    role: 'Co-Founder & CTO | Software Engineering Intern',
    company: 'Eduniketan Private Limited (TheEduCode)',
    period: 'October 2025 — Present',
    location: 'Remote',
    type: 'Full-time Internship',
    description: 'Architecting and deploying cloud-native, production-grade platforms on AWS — from self-hosted BaaS infrastructure to horizontally scalable code execution engines and real-time streaming.',
    projects: [
      {
        title: 'Self-Hosted Multi-Tenant BaaS Platform',
        subtitle: 'Supabase Alternative on AWS',
        icon: FaServer,
        gradient: 'from-amber-500 to-orange-600',
        impact: '~60% SaaS cost reduction',
        description: 'Architected a self-hosted, multi-tenant Backend-as-a-Service platform eliminating vendor lock-in and reducing SaaS costs by ~60%.',
        bullets: [
          'Integrated Aurora (PostgreSQL) with connection pooling and read-replica failover for high availability',
          'Configured Backblaze B2 as S3-compatible object storage with lifecycle policies for cost-effective data management',
          'Built a custom admin control plane secured via reverse-proxied SSH tunneling for secure remote access',
          'Implemented multi-tenant isolation with row-level security and schema-per-tenant architecture',
        ],
        techStack: ['AWS Aurora', 'PostgreSQL', 'Backblaze B2', 'SSH Tunneling', 'Reverse Proxy', 'Node.js'],
      },
      {
        title: 'Horizontally Scalable Code Execution Engine',
        subtitle: 'Judge0 CE at Scale',
        icon: HiCode,
        gradient: 'from-cyan-500 to-blue-600',
        impact: '10K+ concurrent executions',
        description: 'Engineered a fault-tolerant code execution engine sustaining 10K+ concurrent executions at P99 latency under 200ms.',
        bullets: [
          'Containerized Judge0 CE behind an ALB with health-check routing for intelligent traffic distribution',
          'Used Aurora for state persistence ensuring durability of execution results and metadata',
          'Deployed Redis as a write-through cache and job queue for sub-millisecond request routing',
          'Configured EC2 Auto Scaling Groups with custom CloudWatch scaling policies for demand-based elasticity',
        ],
        techStack: ['Judge0 CE', 'AWS ALB', 'Aurora', 'Redis', 'EC2 ASG', 'CloudWatch', 'Docker'],
      },
      {
        title: 'End-to-End CI/CD Pipeline',
        subtitle: 'Zero-Downtime Blue-Green Deployments',
        icon: FaRocket,
        gradient: 'from-emerald-500 to-teal-600',
        impact: '45min → <3min deployments',
        description: 'Built an end-to-end CI/CD pipeline reducing deployment cycles from ~45 min to under 3 min with zero-downtime releases.',
        bullets: [
          'Designed GitHub → CodeDeploy → ASG → EC2 → PM2 cluster pipeline for automated deployments',
          'Implemented blue-green deployment strategy for zero-downtime production releases',
          'Added automated health validation and instant rollback-on-failure mechanisms',
          'Deployed across multi-AZ Node.js microservices for geographic redundancy and fault tolerance',
        ],
        techStack: ['GitHub Actions', 'CodeDeploy', 'ASG', 'EC2', 'PM2', 'Blue-Green', 'Node.js'],
      },
      {
        title: 'Real-Time Streaming Platform (EduLive)',
        subtitle: 'Cloud-Native on AWS EKS',
        icon: FaVideo,
        gradient: 'from-purple-500 to-pink-600',
        impact: 'Sub-300ms WebRTC latency',
        description: 'Spearheading a cloud-native real-time streaming platform with automated self-healing and fault isolation.',
        bullets: [
          'Deploying LiveKit SFU servers on AWS EKS for scalable WebRTC media relay',
          'Configured Kubernetes HPA driven by custom Prometheus metrics for intelligent auto-scaling',
          'Using EBS-backed PVCs for recording persistence ensuring durable storage of session recordings',
          'Implemented multi-AZ pod anti-affinity for fault isolation and geographic resilience',
        ],
        techStack: ['AWS EKS', 'LiveKit', 'Kubernetes', 'Prometheus', 'EBS', 'WebRTC', 'Helm'],
      },
    ],
  },
];

export default function ExperiencePage() {
  return (
    <>
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="chip mb-4">💼 Experience</span>
              <h1 className="section-title mt-4">
                Professional{' '}
                <span className="gradient-text">Experience</span>
              </h1>
              <p className="section-subtitle mx-auto mt-4">
                Building production-grade, cloud-native infrastructure at scale
              </p>
            </div>
          </AnimatedSection>

          {/* Experience Cards */}
          {experiences.map((exp, expIdx) => (
            <div key={expIdx} className="mb-16">
              {/* Company Header */}
              <AnimatedSection>
                <div className="glass-card p-6 md:p-8 mb-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-display font-bold text-white">{exp.role}</h2>
                      <p className="text-primary-400 font-medium mt-1">{exp.company}</p>
                      <p className="text-dark-400 text-sm mt-1">{exp.location} · {exp.type}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="chip !bg-accent-emerald/10 !text-accent-emerald !border-accent-emerald/20">
                        <span className="status-dot" />
                        Currently Active
                      </div>
                      <span className="text-dark-400 text-sm font-mono">{exp.period}</span>
                    </div>
                  </div>
                  <p className="text-dark-300 mt-4 leading-relaxed">{exp.description}</p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    {[
                      { label: 'Concurrent Executions', value: '10K+', icon: HiLightningBolt, color: 'text-amber-400' },
                      { label: 'Cost Reduction', value: '~60%', icon: HiCloud, color: 'text-cyan-400' },
                      { label: 'Deploy Time', value: '<3 min', icon: FaRocket, color: 'text-emerald-400' },
                      { label: 'P99 Latency', value: '<200ms', icon: HiChip, color: 'text-purple-400' },
                    ].map((metric) => (
                      <div key={metric.label} className="bg-dark-800/50 rounded-xl p-4 text-center">
                        <metric.icon className={`${metric.color} mx-auto mb-2`} size={20} />
                        <div className={`text-xl font-bold font-mono ${metric.color}`}>{metric.value}</div>
                        <div className="text-xs text-dark-500 mt-1">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Project Cards */}
              <div className="space-y-6">
                {exp.projects.map((project, i) => (
                  <AnimatedSection key={i} delay={i * 0.1}>
                    <div className="glass-card-hover p-6 md:p-8 group">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Project Header */}
                        <div className="lg:w-80 shrink-0">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                            <project.icon size={24} />
                          </div>
                          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                          <p className="text-dark-400 text-sm mt-1">{project.subtitle}</p>
                          <div className="mt-3">
                            <span className="chip text-xs">{project.impact}</span>
                          </div>
                        </div>

                        {/* Project Details */}
                        <div className="flex-1">
                          <p className="text-dark-300 text-sm leading-relaxed mb-4">{project.description}</p>
                          <ul className="space-y-2 mb-4">
                            {project.bullets.map((bullet, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-dark-400">
                                <FaCheck className="text-accent-emerald mt-1 shrink-0" size={12} />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-700/50">
                            {project.techStack.map((tech) => (
                              <span key={tech} className="text-xs px-2.5 py-1 bg-dark-800/50 text-dark-400 rounded-lg border border-dark-700/50">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          ))}

          {/* Architecture Diagram */}
          <AnimatedSection>
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-xl font-display font-bold text-white mb-6 text-center">Infrastructure Architecture Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { icon: FaAws, label: 'AWS Cloud', color: 'text-amber-400', bg: 'bg-amber-400/10' },
                  { icon: SiKubernetes, label: 'Kubernetes', color: 'text-blue-400', bg: 'bg-blue-400/10' },
                  { icon: FaDocker, label: 'Docker', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
                  { icon: SiRedis, label: 'Redis', color: 'text-red-400', bg: 'bg-red-400/10' },
                  { icon: SiPostgresql, label: 'Aurora PG', color: 'text-blue-300', bg: 'bg-blue-300/10' },
                  { icon: SiPrometheus, label: 'Prometheus', color: 'text-orange-400', bg: 'bg-orange-400/10' },
                  { icon: FaGitAlt, label: 'Git/CI-CD', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                  { icon: FaNetworkWired, label: 'ALB/CDN', color: 'text-purple-400', bg: 'bg-purple-400/10' },
                  { icon: FaShieldAlt, label: 'Security', color: 'text-pink-400', bg: 'bg-pink-400/10' },
                  { icon: FaServer, label: 'EC2/ASG', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
                  { icon: FaVideo, label: 'LiveKit/SFU', color: 'text-violet-400', bg: 'bg-violet-400/10' },
                  { icon: HiCloud, label: 'CDN/S3', color: 'text-teal-400', bg: 'bg-teal-400/10' },
                ].map((tech) => (
                  <motion.div
                    key={tech.label}
                    whileHover={{ y: -4, scale: 1.05 }}
                    className={`${tech.bg} rounded-xl p-4 text-center border border-dark-700/30 cursor-pointer transition-colors hover:border-primary-500/20`}
                  >
                    <tech.icon className={`${tech.color} mx-auto mb-2`} size={28} />
                    <div className="text-xs text-dark-300 font-medium">{tech.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

'use client';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaCertificate, FaAward, FaExternalLinkAlt, FaCalendar, FaCheckCircle, FaAws, FaCloud } from 'react-icons/fa';
import { HiAcademicCap, HiCloud, HiBadgeCheck } from 'react-icons/hi';

const certifications = [
  {
    title: 'Published Patent: AI-Powered Real-Time System Monitoring & Optimization Platform',
    issuer: 'Indian Patent Office',
    date: 'Published October 2025',
    icon: FaAward,
    gradient: 'from-purple-500 to-pink-600',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
    borderColor: 'border-purple-500/20',
    description: 'Published Indian Patent for an AI-driven real-time system monitoring and multi-objective optimization architecture designed for low-latency cloud workloads and intelligent telemetry decision support.',
    skills: ['Published Patent', 'Real-Time Monitoring', 'AI Optimization', 'Cloud Telemetry', 'Systems Design'],
    credentialId: 'App No: 202511089783',
    status: 'Published',
    badge: '📜',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Foundations Associate',
    issuer: 'Oracle',
    date: 'September 2025',
    icon: FaCloud,
    gradient: 'from-red-500 to-orange-600',
    bgGradient: 'from-red-500/10 to-orange-500/10',
    borderColor: 'border-red-500/20',
    description: 'Demonstrated foundational knowledge of Oracle Cloud Infrastructure services including compute, storage, networking, database, security, and governance. Covers OCI architecture, core services, and cloud deployment strategies.',
    skills: ['OCI Architecture', 'Core Services', 'Networking', 'Security', 'Database', 'Governance', 'IAM', 'Compute'],
    credentialId: 'OCI-F-2025',
    status: 'Active',
    badge: '🏆',
  },
  {
    title: 'Cloud Computing AWS',
    issuer: 'CipherSchool',
    date: 'July 2025',
    icon: FaAws,
    gradient: 'from-amber-500 to-yellow-600',
    bgGradient: 'from-amber-500/10 to-yellow-500/10',
    borderColor: 'border-amber-500/20',
    description: 'Comprehensive AWS cloud computing certification covering EC2, S3, RDS, VPC, IAM, Lambda, CloudFormation, and best practices for designing highly available, cost-efficient, and scalable cloud architectures.',
    skills: ['EC2', 'S3', 'RDS', 'VPC', 'IAM', 'Lambda', 'CloudFormation', 'Auto Scaling', 'ELB'],
    credentialId: 'CS-AWS-2025',
    status: 'Active',
    badge: '⭐',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'June 2025',
    icon: HiAcademicCap,
    gradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-500/10 to-indigo-500/10',
    borderColor: 'border-blue-500/20',
    description: 'NPTEL certification in Cloud Computing from IIT Kharagpur covering virtualization, cloud service models (IaaS, PaaS, SaaS), distributed computing, cloud security, containerization, and cloud-native application development.',
    skills: ['Virtualization', 'IaaS/PaaS/SaaS', 'Cloud Security', 'Distributed Computing', 'Containerization', 'Cloud-Native'],
    credentialId: 'NPTEL-CC-2025',
    status: 'Active',
    badge: '🎓',
  },
];

const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Lovely Professional University',
    location: 'Jalandhar, Punjab',
    period: 'August 2023 — Present',
    grade: 'CGPA: 8.5',
    status: 'Ongoing',
    icon: '🎓',
    gradient: 'from-primary-500/10 to-accent-purple/10',
    highlights: [
      'Core CS fundamentals: Data Structures, Algorithms, OS, DBMS, Computer Networks',
      'Electives: Cloud Computing, Distributed Systems, Machine Learning',
      'Active in coding clubs and hackathons',
      'Maintained consistent academic excellence with 8.5 CGPA',
    ],
  },
  {
    degree: '12th (Senior Secondary)',
    field: 'Science Stream (PCM)',
    institution: 'Gyan Peethika School',
    location: 'Ballia, Uttar Pradesh',
    period: 'April 2020 — March 2022',
    grade: 'Percentage: 89.00%',
    status: 'Completed',
    icon: '📚',
    gradient: 'from-emerald-500/10 to-teal-500/10',
    highlights: [
      'Scored 89% in Science stream with Mathematics',
      'Strong foundation in Physics, Chemistry, and Mathematics',
      'Active participation in science exhibitions and olympiads',
    ],
  },
];

export default function CertificationsPage() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="chip mb-4">🏆 Certifications & Education</span>
            <h1 className="section-title mt-4">
              Credentials &{' '}
              <span className="gradient-text">Qualifications</span>
            </h1>
            <p className="section-subtitle mx-auto mt-4">
              Professional certifications and academic achievements demonstrating expertise in cloud computing and engineering
            </p>
          </div>
        </AnimatedSection>

        {/* Certifications */}
        <div className="mb-20">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-amber-400/10 rounded-xl flex items-center justify-center">
                <FaCertificate className="text-amber-400" size={20} />
              </div>
              <h2 className="text-2xl font-display font-bold text-white">Professional Certifications</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-card group h-full relative overflow-hidden"
                >
                  {/* Top gradient bar */}
                  <div className={`h-1 bg-gradient-to-r ${cert.gradient}`} />
                  
                  <div className="p-6">
                    {/* Badge & Status */}
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{cert.badge}</span>
                      <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                        <FaCheckCircle size={10} />
                        {cert.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-display font-bold text-white mb-2 leading-tight">
                      {cert.title}
                    </h3>

                    {/* Issuer & Date */}
                    <div className="flex items-center gap-2 mb-4">
                      <cert.icon className="text-dark-400" size={16} />
                      <span className="text-sm text-primary-400 font-medium">{cert.issuer}</span>
                      <span className="text-dark-600">•</span>
                      <span className="text-xs text-dark-500 flex items-center gap-1">
                        <FaCalendar size={10} />
                        {cert.date}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-dark-400 text-sm leading-relaxed mb-4">
                      {cert.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {cert.skills.map((skill) => (
                        <span key={skill} className="text-[10px] px-2 py-0.5 bg-dark-800/50 text-dark-400 rounded border border-dark-700/50">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Credential ID */}
                    <div className="pt-4 border-t border-dark-700/50">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-dark-500 font-mono">ID: {cert.credentialId}</span>
                        <HiBadgeCheck className="text-primary-400" size={20} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary-400/10 rounded-xl flex items-center justify-center">
                <HiAcademicCap className="text-primary-400" size={20} />
              </div>
              <h2 className="text-2xl font-display font-bold text-white">Education</h2>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {education.map((edu, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="glass-card-hover p-6 md:p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Icon */}
                    <div className="shrink-0">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center text-3xl`}>
                        {edu.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl font-display font-bold text-white">{edu.degree}</h3>
                          <p className="text-primary-400 font-medium">{edu.field}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            edu.status === 'Ongoing'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {edu.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400 mb-4">
                        <span>{edu.institution}</span>
                        <span className="text-dark-600">•</span>
                        <span>{edu.location}</span>
                        <span className="text-dark-600">•</span>
                        <span className="font-mono text-dark-500">{edu.period}</span>
                      </div>

                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500/10 to-accent-purple/10 rounded-xl border border-primary-500/20 mb-4">
                        <FaAward className="text-primary-400" size={14} />
                        <span className="text-white font-semibold">{edu.grade}</span>
                      </div>

                      <ul className="space-y-2 mt-2">
                        {edu.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-dark-400">
                            <FaCheckCircle className="text-accent-emerald mt-0.5 shrink-0" size={12} />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Stats Banner */}
        <AnimatedSection>
          <div className="glass-card p-8 mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: '3', label: 'Cloud Certifications', emoji: '🏆' },
                { value: '8.5', label: 'CGPA', emoji: '📊' },
                { value: '89%', label: '12th Score', emoji: '📈' },
                { value: '3+', label: 'Cloud Platforms', emoji: '☁️' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl mb-2">{stat.emoji}</div>
                  <div className="text-2xl font-display font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-dark-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

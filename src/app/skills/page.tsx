'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaPython, FaJava, FaAws, FaDocker, FaGitAlt, FaNodeJs, FaLinux, FaDatabase } from 'react-icons/fa';
import { SiCplusplus, SiFastapi, SiFlask, SiKubernetes, SiRedis, SiPostgresql, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy, SiGithubactions, SiPrometheus } from 'react-icons/si';
import { HiLightningBolt, HiChip, HiCloud, HiCode, HiDatabase, HiServer } from 'react-icons/hi';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: HiCode,
    color: 'from-blue-500 to-cyan-500',
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    skills: [
      { name: 'Python', icon: FaPython, level: 92, color: 'text-yellow-400' },
      { name: 'C++', icon: SiCplusplus, level: 85, color: 'text-blue-400' },
      { name: 'Java', icon: FaJava, level: 80, color: 'text-red-400' },
      { name: 'JavaScript', icon: HiCode, level: 88, color: 'text-yellow-300' },
      { name: 'TypeScript', icon: HiCode, level: 82, color: 'text-blue-400' },
    ],
  },
  {
    title: 'Backend & Systems',
    icon: HiServer,
    color: 'from-emerald-500 to-teal-500',
    iconColor: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
    skills: [
      { name: 'FastAPI', icon: SiFastapi, level: 90, color: 'text-teal-400' },
      { name: 'Flask', icon: SiFlask, level: 85, color: 'text-gray-300' },
      { name: 'Node.js', icon: FaNodeJs, level: 88, color: 'text-green-400' },
      { name: 'REST APIs', icon: HiLightningBolt, level: 92, color: 'text-purple-400' },
      { name: 'System Design', icon: HiChip, level: 87, color: 'text-pink-400' },
      { name: 'Distributed Systems', icon: HiServer, level: 85, color: 'text-indigo-400' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: HiCloud,
    color: 'from-amber-500 to-orange-500',
    iconColor: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
    skills: [
      { name: 'AWS (EC2, S3, RDS, EKS, ASG, ALB, CodeDeploy)', icon: FaAws, level: 93, color: 'text-amber-400' },
      { name: 'Docker', icon: FaDocker, level: 90, color: 'text-cyan-400' },
      { name: 'Kubernetes', icon: SiKubernetes, level: 85, color: 'text-blue-400' },
      { name: 'GitHub Actions', icon: SiGithubactions, level: 88, color: 'text-gray-300' },
      { name: 'CI/CD Pipelines', icon: FaGitAlt, level: 90, color: 'text-orange-400' },
      { name: 'Linux/Bash', icon: FaLinux, level: 87, color: 'text-yellow-500' },
      { name: 'Nginx', icon: HiServer, level: 82, color: 'text-green-500' },
      { name: 'Helm Charts', icon: HiCloud, level: 78, color: 'text-blue-300' },
    ],
  },
  {
    title: 'Data & ML',
    icon: HiChip,
    color: 'from-purple-500 to-pink-500',
    iconColor: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    skills: [
      { name: 'TensorFlow', icon: SiTensorflow, level: 80, color: 'text-orange-400' },
      { name: 'Scikit-learn', icon: SiScikitlearn, level: 82, color: 'text-blue-400' },
      { name: 'Pandas', icon: SiPandas, level: 88, color: 'text-blue-300' },
      { name: 'NumPy', icon: SiNumpy, level: 87, color: 'text-cyan-300' },
      { name: 'Hugging Face', icon: HiChip, level: 75, color: 'text-yellow-400' },
    ],
  },
  {
    title: 'Streaming & Infrastructure',
    icon: HiLightningBolt,
    color: 'from-red-500 to-rose-500',
    iconColor: 'text-red-400',
    bgColor: 'bg-red-400/10',
    skills: [
      { name: 'LiveKit / WebRTC', icon: HiLightningBolt, level: 83, color: 'text-violet-400' },
      { name: 'Redis', icon: SiRedis, level: 88, color: 'text-red-400' },
      { name: 'Aurora (PostgreSQL)', icon: SiPostgresql, level: 87, color: 'text-blue-300' },
      { name: 'PM2 Cluster', icon: HiServer, level: 85, color: 'text-purple-400' },
      { name: 'Prometheus', icon: SiPrometheus, level: 80, color: 'text-orange-400' },
      { name: 'CDN Architecture', icon: HiCloud, level: 82, color: 'text-cyan-400' },
    ],
  },
  {
    title: 'Databases',
    icon: HiDatabase,
    color: 'from-indigo-500 to-violet-500',
    iconColor: 'text-indigo-400',
    bgColor: 'bg-indigo-400/10',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, level: 90, color: 'text-blue-300' },
      { name: 'MongoDB', icon: FaDatabase, level: 85, color: 'text-green-400' },
      { name: 'Redis', icon: SiRedis, level: 88, color: 'text-red-400' },
      { name: 'Aurora', icon: FaAws, level: 87, color: 'text-amber-400' },
    ],
  },
];

const tools = [
  { name: 'VS Code', emoji: '💻' },
  { name: 'Git', emoji: '🔀' },
  { name: 'Postman', emoji: '📮' },
  { name: 'Figma', emoji: '🎨' },
  { name: 'Jira', emoji: '📋' },
  { name: 'Slack', emoji: '💬' },
  { name: 'AWS Console', emoji: '☁️' },
  { name: 'Terminal', emoji: '🖥️' },
  { name: 'Docker Desktop', emoji: '🐳' },
  { name: 'Lens (K8s)', emoji: '🔭' },
  { name: 'Grafana', emoji: '📊' },
  { name: 'pgAdmin', emoji: '🗄️' },
];

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="chip mb-4">🛠️ Skills & Technologies</span>
            <h1 className="section-title mt-4">
              Technical{' '}
              <span className="gradient-text">Arsenal</span>
            </h1>
            <p className="section-subtitle mx-auto mt-4">
              A comprehensive toolkit spanning cloud architecture, backend engineering, DevOps, and machine learning
            </p>
          </div>
        </AnimatedSection>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((category, catIdx) => (
            <AnimatedSection key={category.title} delay={catIdx * 0.1}>
              <div className="glass-card-hover p-6 h-full">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 ${category.bgColor} rounded-xl flex items-center justify-center`}>
                    <category.icon className={category.iconColor} size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white">{category.title}</h3>
                    <p className="text-xs text-dark-500">{category.skills.length} technologies</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIdx * 0.05 }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <skill.icon className={skill.color} size={16} />
                          <span className="text-sm text-dark-200 font-medium">{skill.name}</span>
                        </div>
                        <span className="text-xs text-dark-500 font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIdx * 0.05, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* AWS Services Deep Dive */}
        <AnimatedSection>
          <div className="glass-card p-6 md:p-8 mb-16">
            <h3 className="text-xl font-display font-bold text-white mb-6 text-center">
              AWS Services <span className="gradient-text">Expertise</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { name: 'EC2', desc: 'Compute', color: 'bg-orange-400/10 text-orange-400 border-orange-400/20' },
                { name: 'S3', desc: 'Storage', color: 'bg-green-400/10 text-green-400 border-green-400/20' },
                { name: 'RDS/Aurora', desc: 'Database', color: 'bg-blue-400/10 text-blue-400 border-blue-400/20' },
                { name: 'EKS', desc: 'Kubernetes', color: 'bg-purple-400/10 text-purple-400 border-purple-400/20' },
                { name: 'ALB', desc: 'Load Balancer', color: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20' },
                { name: 'ASG', desc: 'Auto Scaling', color: 'bg-pink-400/10 text-pink-400 border-pink-400/20' },
                { name: 'CodeDeploy', desc: 'Deployment', color: 'bg-amber-400/10 text-amber-400 border-amber-400/20' },
                { name: 'CloudWatch', desc: 'Monitoring', color: 'bg-indigo-400/10 text-indigo-400 border-indigo-400/20' },
                { name: 'IAM', desc: 'Security', color: 'bg-red-400/10 text-red-400 border-red-400/20' },
                { name: 'VPC', desc: 'Networking', color: 'bg-teal-400/10 text-teal-400 border-teal-400/20' },
                { name: 'Route 53', desc: 'DNS', color: 'bg-violet-400/10 text-violet-400 border-violet-400/20' },
                { name: 'EBS', desc: 'Block Storage', color: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' },
              ].map((service) => (
                <motion.div
                  key={service.name}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className={`rounded-xl p-3 text-center border ${service.color} cursor-pointer transition-all duration-300`}
                >
                  <div className="text-sm font-bold">{service.name}</div>
                  <div className="text-[10px] opacity-70 mt-0.5">{service.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Tools & Environment */}
        <AnimatedSection>
          <div className="text-center mb-8">
            <h3 className="text-xl font-display font-bold text-white">Tools & Environment</h3>
            <p className="text-dark-400 text-sm mt-2">The tools I use daily to build great software</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {tools.map((tool, i) => (
              <AnimatedSection key={tool.name} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="glass-card-hover p-4 text-center"
                >
                  <span className="text-2xl">{tool.emoji}</span>
                  <div className="text-xs text-dark-300 mt-2 font-medium">{tool.name}</div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Learning Path */}
        <AnimatedSection>
          <div className="glass-card p-6 md:p-8 mt-16">
            <h3 className="text-xl font-display font-bold text-white mb-6 text-center">
              Currently <span className="gradient-text-cyan">Learning</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'Advanced Kubernetes', desc: 'Service mesh, Istio, and GitOps with ArgoCD', progress: 65, color: 'from-blue-500 to-cyan-500' },
                { title: 'Terraform & IaC', desc: 'Infrastructure as Code for multi-cloud deployments', progress: 45, color: 'from-purple-500 to-violet-500' },
                { title: 'Advanced System Design', desc: 'Distributed consensus, CRDT, and event sourcing', progress: 70, color: 'from-emerald-500 to-teal-500' },
              ].map((item, i) => (
                <div key={item.title} className="bg-dark-800/30 rounded-xl p-5 border border-dark-700/30">
                  <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                  <p className="text-dark-500 text-xs mb-3">{item.desc}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                    </div>
                    <span className="text-xs text-dark-400 font-mono">{item.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

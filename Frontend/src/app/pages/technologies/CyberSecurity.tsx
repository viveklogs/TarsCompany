import { motion } from "motion/react";
import { Shield, Lock, Eye, AlertOctagon, FileCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function CyberSecurity() {
  const services = [
    {
      icon: Shield,
      title: "Security Assessment",
      description: "Comprehensive security audits and vulnerability assessments to identify and mitigate risks.",
      features: ["Penetration Testing", "Vulnerability Scanning", "Risk Assessment", "Security Audits"]
    },
    {
      icon: Lock,
      title: "Identity & Access Management",
      description: "Robust IAM solutions ensuring secure access control across your enterprise.",
      features: ["Single Sign-On", "Multi-Factor Authentication", "Privileged Access", "Identity Governance"]
    },
    {
      icon: Eye,
      title: "Threat Detection & Response",
      description: "24/7 monitoring and incident response to protect against evolving cyber threats.",
      features: ["SIEM", "SOC Services", "Incident Response", "Threat Intelligence"]
    },
  ];

  const stats = [
    { value: "99.9%", label: "Threat Detection Rate" },
    { value: "<15 min", label: "Incident Response Time" },
    { value: "24/7", label: "Security Monitoring" },
    { value: "Zero", label: "Data Breaches" },
  ];

  const threats = [
    { threat: "Ransomware", protection: "Multi-layered defense with endpoint protection and backup" },
    { threat: "Phishing", protection: "Email security with AI-powered threat detection" },
    { threat: "DDoS Attacks", protection: "Advanced mitigation with traffic analysis" },
    { threat: "Insider Threats", protection: "User behavior analytics and access controls" },
  ];

  const compliance = [
    { name: "ISO 27001", desc: "Information Security" },
    { name: "SOC 2", desc: "Service Organization Control" },
    { name: "GDPR", desc: "Data Protection" },
    { name: "HIPAA", desc: "Healthcare Security" },
    { name: "PCI DSS", desc: "Payment Card Security" },
    { name: "NIST", desc: "Cybersecurity Framework" },
  ];

  const whyChoose = [
    { title: "Expert Team", desc: "Certified security professionals with 20+ years experience" },
    { title: "Proven Track Record", desc: "Protecting 500+ enterprises globally" },
    { title: "Advanced Technology", desc: "AI-powered security tools and automation" },
    { title: "24/7 Support", desc: "Round-the-clock monitoring and incident response" },
  ];

  const socMetrics = [
    { metric: "Threats Blocked Daily", value: "10,000+" },
    { metric: "Mean Time to Detect", value: "3 minutes" },
    { metric: "Mean Time to Respond", value: "15 minutes" },
    { metric: "False Positive Rate", value: "<0.1%" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        {/* Animated Background Particles - Replicated from InfrastructureOps */}
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#099ef4]/30 rounded-full"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{
                y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)],
                x: [null, Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#099ef4]/10 border border-[#099ef4]/30 rounded-full mb-6">
              <Shield className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Enterprise Cybersecurity</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Cyber Security</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Protect your enterprise with comprehensive cybersecurity services including threat detection, incident response, and compliance management.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our security experts provide 24/7 monitoring, advanced threat protection, and rapid incident response to safeguard your critical assets.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0-30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Request Security Assessment</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50/50 to-gray-50/50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-[#099ef4] mb-2">{stat.value}</div>
                <div className="text-gray-600 font-semibold uppercase tracking-wider text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4 font-display">
              Comprehensive Security Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end protection for your digital assets
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-lg transition-all duration-300"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 font-medium">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Threat Protection */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4 font-display">Advanced Threat Protection</h2>
            <p className="text-xl text-gray-600 font-medium">Defend against the most sophisticated cyber threats</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {threats.map((item, index) => (
              <motion.div
                key={item.threat}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="p-6 bg-white border border-[#099ef4]/20 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#099ef4]/10 to-[#0a0335]/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-[#099ef4]/20">
                    <AlertOctagon className="w-6 h-6 text-[#099ef4]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#010c36] mb-2">{item.threat}</h3>
                    <p className="text-gray-600 text-sm font-medium">{item.protection}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Standards */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4 font-display">Compliance & Standards</h2>
            <p className="text-xl text-gray-600 font-medium">Meeting global security and regulatory requirements</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {compliance.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white border border-[#099ef4]/10 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <FileCheck className="w-8 h-8 text-[#099ef4] mx-auto mb-3" />
                <div className="text-[#010c36] font-bold mb-1">{item.name}</div>
                <div className="text-gray-600 text-xs font-bold uppercase tracking-tighter">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOC Metrics Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-[#010c36] mb-6 font-display">
                Why Choose TARS for Cybersecurity?
              </h2>
              <p className="text-lg text-gray-600 mb-8 font-medium">
                Our comprehensive approach combines cutting-edge technology with expert human intelligence to provide unmatched protection.
              </p>

              <div className="space-y-4">
                {whyChoose.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-white border border-[#099ef4]/20 rounded-lg hover:border-[#099ef4]/40 transition-all"
                  >
                    <h3 className="text-[#010c36] font-bold mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm font-medium">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#099ef4]/10 to-[#0a0335]/10 rounded-3xl blur-2xl" />
              <div className="relative p-8 bg-white border border-[#099ef4]/30 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-[#010c36] mb-6 font-display">Security Operations Center</h3>
                <div className="space-y-4">
                  {socMetrics.map((item) => (
                    <div key={item.metric} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-gray-600 font-medium">{item.metric}</span>
                      <span className="text-[#099ef4] font-bold text-lg">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Shield className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6 font-display">
              Secure Your Enterprise Today
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Let's discuss how we can strengthen your security posture.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Schedule Security Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
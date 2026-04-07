import { motion } from "motion/react";
import { Code, Cloud, Database, Shield, Cpu, Zap, CheckCircle2, ArrowRight, Smartphone, Globe } from "lucide-react";
import { Link } from "react-router";

export default function Technology() {
  const capabilities = [
    {
      icon: Code,
      title: "Software Engineering",
      description: "Full-stack development, microservices architecture, and modern application development services.",
      technologies: ["React", "Node.js", "Python", "Java", ".NET", "Go"]
    },
    {
      icon: Cloud,
      title: "Cloud Engineering",
      description: "Cloud-native development, infrastructure as code, and multi-cloud architecture expertise.",
      technologies: ["AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform"]
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Big data platforms, data pipelines, and modern data warehouse solutions.",
      technologies: ["Spark", "Kafka", "Snowflake", "Databricks", "Airflow", "dbt"]
    },
    {
      icon: Shield,
      title: "Security Engineering",
      description: "Application security, infrastructure hardening, and DevSecOps implementation.",
      technologies: ["SAST", "DAST", "WAF", "SIEM", "IAM", "Zero Trust"]
    },
    {
      icon: Smartphone,
      title: "Mobile Engineering",
      description: "Native and cross-platform mobile app development for iOS and Android.",
      technologies: ["Swift", "Kotlin", "React Native", "Flutter", "iOS", "Android"]
    },
    {
      icon: Zap,
      title: "DevOps Engineering",
      description: "CI/CD pipelines, automation, infrastructure management, and SRE practices.",
      technologies: ["Jenkins", "GitLab", "ArgoCD", "Prometheus", "Grafana", "ELK"]
    }
  ];

  const stats = [
    { value: "2,000+", label: "Engineers" },
    { value: "500+", label: "Projects Delivered" },
    { value: "50+", label: "Technologies" },
    { value: "95%", label: "Client Satisfaction" }
  ];

  const expertise = [
    "Microservices & API Development",
    "Cloud-Native Architecture",
    "Containerization & Orchestration",
    "CI/CD & Automation",
    "Infrastructure as Code",
    "Site Reliability Engineering",
    "Security & Compliance",
    "Performance Optimization",
    "Technical Architecture Design",
    "Legacy System Modernization",
    "Quality Assurance & Testing",
    "Technical Documentation"
  ];

  return (
    <div className="min-h-screen bg-white text-[#010c36]">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        {/* Animated Background Particles */}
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
              <Cpu className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Business Divisions</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Technology</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Division
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Build the future with our world-class engineering team. From cloud-native applications to data platforms, our technology experts deliver high-performance systems that drive business innovation.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              With expertise across 50+ technologies, we help organizations modernize legacy systems, build new digital products, and establish robust technology foundations.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Build with Us</span>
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
                <div className="text-gray-600 font-semibold uppercase tracking-wider text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Engineering Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Comprehensive technology services across the entire modern stack
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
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
                  <capability.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{capability.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 font-medium">{capability.description}</p>
                <div className="flex flex-wrap gap-2">
                  {capability.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-50 text-[#099ef4] text-xs font-bold rounded-full border border-[#099ef4]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Areas of Expertise</h2>
            <p className="text-xl text-gray-600 font-medium">End-to-end technology solutions for the modern enterprise</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 10 }}
                className="flex items-center space-x-3 p-4 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                <span className="text-gray-700 font-bold">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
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
              <Globe className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Partner with our elite engineering team to bring your technological vision to life with precision and excellence.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Start Your Project
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
import { motion } from "motion/react";
import { Server, Activity, HardDrive, Cpu, Network, Database, Gauge, Zap, Clock, CheckCircle2, ArrowRight, Shield, BarChart } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export default function InfrastructureOps() {
  const services = [
    {
      icon: Server,
      title: "Server Management",
      description: "24/7 server monitoring, maintenance, and optimization for physical and virtual environments across on-premises and cloud infrastructures.",
      capabilities: ["Performance Monitoring", "Patch Management", "Configuration Management", "Capacity Planning"]
    },
    {
      icon: Network,
      title: "Network Operations",
      description: "End-to-end network management including design, implementation, monitoring, and troubleshooting of enterprise networks.",
      capabilities: ["Network Monitoring", "Traffic Analysis", "Load Balancing", "Network Security"]
    },
    {
      icon: Database,
      title: "Database Administration",
      description: "Expert database management services ensuring high availability, performance optimization, and data integrity across all major platforms.",
      capabilities: ["Performance Tuning", "Backup & Recovery", "High Availability", "Migration Services"]
    },
    {
      icon: HardDrive,
      title: "Storage Management",
      description: "Comprehensive storage solutions with SAN/NAS management, backup strategies, and disaster recovery planning.",
      capabilities: ["Storage Optimization", "Data Deduplication", "Tiered Storage", "DR Solutions"]
    },
    {
      icon: Activity,
      title: "Performance Monitoring",
      description: "Real-time infrastructure monitoring with predictive analytics to identify and resolve issues before they impact operations.",
      capabilities: ["APM Solutions", "Infrastructure Monitoring", "Log Management", "Alerting Systems"]
    },
    {
      icon: Shield,
      title: "Infrastructure Security",
      description: "Hardening infrastructure components, implementing security controls, and ensuring compliance with industry standards.",
      capabilities: ["Security Hardening", "Vulnerability Management", "Compliance Audits", "Access Control"]
    }
  ];

  const platforms = [
    { name: "VMware", category: "Virtualization" },
    { name: "Microsoft Hyper-V", category: "Virtualization" },
    { name: "AWS", category: "Cloud" },
    { name: "Azure", category: "Cloud" },
    { name: "Google Cloud", category: "Cloud" },
    { name: "Oracle", category: "Database" },
    { name: "SQL Server", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "Kubernetes", category: "Orchestration" },
    { name: "Docker", category: "Containers" },
    { name: "Ansible", category: "Automation" }
  ];

  const benefits = [
    { icon: Gauge, title: "99.99% Uptime", desc: "Industry-leading availability SLAs" },
    { icon: Zap, title: "40% Cost Reduction", desc: "Through optimization and automation" },
    { icon: Clock, title: "<15min Response", desc: "24/7 expert support team" },
    { icon: BarChart, title: "30% Performance Boost", desc: "With proactive optimization" }
  ];

  const serviceModel = [
    {
      title: "Proactive Monitoring",
      desc: "24/7 monitoring of all infrastructure components with predictive analytics to prevent issues before they occur",
      features: ["Real-time Dashboards", "Automated Alerting", "Trend Analysis", "Capacity Forecasting"]
    },
    {
      title: "Incident Management",
      desc: "Rapid response to infrastructure incidents with root cause analysis and permanent resolution",
      features: ["Incident Tracking", "Escalation Procedures", "Post-Incident Reviews", "Knowledge Base"]
    },
    {
      title: "Change Management",
      desc: "Controlled and documented changes to infrastructure with minimal risk and downtime",
      features: ["Change Advisory Board", "Testing Procedures", "Rollback Plans", "Change Calendar"]
    },
    {
      title: "Continuous Improvement",
      desc: "Regular optimization reviews and implementation of best practices to enhance infrastructure performance",
      features: ["Performance Reviews", "Cost Optimization", "Technology Upgrades", "Process Refinement"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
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
              <Server className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Managed IT Services</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Infrastructure</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Operations
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl">
              Comprehensive infrastructure management services that ensure your IT environment runs smoothly, securely, and efficiently. Our expert team provides 24/7 monitoring, proactive maintenance, and rapid incident response to keep your business always-on.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              From server management to network operations, database administration to storage optimization, we deliver end-to-end infrastructure operations that reduce costs, improve performance, and minimize downtime.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-semibold shadow-lg flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-gradient-to-r from-blue-50/50 to-gray-50/50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <benefit.icon className="w-12 h-12 text-[#099ef4] mx-auto mb-4" />
                </motion.div>
                <div className="text-3xl font-bold text-[#010c36] mb-2">{benefit.title}</div>
                <div className="text-gray-600">{benefit.desc}</div>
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
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Complete Infrastructure Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive services covering every aspect of your IT infrastructure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-white backdrop-blur-sm border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-lg transition-all duration-300"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.capabilities.map((capability) => (
                    <div key={capability} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600">{capability}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Model */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Our Service Delivery Model</h2>
            <p className="text-xl text-gray-600">Structured approach to infrastructure excellence</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceModel.map((model, index) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-[#010c36] mb-4">{model.title}</h3>
                <p className="text-gray-600 mb-6">{model.desc}</p>
                <div className="grid grid-cols-2 gap-3">
                  {model.features.map((feature) => (
                    <div key={feature} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Technology Expertise</h2>
            <p className="text-xl text-gray-600">We manage all major platforms and technologies</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white border border-[#099ef4]/20 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <Cpu className="w-8 h-8 text-[#099ef4] mx-auto mb-3" />
                <div className="text-[#010c36] font-semibold mb-1">{platform.name}</div>
                <div className="text-gray-600 text-xs">{platform.category}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-[#010c36] mb-6">
                Why Choose TARS for Infrastructure Operations?
              </h2>
              <div className="space-y-4">
                {[
                  "24/7 global support across all time zones",
                  "Average 15-minute incident response time",
                  "99.99% infrastructure uptime SLA",
                  "ITIL-certified processes and procedures",
                  "Advanced automation and AI-powered monitoring",
                  "Proactive capacity planning and optimization",
                  "Multi-vendor expertise across all major platforms",
                  "Comprehensive reporting and analytics dashboards",
                  "Seamless integration with existing tools and workflows",
                  "Dedicated service delivery manager for each client"
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center space-x-3 p-3 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/30 hover:shadow-md transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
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
              <div className="relative p-8 bg-white border border-[#099ef4]/30 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-[#010c36] mb-6">Service Metrics</h3>
                <div className="space-y-4">
                  {[
                    { metric: "Servers Managed", value: "50,000+" },
                    { metric: "Networks Monitored", value: "5,000+" },
                    { metric: "Databases Administered", value: "10,000+" },
                    { metric: "Monthly Incidents", value: "<0.1%" },
                    { metric: "Automation Rate", value: "85%" },
                    { metric: "Client Satisfaction", value: "4.8/5" }
                  ].map((item) => (
                    <div key={item.metric} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-gray-600">{item.metric}</span>
                      <span className="text-[#099ef4] font-semibold text-lg">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-gray-50">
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
              <Server className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Transform Your Infrastructure Operations
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let our experts take care of your infrastructure while you focus on your core business
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Request a Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

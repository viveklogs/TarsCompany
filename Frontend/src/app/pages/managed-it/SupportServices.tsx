import { motion } from "motion/react";
import { Headphones, Clock, MessageSquare, Award, CheckCircle2, ArrowRight, Phone, Mail, Globe } from "lucide-react";
import { Link } from "react-router";

export default function SupportServices() {
  const supportTiers = [
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock assistance from our global support team across all time zones.",
      features: ["24x7 Availability", "Multi-channel Support", "Emergency Response", "Global Coverage"]
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "Assigned technical account managers who understand your environment and business needs.",
      features: ["Named TAM", "Priority Handling", "Proactive Monitoring", "Regular Reviews"]
    },
    {
      icon: Award,
      title: "Premium Support",
      description: "Highest level of support with guaranteed response times and direct access to senior engineers.",
      features: ["< 15min Response", "Senior Engineer Access", "Custom SLAs", "Strategic Planning"]
    }
  ];

  const services = [
    "Incident Management & Resolution",
    "Problem Management",
    "Service Request Fulfillment",
    "Change Management",
    "Knowledge Base Management",
    "Asset Management",
    "Performance Monitoring",
    "Proactive Maintenance",
    "Root Cause Analysis",
    "Capacity Planning",
    "Disaster Recovery Support",
    "Documentation & Reporting"
  ];

  const channels = [
    { icon: Phone, name: "Phone Support", desc: "+1-555-SUPPORT" },
    { icon: Mail, name: "Email Support", desc: "support@tars.com" },
    { icon: MessageSquare, name: "Live Chat", desc: "24/7 instant chat" },
    { icon: Globe, name: "Self-Service Portal", desc: "Online ticketing" }
  ];

  const metrics = [
    { value: "<15min", label: "Average Response Time" },
    { value: "95%", label: "First Call Resolution" },
    { value: "4.8/5", label: "Customer Satisfaction" },
    { value: "99.5%", label: "SLA Achievement" }
  ];

  const slaLevels = [
    {
      priority: "Critical (P1)",
      response: "15 minutes",
      resolution: "4 hours",
      description: "Complete service outage or critical business impact"
    },
    {
      priority: "High (P2)",
      response: "30 minutes",
      resolution: "8 hours",
      description: "Significant service degradation affecting multiple users"
    },
    {
      priority: "Medium (P3)",
      response: "2 hours",
      resolution: "24 hours",
      description: "Moderate impact with workaround available"
    },
    {
      priority: "Low (P4)",
      response: "4 hours",
      resolution: "48 hours",
      description: "Minor issues or general inquiries"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        {/* Animated Background Particles - Matched to InfrastructureOps */}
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
              <Headphones className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Managed IT Services</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Support</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl">
              Enterprise-grade support services that keep your IT operations running smoothly. Our experienced support team provides rapid response, expert resolution, and proactive assistance to ensure your business never misses a beat.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              From 24/7 helpdesk services to dedicated technical account management, we offer flexible support models tailored to your organization's needs with industry-leading SLAs.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-semibold shadow-lg flex items-center space-x-2"
              >
                <span>Get Support</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50/50 to-gray-50/50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-[#099ef4] mb-2">{metric.value}</div>
                <div className="text-gray-600 font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Tiers */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Support Service Tiers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the level of support that matches your business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportTiers.map((tier, index) => (
              <motion.div
                key={tier.title}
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
                  <tier.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{tier.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{tier.description}</p>
                <div className="space-y-2">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Multi-Channel Support</h2>
            <p className="text-xl text-gray-600">Reach us through your preferred communication channel</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mx-auto mb-6">
                  <channel.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#010c36] mb-2">{channel.name}</h3>
                <p className="text-gray-600">{channel.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA Levels */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Service Level Agreements</h2>
            <p className="text-xl text-gray-600">Guaranteed response and resolution times</p>
          </motion.div>

          <div className="space-y-6">
            {slaLevels.map((sla, index) => (
              <motion.div
                key={sla.priority}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white border border-[#099ef4]/20 rounded-xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                  <div>
                    <h3 className="text-xl font-bold text-[#010c36] mb-1">{sla.priority}</h3>
                    <p className="text-sm text-gray-600">{sla.description}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#099ef4] mb-1">{sla.response}</div>
                    <div className="text-sm text-gray-600 font-medium">Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#0a0335] mb-1">{sla.resolution}</div>
                    <div className="text-sm text-gray-600 font-medium">Resolution</div>
                  </div>
                  <div className="text-center">
                    <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">What We Support</h2>
            <p className="text-xl text-gray-600">Comprehensive support services for all your IT needs</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center space-x-3 p-4 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                <span className="text-gray-700 font-medium">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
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
              <Headphones className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Need Support Right Now?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our support team is standing by 24/7 to help you resolve any issues
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Contact Support Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
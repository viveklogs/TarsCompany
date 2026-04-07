import { motion } from "motion/react";
import { Settings, TrendingUp, Users, BarChart, Zap, Target, CheckCircle2, ArrowRight, Activity, Award } from "lucide-react";
import { Link } from "react-router";

export default function Operations() {
  const services = [
    {
      icon: Settings,
      title: "Process Optimization",
      description: "Streamline business processes and workflows to improve efficiency, reduce costs, and enhance quality.",
      benefits: ["30% Cost Reduction", "50% Faster Processes", "Quality Improvement", "Automation"]
    },
    {
      icon: TrendingUp,
      title: "Performance Management",
      description: "KPI tracking, performance dashboards, and continuous improvement frameworks for operational excellence.",
      benefits: ["Real-time Visibility", "Data-Driven Decisions", "Goal Tracking", "Predictive Analytics"]
    },
    {
      icon: Users,
      title: "Resource Management",
      description: "Optimize workforce planning, capacity management, and resource allocation for maximum productivity.",
      benefits: ["Capacity Planning", "Skill Matching", "Utilization Optimization", "Demand Forecasting"]
    },
    {
      icon: Zap,
      title: "Service Delivery",
      description: "End-to-end service delivery management with SLA monitoring, quality assurance, and customer satisfaction focus.",
      benefits: ["99.9% SLA Achievement", "Quality Assurance", "Customer Satisfaction", "Continuous Improvement"]
    },
    {
      icon: BarChart,
      title: "Analytics & Insights",
      description: "Advanced analytics and business intelligence to drive operational insights and strategic decisions.",
      benefits: ["Operational Analytics", "Predictive Models", "Custom Dashboards", "Trend Analysis"]
    },
    {
      icon: Target,
      title: "Operational Excellence",
      description: "Lean, Six Sigma, and Agile methodologies to achieve operational excellence and drive continuous improvement.",
      benefits: ["Lean Practices", "Six Sigma", "Agile Operations", "Best Practices"]
    }
  ];

  const stats = [
    { value: "40%", label: "Cost Reduction" },
    { value: "60%", label: "Efficiency Gain" },
    { value: "99.5%", label: "SLA Achievement" },
    { value: "4.8/5", label: "Client Rating" }
  ];

  const capabilities = [
    "Business Process Management (BPM)",
    "Lean & Six Sigma Implementation",
    "Workflow Automation",
    "Quality Management Systems",
    "Risk & Compliance Management",
    "Supply Chain Optimization",
    "Vendor Management",
    "Contract Management",
    "Financial Operations",
    "Reporting & Analytics",
    "Change Management",
    "Continuous Improvement"
  ];

  const approach = [
    { step: "Assess", desc: "Comprehensive analysis of current operations and identification of improvement opportunities" },
    { step: "Design", desc: "Development of optimized processes, workflows, and operational models" },
    { step: "Implement", desc: "Systematic rollout with change management and training programs" },
    { step: "Optimize", desc: "Continuous monitoring, measurement, and refinement for sustained excellence" }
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
              <Activity className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Business Divisions</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Operations</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Division
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Drive operational excellence with our comprehensive operations management services. Achieve sustainable improvements, cost efficiencies, and superior service delivery.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our experts combine Lean, Six Sigma, and Agile methodologies with advanced analytics to transform workflows and deliver measurable business value.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Optimize Operations</span>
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
              Operations Management Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Comprehensive solutions for operational excellence and strategic growth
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
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600 font-semibold">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Our Approach</h2>
            <p className="text-xl text-gray-600 font-medium">Systematic methodology for operational excellence</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approach.map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#010c36] mb-3">{phase.step}</h3>
                  <p className="text-gray-600 text-sm font-medium leading-relaxed">{phase.desc}</p>
                </div>
                {index < approach.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#099ef4] to-[#0a0335]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Core Capabilities</h2>
            <p className="text-xl text-gray-600 font-medium">Comprehensive operations expertise across industries</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 10 }}
                className="flex items-center space-x-3 p-4 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                <span className="text-gray-700 font-bold">{capability}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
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
              <Award className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Achieve Operational Excellence?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Let's transform your operations and drive measurable, sustained improvements for your organization.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Schedule Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
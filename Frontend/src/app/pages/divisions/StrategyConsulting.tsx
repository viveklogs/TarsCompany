import { motion } from "motion/react";
import { Target, TrendingUp, Users, BarChart, Lightbulb, Globe, CheckCircle2, ArrowRight, Briefcase, Award } from "lucide-react";
import { Link } from "react-router";

export default function StrategyConsulting() {
  const services = [
    {
      icon: Target,
      title: "Digital Strategy",
      description: "Comprehensive digital transformation roadmaps aligned with business objectives and market opportunities.",
      deliverables: ["Digital Maturity Assessment", "Transformation Roadmap", "Technology Architecture", "Change Management"]
    },
    {
      icon: TrendingUp,
      title: "Business Transformation",
      description: "End-to-end transformation services to modernize operations, enhance agility, and drive growth.",
      deliverables: ["Process Optimization", "Operating Model Design", "Performance Management", "Value Realization"]
    },
    {
      icon: BarChart,
      title: "IT Strategy & Planning",
      description: "Strategic IT planning and architecture design to align technology investments with business goals.",
      deliverables: ["IT Strategy", "Enterprise Architecture", "Technology Roadmap", "Vendor Selection"]
    },
    {
      icon: Lightbulb,
      title: "Innovation Consulting",
      description: "Innovation frameworks and methodologies to foster a culture of continuous improvement and innovation.",
      deliverables: ["Innovation Strategy", "Design Thinking", "POC Development", "Innovation Labs"]
    },
    {
      icon: Users,
      title: "Change Management",
      description: "Structured change management programs to ensure successful adoption and sustainable transformation.",
      deliverables: ["Stakeholder Engagement", "Training Programs", "Communication Plans", "Adoption Metrics"]
    },
    {
      icon: Globe,
      title: "Market Entry Strategy",
      description: "Strategic guidance for entering new markets, launching products, and scaling operations globally.",
      deliverables: ["Market Analysis", "Go-to-Market Strategy", "Competitive Analysis", "Partnership Strategy"]
    }
  ];

  const stats = [
    { value: "500+", label: "Strategy Projects" },
    { value: "$5B+", label: "Value Created" },
    { value: "95%", label: "Success Rate" },
    { value: "40+", label: "Industries" }
  ];

  const approach = [
    { phase: "Discover", desc: "Deep dive into business challenges, opportunities, and market dynamics" },
    { phase: "Design", desc: "Co-create strategic solutions with stakeholders and domain experts" },
    { phase: "Define", desc: "Develop detailed roadmaps, business cases, and implementation plans" },
    { phase: "Deliver", desc: "Execute transformation initiatives with agile delivery and continuous optimization" }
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
              <Briefcase className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Business Divisions</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Strategy &</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Consulting
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Transform your business with strategic consulting services that drive measurable results. Navigate complexity, seize opportunities, and achieve sustainable growth.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              From digital strategy to business process optimization, we partner with you to create and execute strategies that deliver lasting value.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Start Your Transformation</span>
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
              Strategic Consulting Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Comprehensive advisory services to drive your success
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
                  {service.deliverables.map((deliverable) => (
                    <div key={deliverable} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600 font-semibold">{deliverable}</span>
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
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Our Consulting Approach</h2>
            <p className="text-xl text-gray-600 font-medium">Proven methodology for strategic success</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approach.map((step, index) => (
              <motion.div
                key={step.phase}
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
                  <h3 className="text-xl font-bold text-[#010c36] mb-3">{step.phase}</h3>
                  <p className="text-gray-600 text-sm font-medium leading-relaxed">{step.desc}</p>
                </div>
                {index < approach.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#099ef4] to-[#0a0335]" />
                )}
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
              <Award className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Transform Your Strategy?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Partner with our expert consultants to create and execute winning strategies that drive long-term business value.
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
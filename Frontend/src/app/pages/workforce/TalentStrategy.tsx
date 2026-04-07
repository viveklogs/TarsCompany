import { motion } from "motion/react";
import { Users, Target, TrendingUp, Award, Globe, CheckCircle2, ArrowRight, Heart, Star } from "lucide-react";
import { Link } from "react-router";

export default function TalentStrategy() {
  const services = [
    {
      icon: Users,
      title: "Talent Acquisition",
      description: "Strategic recruitment solutions to attract and hire top talent that aligns with your organizational goals and culture.",
      capabilities: ["Executive Search", "Volume Recruitment", "Campus Hiring", "Contractor Staffing"]
    },
    {
      icon: Target,
      title: "Workforce Planning",
      description: "Data-driven workforce planning to ensure you have the right people with the right skills at the right time.",
      capabilities: ["Demand Forecasting", "Skill Gap Analysis", "Succession Planning", "Org Design"]
    },
    {
      icon: TrendingUp,
      title: "Talent Development",
      description: "Comprehensive programs to develop your workforce capabilities and build future-ready talent pipelines.",
      capabilities: ["Leadership Development", "Skill Enhancement", "Career Pathing", "Mentorship Programs"]
    },
    {
      icon: Award,
      title: "Performance Management",
      description: "Modern performance management frameworks that drive employee engagement and business outcomes.",
      capabilities: ["Goal Setting", "Continuous Feedback", "Performance Reviews", "Recognition Programs"]
    },
    {
      icon: Heart,
      title: "Employee Engagement",
      description: "Programs and initiatives to boost employee satisfaction, retention, and organizational commitment.",
      capabilities: ["Engagement Surveys", "Culture Building", "Wellness Programs", "Retention Strategies"]
    },
    {
      icon: Globe,
      title: "Global Mobility",
      description: "End-to-end global mobility services for international assignments and workforce relocation.",
      capabilities: ["Visa & Immigration", "Relocation Support", "Compliance Management", "Expatriate Services"]
    }
  ];

  const stats = [
    { value: "10,000+", label: "Placements Annually" },
    { value: "30 Days", label: "Average Time-to-Hire" },
    { value: "95%", label: "Retention Rate" },
    { value: "50+", label: "Countries Covered" }
  ];

  const benefits = [
    "Access to global talent pool of 100,000+ candidates",
    "AI-powered talent matching and assessment",
    "End-to-end recruitment process management",
    "Employer branding and candidate experience",
    "Diversity and inclusion initiatives",
    "Compliance and regulatory expertise",
    "Flexible engagement models (RPO, MSP, SOW)",
    "Real-time analytics and reporting dashboards"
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
              <Users className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Workforce Evolution</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Talent Strategy &</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Management
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Strategic talent solutions that help you build, develop, and retain a world-class workforce. Optimize your human capital from acquisition to retirement.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our data-driven approach combines global talent networks with advanced analytics to deliver measurable results across the entire employee lifecycle.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Build Your Talent Strategy</span>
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
              Comprehensive Talent Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              End-to-end services to optimize your global workforce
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
                  {service.capabilities.map((capability) => (
                    <div key={capability} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600 font-semibold">{capability}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Layout */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-[#010c36] mb-6">
                Why Choose TARS for Talent Management?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-3 p-4 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                    <span className="text-gray-700 font-bold">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#099ef4]/20 to-[#0a0335]/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-[#099ef4]/20">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Talent Strategy Session"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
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
              <Star className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Transform Your Talent Strategy?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Let's build a workforce that drives your business forward with innovation and excellence.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Get Started Today
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
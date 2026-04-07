import { motion } from "motion/react";
import { GraduationCap, BookOpen, Award, Users, Target, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router";

export default function LearningDevelopment() {
  const programs = [
    {
      icon: GraduationCap,
      title: "Technical Training",
      description: "Comprehensive technical skills development programs covering the latest technologies and platforms.",
      offerings: ["Cloud Certifications", "Programming Languages", "DevOps & Automation", "Cybersecurity"]
    },
    {
      icon: Award,
      title: "Leadership Development",
      description: "Executive and leadership programs designed to build strategic thinking and management capabilities.",
      offerings: ["Executive Coaching", "Management Training", "Strategic Leadership", "Change Management"]
    },
    {
      icon: BookOpen,
      title: "Soft Skills Training",
      description: "Essential professional skills training to enhance communication, collaboration, and productivity.",
      offerings: ["Communication Skills", "Team Collaboration", "Problem Solving", "Time Management"]
    },
    {
      icon: Target,
      title: "Compliance Training",
      description: "Mandatory compliance and regulatory training to ensure organizational adherence to standards.",
      offerings: ["Security Awareness", "Ethics Training", "Data Privacy", "Industry Regulations"]
    },
    {
      icon: Users,
      title: "Onboarding Programs",
      description: "Structured onboarding programs to accelerate new hire integration and productivity.",
      offerings: ["New Hire Orientation", "Role-Based Training", "Company Culture", "Tools & Systems"]
    },
    {
      icon: Zap,
      title: "Upskilling & Reskilling",
      description: "Programs to help employees adapt to changing technology and business requirements.",
      offerings: ["Career Transition", "Skill Upgrades", "Cross-Training", "Digital Transformation"]
    }
  ];

  const stats = [
    { value: "500+", label: "Training Programs" },
    { value: "100,000+", label: "Employees Trained" },
    { value: "4.7/5", label: "Program Rating" },
    { value: "85%", label: "Skill Application Rate" }
  ];

  const deliveryModes = [
    { name: "Instructor-Led Training", desc: "Live classroom and virtual sessions" },
    { name: "Self-Paced eLearning", desc: "On-demand courses and modules" },
    { name: "Blended Learning", desc: "Combination of multiple formats" },
    { name: "Hands-On Labs", desc: "Practical exercises and simulations" },
    { name: "Microlearning", desc: "Bite-sized learning modules" },
    { name: "Mentorship Programs", desc: "One-on-one guidance and coaching" }
  ];

  const benefits = [
    "30% improvement in employee performance",
    "25% increase in employee retention",
    "40% faster time to productivity for new hires",
    "50% reduction in skill gaps",
    "Customizable learning paths for each role",
    "Real-time progress tracking and analytics",
    "Industry-recognized certifications",
    "Access to global subject matter experts"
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
              <GraduationCap className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Workforce Evolution</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Learning &</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Development
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Empower your workforce with comprehensive learning programs that drive skills growth, career advancement, and organizational success.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our blended learning approach combines instructor-led training, eLearning, and mentorship to deliver measurable growth experiences.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Explore Programs</span>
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

      {/* Programs Grid */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Strategic Training Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Comprehensive learning solutions for every career stage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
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
                  <program.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 font-medium">{program.description}</p>
                <div className="space-y-2">
                  {program.offerings.map((offering) => (
                    <div key={offering} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600 font-semibold">{offering}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Modes */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Flexible Delivery Modes</h2>
            <p className="text-xl text-gray-600 font-medium">Global learning accessible through multiple formats</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliveryModes.map((mode, index) => (
              <motion.div
                key={mode.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white border border-[#099ef4]/10 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <h3 className="text-lg font-bold text-[#010c36] mb-2">{mode.name}</h3>
                <p className="text-gray-600 text-sm font-medium">{mode.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Layout */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#099ef4]/20 to-[#0a0335]/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-[#099ef4]/20">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Team training session"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-[#010c36] mb-6 font-display">
                Why Choose Our Learning Programs?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: 20 }}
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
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
              <BookOpen className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Invest in Your Workforce's Future
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Build a skilled, engaged, and future-ready workforce with our specialized learning programs.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Schedule a Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
import { motion } from "motion/react";
import { Briefcase, MapPin, ArrowRight, Users, Award, TrendingUp, Heart, Code, Globe } from "lucide-react";
import { Link } from "react-router";

export default function Careers() {
  const benefits = [
    {
      icon: Award,
      title: "Competitive Compensation",
      description: "Industry-leading salaries with performance bonuses and stock options",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Clear career paths with continuous learning and development opportunities",
    },
    {
      icon: Heart,
      title: "Work-Life Balance",
      description: "Flexible work arrangements, generous PTO, and wellness programs",
    },
    {
      icon: Globe,
      title: "Global Opportunities",
      description: "Work on international projects with teams across 50+ countries",
    },
    {
      icon: Users,
      title: "Inclusive Culture",
      description: "Diverse, collaborative environment where everyone's voice matters",
    },
    {
      icon: Code,
      title: "Latest Technology",
      description: "Work with cutting-edge tools and technologies on challenging projects",
    },
  ];

  const openings = [
    {
      category: "Cloud & Infrastructure",
      roles: [
        { title: "Senior Cloud Architect", location: "Hyderabad, India", type: "Full-time" },
        { title: "DevOps Engineer", location: "Bangalore, India", type: "Full-time" },
        { title: "Site Reliability Engineer", location: "Remote", type: "Full-time" },
        { title: "Cloud Security Specialist", location: "New York, USA", type: "Full-time" },
      ],
    },
    {
      category: "Data & AI",
      roles: [
        { title: "Machine Learning Engineer", location: "Hyderabad, India", type: "Full-time" },
        { title: "Data Scientist", location: "San Francisco, USA", type: "Full-time" },
        { title: "AI Research Scientist", location: "London, UK", type: "Full-time" },
        { title: "Data Engineer", location: "Singapore", type: "Full-time" },
      ],
    },
    {
      category: "Cybersecurity",
      roles: [
        { title: "Security Architect", location: "Dubai, UAE", type: "Full-time" },
        { title: "Penetration Tester", location: "Remote", type: "Full-time" },
        { title: "Security Operations Analyst", location: "Toronto, Canada", type: "Full-time" },
        { title: "Threat Intelligence Analyst", location: "Hyderabad, India", type: "Full-time" },
      ],
    },
    {
      category: "Software Engineering",
      roles: [
        { title: "Full Stack Developer", location: "Hyderabad, India", type: "Full-time" },
        { title: "Frontend Engineer (React)", location: "Remote", type: "Full-time" },
        { title: "Backend Developer (Java)", location: "Bangalore, India", type: "Full-time" },
        { title: "Mobile Developer (iOS/Android)", location: "New York, USA", type: "Full-time" },
      ],
    },
    {
      category: "Management & Leadership",
      roles: [
        { title: "Technical Project Manager", location: "Hyderabad, India", type: "Full-time" },
        { title: "Engineering Manager", location: "San Francisco, USA", type: "Full-time" },
        { title: "Product Manager", location: "London, UK", type: "Full-time" },
        { title: "Delivery Manager", location: "Singapore", type: "Full-time" },
      ],
    },
  ];

  const stats = [
    { value: "10,000+", label: "Employees" },
    { value: "4.5/5", label: "Glassdoor Rating" },
    { value: "95%", label: "Employee Retention" },
    { value: "50+", label: "Countries" },
  ];

  const perks = [
    "Health & Dental Insurance",
    "401(k) / Pension Plans",
    "Flexible Working Hours",
    "Remote Work Options",
    "Professional Development Budget",
    "Paid Parental Leave",
    "Gym Membership",
    "Team Events & Outings",
    "Stock Options",
    "Relocation Assistance",
    "Mental Health Support",
    "Tech Equipment Budget",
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#099ef4]/10 border border-[#099ef4]/30 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Careers at TARS</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-[#010c36]">
              Build Your <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">Career</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Join a global team of innovators, problem-solvers, and technology leaders shaping the future of enterprise IT.
            </p>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto mb-10">
              We're looking for talented individuals who are passionate about technology and want to make a real impact on businesses worldwide.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg inline-flex items-center space-x-2"
            >
              <span>View Open Positions</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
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

      {/* Benefits Section */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Why Join TARS?</h2>
            <p className="text-xl text-gray-600">Benefits that empower you to do your best work</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-lg transition-all"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <benefit.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-[#010c36] mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks Grid */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Comprehensive Benefits Package</h2>
            <p className="text-xl text-gray-600">Everything you need to thrive</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {perks.map((perk, index) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="p-4 bg-white border border-[#099ef4]/10 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <p className="text-gray-700 font-bold text-sm uppercase tracking-tight">{perk}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Briefcase className="w-12 h-12 text-[#099ef4] mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your perfect role at TARS</p>
          </motion.div>

          <div className="space-y-12">
            {openings.map((category, catIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <h3 className="text-2xl font-bold text-[#010c36] mb-6 pb-3 border-b-2 border-[#099ef4]">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.roles.map((role, roleIndex) => (
                    <motion.div
                      key={`${role.title}-${roleIndex}`}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: roleIndex * 0.05 }}
                      className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-[#099ef4]/40 hover:shadow-xl transition-all cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-lg font-bold text-[#010c36] group-hover:text-[#099ef4] transition-colors">
                          {role.title}
                        </h4>
                        <span className="px-3 py-1 bg-[#099ef4]/10 text-[#099ef4] text-xs font-bold rounded-full uppercase tracking-wider">
                          {role.type}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 font-medium">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4 text-[#099ef4]" />
                          <span>{role.location}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center text-[#099ef4] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Apply Now</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </motion.div>
                  ))}
                </div>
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
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Don't See the Right Role?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/company/contact">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg"
                >
                  Send Your Resume
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border-2 border-[#099ef4] text-[#099ef4] rounded-lg font-bold hover:bg-gray-50 transition-all"
              >
                Learn About Our Culture
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
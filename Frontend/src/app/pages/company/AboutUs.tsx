import { motion } from "motion/react";
import {
  Target,
  Eye,
  Award,
  Users,
  Globe,
  Heart,
  Shield,
  Briefcase,
  Star,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";

export default function AboutUs() {
  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description:
        "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions that drive business transformation.",
    },
    {
      icon: Heart,
      title: "Client Success",
      description:
        "Our clients' success is our success. We build lasting partnerships based on trust, transparency, and measurable results.",
    },
    {
      icon: Shield,
      title: "Excellence",
      description:
        "We maintain the highest standards in everything we do, from code quality to customer service, ensuring exceptional outcomes.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "We believe in the power of teamwork, fostering a culture where diverse perspectives come together to solve complex challenges.",
    },
  ];

  const milestones = [
    {
      year: "1998",
      title: "Founded",
      desc: "TARS Technologies established in Hyderabad",
    },
    {
      year: "2005",
      title: "Global Expansion",
      desc: "Opened offices in US and Europe",
    },
    {
      year: "2012",
      title: "10,000+ Employees",
      desc: "Crossed major milestone in team growth",
    },
    {
      year: "2018",
      title: "AI & Cloud Focus",
      desc: "Major pivot to AI and cloud services",
    },
    {
      year: "2023",
      title: "Industry Leader",
      desc: "Recognized as top global IT services provider",
    },
    {
      year: "2024",
      title: "50+ Countries",
      desc: "Serving clients across the globe",
    },
  ];

  const stats = [
    { icon: Users, value: "10,000+", label: "Global Professionals" },
    { icon: Globe, value: "50+", label: "Countries Served" },
    { icon: Briefcase, value: "1,000+", label: "Enterprise Clients" },
    { icon: Award, value: "25+", label: "Years of Excellence" },
  ];

  const leadership = [
    {
      name: "Rajesh Kumar",
      role: "Chief Executive Officer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDYwNzM5NXww&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      name: "Sarah Johnson",
      role: "Chief Technology Officer",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0NjA3Mzk1fDA&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      name: "Michael Chen",
      role: "Chief Operating Officer",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3NDYwNzM5NXww&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      name: "Priya Sharma",
      role: "Chief Financial Officer",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDYwNzM5Nnww&ixlib=rb-4.1.0&q=80&w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        {/* Animated Background Particles */}
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#099ef4]/30 rounded-full"
              initial={{
                x:
                  Math.random() *
                  (typeof window !== "undefined" ? window.innerWidth : 1000),
                y:
                  Math.random() *
                  (typeof window !== "undefined" ? window.innerHeight : 1000),
              }}
              animate={{
                y: [
                  null,
                  Math.random() *
                    (typeof window !== "undefined" ? window.innerHeight : 1000),
                ],
                x: [
                  null,
                  Math.random() *
                    (typeof window !== "undefined" ? window.innerWidth : 1000),
                ],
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
              <Users className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">
                Our Story
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">About</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                TARS Technologies
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              For over 25 years, TARS has been at the forefront of digital
              transformation, helping enterprises worldwide leverage technology
              to achieve their business goals.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl mx-auto">
              From our humble beginnings in Hyderabad to becoming a global
              leader in IT services, we've remained committed to innovation,
              excellence, and client success.
            </p>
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
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-4xl font-bold text-[#010c36] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-10 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-xl transition-all"
            >
              <Target className="w-16 h-16 text-[#099ef4] mb-6" />
              <h2 className="text-3xl font-bold text-[#010c36] mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower our clients through high-performance software
                strategies and precision-engineered digital solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-10 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-xl transition-all"
            >
              <Eye className="w-16 h-16 text-[#099ef4] mb-6" />
              <h2 className="text-3xl font-bold text-[#010c36] mb-4">
                Our Vision
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To redefine the digital landscape through the relentless pursuit
                of innovation and excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all text-center"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mx-auto mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-[#010c36] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              25+ years of innovation and growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative p-8 bg-white border border-[#099ef4]/20 rounded-xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <div className="text-4xl font-bold text-[#099ef4] mb-3">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-semibold text-[#010c36] mb-2">
                  {milestone.title}
                </h3>
                <p className="text-gray-600">{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Meet the visionaries driving TARS forward
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 shadow-md">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010c36]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-[#010c36] mb-1">
                  {leader.name}
                </h3>
                <p className="text-[#099ef4] font-semibold">{leader.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Star className="w-12 h-12 text-[#099ef4] mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600">
              Industry accolades and certifications
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              "Gartner Magic Quadrant Leader",
              "Forbes Cloud 100",
              "Deloitte Fast 500",
              "Great Place to Work",
              "ISO 27001 Certified",
              "SOC 2 Type II",
              "AWS Advanced Partner",
              "Microsoft Gold Partner",
              "Google Cloud Partner",
              "Red Hat Certified",
            ].map((award, index) => (
              <motion.div
                key={award}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white border border-[#099ef4]/10 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <Award className="w-8 h-8 text-[#099ef4] mx-auto mb-3" />
                <p className="text-sm text-gray-700 font-semibold">{award}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Join Our Journey
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Be part of a team that's transforming the future of technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/company/careers">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg"
                >
                  Explore Careers
                </motion.button>
              </Link>
              <Link to="/company/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-white border-2 border-[#099ef4] text-[#099ef4] rounded-lg font-bold hover:bg-gray-50 transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

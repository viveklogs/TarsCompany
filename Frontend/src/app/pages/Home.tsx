import { motion } from "motion/react";
import { Cloud, Shield, Database, Cpu, Users, Building2, TrendingUp, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const stats = [
    { icon: Users, value: "500+", label: "Enterprise Clients" },
    { icon: Building2, value: "50+", label: "Countries" },
    { icon: TrendingUp, value: "$2B+", label: "Revenue Managed" },
    { icon: Zap, value: "99.9%", label: "Uptime SLA" },
  ];

  const solutions = [
    {
      icon: Cloud,
      title: "Cloud Modernization",
      description: "Transform legacy systems to cloud-native architectures with our comprehensive migration and modernization services.",
      link: "/technologies/cloud-modernization",
    },
    {
      icon: Database,
      title: "Data & AI",
      description: "Harness the power of data and artificial intelligence to drive insights, automation, and business innovation.",
      link: "/technologies/data-ai",
    },
    {
      icon: Shield,
      title: "Cyber Security",
      description: "Protect your enterprise with advanced security solutions, threat detection, and compliance management.",
      link: "/technologies/cyber-security",
    },
    {
      icon: Cpu,
      title: "Infrastructure Operations",
      description: "24/7 managed infrastructure services ensuring reliability, performance, and continuous optimization.",
      link: "/managed-it/infrastructure-ops",
    },
  ];

  const features = [
    { title: "Global Delivery Centers", desc: "Across 6 continents" },
    { title: "Certified Professionals", desc: "5,000+ certified experts" },
    { title: "Industry Recognition", desc: "Multiple awards & certifications" },
    { title: "Innovation Labs", desc: "Cutting-edge R&D facilities" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZGlnaXRhbCUyMGZ1dHVyZXxlbnwxfHx8fDE3NzQ2MDczOTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Digital Technology"
            className="w-full h-full object-cover opacity-5"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#099ef4]/10 border border-[#099ef4]/30 rounded-full mb-6">
                <Zap className="w-4 h-4 text-[#099ef4]" />
                <span className="text-[#099ef4] text-sm font-medium">Leading Technology Solutions Provider</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
                <span className="text-[#010c36]">Powering the</span>
                <br />
                <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                  Digital Future
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-6">
                TARS is a global technology services company delivering cutting-edge solutions across Cloud, Data & AI, Cybersecurity, and Managed IT Services.
              </p>

              <p className="text-lg text-gray-500 mb-8">
                With presence in 50+ countries and 500+ enterprise clients, we transform businesses through innovation, expertise, and commitment to excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/company/contact">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-semibold shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link to="/company/about-us">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-[#099ef4] text-[#010c36] rounded-lg font-semibold hover:bg-[#099ef4]/10 transition-all"
                  >
                    Learn More
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#099ef4]/20 to-[#0a0335]/20 rounded-3xl blur-2xl" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0NjA3Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team Collaboration"
                className="relative rounded-2xl shadow-2xl border border-[#099ef4]/20"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50/50 to-gray-50/50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-xl shadow-md border border-[#099ef4]/20"
              >
                <stat.icon className="w-8 h-8 text-[#099ef4] mb-3 mx-auto" />
                <div className="text-3xl font-bold text-[#010c36] mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Enterprise Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology services to accelerate your digital transformation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={solution.link}>
                  <div className="group h-full p-8 bg-white backdrop-blur-sm border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-xl transition-all duration-300">
                    <div className="relative flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-[#010c36] mb-2 group-hover:text-[#099ef4] transition-colors">
                          {solution.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                        <div className="flex items-center text-[#099ef4] font-medium">
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center flex-shrink-0 ml-4 group-hover:scale-110 transition-transform">
                        <solution.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#099ef4]/20 to-[#0a0335]/20 rounded-3xl blur-2xl" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc3NDYwNzM5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business Meeting"
                className="relative rounded-2xl shadow-2xl border border-[#099ef4]/20"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#099ef4]/10 border border-[#099ef4]/30 rounded-full mb-6">
                <Building2 className="w-4 h-4 text-[#099ef4]" />
                <span className="text-[#099ef4] text-sm font-medium">Global Excellence</span>
              </div>

              <h2 className="text-4xl font-bold text-[#010c36] mb-6">
                Built for the Modern Enterprise
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                TARS combines global scale with local expertise, delivering world-class technology solutions that drive business outcomes.
              </p>

              <div className="space-y-4">
                {features.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3 p-4 bg-white border border-[#099ef4]/20 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all"
                  >
                    <div className="w-2 h-2 bg-[#099ef4] rounded-full mt-2" />
                    <div>
                      <div className="font-semibold text-[#010c36]">{item.title}</div>
                      <div className="text-gray-600 text-sm">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Partner with TARS to accelerate your digital journey and achieve measurable business outcomes
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)" }}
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

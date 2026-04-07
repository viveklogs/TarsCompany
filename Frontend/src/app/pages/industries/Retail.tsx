import { motion } from "motion/react";
import { ShoppingBag, TrendingUp, Users, Cloud, BarChart, CheckCircle2, ArrowRight, Package, CreditCard } from "lucide-react";
import { Link } from "react-router";

export default function Retail() {
  const solutions = [
    {
      icon: ShoppingBag,
      title: "Omnichannel Commerce",
      description: "Unified commerce platforms connecting online, mobile, and in-store experiences for seamless customer journeys.",
      capabilities: ["Ecommerce", "Mobile Commerce", "POS Systems", "Order Management"]
    },
    {
      icon: Users,
      title: "Customer Experience",
      description: "Personalized customer experiences with AI-powered recommendations, loyalty programs, and engagement tools.",
      capabilities: ["Personalization", "Loyalty Programs", "Customer Analytics", "Marketing Automation"]
    },
    {
      icon: Package,
      title: "Supply Chain & Inventory",
      description: "Real-time inventory management, demand forecasting, and supply chain optimization solutions.",
      capabilities: ["Inventory Management", "Demand Forecasting", "Warehouse Management", "Fulfillment"]
    },
    {
      icon: BarChart,
      title: "Retail Analytics",
      description: "Advanced analytics and insights for merchandising, pricing, customer behavior, and business intelligence.",
      capabilities: ["Sales Analytics", "Customer Insights", "Price Optimization", "Store Performance"]
    },
    {
      icon: CreditCard,
      title: "Payment Solutions",
      description: "Secure, flexible payment processing across all channels with fraud prevention and PCI compliance.",
      capabilities: ["Payment Gateway", "Digital Wallets", "BNPL", "Fraud Prevention"]
    },
    {
      icon: Cloud,
      title: "Cloud Retail",
      description: "Scalable cloud infrastructure and SaaS platforms to modernize retail operations and enable innovation.",
      capabilities: ["Cloud Migration", "Microservices", "API Integration", "Scalability"]
    }
  ];

  const stats = [
    { value: "150+", label: "Retail Clients" },
    { value: "$50B+", label: "GMV Processed" },
    { value: "40%", label: "Sales Increase" },
    { value: "99.9%", label: "System Uptime" }
  ];

  const useCases = [
    "AI-powered product recommendations",
    "Real-time inventory visibility",
    "Dynamic pricing optimization",
    "Contactless checkout experiences",
    "Unified customer profiles",
    "Predictive demand planning"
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
              <ShoppingBag className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Industry Solutions</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Retail &</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Ecommerce
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl font-medium">
              Reimagine retail with digital-first solutions that create seamless omnichannel experiences. From unified commerce to AI personalization, we help retailers thrive in a connected world.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our expertise spans from front-end customer engagement to back-end supply chain optimization, enabling you to meet evolving expectations and drive growth.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold shadow-lg flex items-center space-x-2"
              >
                <span>Transform Retail</span>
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

      {/* Solutions Grid */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010c36] mb-4">
              Retail Technology Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              End-to-end solutions for modern, intelligent retail operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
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
                  <solution.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 font-medium">{solution.description}</p>
                <div className="space-y-2">
                  {solution.capabilities.map((capability) => (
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

      {/* Use Cases Section */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Key Use Cases</h2>
            <p className="text-xl text-gray-600 font-medium">Driving innovation in every retail touchpoint</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center space-x-3 p-6 bg-white border border-[#099ef4]/10 rounded-xl hover:border-[#099ef4]/40 hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-6 h-6 text-[#099ef4] flex-shrink-0" />
                <span className="text-gray-700 font-bold">{useCase}</span>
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
              <TrendingUp className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Elevate Your Retail Business?
            </h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">
              Let's discuss how we can create exceptional customer experiences and drive sustainable growth.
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
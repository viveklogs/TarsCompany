import { motion } from "motion/react";
import { Brain, Database, TrendingUp, Sparkles, Target, Zap } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export default function DataAndAI() {
  const capabilities = [
    {
      icon: Brain,
      title: "Machine Learning",
      description: "Custom ML models for predictive analytics and automation",
    },
    {
      icon: Database,
      title: "Data Analytics",
      description: "Real-time insights with advanced visualization and BI",
    },
    {
      icon: TrendingUp,
      title: "Data Engineering",
      description: "Scalable data pipelines and modern data warehouses",
    },
    {
      icon: Sparkles,
      title: "AI Solutions",
      description: "NLP, computer vision, and intelligent automation",
    },
  ];

  const useCases = [
    {
      title: "Revenue Growth",
      impact: "+35%",
      description: "AI-powered sales forecasting and pricing optimization",
    },
    {
      title: "Cost Reduction",
      impact: "-40%",
      description: "Automated operations and intelligent resource allocation",
    },
    {
      title: "Customer Satisfaction",
      impact: "+50%",
      description: "Personalized experiences and predictive support",
    },
  ];

  const technologies = [
    "Python", "TensorFlow", "PyTorch", "Scikit-learn", "Apache Spark", "Hadoop",
    "Databricks", "Snowflake", "AWS SageMaker", "Azure ML", "Google AI", "Power BI",
    "Tableau", "Looker", "dbt", "Airflow", "Kafka", "Kubernetes",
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
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                x: [null, Math.random() * window.innerWidth],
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
              <Sparkles className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">AI & Analytics</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Data & AI</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Transform raw data into actionable insights and drive intelligent automation with cutting-edge AI and machine learning solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Core Capabilities</h2>
            <p className="text-xl text-gray-600">Transform data into actionable intelligence</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <cap.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#010c36] mb-2">{cap.title}</h3>
                <p className="text-gray-600">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Proven Business Impact</h2>
            <p className="text-xl text-gray-600">Real-world results from AI implementation</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative p-8 bg-gradient-to-br from-blue-50 to-gray-50 border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <TrendingUp className="w-10 h-10 text-[#099ef4] mb-4" />
                <h3 className="text-2xl font-bold text-[#010c36] mb-2">{useCase.title}</h3>
                <div className="text-3xl font-bold bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                  {useCase.impact}
                </div>
                <p className="text-gray-600 mt-3">{useCase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Technology Stack</h2>
            <p className="text-xl text-gray-600">Industry-leading tools and frameworks</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-white border border-[#099ef4]/20 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
              >
                <span className="text-gray-700 font-medium">{tech}</span>
              </motion.div>
            ))}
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
            <Brain className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Harness AI for Your Business?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's explore how data and AI can transform your operations
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(9, 158, 244, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-bold text-lg shadow-2xl"
              >
                Get Started with AI
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

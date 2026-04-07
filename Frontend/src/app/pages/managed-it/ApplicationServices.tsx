import { motion } from "motion/react";
import { Code, Smartphone, Layers, Zap, RefreshCw, Shield, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function ApplicationServices() {
  const services = [
    {
      icon: Code,
      title: "Application Development",
      description: "Custom software development using modern frameworks and best practices to build scalable, maintainable applications.",
      capabilities: ["Web Applications", "Enterprise Software", "Microservices Architecture", "API Development"]
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android with exceptional user experiences.",
      capabilities: ["Native iOS/Android", "React Native", "Flutter", "Progressive Web Apps"]
    },
    {
      icon: RefreshCw,
      title: "Application Modernization",
      description: "Transform legacy applications into modern, cloud-native solutions that leverage latest technologies.",
      capabilities: ["Legacy Migration", "Cloud Replatforming", "Architecture Redesign", "Technology Upgrades"]
    },
    {
      icon: Shield,
      title: "Application Security",
      description: "Comprehensive security testing and hardening to protect applications from vulnerabilities and threats.",
      capabilities: ["Security Audits", "Penetration Testing", "Code Reviews", "Compliance Scanning"]
    },
    {
      icon: Layers,
      title: "Application Integration",
      description: "Seamless integration of applications, APIs, and services to create unified enterprise ecosystems.",
      capabilities: ["API Integration", "Enterprise Service Bus", "Data Synchronization", "Workflow Automation"]
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Enhance application performance, reduce latency, and improve user experience through systematic optimization.",
      capabilities: ["Performance Tuning", "Load Testing", "Caching Strategies", "Database Optimization"]
    }
  ];

  const technologies = {
    "Frontend": ["React", "Angular", "Vue.js", "Next.js", "TypeScript", "Tailwind CSS"],
    "Backend": ["Node.js", "Java", "Python", ".NET", "Go", "PHP"],
    "Mobile": ["Swift", "Kotlin", "React Native", "Flutter", "Xamarin", "Ionic"],
    "Cloud": ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Serverless"],
    "Database": ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "DynamoDB"],
    "DevOps": ["Jenkins", "GitLab CI", "GitHub Actions", "Terraform", "Ansible", "ArgoCD"]
  };

  const processSteps = [
    {
      step: "1",
      title: "Discovery & Planning",
      desc: "Requirements gathering, feasibility analysis, and project roadmap creation"
    },
    {
      step: "2",
      title: "Design & Architecture",
      desc: "System design, UI/UX mockups, and technical architecture documentation"
    },
    {
      step: "3",
      title: "Development & Testing",
      desc: "Agile development with continuous testing and quality assurance"
    },
    {
      step: "4",
      title: "Deployment & Support",
      desc: "Production deployment with ongoing maintenance and enhancements"
    }
  ];

  const benefits = [
    { title: "50% Faster Time-to-Market", desc: "Agile methodologies and DevOps practices" },
    { title: "40% Cost Reduction", desc: "Efficient development and cloud optimization" },
    { title: "99.9% Uptime", desc: "Robust architecture and monitoring" },
    { title: "30% Better Performance", desc: "Optimization and best practices" }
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
              <Code className="w-4 h-4 text-[#099ef4]" />
              <span className="text-[#099ef4] text-sm font-medium">Managed IT Services</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-[#010c36]">Application</span>
              <br />
              <span className="bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl">
              End-to-end application development, modernization, and management services that accelerate digital transformation. From concept to deployment and beyond, we deliver high-quality software solutions that drive business value.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-3xl">
              Our expert development teams leverage cutting-edge technologies and agile methodologies to build secure, scalable, and performant applications tailored to your unique business needs.
            </p>
            <Link to="/company/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-semibold shadow-lg flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-gradient-to-r from-blue-50/50 to-gray-50/50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all"
              >
                <div className="text-3xl font-bold text-[#010c36] mb-2">{benefit.title.split(' ')[0]}</div>
                <div className="text-3xl font-bold text-[#099ef4] mb-2">{benefit.title.split(' ').slice(1).join(' ')}</div>
                <div className="text-gray-600">{benefit.desc}</div>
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
              Comprehensive Application Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Full lifecycle application development and management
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
                className="group p-8 bg-white backdrop-blur-sm border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/50 hover:shadow-lg transition-all duration-300"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#010c36] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.capabilities.map((capability) => (
                    <div key={capability} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#099ef4] flex-shrink-0" />
                      <span className="text-sm text-gray-600">{capability}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Our Development Process</h2>
            <p className="text-xl text-gray-600">Proven methodology for successful delivery</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="p-8 bg-white border border-[#099ef4]/20 rounded-2xl hover:border-[#099ef4]/40 hover:shadow-lg transition-all h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#099ef4] to-[#0a0335] rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#010c36] mb-3">{process.title}</h3>
                  <p className="text-gray-600">{process.desc}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#099ef4] to-[#0a0335]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#010c36] mb-4">Technology Expertise</h2>
            <p className="text-xl text-gray-600">We work with the latest and greatest technologies</p>
          </motion.div>

          <div className="space-y-8">
            {Object.entries(technologies).map(([category, techs], catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <h3 className="text-xl font-bold text-[#010c36] mb-4">{category}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {techs.map((tech, techIndex) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: techIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="p-4 bg-white border border-[#099ef4]/20 rounded-lg hover:border-[#099ef4]/40 hover:shadow-md transition-all text-center"
                    >
                      <span className="text-gray-700 font-medium">{tech}</span>
                    </motion.div>
                  ))}
                </div>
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
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Code className="w-16 h-16 text-[#099ef4] mx-auto mb-6" />
            </motion.div>
            <h2 className="text-4xl font-bold text-[#010c36] mb-6">
              Ready to Build Your Application?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss your project and create a solution that exceeds expectations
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
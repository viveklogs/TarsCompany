import { motion } from "motion/react";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <AlertCircle className="w-20 h-20 text-[#099ef4] mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-[#010c36] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-[#010c36] mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(9, 158, 244, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-[#099ef4] to-[#0a0335] text-white rounded-lg font-semibold shadow-lg"
          >
            Back to Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

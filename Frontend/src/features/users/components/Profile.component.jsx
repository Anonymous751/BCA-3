import { motion } from "framer-motion";
import { FaEnvelope, FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";

export default function ProfileLayout() {
  const user = {
    name: "Kamanpreet Singh",
    email: "admin@test.com",
    role: "Admin",
    location: "Punjab, India",
    bio: "🚀 Passionate full-stack developer | Love building scalable apps with React & Node.js | 🌱 Always learning, always growing",
    avatar: "https://i.pravatar.cc/150?img=13",
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500">
      <motion.div
        className="relative flex flex-col md:flex-row items-center gap-8 p-10 w-full max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Avatar Circle with Glow */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-400 via-purple-400 to-pink-400 blur-2xl opacity-70 animate-pulse"></div>
          <img
            src={user.avatar}
            alt="Profile"
            className="relative w-40 h-40 rounded-full border-4 border-white shadow-2xl"
          />
        </motion.div>

        {/* Info Section */}
        <div className="text-white space-y-4 max-w-xl">
          <motion.h1
            className="text-4xl font-extrabold"
            whileHover={{ scale: 1.05 }}
          >
            {user.name}
          </motion.h1>
          <motion.p
            className="text-lg text-gray-200 flex items-center gap-2"
            whileHover={{ x: 5 }}
          >
            <FaBriefcase className="text-yellow-300" /> {user.role}
          </motion.p>
          <motion.p
            className="text-lg text-gray-200 flex items-center gap-2"
            whileHover={{ x: 5 }}
          >
            <FaEnvelope className="text-green-300" /> {user.email}
          </motion.p>
          <motion.p
            className="text-lg text-gray-200 flex items-center gap-2"
            whileHover={{ x: 5 }}
          >
            <FaMapMarkerAlt className="text-pink-300" /> {user.location}
          </motion.p>

          {/* Bio with Animated BG */}
          <motion.div
            className="relative mt-6"
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 blur-2xl opacity-30 animate-pulse"></div>
            <p className="relative text-lg leading-relaxed italic">
              {user.bio}
            </p>
          </motion.div>

          {/* Actions */}
          <div className="flex gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="px-6 py-2 rounded-full bg-white text-indigo-600 font-semibold shadow-lg hover:bg-gray-100 transition"
            >
              Edit Profile
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="px-6 py-2 rounded-full bg-transparent border border-white text-white font-semibold shadow-lg hover:bg-white hover:text-indigo-600 transition"
            >
              Logout
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

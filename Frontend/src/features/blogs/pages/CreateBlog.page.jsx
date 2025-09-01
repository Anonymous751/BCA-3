import { useState } from "react";
import JoditEditor from "jodit-react";
import { motion } from "framer-motion";
import { FaPenFancy, FaTags, FaSave } from "react-icons/fa";

export default function CreateBlogPage() {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 flex justify-center items-start py-16 px-6">
      <motion.div
        className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-10 space-y-8 border border-white/20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.h1
          className="text-4xl font-extrabold text-white flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <FaPenFancy className="text-yellow-300" /> Create New Blog
        </motion.h1>

        {/* Title Input */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <label className="block text-white font-semibold mb-2">Blog Title</label>
          <input
            type="text"
            placeholder="Enter your blog title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-4 rounded-xl bg-white/80 focus:bg-white text-gray-800 outline-none border border-gray-200 shadow-md focus:ring-2 focus:ring-purple-400"
          />
        </motion.div>

        {/* Tags Input */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <label className="block text-white font-semibold mb-2 flex items-center gap-2">
            <FaTags /> Tags
          </label>
          <input
            type="text"
            placeholder="e.g. React, Node, Tailwind"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full p-4 rounded-xl bg-white/80 focus:bg-white text-gray-800 outline-none border border-gray-200 shadow-md focus:ring-2 focus:ring-pink-400"
          />
        </motion.div>

        {/* Jodit Editor */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="rounded-xl overflow-hidden shadow-xl border border-white/30 bg-white"
        >
          <JoditEditor
            value={content}
            onChange={(newContent) => setContent(newContent)}
          />
        </motion.div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 rounded-full bg-white text-indigo-600 font-semibold shadow-lg hover:bg-gray-100 transition flex items-center gap-2"
          >
            <FaSave /> Save Draft
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold shadow-lg hover:opacity-90 transition flex items-center gap-2"
          >
            <FaPenFancy /> Publish
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

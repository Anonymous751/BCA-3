import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Exploring the Beauty of React",
    author: "John Doe",
    date: "Aug 28, 2025",
    description: "React is more than a library — it's a new way to build user interfaces.",
    image: "https://source.unsplash.com/800x600/?technology,react",
  },
  {
    id: 2,
    title: "The Art of Writing Clean Code",
    author: "Jane Smith",
    date: "Aug 27, 2025",
    description: "Discover why clean, readable code is a developer’s greatest tool.",
    image: "https://source.unsplash.com/800x600/?coding,developer",
  },
  {
    id: 3,
    title: "Embracing TailwindCSS",
    author: "Sam Wilson",
    date: "Aug 25, 2025",
    description: "A modern utility-first CSS framework that makes styling a breeze.",
    image: "https://source.unsplash.com/800x600/?design,tailwind",
  },
  {
    id: 4,
    title: "Life of a Fullstack Developer",
    author: "Emily Brown",
    date: "Aug 22, 2025",
    description: "From backend APIs to frontend animations — the exciting journey.",
    image: "https://source.unsplash.com/800x600/?developer,workspace",
  },
  {
    id: 5,
    title: "Power of JavaScript",
    author: "David Miller",
    date: "Aug 21, 2025",
    description: "The language that powers the web and beyond — JS everywhere!",
    image: "https://source.unsplash.com/800x600/?javascript,web",
  },
  {
    id: 6,
    title: "Future of AI in Web Development",
    author: "Sophia White",
    date: "Aug 20, 2025",
    description: "AI is not just changing the way we code — it's redefining the web.",
    image: "https://source.unsplash.com/800x600/?ai,technology",
  },
  {
    id: 7,
    title: "Why We Love Open Source",
    author: "Michael Lee",
    date: "Aug 19, 2025",
    description: "Collaboration, transparency, and freedom — open source matters.",
    image: "https://source.unsplash.com/800x600/?opensource,community",
  },
  {
    id: 8,
    title: "Building with Next.js",
    author: "Olivia Green",
    date: "Aug 18, 2025",
    description: "Server-side rendering, static generation, and more — Next.js rocks.",
    image: "https://source.unsplash.com/800x600/?nextjs,framework",
  },
  {
    id: 9,
    title: "The Magic of UI/UX",
    author: "Chris Evans",
    date: "Aug 15, 2025",
    description: "Beautiful design is not just seen — it’s felt.",
    image: "https://source.unsplash.com/800x600/?ui,ux,design",
  },
  {
    id: 10,
    title: "Scaling Web Applications",
    author: "Ava Martinez",
    date: "Aug 14, 2025",
    description: "From one user to one million — the scaling journey.",
    image: "https://source.unsplash.com/800x600/?cloud,scaling",
  },
];

export default function BlogListPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-10 mt-14">
      <h1 className="text-4xl font-bold text-center mb-12 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400">
        🌟 Explore Our Blogs 🌟
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-800 hover:shadow-pink-500/30 border border-gray-700 cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Ripple Hover Effect */}
            <div className="group relative overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h2 className="text-lg font-semibold">{blog.title}</h2>
                <p className="text-xs opacity-80">
                  {blog.author} • {blog.date}
                </p>
              </div>
            </div>

            {/* Blog Description */}
            <div className="p-5">
              <p className="text-sm text-gray-300 mb-4 line-clamp-3">
                {blog.description}
              </p>
              <button className="px-4 py-2 text-sm rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-md hover:shadow-lg">
                Read More →
              </button>
            </div>

            {/* Floating glow effect */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-2xl opacity-20 blur-xl"
              animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

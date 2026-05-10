import SectionLabel from "../ui/SectionLabel";

const posts = [
  {
    category: "TOOLS",
    title: "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet",
    author: "Admin Admin",
    date: "23rd Feb, 2025",
    readTime: "6 min read",
    excerpt:
      "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet",
  },
  {
    category: "TIPS",
    title: "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet",
    author: "Admin Admin",
    date: "23rd Feb, 2025",
    readTime: "6 min read",
    excerpt:
      "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet",
  },
  {
    category: "GUIDE",
    title: "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet",
    author: "Admin Admin",
    date: "23rd Feb, 2025",
    readTime: "6 min read",
    excerpt:
      "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet",
  },
];

function BlogCard({ post }: { post: (typeof posts)[0] }) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors">
      {/* Image placeholder */}
      <div className="h-44 bg-[#0f172a] flex items-center justify-center">
        <svg width="80" height="56" viewBox="0 0 80 56" fill="none" className="opacity-15">
          <circle cx="24" cy="28" r="14" fill="#94a3b8" />
          <path d="M38 8 L70 8 L70 48 L38 48 Z" fill="#94a3b8" />
          <rect x="43" y="14" width="20" height="28" fill="#0d1117" rx="2" />
        </svg>
      </div>
      <div className="p-5">
        <span className="text-xs font-bold text-blue-400 tracking-widest">
          {post.category}
        </span>
        <h3 className="text-white font-semibold text-sm mt-2 mb-3 leading-snug line-clamp-2">
          {post.title}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className="text-slate-500 text-xs">{post.author}</span>
          <span className="text-slate-600 text-xs">·</span>
          <span className="text-slate-500 text-xs">{post.date}</span>
          <span className="text-slate-600 text-xs">·</span>
          <span className="text-slate-500 text-xs">{post.readTime}</span>
        </div>
        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">{post.excerpt}</p>
      </div>
    </div>
  );
}

export default function BlogPosts() {
  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-10">
        <SectionLabel>Our Blog</SectionLabel>
        <h2 className="text-lg font-semibold text-white mb-2">
          Latest blog posts
        </h2>
        <p className="text-slate-400 text-base">
          Discover stories, tips, and resources to inspire your next big idea.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post, i) => (
          <BlogCard key={i} post={post} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="border border-white/20 text-white text-sm px-6 py-2.5 rounded-full hover:bg-white/10 transition-colors">
          View all posts
        </button>
      </div>
      </div>
    </section>
  );
}

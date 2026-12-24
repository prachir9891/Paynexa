import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, Sparkles } from 'lucide-react';
import ThreeBackground from '../../components/ThreeBackground';
import BlogCard from '../../components/BlogCard';
import Tilt3DCard from '../../components/Tilt3DCard';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/blogData';

export default function BlogListPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Insights');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPost = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All Insights' || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="overflow-hidden">
      {/* Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-[#F4F0FC] py-16 lg:py-20 border-b border-[#4D06A6]/10">
        <ThreeBackground variant="subpage" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-4 py-1.5 text-xs font-bold text-[#4D06A6] mb-4">
              <BookOpen className="w-4 h-4 text-[#F15A29]" />
              PayNexa Knowledge Hub
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#140E29] tracking-tight">
              Field Playbooks for{' '}
              <span className="text-gradient-paynexa">Smart Mobile Credit & Recovery</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A4366]">
              Practical guides for distributors, mobile store owners, NBFC risk teams, and smartphone buyers navigating India’s EMI ecosystem.
            </p>
          </div>

          {/* Search + Category Filter Bar */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white shadow-md'
                      : 'bg-white text-[#4A4366] border border-[#4D06A6]/12 hover:border-[#4D06A6]/35'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#787094] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search playbooks..."
                aria-label="Search blog articles"
                className="w-full rounded-xl bg-white pl-10 pr-4 py-2.5 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/25"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article Banner */}
      {selectedCategory === 'All Insights' && !searchQuery && (
        <section className="pt-12 pb-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Tilt3DCard intensity={4} className="rounded-[32px]">
              <div className="rounded-[32px] bg-gradient-to-br from-white via-[#FAF8FF] to-[#FFF1EC] p-7 sm:p-10 border border-[#4D06A6]/12 shadow-3d-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-3.5 py-1 text-xs font-extrabold text-[#4D06A6]">
                    <Sparkles className="w-3.5 h-3.5 text-[#F15A29]" />
                    Featured Editorial • {featuredPost.category}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29] leading-snug">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A4366] leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="btn-paynexa-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
                    >
                      Read Featured Playbook
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl bg-white p-5 border border-[#4D06A6]/10 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#F15A29]">
                    Key Takeaways
                  </p>
                  {featuredPost.keyTakeaways.map((kt) => (
                    <p key={kt} className="text-xs sm:text-sm font-medium text-[#140E29] leading-relaxed border-l-2 border-[#4D06A6] pl-3">
                      {kt}
                    </p>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl bg-white p-12 text-center border border-[#4D06A6]/10">
              <p className="font-display text-xl font-extrabold text-[#140E29]">
                No matching insights found
              </p>
              <p className="mt-2 text-sm text-[#4A4366]">
                Try clearing your search filter or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Insights');
                  setSearchQuery('');
                }}
                className="mt-5 btn-paynexa-coral rounded-xl px-5 py-2.5 text-sm font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

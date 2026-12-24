import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Tag,
  UserCheck,
} from 'lucide-react';
import { BLOG_POSTS } from '../../../data/blogData';
import BlogCard from '../../../components/BlogCard';
import Tilt3DCard from '../../../components/Tilt3DCard';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="py-24 px-4 text-center max-w-xl mx-auto">
        <h1 className="font-display text-3xl font-extrabold text-[#140E29]">
          Article Not Found
        </h1>
        <p className="mt-3 text-base text-[#4A4366]">
          The insight you are looking for may have moved or been updated.
        </p>
        <Link
          to="/blog"
          className="mt-6 btn-paynexa-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Knowledge Hub
        </Link>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const isCoral = post.accent === 'coral';

  return (
    <div className="overflow-hidden py-12 lg:py-16">
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#4D06A6] hover:text-[#F15A29] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Insights
        </Link>

        {/* Article Header Card */}
        <div className="rounded-[32px] bg-white p-7 sm:p-10 border border-[#4D06A6]/12 shadow-3d-card">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${
                isCoral ? 'bg-[#F15A29] text-white' : 'bg-[#4D06A6] text-white'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#787094]">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#787094]">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#140E29] leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#4A4366] leading-relaxed">
            {post.excerpt}
          </p>

          <div className="mt-6 pt-6 border-t border-[#4D06A6]/10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#F3ECFF] text-[#4D06A6] flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#140E29]">{post.author.name}</p>
              <p className="text-xs text-[#787094]">{post.author.role}</p>
            </div>
          </div>
        </div>

        {/* Key Takeaways Box */}
        <Tilt3DCard intensity={5} className="mt-8 rounded-3xl">
          <div className="rounded-3xl bg-gradient-to-br from-[#F3ECFF] via-[#FAF8FF] to-[#FFF1EC] p-6 sm:p-8 border border-[#4D06A6]/15">
            <h2 className="font-display text-lg font-extrabold text-[#4D06A6] mb-4">
              Executive Summary & Takeaways
            </h2>
            <ul className="space-y-3">
              {post.keyTakeaways.map((kt) => (
                <li key={kt} className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-[#140E29]">
                  <CheckCircle2 className="w-5 h-5 text-[#F15A29] mt-0.5 shrink-0" />
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>
        </Tilt3DCard>

        {/* Body Sections */}
        <div className="mt-10 space-y-8 bg-white rounded-[32px] p-7 sm:p-10 border border-[#4D06A6]/10 shadow-sm">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl font-extrabold text-[#140E29] mb-3">
                {sec.heading}
              </h2>
              <div className="space-y-4">
                {sec.body.map((para, idx) => (
                  <p key={idx} className="text-base text-[#4A4366] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Embedded Partner Callout */}
          <div className="mt-10 rounded-2xl bg-[#FAF8FF] p-6 border border-[#4D06A6]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold text-[#140E29]">
                Want to deploy this workflow across your retail counters?
              </p>
              <p className="text-xs text-[#4A4366] mt-1">
                Book a 15-minute live walkthrough with PayNexa’s partner engineering team.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-paynexa-coral shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold"
            >
              Schedule Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Insights */}
      <section className="mt-16 pt-14 border-t border-[#4D06A6]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29] mb-8">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag, UserCheck } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

export default function BlogCard({ post }) {
  const isCoral = post.accent === 'coral';

  return (
    <Tilt3DCard
      intensity={9}
      glowColor={isCoral ? 'rgba(241, 90, 41, 0.16)' : 'rgba(77, 6, 166, 0.15)'}
      className="h-full rounded-3xl"
    >
      <article className="group h-full flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 border border-[#4D06A6]/10 shadow-3d-card transition-all duration-300">
        <div>
          {/* Visual 3D Accent Header Banner */}
          <div
            className={`relative overflow-hidden rounded-2xl p-5 mb-5 border ${
              isCoral
                ? 'bg-gradient-to-br from-[#FFF1EC] via-[#FFF9F6] to-white border-[#F15A29]/20'
                : 'bg-gradient-to-br from-[#F3ECFF] via-[#FAF8FF] to-white border-[#4D06A6]/15'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                  isCoral
                    ? 'bg-[#F15A29] text-white'
                    : 'bg-[#4D06A6] text-white'
                }`}
              >
                <Tag className="w-3 h-3" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#787094]">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#4A4366]/80">
              {post.coverTag}
            </p>
          </div>

          {/* Post Title & Excerpt */}
          <Link to={`/blog/${post.slug}`} className="block focus:outline-none">
            <h3 className="font-display text-xl font-extrabold text-[#140E29] leading-snug group-hover:text-[#4D06A6] transition-colors">
              {post.title}
            </h3>
          </Link>

          <p className="mt-3 text-sm text-[#4A4366] leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        {/* Footer Meta + Read Link */}
        <div className="mt-6 pt-4 border-t border-[#4D06A6]/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center font-bold text-xs ${
                isCoral ? 'bg-[#FFF1EC] text-[#F15A29]' : 'bg-[#F3ECFF] text-[#4D06A6]'
              }`}
            >
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-[#140E29] truncate">{post.author.name}</p>
              <p className="text-[11px] text-[#787094] truncate">{post.publishedAt}</p>
            </div>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              isCoral
                ? 'bg-[#FFF1EC] text-[#F15A29] hover:bg-[#F15A29] hover:text-white'
                : 'bg-[#F3ECFF] text-[#4D06A6] hover:bg-[#4D06A6] hover:text-white'
            }`}
          >
            Read
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Tilt3DCard>
  );
}

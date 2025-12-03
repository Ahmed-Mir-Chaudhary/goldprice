import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ChevronRight } from 'lucide-react';

const BlogSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-8 border-t border-gray-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Market Insights</h2>
        <a href="#" className="text-gold-500 text-sm font-medium flex items-center hover:underline">
          View All <ChevronRight size={16} />
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id} 
            className="group bg-white border border-gray-border rounded-lg p-5 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="mb-3">
              <span className="text-xs font-semibold text-gold-500 uppercase tracking-wide">Analysis</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-xs text-gray-400">
               <span>2 hours ago</span>
               <span className="mx-2">•</span>
               <span>4 min read</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
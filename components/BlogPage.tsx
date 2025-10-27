import React from 'react';
import { Post } from '../data/posts';

export interface InsightCardProps {
  imageUrl: string;
  category: string;
  title: string;
  excerpt: string;
  author?: string;
  onClick?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ imageUrl, category, title, excerpt, author, onClick }) => (
  <div 
    className={`bg-white rounded-lg shadow-lg overflow-hidden group ${onClick ? 'cursor-pointer' : ''}`}
    onClick={onClick}
    role={onClick ? 'button' : 'article'}
    tabIndex={onClick ? 0 : -1}
    onKeyDown={(e) => {
      if ((e.key === 'Enter' || e.key === ' ') && onClick) {
        e.preventDefault();
        onClick();
      }
    }}
  >
    <div className="relative overflow-hidden">
      <img src={imageUrl} alt={title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-6">
      <p className="text-brand-teal font-semibold uppercase tracking-wider text-sm mb-2">{category}</p>
      <h3 className="text-xl font-bold text-brand-dark mb-3 h-14 overflow-hidden">{title}</h3>
      <p className="text-gray-600 text-sm h-20 overflow-hidden">{excerpt}</p>
    </div>
  </div>
);

interface BlogPageProps {
  onNavigate: (page: string, category?: string) => void;
  category: string | null;
  posts: Post[];
}

const BlogPage: React.FC<BlogPageProps> = ({ onNavigate, category, posts }) => {
  const allPosts = posts;

  const filteredPosts = category
    ? allPosts.filter(post => post.category.toLowerCase() === category.toLowerCase())
    : allPosts;

  const pageTitle = category ? `${category} Articles` : "Insights & Articles";

  const pageSubtitle = category ? `Exploring topics in ${category}.` : "Thoughts on leadership, performance, and personal growth.";

  return (
    <div className="animate-fade-in">
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-brand-dark mb-4 font-serif">{pageTitle}</h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-600">
              {pageSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <InsightCard
                  key={post.slug}
                  imageUrl={post.imageUrl}
                  category={post.category}
                  title={post.title}
                  excerpt={post.excerpt}
                  author={post.author}
                  onClick={() => post.slug && onNavigate(post.slug)}
                />
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 py-10">
                <h2 className="text-2xl font-bold text-brand-dark mb-2">No articles found</h2>
                <p>We're constantly working on new content for the "{category}" category. Please check back later!</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
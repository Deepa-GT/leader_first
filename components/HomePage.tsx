
import React from 'react';
import Insights from './Insights';
import CtaSection from './CtaSection';
import { Post } from '../data/posts';

interface HomePageProps {
  onNavigate: (page: string, category?: string) => void;
  posts: Post[];
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, posts }) => {
  return (
    <main>
      <Insights onNavigate={onNavigate} posts={posts} />
      <CtaSection onNavigate={onNavigate} />
    </main>
  );
};

export default HomePage;
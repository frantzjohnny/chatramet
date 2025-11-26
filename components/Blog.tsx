import React from 'react';
import { BlogPost } from '../types';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

interface BlogProps {
  posts: BlogPost[];
  onViewPost: (post: BlogPost) => void;
}

const Blog: React.FC<BlogProps> = ({ posts, onViewPost }) => {
  if (posts.length === 0) return null;

  return (
    <div id="blog" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="inline-flex items-center justify-center p-2 bg-emerald-100 rounded-full mb-4">
             <BookOpen className="h-5 w-5 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
            Conseils Santé & Bien-être
          </h2>
          <p className="text-xl text-gray-500">
            Articles récents sur la médecine traditionnelle et l'hygiène de vie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div 
              key={post.id} 
              onClick={() => onViewPost(post)}
              className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0 h-48 w-full overflow-hidden">
                <img 
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" 
                  src={post.image} 
                  alt={post.title} 
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-3">
                     <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-wide">
                        {post.category}
                     </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-emerald-500" />
                      {new Date(post.date).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  
                  <p className="text-xl font-bold text-gray-900 mb-2">{post.title}</p>
                  <p className="text-sm text-gray-500 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6">
                   <span className="text-emerald-600 font-semibold hover:text-emerald-700 inline-flex items-center transition-colors">
                     Lire l'article <ArrowRight className="ml-2 h-4 w-4" />
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
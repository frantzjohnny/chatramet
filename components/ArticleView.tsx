import React, { useState } from 'react';
import { BlogPost, Comment } from '../types';
import { ArrowLeft, Calendar, User, Tag, Share2, MessageCircle, Send, Copy, Facebook, Twitter } from 'lucide-react';

interface ArticleViewProps {
  post: BlogPost;
  onBack: () => void;
  onAddComment: (postId: string, comment: string) => void;
}

const ArticleView: React.FC<ArticleViewProps> = ({ post, onBack, onAddComment }) => {
  const [commentText, setCommentText] = useState('');
  const [showShare, setShowShare] = useState(false);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(post.id, commentText);
      setCommentText('');
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Découvrez cet article sur CHATRAMET: ${post.title}`;
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      alert('Lien copié !');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    }
    setShowShare(false);
  };

  return (
    <div className="bg-white min-h-screen py-24 animate-fade-in-up">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="group flex items-center text-gray-500 hover:text-emerald-600 mb-8 transition-colors"
        >
          <div className="bg-gray-100 p-2 rounded-full mr-3 group-hover:bg-emerald-100 transition-colors">
             <ArrowLeft className="h-5 w-5" />
          </div>
          <span className="font-medium">Retour aux articles</span>
        </button>

        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden h-64 md:h-96 w-full mb-8 shadow-lg">
           <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
           <div className="absolute top-4 left-4">
              <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                {post.category}
              </span>
           </div>
        </div>

        {/* Content Header */}
        <div className="mb-8 border-b border-gray-100 pb-8">
           <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
             {post.title}
           </h1>
           
           <div className="flex flex-wrap items-center justify-between gap-4">
             <div className="flex items-center space-x-6 text-sm text-gray-500">
               <div className="flex items-center">
                 <User className="h-4 w-4 mr-2 text-emerald-500" />
                 <span className="font-medium text-gray-900">{post.author}</span>
               </div>
               <div className="flex items-center">
                 <Calendar className="h-4 w-4 mr-2 text-emerald-500" />
                 {new Date(post.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
               </div>
             </div>

             <div className="relative">
               <button 
                onClick={() => setShowShare(!showShare)}
                className="flex items-center space-x-2 text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
               >
                 <Share2 className="h-4 w-4" />
                 <span className="font-medium">Partager</span>
               </button>
               
               {showShare && (
                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 p-2 z-10 animate-fade-in-up">
                    <button onClick={() => handleShare('facebook')} className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md flex items-center text-sm text-gray-700">
                       <Facebook className="h-4 w-4 mr-2 text-blue-600" /> Facebook
                    </button>
                    <button onClick={() => handleShare('twitter')} className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md flex items-center text-sm text-gray-700">
                       <Twitter className="h-4 w-4 mr-2 text-sky-500" /> Twitter
                    </button>
                    <button onClick={() => handleShare('copy')} className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-md flex items-center text-sm text-gray-700">
                       <Copy className="h-4 w-4 mr-2 text-gray-500" /> Copier le lien
                    </button>
                 </div>
               )}
             </div>
           </div>
        </div>

        {/* Content Body */}
        <div className="prose prose-lg prose-emerald max-w-none text-gray-600 mb-12">
           {post.content.split('\n').map((paragraph, idx) => (
             <p key={idx} className="mb-4 leading-relaxed">
               {paragraph}
             </p>
           ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {post.tags.map((tag, idx) => (
             <span key={idx} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-600">
                <Tag className="h-3 w-3 mr-1" />
                {tag}
             </span>
          ))}
        </div>

        {/* Comments Section */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
           <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
             <MessageCircle className="h-6 w-6 mr-3 text-emerald-600" />
             Commentaires ({post.comments.length})
           </h3>

           {/* Comment Form */}
           <form onSubmit={handleSubmitComment} className="mb-10 relative">
             <textarea
               value={commentText}
               onChange={(e) => setCommentText(e.target.value)}
               className="w-full p-4 pr-12 rounded-xl border-gray-200 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 resize-none"
               placeholder="Partagez votre avis..."
               rows={3}
               required
             ></textarea>
             <button 
                type="submit"
                className="absolute bottom-3 right-3 bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
             >
                <Send className="h-4 w-4" />
             </button>
           </form>

           {/* Comments List */}
           <div className="space-y-6">
              {post.comments.length === 0 ? (
                <p className="text-center text-gray-500 italic">Soyez le premier à commenter !</p>
              ) : (
                post.comments.map((comment) => (
                  <div key={comment.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                     <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-gray-900">{comment.author}</span>
                        <span className="text-xs text-gray-400">{new Date(comment.date).toLocaleDateString()}</span>
                     </div>
                     <p className="text-gray-600 text-sm">{comment.text}</p>
                  </div>
                ))
              )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default ArticleView;
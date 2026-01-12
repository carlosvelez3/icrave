import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import VideoPlayer from '../components/VideoPlayer';
import { blogPosts } from '../data/siteData';

interface BlogPostProps {
  postId: string;
  onNavigate: (page: string) => void;
}

export default function BlogPost({ postId, onNavigate }: BlogPostProps) {
  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-stone-900 mb-4">Post Not Found</h1>
          <Button variant="primary" onClick={() => onNavigate('blog')}>
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => onNavigate('blog')}
            className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </button>

          <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600 mb-6">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag className="h-4 w-4" />
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-medium">
                {post.category}
              </span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {post.video && (
            <div className="mb-8">
              <VideoPlayer
                src={post.video}
                poster={post.videoPoster}
                autoplay={false}
                muted={true}
                loop={false}
                controls={true}
                aspectRatio="16/9"
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-stone-700 leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-sm text-stone-600 mb-1">Written by</p>
                <p className="text-lg font-semibold text-stone-900">{post.author}</p>
              </div>
              <Button variant="primary" onClick={() => onNavigate('blog')}>
                View All Posts
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section background="cream">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-lg text-stone-600 mb-6">
            Follow us for more stories, updates, and coffee insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => onNavigate('contact')}>
              Get in Touch
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate('menu')}>
              View Menu
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}

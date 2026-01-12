import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import { blogPosts } from '../data/siteData';

interface BlogProps {
  onNavigate: (page: string, postId?: string) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-stone-800 via-stone-900 to-amber-900 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            The iCrave Journal
          </h1>
          <p className="text-xl md:text-2xl text-stone-200">
            Stories, insights, and updates from our cafe
          </p>
        </div>
      </section>

      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={post.id}
                hover
                className={index === 0 ? 'md:col-span-2' : ''}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-4 text-sm text-stone-600 mb-4">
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
                      <span>{post.category}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-3">
                    {post.title}
                  </h2>
                  <p className="text-stone-600 leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => onNavigate('blog-post', post.id)}
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

import { Star } from 'lucide-react';
import { Testimonial } from '../data/siteData';
import Card from './Card';
import VideoPlayer from './VideoPlayer';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card>
      {testimonial.video ? (
        <div className="space-y-4">
          <VideoPlayer
            src={testimonial.video}
            poster={testimonial.videoPoster}
            autoplay={false}
            muted={true}
            loop={false}
            controls={true}
            aspectRatio="16/9"
            className="mb-4"
          />
          <div className="flex gap-1 mb-3">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <p className="text-amber-50 font-semibold">
            — {testimonial.name}
          </p>
        </div>
      ) : (
        <>
          <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <p className="text-amber-100 leading-relaxed mb-4 italic">
            "{testimonial.text}"
          </p>
          <p className="text-amber-50 font-semibold">
            — {testimonial.name}
          </p>
        </>
      )}
    </Card>
  );
}

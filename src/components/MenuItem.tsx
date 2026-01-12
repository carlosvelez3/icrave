import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { MenuItem as MenuItemType } from '../data/menuData';
import VideoPlayer from './VideoPlayer';

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <div className="group">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-stone-900 group-hover:text-amber-700 transition-colors">
                {item.name}
              </h3>
              {item.video && (
                <button
                  onClick={() => setShowVideo(true)}
                  className="p-1 bg-amber-100 hover:bg-amber-200 rounded-full transition-colors"
                  aria-label={`Watch ${item.name} video`}
                >
                  <Play className="h-4 w-4 text-amber-700" />
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-stone-600 leading-relaxed">
              {item.description}
            </p>
            {item.tags && item.tags.length > 0 && (
              <div className="mt-2 flex gap-2">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex-shrink-0">
            <span className="text-lg font-semibold text-amber-700">
              ${item.price}
            </span>
          </div>
        </div>
      </div>

      {showVideo && item.video && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-amber-300 transition-colors"
              aria-label="Close video"
            >
              <X className="h-8 w-8" />
            </button>
            <VideoPlayer
              src={item.video}
              poster={item.videoPoster}
              autoplay={true}
              muted={false}
              loop={false}
              controls={true}
              aspectRatio="16/9"
            />
          </div>
        </div>
      )}
    </>
  );
}

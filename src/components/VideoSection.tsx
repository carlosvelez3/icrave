import VideoPlayer from './VideoPlayer';

interface Video {
  id: string;
  title: string;
  description?: string;
  src: string;
  poster?: string;
}

interface VideoSectionProps {
  videos: Video[];
  title?: string;
  subtitle?: string;
  columns?: 1 | 2 | 3;
}

export default function VideoSection({
  videos,
  title,
  subtitle,
  columns = 2
}: VideoSectionProps) {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  }[columns];

  return (
    <div>
      {(title || subtitle) && (
        <div className="text-center mb-12">
          {title && (
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className={`grid ${gridClass} gap-8`}>
        {videos.map(video => (
          <div key={video.id} className="space-y-4">
            <VideoPlayer
              src={video.src}
              poster={video.poster}
              autoplay={false}
              muted={true}
              loop={false}
              controls={true}
              aspectRatio="16/9"
            />
            {(video.title || video.description) && (
              <div>
                {video.title && (
                  <h3 className="text-xl font-bold text-stone-900 mb-2">
                    {video.title}
                  </h3>
                )}
                {video.description && (
                  <p className="text-stone-600 leading-relaxed">
                    {video.description}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

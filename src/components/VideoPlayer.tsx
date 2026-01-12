import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

interface VideoSource {
  src: string;
  type: string;
}

interface VideoPlayerProps {
  src?: string;
  sources?: VideoSource[];
  poster?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  aspectRatio?: '16/9' | '4/3' | '1/1' | 'full';
  objectFit?: 'cover' | 'contain';
  preload?: 'auto' | 'metadata' | 'none';
  width?: number;
  height?: number;
}

export default function VideoPlayer({
  src,
  sources,
  poster,
  autoplay = false,
  muted = true,
  loop = true,
  controls = true,
  className = '',
  aspectRatio = '16/9',
  objectFit = 'cover',
  preload = 'metadata',
  width,
  height
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isMuted, setIsMuted] = useState(muted);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleError = () => {
      setHasError(true);
      setIsLoading(false);
    };

    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const aspectRatioClass = aspectRatio === 'full'
    ? 'h-full w-full'
    : `aspect-[${aspectRatio}]`;

  if (hasError) {
    return (
      <div className={`${aspectRatioClass} ${className} bg-stone-200 flex items-center justify-center rounded-lg`}>
        <p className="text-stone-600">Video unavailable</p>
      </div>
    );
  }

  return (
    <div className={`relative ${aspectRatioClass} ${className} group overflow-hidden rounded-lg`}>
      <video
        ref={videoRef}
        poster={poster}
        autoPlay={autoplay}
        muted={muted}
        loop={loop}
        playsInline
        preload={preload}
        width={width}
        height={height}
        className={`w-full h-full object-${objectFit}`}
        onClick={togglePlay}
        style={{
          willChange: 'transform',
          transform: 'translateZ(0)'
        }}
      >
        {sources ? (
          sources.map((source, index) => (
            <source key={index} src={source.src} type={source.type} />
          ))
        ) : src ? (
          <source src={src} type="video/mp4" />
        ) : null}
        Your browser does not support the video tag.
      </video>

      {isLoading && (
        <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}

      {controls && !isLoading && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 text-stone-900" />
              ) : (
                <Play className="h-5 w-5 text-stone-900" />
              )}
            </button>

            <button
              onClick={toggleMute}
              className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5 text-stone-900" />
              ) : (
                <Volume2 className="h-5 w-5 text-stone-900" />
              )}
            </button>

            <div className="flex-1" />

            <button
              onClick={toggleFullscreen}
              className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
              aria-label="Fullscreen"
            >
              <Maximize className="h-5 w-5 text-stone-900" />
            </button>
          </div>
        </div>
      )}

      {!isPlaying && !isLoading && !autoplay && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/40"
          aria-label="Play video"
        >
          <div className="p-6 bg-white/90 rounded-full">
            <Play className="h-12 w-12 text-stone-900" />
          </div>
        </button>
      )}
    </div>
  );
}

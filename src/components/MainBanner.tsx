import { ChevronDown } from 'lucide-react';

interface MainBannerProps {
  onNavigate: (page: string) => void;
  backgroundVideo?: string;
  backgroundImage?: string;
  useVideo?: boolean;
}

export default function MainBanner({
  onNavigate,
  backgroundVideo = '/whatsapp_video_2025-12-06_at_13.07.35_f9b88a4f.mp4',
  backgroundImage = 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1920',
  useVideo = false
}: MainBannerProps) {

  return (
    <section className="relative text-white h-screen overflow-hidden">
      {useVideo ? (
        <>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover z-10"
            style={{
              willChange: 'transform',
              transform: 'translateZ(0)',
              filter: 'brightness(1.5) contrast(1.05)'
            }}
          >
            <source src={backgroundVideo} type="video/mp4; codecs=avc1.42E01E,mp4a.40.2" />
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 z-10"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
        </>
      )}

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="relative">
          <div className="relative inline-block handwriting-container">
              <style>
                {`
                  @import url('https://fonts.googleapis.com/css2?family=Allura&display=swap');

                  .handwriting-container {
                    font-family: 'Allura', cursive;
                    font-size: 120px;
                    font-weight: 400;
                    color: rgba(245, 245, 244, 0.95);
                    filter: drop-shadow(0 3px 12px rgba(0, 0, 0, 0.6)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));
                    white-space: nowrap;
                    letter-spacing: 0.05em;
                    font-style: italic;
                  }

                  .handwriting-text {
                    display: inline-block;
                    position: relative;
                  }

                  .handwriting-letter {
                    display: inline-block;
                    opacity: 0;
                    transform: translateY(10px);
                  }

                  /* Individual letter animations with handwriting effect */
                  .handwriting-letter:nth-child(1) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0s; }
                  .handwriting-letter:nth-child(2) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.18s; }
                  .handwriting-letter:nth-child(3) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.36s; }
                  .handwriting-letter:nth-child(4) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.54s; }
                  .handwriting-letter:nth-child(5) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.72s; }
                  .handwriting-letter:nth-child(6) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 0.90s; }
                  .handwriting-letter:nth-child(7) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 1.15s; }
                  .handwriting-letter:nth-child(8) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 1.33s; }
                  .handwriting-letter:nth-child(9) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 1.51s; }
                  .handwriting-letter:nth-child(10) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 1.69s; }
                  .handwriting-letter:nth-child(11) { animation: writeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards 1.87s; }

                  @keyframes writeIn {
                    0% {
                      opacity: 0;
                      transform: translateY(8px) translateX(-3px) scale(0.92) rotate(-2deg);
                      filter: blur(2px);
                    }
                    40% {
                      opacity: 0.5;
                      transform: translateY(2px) translateX(-1px) scale(0.98) rotate(-0.5deg);
                      filter: blur(0.5px);
                    }
                    70% {
                      opacity: 0.9;
                      transform: translateY(-1px) translateX(0px) scale(1.01) rotate(0.3deg);
                      filter: blur(0px);
                    }
                    100% {
                      opacity: 1;
                      transform: translateY(0) translateX(0) scale(1) rotate(0deg);
                      filter: blur(0px);
                    }
                  }

                  @media (min-width: 768px) {
                    .handwriting-container {
                      font-size: 150px;
                    }
                  }

                  @media (min-width: 1024px) {
                    .handwriting-container {
                      font-size: 190px;
                    }
                  }
                `}
              </style>
              <div className="handwriting-text">
                <span className="handwriting-letter">i</span>
                <span className="handwriting-letter">C</span>
                <span className="handwriting-letter">r</span>
                <span className="handwriting-letter">a</span>
                <span className="handwriting-letter">v</span>
                <span className="handwriting-letter">e</span>
                <span className="handwriting-letter"> </span>
                <span className="handwriting-letter">C</span>
                <span className="handwriting-letter">a</span>
                <span className="handwriting-letter">f</span>
                <span className="handwriting-letter">é</span>
              </div>
            </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="h-10 w-10 text-white opacity-70 drop-shadow-lg" />
      </div>
    </section>
  );
}

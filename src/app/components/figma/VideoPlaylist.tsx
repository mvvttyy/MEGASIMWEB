import React, { useState, useRef, useEffect } from 'react'

interface VideoPlaylistProps {
  sources: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function VideoPlaylist({ sources, className, style }: VideoPlaylistProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % sources.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(e => {
        // Fallback for browsers that block autoplay
        console.log("Autoplay check:", e);
      });
    }
  }, [currentIndex]);

  return (
    <video
      ref={videoRef}
      src={sources[currentIndex]}
      className={`object-cover ${className ?? ''}`}
      style={style}
      muted
      playsInline
      onEnded={handleEnded}
      autoPlay
    />
  );
}

import React, { useState } from 'react'

interface VideoWithFallbackProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  fallbackImage?: string;
}

export function VideoWithFallback(props: VideoWithFallbackProps) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, poster, className, style, fallbackImage, ...rest } = props

  if (didError) {
    return (
      <div
        className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
        style={style}
      >
        <div className="flex items-center justify-center w-full h-full text-gray-400">
          Video no disponible
        </div>
      </div>
    )
  }

  return (
    <video
      src={src}
      poster={poster}
      className={`object-cover ${className ?? ''}`}
      style={style}
      autoPlay
      loop
      muted
      playsInline
      onError={handleError}
      {...rest}
    />
  )
}

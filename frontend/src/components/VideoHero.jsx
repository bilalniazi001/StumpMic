import React from 'react';

const VideoHero = ({ title, subtitle, videoUrl }) => {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 h-full w-full object-cover opacity-60"
      >
        <source src={videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-cricket-player-hitting-a-ball-in-slow-motion-23533-large.mp4"} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-5xl md:text-7xl lg:text-8xl font-black italic text-primary drop-shadow-2xl animate-pulse">
          {title || "STUMP MIC"}
        </h1>
        <p className="mb-8 max-w-2xl text-lg md:text-2xl font-bold uppercase tracking-widest text-white/90">
          {subtitle || "The Ultimate Destination for Global Cricket Coverage"}
        </p>
        <div className="flex gap-4">
          <button className="btn-primary">
            Live Matches
          </button>
          <button className="px-8 py-2 border-2 border-white text-white font-bold italic uppercase hover:bg-white hover:text-black transition-all">
            Browse Sports
          </button>
        </div>
      </div>

      {/* Decorative Diagonal Slash */}
      <div className="absolute bottom-0 right-0 w-1/3 h-2 bg-primary transform skew-x-[45deg] origin-bottom-right" />
    </div>
  );
};

export default VideoHero;

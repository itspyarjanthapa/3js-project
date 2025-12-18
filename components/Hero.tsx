"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2;
  }, []);

  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <Image
          src={"/title.png"}
          alt="logo"
          height={300}
          width={300}
          className="w-auto h-auto"
        />
      </div>

      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        playsInline
        autoPlay
        muted
        className="w-full h-auto"
      />

      <button>Buy</button>

      <p>From $1599 or $133/month for 12 montths </p>
    </section>
  );
};

export default Hero;

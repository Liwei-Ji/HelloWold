import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import earth from '../assets/earth.jpg';

const Sky: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudLayerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 雲層緩慢、夢幻的移動效果
      gsap.to(cloudLayerRef.current, {
        scale: 1.1,
        y: -10,
        duration: 20,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });

      // 當圖片載入完成後淡入
      if (isLoaded) {
        gsap.to(cloudLayerRef.current, {
          opacity: 1,
          duration: 1.5,
          ease: "power2.out"
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#0a1120]">

      {/* 
        圖層 1：漸層基底 (大氣層深色調)
        從深邃太空中過渡到大氣邊緣藍
      */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1D3F] via-[#2A4B8D] to-[#6DA9E4] z-0" />

      {/* 
        圖層 2：光源
        從左上角發出的柔和暖光，模擬高空陽光。
      */}
      <div className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] bg-white rounded-full blur-[120px] opacity-30 mix-blend-screen z-10" />

      {/* 
        圖層 3：雲海紋理 (NASA Earth Image)
        來源：https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg
        NASA Image Usage Policy: https://www.nasa.gov/multimedia/guidelines/index.html
      */}
      <div
        ref={cloudLayerRef}
        className="absolute inset-0 z-20 opacity-0"
      >
        <img
          src={earth}
          alt="Earth Clouds"
          className="w-full h-full object-cover"
          onLoad={() => setIsLoaded(true)}
          style={{
            mixBlendMode: 'overlay',
            filter: 'contrast(1.1) brightness(1.0) saturate(1.1)'
          }}
        />
      </div>

      {/* 
        圖層 4：調色覆蓋層
        透過微弱的藍色高光增加層次感
      */}
      <div className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-transparent via-transparent to-[#38bdf8]/15 mix-blend-soft-light" />

    </div>
  );
};

export default Sky;
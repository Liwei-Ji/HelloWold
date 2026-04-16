import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Sky from './Sky';

// 註冊 ScrollTrigger 套件
gsap.registerPlugin(ScrollTrigger);

const PlaneWindowScene: React.FC = () => {
  const sceneRef = useRef<HTMLElement>(null);
  const cabinRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: '+=4000', // 滾動距離
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // --- 動畫序列 ---
      // 1. 縮放/穿越飛行效果
      // 將整個機艙層大幅放大，模擬飛出窗外的感覺。
      tl.to(cabinRef.current, {
        scale: 50,
        ease: 'power3.in',
        duration: 10,
      })

        // 2. 穿越時淡出牆壁紋理
        // 防止像素化，並使過渡到背景時更加平滑。
        .to(wallRef.current, {
          opacity: 0,
          duration: 3,
          ease: 'power2.in',
        }, "-=4");

    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sceneRef} className="relative w-full h-[100vh] overflow-hidden bg-slate-900">

      {/* 
        圖層 1：背景組件
        這是自定義的背景組件，位於機艙牆壁的後方。
      */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Sky />
      </div>

      {/* 
        圖層 2：機艙 (前景)
        此層包含牆壁和窗框。
      */}
      <div
        ref={cabinRef}
        className="relative z-10 w-full h-full flex items-center justify-center origin-center"
      >
        {/* 
           牆壁遮罩
           內部牆壁的視覺表現。
           遮罩創造了窗戶的孔洞。
        */}
        <div
          ref={wallRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[150vmax] h-[150vmax] relative"
            style={{
              // 使用 SVG Mask 實現精確的圓角矩形挖洞效果
              maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='white'/%3E%3Crect x='50%25' y='50%25' width='390' height='590' rx='120' fill='black' transform='translate(-195, -295)'/%3E%3C/mask%3E%3C/svg%3E")`,
              WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Cmask id='m'%3E%3Crect width='100%25' height='100%25' fill='white'/%3E%3Crect x='50%25' y='50%25' width='390' height='590' rx='120' fill='black' transform='translate(-195, -295)'/%3E%3C/mask%3E%3Crect width='100%25' height='100%25' mask='url(%23m)' fill='black'/%3E%3C/svg%3E")`,
            }}
          >
            {/* 牆壁底色 */}
            <div className="absolute inset-0 bg-[#121417]"></div>

            {/* 牆壁紋理 */}
            <div className="absolute inset-0 noise-texture opacity-20 mix-blend-soft-light"></div>
            <div className="absolute inset-0 noise-texture opacity-10 mix-blend-multiply"></div>

            {/* 機艙環境光 */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/5"></div>
          </div>
        </div>

        {/* 
           窗框組件
           實際上位於牆壁孔洞的上方。
        */}
        <div className="relative w-[390px] h-[590px] rounded-[120px] z-20">

          {/* 1. 外框 */}
          <div className="absolute -inset-[20px] rounded-[140px] border-[24px] border-[#1a1d21]"></div>

          {/* 2. 內框斜角 (調深亮度以適應暗色主題) */}
          <div className="absolute -inset-[4px] rounded-[124px] border-[8px] border-slate-200 shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)]"></div>

          {/* 3. 橡膠墊圈 (密封條) */}
          <div className="absolute inset-[0px] rounded-[120px] border-[3px] border-[#111] opacity-95"></div>

          {/* 4. 玻璃區域 */}
          <div className="absolute inset-[3px] rounded-[117px] overflow-hidden bg-transparent">

            {/* 玻璃反射 (靜態) - 降低不透明度以提高可視性 */}
            <div className="absolute inset-0 glass-reflection opacity-40 z-10 pointer-events-none"></div>

            {/* 刮痕/瑕疵 - 非常微細 */}
            <div className="absolute inset-0 noise-texture opacity-10 mix-blend-overlay z-10 pointer-events-none"></div>

            {/* 暗角 (內陰影) - 降低不透明度以免中心過暗 */}
            <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.4)] z-20 pointer-events-none"></div>

            {/* 邊緣冰晶/霜 (可選細節) */}
            <div className="absolute inset-0 rounded-[117px] shadow-[inset_0_0_15px_rgba(255,255,255,0.4)] z-10 pointer-events-none"></div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default PlaneWindowScene;
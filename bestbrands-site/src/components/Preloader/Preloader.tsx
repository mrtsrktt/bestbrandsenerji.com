import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import styles from './Preloader.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(CustomEase);
  if (!CustomEase.get('myEase')) {
    CustomEase.create('myEase', '0.28, 0.11, 0.32, 1');
  }
}

interface PreloaderProps {
  onReveal?: () => void;
  onComplete?: () => void;
}

const decodeWithTimeout = (images: Array<HTMLImageElement | null>, timeoutMs: number) => {
  const decoders = images.map((img) => {
    if (!img) return Promise.resolve();
    if (typeof img.decode === 'function') {
      return img.decode().catch(() => {});
    }
    if (img.complete) return Promise.resolve();
    return new Promise<void>((resolve) => {
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });
  });

  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs));
  return Promise.race([Promise.all(decoders).then(() => undefined), timeout]);
};

export const Preloader: React.FC<PreloaderProps> = ({ onReveal, onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  // GPU-hızlandırmalı logo katman referansları (600x299 tuval oranında birebir katmanlar)
  const typoSubRef = useRef<HTMLImageElement>(null);
  const typoBrandsRef = useRef<HTMLImageElement>(null);
  const typoBestRef = useRef<HTMLImageElement>(null);
  const emblemRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    // Başlangıç scroll kilidi
    document.documentElement.classList.add('preloader-active');
    document.body.classList.add('scroll-locked');
    window.scrollTo(0, 0);

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let tl: gsap.core.Timeline | null = null;

    const fontsReady = document.fonts?.ready?.catch(() => {}) ?? Promise.resolve();
    const imagesReady = decodeWithTimeout(
      [typoBestRef.current, typoBrandsRef.current, typoSubRef.current, emblemRef.current],
      600,
    );

    Promise.all([fontsReady, imagesReady]).then(() => {
      if (cancelled) return;

      // SVG dokuları GPU'ya yerleştikten sonra temiz bir karede zaman çizelgesini başlat
      raf1 = requestAnimationFrame(() => {
        if (cancelled) return;
        raf2 = requestAnimationFrame(() => {
          if (cancelled) return;

          tl = gsap.timeline({
            defaults: { force3D: true },
            onComplete: () => {
              document.documentElement.classList.remove('preloader-active');
              document.body.classList.remove('scroll-locked');
              setIsVisible(false);
              onComplete?.();
              if (window.location.hash) {
                const targetId = decodeURIComponent(window.location.hash.slice(1));
                requestAnimationFrame(() => {
                  document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
                });
              }
            },
          });

          // 1. Başlangıç: Tüm logo öğeleri kristal netliğinde görünür
          tl.set(containerRef.current, { autoAlpha: 1 });

          // 2. Faz 1: Tipografi Satırlarının Maske İçinden Aşağı Kayarak Ayrılması (Stagger)
          // SVG viewBox (600x299) oranlarına birebir eşdeğer GPU transform yüzdeleri
          tl.to(typoSubRef.current, {
            yPercent: 20.0669,
            autoAlpha: 0,
            duration: 0.35,
            ease: 'power2.in',
            delay: 0.35,
          })
            .to(
              typoBrandsRef.current,
              {
                yPercent: 26.7559,
                autoAlpha: 0,
                duration: 0.42,
                ease: 'power2.in',
              },
              '-=0.18',
            )
            .to(
              typoBestRef.current,
              {
                yPercent: 30.1003,
                autoAlpha: 0,
                duration: 0.45,
                ease: 'power2.in',
              },
              '-=0.22',
            )

            // 3. Faz 2: Kalan Enerji Ambleminin Merkeze Kusursuz Akışı (-171.5 / 600 = -28.5833%)
            .to(
              emblemRef.current,
              {
                xPercent: -28.5833,
                duration: 0.6,
                ease: 'myEase',
              },
              '-=0.15',
            )

            // 4. Faz 3: Amblem merkezde hafifçe büyür ve yumuşakça kaybolur (471.5/600, 150/299).
            .to(
              emblemRef.current,
              {
                scale: 1.08,
                transformOrigin: '78.5833% 50.1672%',
                duration: 0.4,
                ease: 'power1.out',
              },
              '+=0.04',
            )
            .to(
              emblemRef.current,
              {
                autoAlpha: 0,
                duration: 0.35,
                ease: 'power1.inOut',
              },
              '+=0.02',
            )

            // 5. Faz 4: Yeşil perde yukarı kayarak hero alanını açar.
            .to(
              curtainRef.current,
              {
                yPercent: -100,
                duration: 1.0,
                ease: 'myEase',
              },
              '-=0.12',
            )

            // Hero, perde kalkmaya başladığı anda oynatılır.
            .addLabel('reveal', '<')
            .to(
              backdropRef.current,
              {
                autoAlpha: 0,
                duration: 0.8,
                ease: 'myEase',
              },
              '<',
            )
            .call(
              () => {
                onReveal?.();
              },
              undefined,
              'reveal',
            );
        });
      });
    });

    return () => {
      cancelled = true;
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (tl) tl.kill();
      document.documentElement.classList.remove('preloader-active');
      document.body.classList.remove('scroll-locked');
    };
  }, [onReveal, onComplete]);

  if (!isVisible) return null;

  return (
    <div ref={containerRef} className={styles.preloader} aria-label="Best Brands Yükleniyor">
      {/* 1. GPU Katmanlı Logo Kapsayıcısı */}
      <div className={styles.logoWrapper} aria-hidden="true">
        <div className={styles.typoClip}>
          <img
            ref={typoBestRef}
            src="/assets/brand/loader-best.svg"
            alt=""
            width={600}
            height={299}
            decoding="sync"
            fetchPriority="high"
            className={styles.logoLayer}
          />
          <img
            ref={typoBrandsRef}
            src="/assets/brand/loader-brands.svg"
            alt=""
            width={600}
            height={299}
            decoding="sync"
            fetchPriority="high"
            className={styles.logoLayer}
          />
          <img
            ref={typoSubRef}
            src="/assets/brand/loader-energy-group.svg"
            alt=""
            width={600}
            height={299}
            decoding="sync"
            fetchPriority="high"
            className={styles.logoLayer}
          />
        </div>

        <img
          ref={emblemRef}
          src="/assets/brand/loader-emblem.svg"
          alt=""
          width={600}
          height={299}
          decoding="sync"
          fetchPriority="high"
          className={styles.logoLayer}
        />
      </div>

      {/* Marka yeşili intro zemini */}
      <div ref={curtainRef} className={styles.preloaderCurtain} />

      {/* Perde kalkarken hero ile yeşil zemin arasındaki yumuşak geçiş */}
      <div ref={backdropRef} className={styles.preloaderBackdrop} />
    </div>
  );
};

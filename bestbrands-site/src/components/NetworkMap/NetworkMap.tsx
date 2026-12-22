import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { solarPlants } from '../../data/solarPlants';
import styles from './NetworkMap.module.css';

export type LocationType = 'solar' | 'car' | 'hq';

// Kaynak Bilgileri (Kullanıcı arayüzünde gösterilmez; iç dokümantasyon referansıdır):
// - Kurulu güçler: KAP 2026 Q3 Faaliyet Raporu (https://www.kap.org.tr/tr/api/file/download/4028328ca17e4f5d01a18cef21267bf0)
// - Arazi alanları: Best Brands Enerji Portföy Sayfası (https://bestbrandsenerji.com/portfolio/)
// - Gürcistan Gardabani GES: KAP 1706278 (03.12.2026) — Slov Energy Georgia LTD (%100 bağlı ortaklık), 50 MW (AC), Gardabani Belediyesi
export interface LocationItem {
  id: string;
  name: string;
  lat: number;
  lon: number;
  type: LocationType;
  label?: 'left' | 'right';
  dx?: number;
  dy?: number;
  province: string;
  // Solar
  mediaBase?: string;
  rawCapacityMWp?: number;
  installedCapacityLabel?: string;
  subsidiaryName?: string;
  countryLabel?: string;
  areaDönüm?: number;
  isGroupTotal?: boolean;
  groupName?: string;
  scopeNote?: string;
  // Car
  targetDate?: string;
  isProvisionalDraft?: boolean;
  provisionalNote?: string;
  // HQ / General
  description?: string;
}

interface CardPlacement {
  x: number;
  y: number;
  side: 'right' | 'left' | 'top' | 'bottom';
  pointerOffset: number;
}

function computeCardPlacement(
  pinX: number,
  pinY: number,
  containerW: number,
  containerH: number,
  cardW: number,
  cardH: number,
  labelDir: 'left' | 'right',
  pinBounds?: { left: number; right: number; centerY: number }
): CardPlacement {
  const isMobile = containerW < 720;
  let side: 'right' | 'left' | 'top' | 'bottom' = 'right';
  let x = 0;
  let y = 0;

  const anchorY = pinBounds ? pinBounds.centerY : pinY;

  if (isMobile) {
    if (anchorY > containerH * 0.52) {
      side = 'top';
      y = anchorY - cardH - 18;
    } else {
      side = 'bottom';
      y = anchorY + 24;
    }
    x = pinX - cardW / 2;
  } else {
    const pinRightExtent = pinBounds
      ? pinBounds.right
      : labelDir === 'right'
      ? pinX + 125
      : pinX + 20;
    const pinLeftExtent = pinBounds
      ? pinBounds.left
      : labelDir === 'left'
      ? pinX - 125
      : pinX - 20;

    const spaceRight = containerW - pinRightExtent;
    const spaceLeft = pinLeftExtent;

    if (spaceRight >= cardW + 16) {
      side = 'right';
      x = pinRightExtent + 12;
      y = anchorY - cardH / 2;
    } else if (spaceLeft >= cardW + 16) {
      side = 'left';
      x = pinLeftExtent - cardW - 12;
      y = anchorY - cardH / 2;
    } else {
      if (anchorY > containerH * 0.5) {
        side = 'top';
        y = anchorY - cardH - 20;
      } else {
        side = 'bottom';
        y = anchorY + 26;
      }
      x = pinX - cardW / 2;
    }
  }

  const clampedX = Math.max(12, Math.min(containerW - cardW - 12, x));
  const clampedY = Math.max(12, Math.min(containerH - cardH - 12, y));

  let pointerOffset = 24;
  if (side === 'right' || side === 'left') {
    pointerOffset = Math.max(16, Math.min(cardH - 16, anchorY - clampedY));
  } else {
    pointerOffset = Math.max(16, Math.min(cardW - 16, pinX - clampedX));
  }

  return {
    x: clampedX,
    y: clampedY,
    side,
    pointerOffset,
  };
}

const LOCATIONS: LocationItem[] = [
  ...solarPlants,
  {
    id: 'gardabani-ges',
    name: 'Gardabani GES',
    lat: 41.46,
    lon: 45.09,
    type: 'solar',
    label: 'left',
    dx: -12,
    dy: -16,
    province: 'Gardabani, Gürcistan',
    countryLabel: 'Gürcistan',
    installedCapacityLabel: '50 MW (AC)',
    subsidiaryName: 'Slov Energy Georgia LTD (%100)',
    description: 'Gürcistan’ın Gardabani Belediyesi’nde inşa ve işletme sürecindeki güneş enerjisi santrali yatırımı.',
  },
  {
    id: 'igdir-merkez',
    name: 'Iğdır Merkez',
    lat: 39.92,
    lon: 44.04,
    type: 'car',
    dx: 24,
    dy: 10,
    province: 'Iğdır',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'agri-merkez',
    name: 'Ağrı Merkez',
    lat: 39.72,
    lon: 43.05,
    type: 'car',
    label: 'left',
    dx: 30,
    dy: 18,
    province: 'Ağrı',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'erzurum-merkez',
    name: 'Erzurum Merkez',
    lat: 39.90,
    lon: 41.27,
    type: 'car',
    label: 'left',
    dx: -34,
    dy: 30,
    province: 'Erzurum',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'oltu',
    name: 'Oltu',
    lat: 40.55,
    lon: 42.00,
    type: 'car',
    label: 'left',
    dx: 34,
    dy: -12,
    province: 'Erzurum',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'kars-merkez',
    name: 'Kars Merkez',
    lat: 40.60,
    lon: 43.10,
    type: 'car',
    dx: 28,
    dy: 0,
    province: 'Kars',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'bitlis-merkez',
    name: 'Bitlis Merkez',
    lat: 38.40,
    lon: 42.11,
    type: 'car',
    label: 'left',
    dx: -44,
    dy: 34,
    province: 'Bitlis',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'ardahan-merkez',
    name: 'Ardahan Merkez',
    lat: 41.11,
    lon: 42.70,
    type: 'car',
    dx: 4,
    dy: -28,
    province: 'Ardahan',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'van-merkez',
    name: 'Van Merkez',
    lat: 38.50,
    lon: 43.38,
    type: 'car',
    label: 'left',
    dx: 38,
    dy: 32,
    province: 'Van',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'ercis',
    name: 'Erciş',
    lat: 39.03,
    lon: 43.36,
    type: 'car',
    label: 'left',
    dx: -38,
    dy: -18,
    province: 'Van',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
  },
  {
    id: 'eskisehir-merkez-1',
    name: 'Eskişehir Merkez 1',
    lat: 39.77,
    lon: 30.49,
    type: 'car',
    label: 'left',
    dx: -40,
    dy: 28,
    province: 'Eskişehir',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
    isProvisionalDraft: true,
    provisionalNote: 'KAP bildirimine göre planlanan il taslağıdır; kesin lokasyon kamuya açık değildir.',
  },
  {
    id: 'eskisehir-merkez-2',
    name: 'Eskişehir Merkez 2',
    lat: 39.77,
    lon: 30.60,
    type: 'car',
    dx: 42,
    dy: 26,
    province: 'Eskişehir',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
    isProvisionalDraft: true,
    provisionalNote: 'KAP bildirimine göre planlanan il taslağıdır; kesin lokasyon kamuya açık değildir.',
  },
  {
    id: 'sivrihisar',
    name: 'Sivrihisar',
    lat: 39.45,
    lon: 31.54,
    type: 'car',
    dx: 28,
    dy: 28,
    province: 'Eskişehir',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
    isProvisionalDraft: true,
    provisionalNote: 'KAP bildirimine göre planlanan il taslağıdır; kesin lokasyon kamuya açık değildir.',
  },
  {
    id: 'bilecik-merkez',
    name: 'Bilecik Merkez',
    lat: 40.14,
    lon: 29.98,
    type: 'car',
    label: 'left',
    dx: -35,
    dy: -22,
    province: 'Bilecik',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
    isProvisionalDraft: true,
    provisionalNote: 'KAP bildirimine göre planlanan il taslağıdır; kesin lokasyon kamuya açık değildir.',
  },
  {
    id: 'bozuyuk',
    name: 'Bozüyük',
    lat: 39.91,
    lon: 30.04,
    type: 'car',
    dx: 18,
    dy: 16,
    province: 'Bilecik',
    targetDate: 'Hedeflenen başlangıç: Ağustos 2027',
    isProvisionalDraft: true,
    provisionalNote: 'KAP bildirimine göre planlanan il taslağıdır; kesin lokasyon kamuya açık değildir.',
  },
  {
    id: 'holding-merkezi',
    name: 'Holding Merkezi',
    lat: 41.09,
    lon: 29.09,
    type: 'hq',
    province: 'İstanbul',
    description: 'Best Brands Enerji Grubu Genel Merkezi',
  },
];

const BOUNDS = { west: 24, east: 47, north: 44, south: 34 };

const PIN_LAYOUT: Record<string, { beamH: number; label: 'left' | 'right'; dir?: 'up' | 'down' }> = {
  // Batı ve İç Anadolu
  'holding-merkezi': { beamH: 48, label: 'right' },
  'bilecik-merkez': { beamH: 76, label: 'left' },
  'pazaryeri-ges': { beamH: 46, label: 'right' },
  'bozuyuk': { beamH: 26, label: 'left', dir: 'down' },
  'eskisehir-merkez-1': { beamH: 50, label: 'left', dir: 'down' },
  'eskisehir-merkez-2': { beamH: 22, label: 'right' },
  'sivrihisar': { beamH: 18, label: 'right' },
  'yalvac-ges': { beamH: 44, label: 'right' },
  'yahyali-ges': { beamH: 48, label: 'right' },
  // Doğu Anadolu ve Gürcistan
  'gardabani-ges': { beamH: 48, label: 'left' },
  'ardahan-merkez': { beamH: 44, label: 'left' },
  'oltu': { beamH: 42, label: 'left' },
  'kars-merkez': { beamH: 34, label: 'right' },
  'aziziye-ges': { beamH: 58, label: 'left' },
  'tercan-ges': { beamH: 26, label: 'left' },
  'erzurum-merkez': { beamH: 18, label: 'right' },
  'igdir-merkez': { beamH: 38, label: 'right' },
  'agri-merkez': { beamH: 18, label: 'right' },
  'ercis': { beamH: 32, label: 'right' },
  'van-merkez': { beamH: 26, label: 'right' },
  'tatvan-ges': { beamH: 52, label: 'left' },
  'bitlis-merkez': { beamH: 26, label: 'left', dir: 'down' },
};

function Symbol({ type }: Pick<LocationItem, 'type'>) {
  if (type === 'solar') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m18.6 3-10 14h7.1L13.8 29 24 13.8h-7.1L18.6 3Z" />
      </svg>
    );
  }
  if (type === 'car') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="11.5" />
        <path className={styles.check} d="m10.2 16.4 3.7 3.7 8-8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 27V9l9-5 9 5v18M12 11h2m4 0h2m-8 5h2m4 0h2m-8 5h2m4 0h2" />
    </svg>
  );
}

export function NetworkMap({ ready = true }: { ready?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const pinsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const animationRef = useRef({ start: 0, playing: false, completed: false });
  const wakeRenderRef = useRef<() => void>(() => {});
  const [assetsReady, setAssetsReady] = useState(false);
  const [playId, setPlayId] = useState(0);
  const [stage, setStage] = useState<'idle' | 'flight' | 'network' | 'complete'>('idle');
  const [selectedLocation, setSelectedLocation] = useState<LocationItem | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const selectedLocationIdRef = useRef<string | null>(null);
  const cardAnchorRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardDimensionsRef = useRef<{ width: number; height: number }>({ width: 316, height: 232 });
  const lastCardStyleRef = useRef<{ transform: string; side: string; pointerOffset: string }>({
    transform: '',
    side: '',
    pointerOffset: '',
  });

  const closingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveredPinIdRef = useRef<string | null>(null);
  const isHoveringCardRef = useRef(false);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const solarVideoRef = useRef<HTMLVideoElement | null>(null);

  const isInteractive = stage === 'complete';

  const pinPositions = useMemo(
    () =>
      LOCATIONS.map((location) => ({
        ...location,
        x: ((location.lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * 100,
        y: ((BOUNDS.north - location.lat) / (BOUNDS.north - BOUNDS.south)) * 100,
      })),
    []
  );

  const play = useCallback(() => {
    if (!assetsReady || animationRef.current.playing) return;
    setSelectedLocation(null);
    selectedLocationIdRef.current = null;
    setPlayId((value) => value + 1);
    setStage('flight');
    animationRef.current = { start: performance.now(), playing: true, completed: false };
    wakeRenderRef.current();
  }, [assetsReady]);

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimeoutRef.current) {
      clearTimeout(hoverCloseTimeoutRef.current);
      hoverCloseTimeoutRef.current = null;
    }
  }, []);

  const ensureSolarVideoPlays = useCallback((video: HTMLVideoElement | null) => {
    if (!video || !video.paused) return;
    video.muted = true;
    video.play().catch((error) => {
      if (error.name !== 'AbortError' && video.isConnected) video.controls = true;
    });
  }, []);

  const cancelClosingAndResume = useCallback(() => {
    clearHoverCloseTimer();
    if (closingTimeoutRef.current) {
      clearTimeout(closingTimeoutRef.current);
      closingTimeoutRef.current = null;
    }
    setIsClosing(false);
    ensureSolarVideoPlays(solarVideoRef.current);
  }, [clearHoverCloseTimer, ensureSolarVideoPlays]);

  const openCard = useCallback(
    (pin: LocationItem, element: HTMLButtonElement | null) => {
      if (!isInteractive) return;
      clearHoverCloseTimer();
      if (closingTimeoutRef.current) {
        clearTimeout(closingTimeoutRef.current);
        closingTimeoutRef.current = null;
      }
      lastFocusedElementRef.current = element;
      setIsClosing(false);
      if (selectedLocationIdRef.current === pin.id) {
        if (pin.type === 'solar' && pin.mediaBase) {
          ensureSolarVideoPlays(solarVideoRef.current);
        }
        return;
      }
      lastCardStyleRef.current = { transform: '', side: '', pointerOffset: '' };
      setSelectedLocation(pin);
      selectedLocationIdRef.current = pin.id;
    },
    [isInteractive, clearHoverCloseTimer, ensureSolarVideoPlays]
  );

  const closeCard = useCallback(
    (restoreFocus = true) => {
      clearHoverCloseTimer();
      hoveredPinIdRef.current = null;
      isHoveringCardRef.current = false;
      if (closingTimeoutRef.current) clearTimeout(closingTimeoutRef.current);
      if (solarVideoRef.current) {
        solarVideoRef.current.pause();
      }
      setIsClosing(true);
      closingTimeoutRef.current = setTimeout(() => {
        setSelectedLocation(null);
        selectedLocationIdRef.current = null;
        setIsClosing(false);
        if (restoreFocus) {
          lastFocusedElementRef.current?.focus();
        }
      }, 180);
    },
    [clearHoverCloseTimer]
  );

  const scheduleSolarHoverClose = useCallback(
    (delayMs: number) => {
      clearHoverCloseTimer();
      hoverCloseTimeoutRef.current = setTimeout(() => {
        hoverCloseTimeoutRef.current = null;
        if (hoveredPinIdRef.current || isHoveringCardRef.current) return;
        closeCard(false);
      }, delayMs);
    },
    [clearHoverCloseTimer, closeCard]
  );

  useEffect(() => {
    if (selectedLocation?.type === 'solar' && selectedLocation.mediaBase) {
      ensureSolarVideoPlays(solarVideoRef.current);
    }
  }, [selectedLocation, ensureSolarVideoPlays]);

  useEffect(() => {
    return () => {
      clearHoverCloseTimer();
      if (closingTimeoutRef.current) clearTimeout(closingTimeoutRef.current);
    };
  }, [clearHoverCloseTimer]);

  const measureCard = useCallback((node: HTMLDivElement | null) => {
    cardRef.current = node;
    if (node) {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        cardDimensionsRef.current = { width: rect.width, height: rect.height };
      }
    }
  }, []);

  useEffect(() => {
    if (!selectedLocation) return;
    const handleClick = (e: MouseEvent) => {
      const cardEl = cardRef.current;
      if (!cardEl) return;
      const target = e.target as Node | null;
      if (cardEl.contains(target)) return;
      const isPinClick = pinsRef.current.some((p) => p && p.contains(target));
      if (isPinClick) return;
      closeCard();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCard();
      }
    };

    const timer = setTimeout(() => {
      window.addEventListener('click', handleClick);
    }, 50);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedLocation, closeCard]);

  useEffect(() => {
    if (!ready) return;
    const host = canvasHostRef.current,
      section = sectionRef.current;
    if (!host || !section) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene(),
      camera = new THREE.PerspectiveCamera(36, 1, 0.01, 80),
      loader = new THREE.TextureLoader();

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const scheduleIdle = (cb: () => void) => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        const id = (window as Window & { requestIdleCallback: (fn: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(cb, { timeout: 600 });
        return () => (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(id);
      }
      const id = setTimeout(cb, 80);
      return () => clearTimeout(id);
    };

    const geo = (lat: number, lon: number) =>
      new THREE.Vector3(
        Math.cos((lat * Math.PI) / 180) * Math.cos((lon * Math.PI) / 180),
        Math.sin((lat * Math.PI) / 180),
        -Math.cos((lat * Math.PI) / 180) * Math.sin((lon * Math.PI) / 180)
      ).normalize();

    // The WebGL globe is the intro. Decode off-thread & pre-warm GPU during idle so scrolling into view never stutters.
    let disposed = false;
    const cancelWarmups: Array<() => void> = [];
    let lastView = '';
    const warmTexture = (texture: THREE.Texture, onWarm?: () => void) => {
      const img = texture.image as HTMLImageElement | undefined;
      const runUpload = () => {
        if (disposed) return;
        const cancel = scheduleIdle(() => {
          if (disposed) return;
          renderer.initTexture(texture);
          onWarm?.();
        });
        cancelWarmups.push(cancel);
      };
      if (img && typeof img.decode === 'function') {
        img.decode().then(runUpload, runUpload);
      } else {
        runUpload();
      }
    };

    const allowFlight = () => {
      if (disposed) return;
      warmTexture(earthTexture, () => {
        if (disposed) return;
        lastView = '';
        renderer.compile(scene, camera);
        renderer.render(scene, camera);
        setAssetsReady(true);
        if (visibility.current) wakeRenderRef.current();
      });
    };
    const earthTexture = loader.load('/assets/earth-day-8k.jpg', allowFlight, undefined, () => {
      if (!disposed) setAssetsReady(true);
    });
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    earthTexture.anisotropy = maxAnisotropy;
    earthTexture.minFilter = THREE.LinearMipmapLinearFilter;
    earthTexture.magFilter = THREE.LinearFilter;
    earthTexture.generateMipmaps = true;

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 72),
      new THREE.MeshPhysicalMaterial({
        map: earthTexture,
        roughness: 0.67,
        metalness: 0.01,
        clearcoat: 0.12,
        clearcoatRoughness: 0.78,
      })
    );
    scene.add(earth);

    const detailTexture = loader.load('/assets/turkey-satellite.jpg', () => {
      warmTexture(detailTexture, () => {
        lastView = '';
      });
    });
    detailTexture.colorSpace = THREE.SRGBColorSpace;
    detailTexture.anisotropy = maxAnisotropy;
    detailTexture.minFilter = THREE.LinearMipmapLinearFilter;
    detailTexture.magFilter = THREE.LinearFilter;

    const patchColumns = 96,
      patchRows = 48,
      patchPositions: number[] = [],
      patchUvs: number[] = [],
      patchIndices: number[] = [];

    for (let row = 0; row <= patchRows; row++) {
      const v = row / patchRows,
        lat = BOUNDS.south + (BOUNDS.north - BOUNDS.south) * v;
      for (let column = 0; column <= patchColumns; column++) {
        const u = column / patchColumns,
          lon = BOUNDS.west + (BOUNDS.east - BOUNDS.west) * u;
        const point = geo(lat, lon).multiplyScalar(1.003);
        patchPositions.push(point.x, point.y, point.z);
        patchUvs.push(u, v);
      }
    }
    for (let row = 0; row < patchRows; row++) {
      for (let column = 0; column < patchColumns; column++) {
        const a = row * (patchColumns + 1) + column,
          b = a + 1,
          c = a + patchColumns + 1,
          d = c + 1;
        patchIndices.push(a, c, b, b, c, d);
      }
    }

    const patchGeometry = new THREE.BufferGeometry();
    patchGeometry.setAttribute('position', new THREE.Float32BufferAttribute(patchPositions, 3));
    patchGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(patchUvs, 2));
    patchGeometry.setIndex(patchIndices);
    patchGeometry.computeVertexNormals();

    const smoothstep = (min: number, max: number, value: number) => {
      const t = THREE.MathUtils.clamp((value - min) / (max - min), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const maskSize = 256,
      maskData = new Uint8Array(maskSize * maskSize * 4);
    for (let y = 0; y < maskSize; y++) {
      for (let x = 0; x < maskSize; x++) {
        const u = x / (maskSize - 1),
          v = y / (maskSize - 1),
          edge = Math.min(u, 1 - u, v, 1 - v),
          value = Math.round(smoothstep(0, 0.19, edge) * 255),
          offset = (y * maskSize + x) * 4;
        maskData[offset] = value;
        maskData[offset + 1] = value;
        maskData[offset + 2] = value;
        maskData[offset + 3] = 255;
      }
    }

    const detailMask = new THREE.DataTexture(maskData, maskSize, maskSize, THREE.RGBAFormat);
    detailMask.needsUpdate = true;

    const detailMaterial = new THREE.MeshBasicMaterial({
      map: detailTexture,
      alphaMap: detailMask,
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const detailPatch = new THREE.Mesh(patchGeometry, detailMaterial);
    detailPatch.renderOrder = 20;
    scene.add(detailPatch);

    scene.add(new THREE.AmbientLight(0xaec2d5, 0.84));
    const sun = new THREE.DirectionalLight(0xfff7ec, 3.8);
    sun.position.set(-3, 3.5, 6);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x7894b2, 0.58);
    fill.position.set(5, -1, -4);
    scene.add(fill);

    const startDirection = geo(22, 76),
      regionDirection = geo(39.25, 37.45),
      flightRotation = new THREE.Quaternion().setFromUnitVectors(startDirection, regionDirection);

    const getTargetDistance = (aspect: number) =>
      Math.max(1.22, Math.min(1.48, 1.012 + 0.42 / Math.max(aspect, 0.85)));
    let targetDistance = 1.25;

    earth.rotation.y = 0;
    camera.position.copy(startDirection).multiplyScalar(3.28);
    camera.lookAt(0, 0, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enabled = false;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.rotateSpeed = 0.34;
    controls.minDistance = 1.18;
    controls.maxDistance = 1.56;
    controls.target.set(0, 0, 0);

    let userTurning = false,
      returnAt = 0;
    const onControlStart = () => {
      userTurning = true;
      returnAt = Infinity;
    };
    const onControlEnd = () => {
      userTurning = false;
      returnAt = performance.now() + 1700;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    const locationVectors = LOCATIONS.map((location) => geo(location.lat, location.lon).multiplyScalar(1.012));
    const visibility = { current: false };
    let raf = 0,
      lastStage = 'idle',
      pinsWereVisible = false;

    const identityQuat = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const scratchQuat = new THREE.Quaternion();
    const scratchDir = new THREE.Vector3();
    const scratchCamFacing = new THREE.Vector3();
    const scratchWorld = new THREE.Vector3();
    const scratchWorldNorm = new THREE.Vector3();
    const scratchProjected = new THREE.Vector3();
    const scratchCurrent = new THREE.Vector3();

    const resize = () => {
      lastView = '';
      const { width, height } = section.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      targetDistance = getTargetDistance(camera.aspect);
      controls.minDistance = Math.max(1.16, targetDistance - 0.06);
      controls.maxDistance = targetDistance + 0.28;
      if (animationRef.current.completed && !animationRef.current.playing && !userTurning) {
        camera.position.normalize().multiplyScalar(targetDistance);
      }
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(section);
    resize();

    const render = (now: number) => {
      raf = 0;
      const animation = animationRef.current;
      if (!visibility.current && !animation.playing) {
        lastView = '';
        return;
      }
      let flight = animation.completed ? 1 : 0,
        network = animation.completed ? 1 : 0;
      if (animation.playing) {
        const elapsed = (now - animation.start) / 1000;
        flight = THREE.MathUtils.clamp(elapsed / 2.7, 0, 1);
        network = THREE.MathUtils.clamp((elapsed - 2.55) / 2.65, 0, 1);
        const next = elapsed < 2.55 ? 'flight' : elapsed < 5.2 ? 'network' : 'complete';
        if (next !== lastStage) {
          lastStage = next;
          setStage(next);
        }
        if (elapsed >= 5.2) {
          animationRef.current = { ...animationRef.current, playing: false, completed: true };
          returnAt = now + 1400;
        }
      }
      const smooth = (value: number) => value * value * (3 - 2 * value);
      const journey = Math.pow(flight, 2.15);
      const orbit = smooth(THREE.MathUtils.clamp(flight / 0.52, 0, 1));
      const dolly = smooth(THREE.MathUtils.clamp((flight - 0.1) / 0.9, 0, 1));
      const idleTurn = animation.playing || animation.completed ? 0 : Math.sin(now * 0.00012) * 0.022;

      if (animation.playing || !animation.completed) {
        scratchQuat.slerpQuaternions(identityQuat, flightRotation, orbit);
        scratchDir.copy(startDirection).applyAxisAngle(yAxis, idleTurn).applyQuaternion(scratchQuat);
        camera.position.copy(scratchDir).multiplyScalar(THREE.MathUtils.lerp(3.28, targetDistance, dolly));
        camera.up.set(Math.sin(flight * Math.PI) * 0.055, 1, Math.sin(flight * Math.PI * 2) * 0.012).normalize();
        camera.lookAt(0, 0, 0);
      }
      controls.enabled = animation.completed && !animation.playing;
      if (controls.enabled) {
        controls.update();
        if (!userTurning && !selectedLocationIdRef.current && now > returnAt) {
          const radius = THREE.MathUtils.lerp(camera.position.length(), targetDistance, 0.035);
          scratchCurrent.copy(camera.position).normalize().lerp(regionDirection, 0.035).normalize();
          camera.position.copy(scratchCurrent.multiplyScalar(radius));
          camera.lookAt(0, 0, 0);
        }
      }
      camera.updateMatrixWorld();
      if (!animation.playing && !animation.completed) earth.rotation.y += visibility.current ? 0.00007 : 0;
      detailPatch.rotation.copy(earth.rotation);
      detailMaterial.opacity = smooth(THREE.MathUtils.clamp((flight - 0.72) / 0.22, 0, 1)) * 0.92;
      const cloud = flight < 0.8 ? 0 : flight < 0.91 ? smooth((flight - 0.8) / 0.11) : flight < 0.97 ? 1 - smooth((flight - 0.91) / 0.06) : 0;

      if (animation.playing || !lastView) {
        section.style.setProperty('--flight', flight.toFixed(4));
        section.style.setProperty('--journey', journey.toFixed(4));
        section.style.setProperty('--cloud', cloud.toFixed(4));
        section.style.setProperty('--network', network.toFixed(4));
      }

      if (network > 0.02) {
        pinsWereVisible = true;
        scratchCamFacing.copy(camera.position).normalize();
        locationVectors.forEach((local, index) => {
          const element = pinsRef.current[index];
          if (!element) return;
          scratchWorld.copy(local).applyEuler(earth.rotation);
          const facing = scratchWorldNorm.copy(scratchWorld).normalize().dot(scratchCamFacing);
          scratchProjected.copy(scratchWorld).project(camera);
          const visible = facing > 0.28 && Math.abs(scratchProjected.x) < 1.08 && Math.abs(scratchProjected.y) < 1.08;
          element.style.left = `${(scratchProjected.x * 0.5 + 0.5) * 100}%`;
          element.style.top = `${(-scratchProjected.y * 0.5 + 0.5) * 100}%`;
          element.style.visibility = visible ? 'visible' : 'hidden';
          element.style.setProperty('--pin-opacity', visible ? String(Math.min(1, network * 3)) : '0');
        });
      } else if (pinsWereVisible) {
        pinsWereVisible = false;
        locationVectors.forEach((_, index) => {
          const element = pinsRef.current[index];
          if (!element) return;
          element.style.visibility = 'hidden';
          element.style.setProperty('--pin-opacity', '0');
        });
      }

      const selectedId = selectedLocationIdRef.current;
      const cardAnchor = cardAnchorRef.current;
      if (selectedId && cardAnchor && section) {
        const selectedIndex = LOCATIONS.findIndex((l) => l.id === selectedId);
        if (selectedIndex !== -1) {
          const local = locationVectors[selectedIndex];
          const pin = LOCATIONS[selectedIndex];
          scratchCamFacing.copy(camera.position).normalize();
          scratchWorld.copy(local).applyEuler(earth.rotation);
          const facing = scratchWorldNorm.copy(scratchWorld).normalize().dot(scratchCamFacing);
          scratchProjected.copy(scratchWorld).project(camera);
          const visible = network > 0.02 && facing > 0.28 && Math.abs(scratchProjected.x) < 1.08 && Math.abs(scratchProjected.y) < 1.08;

          if (!visible) {
            cardAnchor.style.opacity = '0';
            cardAnchor.style.pointerEvents = 'none';
          } else {
            cardAnchor.style.opacity = '1';
            cardAnchor.style.pointerEvents = 'auto';

            const sectionRect = section.getBoundingClientRect();
            const sectionW = sectionRect.width || section.clientWidth;
            const sectionH = sectionRect.height || section.clientHeight;
            const pinLayout = PIN_LAYOUT[pin.id] ?? { beamH: 34, label: pin.label ?? 'right', dir: 'up' as const };
            const pinScreenX = (scratchProjected.x * 0.5 + 0.5) * sectionW;
            const pinScreenY =
              (-scratchProjected.y * 0.5 + 0.5) * sectionH +
              (pinLayout.dir === 'down' ? pinLayout.beamH : -pinLayout.beamH);

            const pinEl = pinsRef.current[selectedIndex];
            let pinBounds: { left: number; right: number; centerY: number } | undefined;
            if (pinEl) {
              const headEl = pinEl.querySelector(`.${styles.head}`);
              const headRect = headEl?.getBoundingClientRect();
              if (headRect && headRect.width > 0 && headRect.height > 0) {
                pinBounds = {
                  left: headRect.left - sectionRect.left,
                  right: headRect.right - sectionRect.left,
                  centerY: (headRect.top + headRect.height / 2) - sectionRect.top,
                };
              }
            }

            const cardW = cardDimensionsRef.current.width || 316;
            const cardH = cardDimensionsRef.current.height || 232;

            const placement = computeCardPlacement(
              pinScreenX,
              pinScreenY,
              sectionW,
              sectionH,
              cardW,
              cardH,
              pinLayout.label,
              pinBounds
            );

            const nextTransform = `translate3d(${Math.round(placement.x)}px, ${Math.round(placement.y)}px, 0)`;
            const nextPointer = `${Math.round(placement.pointerOffset)}px`;
            if (lastCardStyleRef.current.transform !== nextTransform) {
              cardAnchor.style.transform = nextTransform;
              lastCardStyleRef.current.transform = nextTransform;
            }
            if (lastCardStyleRef.current.side !== placement.side) {
              cardAnchor.setAttribute('data-placement', placement.side);
              lastCardStyleRef.current.side = placement.side;
            }
            if (lastCardStyleRef.current.pointerOffset !== nextPointer) {
              cardAnchor.style.setProperty('--pointer-offset', nextPointer);
              lastCardStyleRef.current.pointerOffset = nextPointer;
            }
          }
        }
      }

      if (visibility.current) {
        // A stationary map needs no GPU redraw while the HTML preview plays.
        const view = animation.completed
          ? [...camera.position.toArray().map(value => value.toFixed(6)), camera.up.x,
              renderer.domElement.width, renderer.domElement.height].join(',')
          : '';
        if (!view || view !== lastView) renderer.render(scene, camera);
        lastView = view;
      } else lastView = '';
      if (visibility.current || animationRef.current.playing) {
        raf = requestAnimationFrame(render);
      }
    };

    const startLoop = () => {
      if (disposed || raf !== 0) return;
      raf = requestAnimationFrame(render);
    };
    wakeRenderRef.current = startLoop;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibility.current = entry.isIntersecting;
        section.dataset.inview = entry.isIntersecting ? 'true' : 'false';
        if (entry.isIntersecting) {
          startLoop();
        } else {
          lastView = '';
        }
      },
      { rootMargin: '250px 0px', threshold: 0 }
    );
    observer.observe(section);

    return () => {
      disposed = true;
      cancelWarmups.forEach((cancel) => cancel());
      wakeRenderRef.current = () => {};
      if (raf !== 0) cancelAnimationFrame(raf);
      observer.disconnect();
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();
      earthTexture.dispose();
      detailTexture.dispose();
      detailMask.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [ready]);

  const hasSelectedSolarVideo = Boolean(selectedLocation?.type === 'solar' && selectedLocation.mediaBase);

  return (
    <section ref={sectionRef} className={styles.section} data-preview={hasSelectedSolarVideo || undefined} id="yatirim-agimiz" aria-label="Türkiye ve Gürcistan yatırım haritası">
      <div className={styles.space} aria-hidden="true" />
      <div ref={canvasHostRef} className={styles.globe} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
      {stage === 'flight' && (
        <div className={styles.clouds} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}

      <div className={styles.globePins} aria-hidden={stage === 'idle'} key={playId}>
        {pinPositions.map((pin, index) => {
          const layout = PIN_LAYOUT[pin.id] ?? { beamH: 34, label: pin.label ?? 'right' };
          const isSelected = selectedLocation?.id === pin.id;
          return (
            <button
              ref={(element) => {
                pinsRef.current[index] = element;
              }}
              key={pin.id}
              type="button"
              className={`${styles.pin} ${isInteractive ? styles.interactive : ''} ${isSelected ? styles.active : ''}`}
              data-type={pin.type}
              data-label={layout.label}
              data-dir={layout.dir ?? 'up'}
              data-active={isSelected ? 'true' : 'false'}
              tabIndex={isInteractive ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                openCard(pin, pinsRef.current[index]);
              }}
              onMouseEnter={() => {
                if (pin.type === 'solar' && pin.mediaBase && isInteractive) {
                  hoveredPinIdRef.current = pin.id;
                  openCard(pin, pinsRef.current[index]);
                }
              }}
              onMouseLeave={() => {
                if (pin.type === 'solar' && pin.mediaBase && isInteractive) {
                  if (hoveredPinIdRef.current === pin.id) {
                    hoveredPinIdRef.current = null;
                  }
                  scheduleSolarHoverClose(280);
                }
              }}
              aria-label={`${pin.name} - ${
                pin.type === 'solar'
                  ? 'Güneş Enerjisi Santrali Detayı'
                  : pin.type === 'car'
                  ? 'Araç Muayene İstasyonu Detayı'
                  : 'Holding Merkezi Detayı'
              }`}
              aria-haspopup="dialog"
              aria-expanded={isSelected}
              style={
                {
                  '--delay': `${index * 45}ms`,
                  '--beam-h': `${layout.beamH}px`,
                } as React.CSSProperties
              }
            >
              <span className={styles.groundHalo} aria-hidden="true" />
              <span className={styles.ripple} aria-hidden="true" />
              <span className={styles.groundCore} aria-hidden="true" />
              <span className={styles.beam} aria-hidden="true" />
              <span className={styles.head}>
                <span className={styles.symbol}>
                  <Symbol type={pin.type} />
                </span>
                <strong>{pin.name}</strong>
              </span>
            </button>
          );
        })}
      </div>

      {isInteractive && !selectedLocation && (
        <div className={styles.mapHint} aria-hidden="true">
          <span className={styles.hintDot} />
          <span>Tesis detayları için pin veya etiketlere tıklayın</span>
        </div>
      )}

      {/* Anchored Floating Info Card */}
      <div
        ref={cardAnchorRef}
        className={styles.cardAnchor}
        style={{
          display: selectedLocation ? 'block' : 'none',
        }}
        onMouseEnter={() => {
          if (hasSelectedSolarVideo) {
            isHoveringCardRef.current = true;
            cancelClosingAndResume();
          }
        }}
        onMouseLeave={() => {
          if (hasSelectedSolarVideo) {
            isHoveringCardRef.current = false;
            scheduleSolarHoverClose(160);
          }
        }}
      >
        {selectedLocation &&
          (selectedLocation.type === 'solar' && selectedLocation.mediaBase ? (
            <div
              ref={measureCard}
              key={selectedLocation.id}
              className={`${styles.card} ${styles.solarCard} ${isClosing ? styles.closing : ''}`}
              role="dialog"
              aria-label={`${selectedLocation.name} saha videosu`}
            >
              <span className={styles.cardPointer} aria-hidden="true" />
              <div className={styles.solarVideoWrap}>
                <video
                  ref={solarVideoRef}
                  className={styles.solarVideo}
                  poster={selectedLocation.mediaBase ? `/assets/ges/preview/${selectedLocation.mediaBase}-preview.webp` : undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={`${selectedLocation.name} tanıtım videosu`}
                >
                  {selectedLocation.mediaBase && <>
                    <source src={`/assets/ges/preview/${selectedLocation.mediaBase}-preview.webm`} type='video/webm; codecs="vp8"' />
                    <source src={`/assets/ges/preview/${selectedLocation.mediaBase}-preview.mp4`} type="video/mp4" />
                  </>}
                </video>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.solarClose}
                  onClick={() => closeCard(true)}
                  aria-label="Videoyu kapat"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                  </svg>
                </button>
              </div>
              <a
                href={`/yatirimlarimiz/${selectedLocation.id}/`}
                className={styles.solarCta}
              >
                <span>Sahayı İncele</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.25 8h9.5M8.75 3.75L13 8l-4.25 4.25" />
                </svg>
              </a>
            </div>
          ) : (
            <div
              ref={measureCard}
              key={selectedLocation.id}
              className={`${styles.card} ${isClosing ? styles.closing : ''}`}
              role="dialog"
              aria-labelledby="card-title"
            >
              <span className={styles.cardPointer} aria-hidden="true" />

              <div className={styles.cardHeader}>
                <div className={styles.cardCategory}>
                  <span
                    className={`${styles.cardCategoryDot} ${
                      selectedLocation.type === 'car'
                        ? styles.cardCategoryDotCar
                        : selectedLocation.type === 'hq'
                        ? styles.cardCategoryDotHq
                        : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {selectedLocation.type === 'solar'
                      ? selectedLocation.countryLabel
                        ? `Güneş Enerjisi Santrali • ${selectedLocation.countryLabel}`
                        : 'Güneş Enerjisi Santrali'
                      : selectedLocation.type === 'car'
                      ? selectedLocation.isProvisionalDraft
                        ? 'Araç Muayene • Taslak'
                        : 'Araç Muayene İstasyonu'
                      : 'Genel Merkez'}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.cardClose}
                  onClick={() => closeCard(true)}
                  aria-label="Bilgi kartını kapat"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                  </svg>
                </button>
              </div>

              <div className={styles.cardMain}>
                <h3 id="card-title" className={styles.cardTitle}>
                  {selectedLocation.name}
                </h3>
                <p className={styles.cardProvince}>{selectedLocation.province}</p>
              </div>

              {selectedLocation.type === 'solar' && (
                <div className={styles.solarInfoSection}>
                  {selectedLocation.installedCapacityLabel && (
                    <div className={styles.solarInfoRow}>
                      <span>Kurulu Güç</span>
                      <strong>{selectedLocation.installedCapacityLabel}</strong>
                    </div>
                  )}
                  {selectedLocation.subsidiaryName && (
                    <div className={styles.solarInfoRow}>
                      <span>Bağlı Ortaklık</span>
                      <strong>{selectedLocation.subsidiaryName}</strong>
                    </div>
                  )}
                  {selectedLocation.description && (
                    <p className={styles.hqText}>{selectedLocation.description}</p>
                  )}
                </div>
              )}

              {selectedLocation.type === 'car' && (
                <div className={styles.carSection}>
                  <div className={styles.statusRow}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    <span className={styles.statusText}>{selectedLocation.targetDate}</span>
                  </div>
                  {selectedLocation.isProvisionalDraft && selectedLocation.provisionalNote && (
                    <p className={styles.draftNote}>{selectedLocation.provisionalNote}</p>
                  )}
                </div>
              )}

              {selectedLocation.type === 'hq' && (
                <div className={styles.hqSection}>
                  <p className={styles.hqText}>{selectedLocation.description}</p>
                </div>
              )}
            </div>
          ))}
      </div>

      {stage === 'idle' && (
        <div className={styles.launch}>
          <span>BEST BRANDS • TÜRKİYE & GÜRCİSTAN YATIRIM AĞI</span>
          <button type="button" onClick={play} disabled={!assetsReady}>
            <i aria-hidden="true" />
            {assetsReady ? 'Yatırım Ağını Keşfet' : 'Sahne hazırlanıyor'}
          </button>
        </div>
      )}
      {stage === 'complete' && (
        <button className={styles.replay} type="button" onClick={play}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 1 0-2.34 5.66M20 4v7h-7" />
          </svg>
          Tekrar İzle
        </button>
      )}
      <div className={styles.credit}>Dünya ve harita: NASA/GSFC Blue Marble</div>
    </section>
  );
}

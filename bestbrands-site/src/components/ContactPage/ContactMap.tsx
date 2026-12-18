import { useState, useRef, useEffect, useCallback } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import styles from './ContactPage.module.css';

maplibregl.setWorkerUrl(maplibreWorkerUrl);

// OpenStreetMap Nominatim doğrulamalı gerçek merkez ofis konumu:
// Akel İş Merkezi, Rüzgarlıbahçe Mah. Şehit Topçu Yzb. Sinan Eroğlu Cd. No: 6, Beykoz / İstanbul
export const OFFICE_COORDS = {
  lat: 41.0909135,
  lng: 29.0968061,
} as const;

export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_COORDS.lat},${OFFICE_COORDS.lng}`;

const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';
const MIN_ZOOM = 11;
const MAX_ZOOM = 16.5;
const DEFAULT_ZOOM = 12.7;

const HIDDEN_LAYER_IDS = new Set([
  'highway_path',
  'railway_transit',
  'railway_transit_dashline',
  'railway_service',
  'railway_service_dashline',
  'railway',
  'railway_dashline',
  'boundary_3',
  'waterway_line_label',
  'water_name_point_label',
  'water_name_line_label',
  'highway-name-path',
  'highway-name-minor',
  'highway-name-major',
  'highway-shield-non-us',
  'highway-shield-us-interstate',
  'road_shield_us',
  'airport',
]);

type RawStyleLayer = {
  id: string;
  type: string;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
};

type RawStyleSpec = Omit<maplibregl.StyleSpecification, 'layers'> & {
  layers: RawStyleLayer[];
};

function customizeBasemapStyle(spec: RawStyleSpec): maplibregl.StyleSpecification {
  const layers = spec.layers.map((layer: RawStyleLayer) => {
    const next: RawStyleLayer = { ...layer };
    if (layer.layout) {
      next.layout = { ...layer.layout };
    }
    if (layer.paint) {
      next.paint = { ...layer.paint };
    }

    if (HIDDEN_LAYER_IDS.has(layer.id)) {
      next.layout = { ...(next.layout ?? {}), visibility: 'none' };
      return next;
    }

    switch (layer.id) {
      case 'background':
        next.paint = { ...(next.paint ?? {}), 'background-color': '#f0f1ee' };
        break;
      case 'landuse_residential':
        next.paint = { ...(next.paint ?? {}), 'fill-color': '#e9ebe8' };
        break;
      case 'building':
        next.paint = {
          ...(next.paint ?? {}),
          'fill-color': '#e4e7e4',
          'fill-outline-color': '#d9ddda',
        };
        break;
      case 'park':
        next.paint = { ...(next.paint ?? {}), 'fill-color': '#cde7bf' };
        break;
      case 'landcover_wood':
        next.paint = { ...(next.paint ?? {}), 'fill-color': '#c7e3b7' };
        break;
      case 'water':
        next.paint = { ...(next.paint ?? {}), 'fill-color': '#9adce4' };
        break;
      case 'waterway':
        next.paint = { ...(next.paint ?? {}), 'line-color': '#9adce4' };
        break;
      case 'highway_minor':
        next.paint = {
          ...(next.paint ?? {}),
          'line-color': '#ffffff',
          'line-opacity': 0.95,
        };
        break;
      case 'highway_major_casing':
      case 'highway_motorway_casing':
      case 'highway_motorway_bridge_casing':
      case 'tunnel_motorway_casing':
        next.paint = { ...(next.paint ?? {}), 'line-color': '#d6dcda' };
        break;
      case 'highway_major_inner':
      case 'highway_motorway_inner':
      case 'highway_motorway_bridge_inner':
      case 'tunnel_motorway_inner':
      case 'highway_major_subtle':
      case 'highway_motorway_subtle':
        next.paint = { ...(next.paint ?? {}), 'line-color': '#ffffff' };
        break;
      case 'label_other':
      case 'label_village':
      case 'label_town':
      case 'label_city':
      case 'label_city_capital':
        next.paint = {
          ...(next.paint ?? {}),
          'text-color': '#182747',
          'text-halo-color': 'rgba(255, 255, 255, 0.92)',
          'text-halo-width': 1.8,
        };
        break;
      default:
        break;
    }

    return next;
  });

  return {
    ...spec,
    layers: layers as maplibregl.LayerSpecification[],
  };
}

export function ContactMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [pinPos, setPinPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    let cancelled = false;
    let map: maplibregl.Map | null = null;

    const syncPin = () => {
      if (!map) return;
      const point = map.project([OFFICE_COORDS.lng, OFFICE_COORDS.lat]);
      setPinPos({ x: point.x, y: point.y });
      setZoom(map.getZoom());
    };

    const init = async () => {
      let style: maplibregl.StyleSpecification | string = STYLE_URL;
      try {
        const res = await fetch(STYLE_URL);
        if (res.ok) {
          const raw = (await res.json()) as RawStyleSpec;
          style = customizeBasemapStyle(raw);
        }
      } catch {
        style = STYLE_URL;
      }

      if (cancelled || !mapContainerRef.current) return;

      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style,
        center: [OFFICE_COORDS.lng, OFFICE_COORDS.lat],
        zoom: DEFAULT_ZOOM,
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        scrollZoom: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: false,
      });

      mapRef.current = map;
      map.on('load', syncPin);
      map.on('move', syncPin);
      map.on('zoom', syncPin);
      map.on('resize', syncPin);
      syncPin();
    };

    void init();

    return () => {
      cancelled = true;
      if (map) {
        map.remove();
      }
      mapRef.current = null;
    };
  }, []);

  const handleZoomIn = useCallback(() => {
    mapRef.current?.zoomIn({ duration: 240 });
  }, []);

  const handleZoomOut = useCallback(() => {
    mapRef.current?.zoomOut({ duration: 240 });
  }, []);

  const handleReset = useCallback(() => {
    mapRef.current?.easeTo({
      center: [OFFICE_COORDS.lng, OFFICE_COORDS.lat],
      zoom: DEFAULT_ZOOM,
      duration: 360,
    });
  }, []);

  return (
    <section className={styles.mapSection} aria-label="Best Brands Enerji Genel Merkez Konumu">
      <div className={styles.mapViewport}>
        <div ref={mapContainerRef} className={styles.mapCanvas} />

        {/* Kurumsal Konum Pini — Akel İş Merkezi, Kavacık / Beykoz */}
        <a
          href={GOOGLE_MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapMarker}
          style={
            pinPos
              ? { left: `${pinPos.x}px`, top: `${pinPos.y}px` }
              : { left: '50%', top: '50%' }
          }
          aria-label="Best Brands Enerji — Google Maps üzerinde yol tarifi al"
        >
          <span className={styles.pinAnchor}>
            <span className={styles.pinPulse} aria-hidden="true" />
            <svg className={styles.pinTeardrop} viewBox="0 0 46 58" fill="none" aria-hidden="true">
              <path
                d="M23 1C10.85 1 1 10.85 1 23C1 37.8 23 56.5 23 56.5C23 56.5 45 37.8 45 23C45 10.85 35.15 1 23 1Z"
                fill="#0b1c3e"
              />
            </svg>
            <img
              src="/assets/brand/bestbrands-emblem-colored.svg"
              alt=""
              className={styles.pinEmblem}
              aria-hidden="true"
            />
          </span>
          <span className={styles.pinLabel}>Best Brands Enerji</span>
        </a>

        {/* Harita Kontrolleri */}
        <div className={styles.mapControls} role="group" aria-label="Harita yakınlaştırma kontrolleri">
          <button
            type="button"
            className={styles.mapControlBtn}
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM - 0.05}
            aria-label="Haritayı yakınlaştır"
            title="Yakınlaştır"
          >
            +
          </button>
          <button
            type="button"
            className={styles.mapControlBtn}
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM + 0.05}
            aria-label="Haritayı uzaklaştır"
            title="Uzaklaştır"
          >
            −
          </button>
          <button
            type="button"
            className={styles.mapControlBtn}
            onClick={handleReset}
            aria-label="Merkez ofis konumuna dön"
            title="Merkez ofise odaklan"
          >
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" aria-hidden="true">
              <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Açık Harita Atıfı (OpenFreeMap / OpenMapTiles / OSM ODbL) */}
        <div className={styles.mapAttribution}>
          <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">
            OpenFreeMap
          </a>
          <span aria-hidden="true"> · </span>
          <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer">
            © OpenMapTiles
          </a>
          <span aria-hidden="true"> · </span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            © OpenStreetMap contributors
          </a>
        </div>
      </div>
    </section>
  );
}

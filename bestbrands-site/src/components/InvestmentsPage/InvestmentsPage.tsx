import { useEffect } from 'react';
import { findSolarPlantBySlug, solarPlants, type SolarPlant } from '../../data/solarPlants';
import styles from './InvestmentsPage.module.css';

const portfolioPath = '/yatirimlarimiz/';
const solarCategory = 'gunes-enerjisi-santralleri';
const inspectionCategory = 'arac-muayene-istasyonlari';
const mediaPath = '/assets/ges/';

function PlantLocation({ plant, compact = false }: { plant: SolarPlant; compact?: boolean }) {
  const x = 18 + (plant.lon - 25.5) * 32;
  const y = 12 + (42.4 - plant.lat) * 41;
  const labelOnLeft = x > 475;
  const labelWidth = plant.name.length * 10 + 24;
  const labelX = labelOnLeft ? -46 - labelWidth : 46;
  const mapId = `plant-map-${compact ? 'card' : 'detail'}-${plant.id}`;

  return (
    <figure className={compact ? `${styles.plantMap} ${styles.miniMap}` : styles.plantMap} aria-hidden={compact || undefined} aria-label={`${plant.name} tesisinin Türkiye haritasındaki konumu`}>
      <svg viewBox="0 0 660 290" aria-hidden="true">
        <defs>
          <linearGradient id={`${mapId}-pin`} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#b6ffc3" />
            <stop offset="1" stopColor="#36aa6b" />
          </linearGradient>
          <mask id={`${mapId}-land`} maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="290" style={{ maskType: 'alpha' }}>
            <image href={`${mediaPath}turkey-outline.svg`} width="660" height="290" />
          </mask>
        </defs>
        <image href={`${mediaPath}turkey-outline.svg`} width="660" height="290" />
        <image href={`${mediaPath}turkey-terrain.webp`} width="660" height="290" mask={`url(#${mapId}-land)`} opacity=".85" />
        <g transform={`translate(${x} ${y})`}>
          {compact ? (
            <>
              <circle className={styles.miniPinHalo} r="26" />
              <path className={styles.miniPin} fill={`url(#${mapId}-pin)`} d="M0 1C-5-7-19-17-19-29a19 19 0 0 1 38 0C19-17 5-7 0 1Z" />
              <circle className={styles.miniPinCenter} cy="-29" r="6" />
            </>
          ) : <>
          <circle className={styles.pinWave} r="11" />
          <circle className={`${styles.pinWave} ${styles.pinWaveDelayed}`} r="11" />
          <path className={styles.pinLeader} d={`M 0 -4 l ${labelOnLeft ? -28 : 28} -25 h ${labelOnLeft ? -18 : 18}`} />
          <rect className={styles.pinBadge} x={labelX} y="-47" width={labelWidth} height="36" rx="8" />
          <text className={styles.pinLabel} x={labelX + labelWidth / 2} y="-29" textAnchor="middle" dominantBaseline="central">{plant.name}</text>
          <path className={styles.pinCore} fill={`url(#${mapId}-pin)`} d="M0 1C-3 -4 -11 -10 -11 -17a11 11 0 1 1 22 0C11 -10 3 -4 0 1Z" />
          <circle className={styles.pinCenter} cy="-17" r="3.5" />
          </>}
        </g>
      </svg>
    </figure>
  );
}

function SolarPlantCard({ plant, heading: Heading }: { plant: SolarPlant; heading: 'h2' | 'h3' }) {
  return (
    <a className={styles.card} href={`${portfolioPath}${plant.id}/`}>
      <div className={styles.cardCover}>
        <img src={`${mediaPath}${plant.mediaBase}.webp`} alt="" width="960" height="540" loading="lazy" />
        <PlantLocation plant={plant} compact />
      </div>
      <div className={styles.cardBody}>
        <p>{plant.province}</p>
        <Heading>{plant.name}</Heading>
        <span>Tesisi inceleyin <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  );
}

export function InvestmentsPage({ slug }: { slug?: string }) {
  const match = findSolarPlantBySlug(slug);
  const plant = match?.plant;
  const showSolar = slug !== inspectionCategory;
  const showInspection = slug !== solarCategory;
  const title = slug === solarCategory ? 'Güneş Enerjisi Santralleri'
    : slug === inspectionCategory ? 'Araç Muayene İstasyonları' : 'Yatırımlarımız';

  // Eski santral adreslerinden yeni kanonik adrese yumuşak yönlendirme (ör. /yatirimlarimiz/calkisla-ispir-ges/ -> /yatirimlarimiz/tercan-ges/)
  useEffect(() => {
    if (match?.isLegacy) {
      window.history.replaceState(null, '', `${portfolioPath}${match.plant.id}/`);
    }
  }, [match]);

  // Sayfa başlığı ve meta açıklaması güncellenmesi
  useEffect(() => {
    const pageTitle = plant
      ? `${plant.name} | Best Brands Enerji`
      : `${title} | Best Brands Enerji`;
    const pageDesc = plant
      ? plant.metaDescription
      : slug === solarCategory
        ? 'Best Brands Enerji’nin Türkiye’nin 6 ilindeki güneş enerjisi santralleri portföyü.'
        : slug === inspectionCategory
          ? 'Beste ve Esbi araç muayene istasyonları yatırımları (hedeflenen başlangıç: Ağustos 2027).'
          : 'Best Brands Enerji güneş enerjisi santralleri ve araç muayene istasyonları yatırımları.';

    document.title = pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', pageDesc);
    }
  }, [plant, slug, title]);

  if (plant) {
    const details = plant.specs;
    return (
      <main id="main-content" className={styles.page}>
        <header className={styles.heading}>
          <a href={`${portfolioPath}${solarCategory}/`}>← Güneş enerjisi santralleri</a>
          <h1>{plant.name}</h1>
          <p>{plant.province} · Güneş Enerjisi Santrali</p>
        </header>
        <div data-header-theme="dark">
        <div className={styles.details}>
          <video className={styles.video} controls playsInline preload="none"
            poster={`${mediaPath}${plant.mediaBase}.webp`} aria-label={`${plant.name} tesis videosu`}>
            <source src={`${mediaPath}${plant.mediaBase}.mp4`} type="video/mp4" />
          </video>
          <div className={styles.detailSidebar}>
          <dl className={styles.facts}>
            <div><dt>Konum</dt><dd className={styles.location}>{plant.location}</dd></div>
            <div>
              <dt>{plant.isGroupTotal ? 'Tesis grubu kurulu gücü' : 'Kurulu güç'}</dt>
              <dd>{plant.rawCapacityMWp?.toFixed(2)} MWp</dd>
              {plant.groupName && <span>{plant.groupName}</span>}
            </div>
            <div><dt>Arazi alanı</dt><dd>{plant.areaDönüm} dönüm</dd></div>
            <div>
              <dt>{plant.productionLabel}</dt>
              <dd>{plant.productionValue}</dd>
              {plant.productionNote && <span>{plant.productionNote}</span>}
            </div>
          </dl>
          <PlantLocation plant={plant} />
          </div>
        </div>
        <section className={styles.overview} aria-labelledby="plant-overview">
          <div>
            <h2 id="plant-overview">Santral hakkında</h2>
            <p>{plant.overviewSummary}</p>
            {details.technology && <p>{details.technology}</p>}
            <p>
              İnşaat başlangıcı {details.construction}.{' '}
              {details.commissionedLabel ?? 'Devreye alınma tarihi'} {details.commissioned}.
            </p>
          </div>
          <div>
            <h2>Teknik bilgiler</h2>
            <dl className={styles.specs}>
              {details.daily && <div><dt>Günlük üretim kapasitesi</dt><dd>{details.daily} kWh</dd></div>}
              {details.monthly && <div><dt>Aylık üretim kapasitesi</dt><dd>{details.monthly} kWh</dd></div>}
              <div><dt>Güneş paneli</dt><dd>{details.panels} adet</dd></div>
              <div><dt>İnverter</dt><dd>{details.inverters} adet</dd></div>
              <div><dt>Panel sehpası</dt><dd>{details.racks} adet</dd></div>
            </dl>
          </div>
        </section>
        <section className={styles.related} aria-labelledby="other-solar-plants">
          <h2 id="other-solar-plants">Diğer GES sahalarımız</h2>
          <div className={styles.grid}>
            {solarPlants.filter((item) => item.id !== plant.id).map((item) => (
              <SolarPlantCard key={item.id} plant={item} heading="h3" />
            ))}
          </div>
        </section>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.heading}>
        {slug && <a href={portfolioPath}>← Tüm yatırımlarımız</a>}
        <h1>{title}</h1>
        {!slug && <p>Güneş enerjisi ve araç muayene yatırımlarımız</p>}
      </header>
      <div className={styles.grid} data-header-theme="dark">
        {showSolar && solarPlants.map((item) => (
          <SolarPlantCard key={item.id} plant={item} heading="h2" />
        ))}
        {showInspection && <article id="arac-muayene" className={`${styles.card} ${styles.projectCard}`}>
          <img src="/assets/investments-vehicle-inspection.webp" alt="" width="960" height="540" loading="lazy" />
          <div className={styles.cardBody}>
            <p>Beste &amp; Esbi</p>
            <h2>Araç Muayene İstasyonları</h2>
            <span>Hedeflenen başlangıç: Ağustos 2027</span>
          </div>
        </article>}
      </div>
    </main>
  );
}

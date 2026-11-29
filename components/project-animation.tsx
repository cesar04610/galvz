'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, LayoutGrid, Package, RotateCcw } from 'lucide-react';
import type { Lang } from '@/lib/content';
import styles from './project-animation.module.css';

const copy = {
  es: {
    description: 'Un boceto se convierte en una app y un panel. Al marcar un pedido como listo en la app, su estado también cambia en el panel.',
    replay: 'Repetir animación', orders: 'Pedidos', today: 'Hoy',
    order: 'Pedido #104', pending: 'En proceso', ready: 'Listo', action: 'Marcar listo',
  },
  en: {
    description: 'A sketch becomes a mobile app and a dashboard. Marking an order as ready in the app also updates it in the dashboard.',
    replay: 'Replay animation', orders: 'Orders', today: 'Today',
    order: 'Order #104', pending: 'In progress', ready: 'Ready', action: 'Mark ready',
  },
};

export default function ProjectAnimation({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      setReducedMotion(motion.matches);
      if (motion.matches) setPlaying(false);
    };
    updateMotion();
    motion.addEventListener('change', updateMotion);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!motion.matches) {
        setRun(value => value + 1);
        setPlaying(true);
      }
    }, { threshold: 0.55 });

    observer.observe(scene);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
    };
  }, []);

  function replay() {
    setRun(value => value + 1);
    setPlaying(true);
  }

  return (
    <figure className={styles.figure} ref={ref} aria-label={t.description}>
      <div key={run} className={styles.scene} data-playing={playing} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.sketch}>
          <div /><div /><div /><div />
        </div>
        <div className={styles.dashboard}>
          <div className={styles.windowBar}>
            <i /><i /><i />
          </div>
          <div className={styles.dashBody}>
            <div className={styles.dashTitle}><LayoutGrid /> {t.orders}</div>
            <div className={styles.chart}>
              <span>{t.today}</span>
              <div className={styles.bars}><i /><i /><i /><i /><i /><i /><i /></div>
              <ArrowUpRight />
            </div>
            <div className={styles.orderRow}>
              <Package />
              <strong>{t.order}</strong>
              <span className={styles.status}>
                <span className={styles.pending}>{t.pending}</span>
                <span className={styles.ready}><Check />{t.ready}</span>
              </span>
            </div>
          </div>
        </div>
        <div className={styles.signal}><i /></div>
        <div className={styles.phone}>
          <div className={styles.camera} />
          <div className={styles.phoneTitle}>{t.orders}</div>
          <div className={styles.orderCard}>
            <Package />
            <strong>{t.order}</strong>
            <div className={styles.mark}>
              <span className={styles.markAction}>{t.action}</span>
              <span className={styles.markReady}><Check />{t.ready}</span>
              <i />
            </div>
          </div>
        </div>
        <span
          className={styles.timeline}
          onAnimationEnd={() => setPlaying(false)}
        />
      </div>
      {!reducedMotion && (
        <button className={styles.replay} type="button" onClick={replay} aria-label={t.replay} title={t.replay}>
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      )}
    </figure>
  );
}

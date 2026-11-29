'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Box, PackageCheck, Send, Truck, Warehouse, Pause, Play, RotateCcw } from 'lucide-react';
import type { Lang } from '@/lib/content';
import s from './project-animation.module.css';

const translations = {
  es: {
    order: 'Pedido #104', demo: 'Demostración del seguimiento de un pedido',
    titles: ['Preparar envío', 'Pedido asignado', 'Paquete preparado', 'Entregado'],
    notes: ['Asignar a almacén', 'Recibido en almacén', 'Confirmado por Almacén', 'Confirmado por Reparto'],
    steps: ['Asignado', 'Preparado', 'Entregado'],
    pause: 'Pausar', play: 'Continuar', replay: 'Repetir',
  },
  en: {
    order: 'Order #104', demo: 'Order tracking demo',
    titles: ['Prepare shipment', 'Order assigned', 'Parcel packed', 'Delivered'],
    notes: ['Assign to warehouse', 'Received at warehouse', 'Confirmed by Warehouse', 'Confirmed by Delivery'],
    steps: ['Assigned', 'Packed', 'Delivered'],
    pause: 'Pause', play: 'Resume', replay: 'Replay',
  },
};

const stageIcons = [Box, Send, PackageCheck, Truck];
export default function ProjectAnimation({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const last = index === stageIcons.length - 1;
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReduced(motion.matches);
      if (motion.matches) setIndex(stageIcons.length - 1);
    };
    update();
    motion.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: 0.5});
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); motion.removeEventListener('change', update); };
  }, []);
  useEffect(() => {
    if (last || paused || reduced || !visible) return;
    const timer = window.setTimeout(() => setIndex(value => value + 1), 2800);
    return () => window.clearTimeout(timer);
  }, [index, visible, paused, reduced, last]);

  const StageIcon = stageIcons[index];
  const label = last ? t.replay : paused ? t.play : t.pause;
  function control() {
    if (last) { setIndex(0); setPaused(false); }
    else setPaused(!paused);
  }
  return (
    <figure ref={ref} className={s.scene} aria-label={t.demo} data-paused={paused || !visible}>
      <div className={s.ticket} data-stage={index}>
        <header className={s.header}>
          <span>{t.order}</span>
          {!reduced && <button type="button" onClick={control} aria-label={label} title={label}>
            {last ? <RotateCcw/> : paused ? <Play/> : <Pause/>}
          </button>}
        </header>
        <div className={s.content} key={index}>
          <div className={s.icon}><StageIcon aria-hidden="true" size={33} strokeWidth={1.55}/></div>
          <strong>{t.titles[index]}</strong>
          <span className={s.note}>
            {index === 0 ? <Send size={13}/> : index === 1 ? <Warehouse size={15}/> : <Check size={15}/>}
            {t.notes[index]}
          </span>
        </div>
        <div className={s.seam} aria-hidden="true">{index === 1 && <i/>}</div>
        <ol className={s.steps}>
          {t.steps.map((step, i) => (
            <li key={step} data-done={i < index} aria-current={i + 1 === index ? 'step' : undefined}>
              <span>{i < index && <Check size={12} strokeWidth={3}/>}</span>{step}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

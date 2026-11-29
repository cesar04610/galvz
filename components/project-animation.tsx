'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardList, Mail, Pause, Play, RotateCcw } from 'lucide-react';
import type { Lang } from '@/lib/content';
import s from './project-animation.module.css';

const translations = {
  es: {
    title: 'Pedido #104', sender: 'De', people: ['Encargada', 'Almacén', 'Reparto'],
    steps: ['Preparación', 'En camino', 'Entregado'],
    messages: ['Prepara el pedido.', 'Paquete listo. Pasa a recogerlo.', 'Reparto ya recogió el paquete.', 'Entregado al cliente.', 'Entrega confirmada.'],
    pause: 'Pausar', play: 'Continuar', replay: 'Repetir', shared: 'Seguimiento del equipo', demo: 'Ejemplo de coordinación de un pedido',
  },
  en: {
    title: 'Order #104', sender: 'From', people: ['Manager', 'Warehouse', 'Delivery'],
    steps: ['Packing', 'On the way', 'Delivered'],
    messages: ['Pack the order.', 'Parcel ready for pickup.', 'The courier picked it up.', 'Delivered to the customer.', 'Delivery confirmed.'],
    pause: 'Pause', play: 'Resume', replay: 'Replay', shared: 'Team activity', demo: 'Example of a team coordinating an order',
  },
};
// Fixed positions: manager, warehouse, delivery.
const scenes = [
  { from: 0, to: 1, status: 0 },
  { from: 1, to: 2, status: 0 },
  { from: 1, to: 0, status: 1 },
  { from: 2, to: 1, status: 2 },
  { from: 1, to: 0, status: 2 },
];

function Person({ role, name }: { role: number; name: string }) {
  return <div className={s.person} data-role={role}>
    <div className={s.portrait} aria-hidden="true">
      <i className={s.body}/><i className={s.neck}/><i className={s.head}/>
      <i className={s.hair}/><i className={s.arm}/><i className={s.handset}/>
    </div>
    <strong>{name}</strong>
  </div>;
}

export default function ProjectAnimation({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const last = index === scenes.length - 1;
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReduced(motion.matches);
      if (motion.matches) setIndex(scenes.length - 1);
    };
    update();
    motion.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: 0.5});
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); motion.removeEventListener('change', update); };
  }, []);
  useEffect(() => {
    if (last || paused || reduced || !visible) return;
    const timer = window.setTimeout(() => setIndex(value => value + 1), 3900);
    return () => window.clearTimeout(timer);
  }, [index, visible, paused, reduced, last]);

  const { from, to, status } = scenes[index];
  const label = last ? t.replay : paused ? t.play : t.pause;
  function control() {
    if (last) { setIndex(0); setPaused(false); }
    else setPaused(!paused);
  }
  return <figure ref={ref} className={s.scene} aria-label={t.demo} data-paused={paused || !visible}>
    <div className={s.toolbar}><span><ClipboardList size={17}/> {t.title}</span>
      {!reduced && <button type="button" onClick={control} aria-label={label} title={label}>
        {last ? <RotateCcw/> : paused ? <Play/> : <Pause/>}
      </button>}
    </div>
    <div className={s.stage}>
      {t.people.map((name, role) => (
        <div className={s.station} key={role}>
          <Person role={role} name={name}/>
          <ul className={s.inbox} aria-label={name}>
            {scenes.slice(0, index + 1).map((event, number) => event.to === role && (
              <li key={number} data-new={number === index}>
                <small>{t.sender}: {t.people[event.from]}</small>
                {t.messages[number]}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {[0, 1].map(link => {
        const active = Math.min(from, to) === link;
        return <div className={s.line} key={link} data-link={link} data-active={active} aria-hidden="true">
          {active && <div key={index} className={s.transit} data-left={to < from}>
            <i/><span><Mail size={13}/></span>
          </div>}
        </div>;
      })}
    </div>
    <div className={s.tracker}>
      <small>{t.shared}</small>
      <ol>{t.steps.map((step, i) => <li key={step} data-active={i <= status} aria-current={i === status ? 'step' : undefined}>
        <i>{i < status || last ? <Check size={10}/> : null}</i>{step}
      </li>)}</ol>
    </div>
  </figure>;
}

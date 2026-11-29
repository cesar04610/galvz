'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardList, Package, PackageCheck, Pause, Play, RotateCcw, Send, Truck } from 'lucide-react';
import type { Lang } from '@/lib/content';
import s from './project-animation.module.css';

const translations = {
  es: {
    title: 'Pedido #104', people: ['Encargada', 'Almacén', 'Reparto'],
    steps: ['Preparación', 'En camino', 'Entregado'],
    messages: ['Prepara el pedido #104.', 'Recibido. Estoy preparando el paquete.', 'Paquete listo para recoger.', 'Recoge el paquete y entrégalo al cliente.', 'Recibido. Ya voy en camino.', 'Entregado al cliente.'],
    pause: 'Pausar', play: 'Continuar', replay: 'Repetir', shared: 'Seguimiento del equipo', demo: 'Ejemplo de coordinación de un pedido',
  },
  en: {
    title: 'Order #104', people: ['Manager', 'Warehouse', 'Delivery'],
    steps: ['Packing', 'On the way', 'Delivered'],
    messages: ['Please pack order #104.', 'Got it. I’m packing the parcel.', 'Parcel ready for pickup.', 'Pick it up and deliver it to the customer.', 'Got it. I’m on my way.', 'Delivered to the customer.'],
    pause: 'Pause', play: 'Resume', replay: 'Replay', shared: 'Team activity', demo: 'Example of a team coordinating an order',
  },
};
const scenes = [
  { from: 0, to: 1, status: 0, icon: Send },
  { from: 1, to: 0, status: 0, icon: ClipboardList },
  { from: 1, to: 0, status: 0, icon: PackageCheck },
  { from: 0, to: 2, status: 0, icon: Send },
  { from: 2, to: 0, status: 1, icon: Truck },
  { from: 2, to: 0, status: 2, icon: Check },
];

function Person({ role, name, step }: { role: number; name: string; step: number }) {
  const taskIcons = [null, Package, PackageCheck, null, Truck, Check];
  const TaskIcon = role === 0 ? null : taskIcons[step];
  return <div className={s.person} data-role={role}>
    <div className={s.portrait} aria-hidden="true">
      <i className={s.body}/><i className={s.neck}/><i className={s.head}/>
      <i className={s.hair}/><i className={s.arm}/><i className={s.handset}/>
      {TaskIcon && <span className={s.task} data-step={step}><TaskIcon size={19}/></span>}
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
    const timer = window.setTimeout(() => setIndex(value => value + 1), 3200);
    return () => window.clearTimeout(timer);
  }, [index, visible, paused, reduced, last]);

  const { from, to, status, icon: Icon } = scenes[index];
  const other = from || to;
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
    <div className={s.stage} key={index} data-reverse={from !== 0}>
      <Person role={0} name={t.people[0]} step={index}/>
      <div className={s.route} aria-hidden="true"><span><Icon size={19}/></span></div>
      <Person role={other} name={t.people[other]} step={index}/>
    </div>
    <div className={s.message} key={'message'+index}>
      <small>{t.people[from]} → {t.people[to]}</small>
      <strong>{t.messages[index]}</strong>
    </div>
    <div className={s.tracker}>
      <small>{t.shared}</small>
      <ol>{t.steps.map((step, i) => <li key={step} data-active={i <= status} aria-current={i === status ? 'step' : undefined}>
        <i>{i < status || last ? <Check size={10}/> : null}</i>{step}
      </li>)}</ol>
    </div>
  </figure>;
}

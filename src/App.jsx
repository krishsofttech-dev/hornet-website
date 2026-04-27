import { useEffect, useRef } from 'react';
import './styles/global.css';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import VideoSection from './components/VideoSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';

// Custom cursor
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px';
        dotRef.current.style.top = my + 'px';
      }
    };

    const lerp = (a, b, t) => a + (b - a) * t;
    let raf;
    const tick = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor">
      <div className="cursor-dot" ref={dotRef} style={{ position: 'fixed' }} />
      <div className="cursor-ring" ref={ringRef} style={{ position: 'fixed' }} />
    </div>
  );
}

// Section data
const sections = [
  {
    id: 'engine',
    sectionNumber: '01/08',
    label: 'Engine Overview',
    title: 'THE HEART',
    titleAccent: 'OF THE HORNET',
    description:
      'A 184.4cc single-cylinder, 4-stroke, SI engine delivering 17.03 PS of raw power. Every component — pistons, crankshaft, valves — engineered to perfection for an exhilarating ride every time.',
    videoFile: 'engine_full.mp4',
    videoFallbackColor: '#0a0a12',
    features: [
      { title: 'PGM-FI Injection', desc: 'Honda\'s Programmed Fuel Injection ensures optimal fuel delivery at all conditions.' },
      { title: '4-Valve DOHC', desc: 'Double overhead camshaft for precise valve timing and maximum efficiency.' },
      { title: 'Liquid Cooled', desc: 'Advanced liquid cooling maintains optimal temperature across all riding scenarios.' },
    ],
    reverse: false,
  },
  {
    id: 'fuel',
    sectionNumber: '02/08',
    label: 'Fuel Injection System',
    title: 'PRECISION',
    titleAccent: 'FUEL DELIVERY',
    description:
      'Honda\'s Programmed Fuel Injection (PGM-FI) atomizes fuel with microscopic precision. The system reads throttle position, engine speed, and air density 300 times per second — delivering exactly the right mixture.',
    videoFile: 'fuel_injection.mp4',
    videoFallbackColor: '#0f0a06',
    features: [
      { title: 'Dual-Channel Injection', desc: 'Simultaneous air and fuel metering for explosive throttle response.' },
      { title: 'Cold Start Enrichment', desc: 'Automatic enrichment ensures reliable starting in any temperature.' },
      { title: 'Deceleration Fuel Cut', desc: 'Intelligent fuel cutoff during deceleration improves efficiency.' },
    ],
    reverse: true,
  },
  {
    id: 'cooling',
    sectionNumber: '03/08',
    label: 'Cooling System',
    title: 'THERMAL',
    titleAccent: 'MASTERY',
    description:
      'Advanced liquid cooling circulates coolant through precision-machined passages in the engine block and head. The thermostat-controlled system maintains the ideal 85–95°C operating temperature for maximum power and longevity.',
    videoFile: 'cooling_system.mp4',
    videoFallbackColor: '#061012',
    features: [
      { title: 'Crossflow Radiator', desc: 'Compact, high-efficiency radiator optimized for motorcycle airflow dynamics.' },
      { title: 'Electric Fan Assist', desc: 'Fan activates automatically in stop-and-go traffic to prevent overheating.' },
      { title: 'Coolant Expansion Tank', desc: 'External reservoir allows system to breathe and maintain correct pressure.' },
    ],
    reverse: false,
  },
  {
    id: 'gearbox',
    sectionNumber: '04/08',
    label: 'Transmission',
    title: 'SEAMLESS',
    titleAccent: 'POWER TRANSFER',
    description:
      'A 5-speed constant-mesh gearbox with a wet multi-plate clutch delivers smooth, precise gear changes under any load. The assist-and-slipper clutch prevents rear wheel hop during aggressive downshifts.',
    videoFile: 'gearbox.mp4',
    videoFallbackColor: '#0a0a06',
    features: [
      { title: '5-Speed Gearbox', desc: 'Close-ratio gears keep the engine in its power band on any road.' },
      { title: 'Slipper Clutch', desc: 'Back-torque limiting clutch prevents dangerous rear wheel lockup.' },
      { title: 'Sealed Chain Drive', desc: 'O-ring chain requires minimal maintenance and delivers maximum durability.' },
    ],
    reverse: true,
  },
  {
    id: 'brakes',
    sectionNumber: '05/08',
    label: 'Braking System',
    title: 'TOTAL',
    titleAccent: 'CONTROL',
    description:
      'Dual-channel ABS working with a 276mm front disc and 220mm rear disc gives you race-proven stopping power with the safety of anti-lock technology. Brake with confidence. Stop with precision.',
    videoFile: 'brakes.mp4',
    videoFallbackColor: '#120606',
    features: [
      { title: 'Dual-Channel ABS', desc: 'Independent front and rear ABS prevents wheel lock on any surface.' },
      { title: '276mm Front Disc', desc: 'Large floating disc with radially-mounted 2-piston caliper for linear feel.' },
      { title: 'Combined Braking', desc: 'CBS links front and rear brakes for optimally balanced deceleration.' },
    ],
    reverse: false,
  },
  {
    id: 'suspension',
    sectionNumber: '06/08',
    label: 'Suspension System',
    title: 'BUILT FOR',
    titleAccent: 'EVERY ROAD',
    description:
      'Showa\'s 37mm USD front forks with 120mm travel and a Pro-Link mono-shock rear absorb road imperfections with planted composure. Sport-tuned damping delivers precise feedback without sacrificing daily comfort.',
    videoFile: 'suspension.mp4',
    videoFallbackColor: '#080a0d',
    features: [
      { title: '37mm USD Forks', desc: 'Upside-down forks offer superior rigidity and reduced unsprung weight.' },
      { title: 'Pro-Link Mono-Shock', desc: 'Linkage-activated rear shock provides progressive spring rates.' },
      { title: 'Adjustable Preload', desc: 'Rear preload adjustment accommodates solo or two-up riding.' },
    ],
    reverse: true,
  },
];

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <HeroSection />
      {sections.map((s) => (
        <VideoSection key={s.id} {...s} />
      ))}
      <GallerySection />
      <Footer />
    </>
  );
}

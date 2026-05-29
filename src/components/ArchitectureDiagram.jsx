import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Laptop, 
  CloudOff, 
  ShieldCheck, 
  Lock,
  Brain
} from 'lucide-react';

const ArchitectureDiagram = () => {
  const duration = 4; 
  const greenColor = "#07B807"; // Brand Green
  const blueColor = "#3B82F6"; // Brand Blue
  const redColor = "#ef4444"; // Red (Blocked/No Cloud)
  const borderColor = "#5B5B5B"; 

  return (
    <div 
      className="mx-auto p-2 md:p-8 flex justify-center items-center bg-transparent"
      style={{ fontFamily: "'JetBrains Mono', monospace", width: '100%', minWidth: '800px', maxWidth: '1100px' }}
    >
      <svg 
        viewBox="0 0 1000 450" 
        style={{ width: '100%', height: 'auto' }}
      >
        <defs>
          {/* Blue arrowhead */}
          <marker id="arrow-blue" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke={blueColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* ================= STATIC LINES ================= */}
        
        {/* 1. Open Source to Local Machine */}
        <path d="M 240 225 L 350 225" fill="none" stroke={blueColor} strokeWidth="2" markerEnd="url(#arrow-blue)" />

        {/* 2. Local Machine to Cloud (Dashed Red Line) */}
        <path d="M 630 225 L 760 225" fill="none" stroke={redColor} strokeWidth="2" strokeDasharray="8,8" />

        {/* Big Red X on the dashed line */}
        <g transform="translate(695, 225)">
          <line x1="-8" y1="-8" x2="8" y2="8" stroke={redColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="-8" y1="8" x2="8" y2="-8" stroke={redColor} strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* ================= NODES ================= */}
        
        {/* Node 1: Transparent Code */}
        <foreignObject x="20" y="145" width="220" height="160">
          <div 
            className="bg-white dark:bg-[#18181b]"
            style={{
              width: '100%', height: '100%', 
              borderWidth: '.7px', borderStyle: 'solid', borderColor: borderColor, // Thinner, #D9D9D9 border
              borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', 
              justifyContent: 'center', padding: '1rem', textAlign: 'center', boxSizing: 'border-box'
            }}
          >
            <Code2 size={36} color={blueColor} style={{ marginBottom: '12px' }} />
            <span className="text-zinc-900 dark:text-[#ffffff]" style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>Transparent Code</span>
            <span className="text-zinc-500 dark:text-[#a1a1aa]" style={{ fontSize: '12px', lineHeight: '1.4' }}>Anyone can inspect what you download.</span>
          </div>
        </foreignObject>

        {/* Node 2: Local Fortress (Center) */}
        <foreignObject x="370" y="115" width="260" height="220">
          <div 
            className="bg-white dark:bg-[#18181b]"
            style={{
              width: '100%', height: '100%', 
              borderWidth: '1px', borderStyle: 'solid', borderColor: greenColor, // Thinner 1px green border, removed glow
              borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', 
              justifyContent: 'flex-start', padding: '1.5rem 1rem', textAlign: 'center', boxSizing: 'border-box'
            }}
          >
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <Laptop size={40} color={greenColor} />
              <ShieldCheck size={24} color={greenColor} />
            </div>
            <span className="text-zinc-900 dark:text-[#ffffff]" style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Your Local Fortress</span>
            <span className="text-zinc-500 dark:text-[#a1a1aa]" style={{ fontSize: '12px', lineHeight: '1.4', marginBottom: '20px' }}>AI models and data run 100% offline.</span>
            
            {/* Private Data & AI Badge */}
            <motion.div 
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: `${greenColor}15`,
                border: `1px solid ${greenColor}50`, padding: '8px 14px', borderRadius: '99px'
              }}
            >
              <Brain size={16} color={greenColor} />
              <Lock size={14} color={greenColor} />
              <span style={{ color: greenColor, fontSize: '12px', fontWeight: 'bold' }}>Local AI + Private Data</span>
            </motion.div>
          </div>
        </foreignObject>

        {/* Node 3: External Cloud (Blocked) */}
        <foreignObject x="780" y="145" width="200" height="160">
          <div 
            className="bg-white dark:bg-[#18181b]"
            style={{
              width: '100%', height: '100%', 
              borderWidth: '.7px', borderStyle: 'dashed', borderColor: borderColor, // Thinner, #D9D9D9 dashed border
              borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', 
              justifyContent: 'center', padding: '1rem', textAlign: 'center', boxSizing: 'border-box',
              opacity: 0.7 // Exact opacity requested
            }}
          >
            <CloudOff size={36} color={redColor} style={{ marginBottom: '12px' }} />
            <span className="text-zinc-900 dark:text-[#ffffff]" style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>3rd Party Servers</span>
            <span className="text-zinc-500 dark:text-[#a1a1aa]" style={{ fontSize: '12px', lineHeight: '1.4' }}>Zero data leaves your machine.</span>
          </div>
        </foreignObject>


        {/* ================= ANIMATED LABELS & PACKETS ================= */}
        
        {/* Label: 1. Download & Verify */}
        <foreignObject x="240" y="180" width="110" height="40">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
            <span style={{ color: blueColor, fontSize: '11px', fontWeight: 'bold', textAlign: 'center' }}>1. Download  
& Verify</span>
          </div>
        </foreignObject>

        {/* Animated Packet: Code moving to local */}
        <motion.g
          animate={{ x: [240, 340, 340], opacity: [0, 1, 0] }}
          transition={{ duration: duration / 2, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="0" cy="225" r="4" fill={blueColor} />
        </motion.g>

        {/* Label: 2. Air-gapped */}
        <foreignObject x="630" y="180" width="130" height="40">
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
            <span style={{ color: redColor, fontSize: '11px', fontWeight: 'bold' }}>2. Air-gapped</span>
          </div>
        </foreignObject>

        {/* Animated Packet: Data trying to leave and getting blocked */}
        <motion.g
          animate={{ x: [630, 690, 690], opacity: [0, 1, 0], scale: [1, 1, 1.5] }}
          transition={{ duration: duration / 2, repeat: Infinity, ease: "easeIn", delay: 0.5 }}
        >
          <circle cx="0" cy="225" r="4" fill={redColor} />
        </motion.g>

      </svg>
    </div>
  );
};

export default ArchitectureDiagram;
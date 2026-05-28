import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Globe, 
  Monitor, 
  Server, 
  Mail, 
  FileText, 
  ArrowRight, 
  ArrowLeft,
  FileOutput
} from 'lucide-react';

const ArchitectureDiagram = () => {
  const duration = 9; // Total loop duration
  const bgColor = "#1e1e1e"; // Dark background
  const boxColor = "#f4f4f5"; // Light gray/white for boxes
  const greenColor = "#00d800"; // Neon green
  const blueColor = "#3b82f6"; // Blue

  return (
    <div 
      className="w-full max-w-6xl mx-auto p-8 flex justify-center items-center font-mono"
      style={{ backgroundColor: bgColor }}
    >
      <svg 
        viewBox="0 0 1000 500" 
        className="w-full h-auto"
        style={{ minWidth: '800px' }}
      >
        <defs>
          {/* Open arrowhead marker */}
          <marker 
            id="arrow" 
            viewBox="0 0 12 12" 
            refX="10" 
            refY="6" 
            markerWidth="8" 
            markerHeight="8" 
            orient="auto-start-reverse"
          >
            <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke={greenColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* ================= STATIC LINES (With Gaps) ================= */}
        {/* 1. User Request to Interface (Starts 20px above Box 1, ends 20px left of Box 2) */}
        <path 
          d="M 170 260 L 170 140 L 360 140" 
          fill="none" 
          stroke={greenColor} 
          strokeWidth="2" 
          markerEnd="url(#arrow)" 
        />
        {/* 2. Interface to Server (Starts 20px right of Box 2, ends 20px left of Box 3) */}
        <path 
          d="M 640 140 L 690 140" 
          fill="none" 
          stroke={greenColor} 
          strokeWidth="2" 
          markerEnd="url(#arrow)" 
        />
        {/* 3. Interface to User Request (Starts 20px below Box 2, ends 20px right of Box 1) */}
        <path 
          d="M 500 220 L 500 340 L 310 340" 
          fill="none" 
          stroke={greenColor} 
          strokeWidth="2" 
          markerEnd="url(#arrow)" 
        />

        {/* ================= STATIC NODES (Uniform Size & Layout) ================= */}
        
        {/* Node 1: User Request */}
        <foreignObject x="50" y="280" width="240" height="120">
          <div 
            className="w-full h-full flex flex-col items-center justify-center shadow-lg rounded-[10px]"
            style={{ backgroundColor: boxColor }}
          >
            <div className="flex items-end gap-2 mb-2" style={{ color: greenColor }}>
              <User size={48} strokeWidth={2.5} />
              <FileOutput size={24} strokeWidth={2.5} className="mb-1" />
            </div>
            <span className="text-xl font-bold tracking-tight" style={{ color: '#1E1E1E' }}>User Request</span>
          </div>
        </foreignObject>

        {/* Node 2: Interface */}
        <foreignObject x="380" y="80" width="240" height="120">
          <div 
            className="w-full h-full flex flex-col items-center justify-center shadow-lg rounded-[10px]"
            style={{ backgroundColor: boxColor }}
          >
            <div className="flex items-end gap-2 mb-2" style={{ color: greenColor }}>
              <Globe size={48} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight" style={{ color: '#1E1E1E' }}>Interface</span>
          </div>
        </foreignObject>

        {/* Node 3: User's Server */}
        <foreignObject x="710" y="80" width="240" height="120">
          <div 
            className="w-full h-full flex flex-col items-center justify-center shadow-lg rounded-[10px]"
            style={{ backgroundColor: boxColor }}
          >
            <div className="flex items-end gap-2 mb-2" style={{ color: greenColor }}>
              <Monitor size={48} strokeWidth={2.5} />
              <Server size={24} strokeWidth={2.5} className="mb-1" />
            </div>
            <span className="text-xl font-bold tracking-tight" style={{ color: '#1E1E1E' }}>User's server</span>
          </div>
        </foreignObject>


        {/* ================= ANIMATED PACKETS ================= */}
        
        {/* Packet 1: User -> Interface (Active 0% - 33%) */}
        <motion.g
          animate={{
            x: [170, 170, 170, 340, 340, 340],
            y: [260, 260, 140, 140, 140, 140],
            opacity: [0, 1, 1, 1, 0, 0]
          }}
          transition={{ duration, repeat: Infinity, times: [0, 0.05, 0.15, 0.3, 0.33, 1], ease: "linear" }}
        >
          <foreignObject x="-75" y="-40" width="150" height="80">
            <div 
              className="flex flex-col items-center justify-center px-2 py-1"
              style={{ backgroundColor: bgColor }}
            >
              <div className="flex items-center gap-1 mb-1">
                <span className="text-xs font-bold text-white tracking-widest">..</span>
                <ArrowRight size={14} className="text-white" />
                <Mail size={24} strokeWidth={2} style={{ color: blueColor }} />
              </div>
              <span className="text-xs text-white text-center leading-tight">..with user  
data..</span>
            </div>
          </foreignObject>
        </motion.g>

        {/* Packet 2: Interface -> Server (Active 33% - 66%) */}
        <motion.g
          animate={{
            x: [640, 640, 640, 670, 670, 670],
            y: [140, 140, 140, 140, 140, 140],
            opacity: [0, 0, 1, 1, 0, 0]
          }}
          transition={{ duration, repeat: Infinity, times: [0, 0.33, 0.38, 0.63, 0.66, 1], ease: "linear" }}
        >
          <foreignObject x="-75" y="-45" width="150" height="90">
            <div 
              className="flex flex-col items-center justify-center px-2 py-1"
              style={{ backgroundColor: bgColor }}
            >
              <div className="flex items-center gap-2 mb-1">
                <User size={24} strokeWidth={2.5} style={{ color: blueColor }} />
                <Mail size={24} strokeWidth={2} style={{ color: blueColor }} />
              </div>
              <span className="text-xs text-white text-center leading-tight">User data  
stored in..</span>
            </div>
          </foreignObject>
        </motion.g>

        {/* Packet 3: Interface -> User (Active 66% - 100%) */}
        <motion.g
          animate={{
            x: [500, 500, 500, 500, 330, 330],
            y: [220, 220, 220, 340, 340, 340],
            opacity: [0, 0, 1, 1, 1, 0]
          }}
          transition={{ duration, repeat: Infinity, times: [0, 0.66, 0.71, 0.85, 0.98, 1], ease: "linear" }}
        >
          <foreignObject x="-75" y="-40" width="150" height="80">
            <div 
              className="flex flex-col items-center justify-center px-2 py-1"
              style={{ backgroundColor: bgColor }}
            >
              <div className="flex items-center gap-1 mb-1">
                <FileText size={28} strokeWidth={2} style={{ color: greenColor }} />
                <ArrowLeft size={14} style={{ color: greenColor }} />
                <span className="text-xs font-bold tracking-widest" style={{ color: greenColor }}>..</span>
              </div>
              <span className="text-xs text-white text-center">Response</span>
            </div>
          </foreignObject>
        </motion.g>

      </svg>
    </div>
  );
};

export default ArchitectureDiagram;
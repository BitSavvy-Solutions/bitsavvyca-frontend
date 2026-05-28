import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function Sample() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-10">
      <h2 className="text-white text-2xl mb-6 font-mono">BitSavvy Architecture Flow</h2>
      <ArchitectureDiagram />
    </main>
  );
}
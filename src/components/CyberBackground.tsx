export default function CyberBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <div className="absolute w-[600px] h-[600px] bg-green-500/20 blur-[150px] rounded-full top-[-100px] left-[-100px] animate-pulse"></div>

      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

    </div>
  );
}
export default function CyberBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">

      <div className="absolute -left-32 -top-20 w-[680px] h-[680px] rounded-full bg-gradient-to-br from-indigo-400/40 via-fuchsia-400/25 to-cyan-300/30 blur-[180px] animate-[pulse_7s_ease-in-out_infinite]" />

      <div className="absolute -right-20 -bottom-24 w-[720px] h-[720px] rounded-full bg-gradient-to-tl from-amber-400/25 via-emerald-300/20 to-blue-500/35 blur-[220px] animate-[pulse_9s_ease-in-out_infinite]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:36px_36px]" />

      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at 20% 15%, rgba(255,255,255,0.25), transparent 35%), radial-gradient(circle at 80% 75%, rgba(0,255,255,0.18), transparent 40%)'
      }} />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),transparent 60%),linear-gradient(60deg,rgba(255,255,255,0.03),transparent 70%)] animate-[mars_12s_linear_infinite]" />

      <style>
        {`@keyframes mars { 0% { transform: translate(0,0); } 50% { transform: translate(16px,-8px); } 100% { transform: translate(0,0); } }`}
      </style>

    </div>
  );
}

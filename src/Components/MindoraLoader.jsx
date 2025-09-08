import mindoraLogo from "../assets/mindora.png";

export default function MindoraLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      <img
        src={mindoraLogo}
        alt="Mindora Logo"
        className="w-24 h-24 mb-4 drop-shadow-lg"
      />
      <span className="text-3xl font-extrabold text-green-700 tracking-tight drop-shadow">Mindora</span>
  {/* No animation */}
    </div>
  );
}

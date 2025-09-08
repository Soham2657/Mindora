
import { Link } from "react-router-dom";
import mindoraLogo from "../assets/mindora.png";
// Home.jsx - public landing page


export default function Home() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-0 bg-gradient-to-br from-[#ecfae5] via-white to-[#d1fae5]">
      <div className="w-full max-w-2xl bg-white/90 p-10 rounded-3xl shadow-2xl text-center border border-green-100 relative mx-4 my-10">
        <img src={mindoraLogo} alt="Mindora Logo" className="mx-auto mb-4 w-20 h-20 drop-shadow-lg" />
        <h1 className="text-4xl font-extrabold mb-2 text-green-700 drop-shadow">Mindora — Hope and new Beginnings</h1>
        <p className="text-gray-600 mb-8 text-lg">Prototype demo: AI first-aid, booking, resources, forum & admin analytics.</p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-4 mb-6">
          <Link to="/student/home" className="flex-1 min-w-[160px] bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-4 rounded-xl text-xl font-bold shadow-lg hover:scale-105 hover:from-green-500 hover:to-green-700 transition-all duration-200">Student</Link>
          <Link to="/counsellor/home" className="flex-1 min-w-[160px] bg-gradient-to-r from-amber-400 to-amber-500 text-white px-6 py-4 rounded-xl text-xl font-bold shadow-lg hover:scale-105 hover:from-amber-500 hover:to-amber-600 transition-all duration-200">Counsellor</Link>
          <Link to="/admin/home" className="flex-1 min-w-[160px] bg-gradient-to-r from-slate-600 to-slate-800 text-white px-6 py-4 rounded-xl text-xl font-bold shadow-lg hover:scale-105 hover:from-slate-700 hover:to-black transition-all duration-200">Admin</Link>
        </div>

        <div className="mt-4 text-sm text-gray-500">
          <span className="inline-block bg-[#ecfae5] px-3 py-1 rounded-full font-medium shadow">Select your role to continue</span>
        </div>
        <div className="absolute bottom-4 left-0 w-full text-xs text-gray-400 text-center select-none">Mindora &copy; 2025</div>
      </div>
    </div>
  );
}

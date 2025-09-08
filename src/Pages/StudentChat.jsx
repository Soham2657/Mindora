import AIChatbox from "../Components/AIChatbox";

export default function StudentChat() {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-2xl border border-green-100">
        <h1 className="text-3xl font-extrabold text-green-700 mb-6 drop-shadow">Chat with MindCareBot</h1>
        <div className="bg-[#ecfae5] rounded-xl p-4 shadow">
          <AIChatbox />
        </div>
      </div>
    </div>
  );
}
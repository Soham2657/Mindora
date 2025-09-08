// src/Pages/AnalyticDashboard.jsx
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function AnalyticDashboard() {
  // Dummy data
  const mentalHealthData = {
    labels: ['Stress', 'Anxiety', 'Depression', 'Other'],
    datasets: [
      {
        label: 'Percentage',
        data: [40, 30, 20, 10],
        backgroundColor: [
          '#f87171', // red
          '#60a5fa', // blue
          '#a78bfa', // purple
          '#34d399', // green
        ],
        borderWidth: 1,
      },
    ],
  };

  const riskData = {
    labels: ['Low Risk', 'Moderate Risk', 'High Risk'],
    datasets: [
      {
        label: 'Number of Students',
        data: [120, 45, 8],
        backgroundColor: [
          '#34d399', // green
          '#fbbf24', // yellow
          '#f87171', // red
        ],
      },
    ],
  };

  const highRiskStudents = [
    { name: 'John Doe', id: 'S101', issue: 'Depression' },
    { name: 'Jane Smith', id: 'S102', issue: 'Anxiety' },
    { name: 'Alex Lee', id: 'S103', issue: 'Stress' },
  ];

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-5xl border border-green-100 space-y-10">
        <h2 className="text-3xl font-extrabold mb-2 text-green-700 drop-shadow">Analytics Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pie Chart: Mental Health Distribution */}
          <div className="bg-[#ecfae5] p-6 rounded-xl shadow flex flex-col items-center border border-green-100">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Student Mental Health Distribution</h3>
            <Pie data={mentalHealthData} />
          </div>
          {/* Bar Chart: Risk Levels */}
          <div className="bg-[#ecfae5] p-6 rounded-xl shadow flex flex-col items-center border border-green-100">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Risk Level Analysis</h3>
            <Bar data={riskData} />
          </div>
        </div>
        {/* High Risk Students Section */}
        <div className="bg-white rounded-xl p-6 shadow border border-green-100">
          <h3 className="text-lg font-semibold mb-4 text-red-500">High Risk Students</h3>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="py-2">Student ID</th>
                <th className="py-2">Name</th>
                <th className="py-2">Issue</th>
              </tr>
            </thead>
            <tbody>
              {highRiskStudents.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="py-2">{s.id}</td>
                  <td className="py-2">{s.name}</td>
                  <td className="py-2">{s.issue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

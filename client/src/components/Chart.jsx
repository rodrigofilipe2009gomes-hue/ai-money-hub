import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Chart() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Money Growth",
        data: [120, 190, 300, 250, 400, 380, 500],
        borderColor: "white",
        backgroundColor: "gray",
      },
    ],
  };

  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <Line data={data} />
    </div>
  );
}
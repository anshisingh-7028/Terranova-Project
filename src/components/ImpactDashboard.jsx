import Card from "./Card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ImpactDashboard({ series }) {
  return (
    <Card className="mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Impact Overview</h3>
          <p className="text-sm text-slate-500">
            Monthly view of trees planted & CO2 offset.
          </p>
        </div>
        <div className="text-sm text-slate-500">Last 12 months</div>
      </div>

      <div className="mt-4 h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="trees" stroke="#16a34a" strokeWidth={3} />
            <Line type="monotone" dataKey="carbon" stroke="#0284c7" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

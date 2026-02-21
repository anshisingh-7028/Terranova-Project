import Card from "./Card";
import { Trees, CloudDrizzle, Gift } from "lucide-react";

export default function Stats({ series }) {
  const totalTrees = series.reduce((s, v) => s + v.trees, 0);
  const totalCarbon = series.reduce((s, v) => s + v.carbon, 0);

  return (
    <section className="px-8 -mt-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-lg"><Trees /></div>
          <div>
            <div className="text-sm text-slate-500">Trees Planted</div>
            <div className="text-2xl font-bold">{totalTrees}</div>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-lg"><CloudDrizzle /></div>
          <div>
            <div className="text-sm text-slate-500">CO2 Offset (kg)</div>
            <div className="text-2xl font-bold">{totalCarbon}</div>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-lg"><Gift /></div>
          <div>
            <div className="text-sm text-slate-500">Families Supported</div>
            <div className="text-2xl font-bold">{Math.round(totalTrees / 35)}</div>
          </div>
        </Card>

      </div>
    </section>
  );
}

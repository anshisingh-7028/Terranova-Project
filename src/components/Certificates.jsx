import Card from "./Card";
import dayjs from "dayjs";

const currency = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(n);

export default function Certificates({ items = [] }) {
  return (
    <Card>
      <h4 className="text-lg font-semibold">Generated Certificates</h4>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl border bg-white p-4">

            <div className="flex justify-between">
              <div>
                <div className="text-sm text-slate-500">{it.projectType.toUpperCase()}</div>
                <div className="font-semibold">{it.name}</div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500">Amount</div>
                <div className="font-bold">{currency(it.amount)}</div>
              </div>
            </div>

            <div className="mt-3 text-xs text-slate-600">{it.message || "—"}</div>

            <div className="mt-4 flex justify-between text-xs">
              <span className="text-slate-400">{dayjs(it.createdAt).format("DD MMM YYYY")}</span>
              <span className="text-emerald-600 font-semibold cursor-pointer">View</span>
            </div>

          </div>
        ))}
      </div>
    </Card>
  );
}

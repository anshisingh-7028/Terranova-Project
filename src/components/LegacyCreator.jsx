import { useMemo, useState } from "react";
import Card from "./Card";

export default function LegacyCreator({ onCreate }) {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("trees");
  const [amount, setAmount] = useState(2000);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestions = useMemo(
    () => ({
      trees: "Plant native trees in a memorial grove",
      water: "Fund a clean water project",
      carbon: "Offset long-term carbon impact",
    }),
    []
  );

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    onCreate({
      name,
      projectType,
      amount,
      message,
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
  }

  return (
    <Card>
      <h4 className="text-lg font-semibold">Create a Green Legacy</h4>
      <p className="text-sm text-slate-500">
        Choose a project and generate a digital certificate.
      </p>

      <form onSubmit={submit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div>
          <label className="text-sm text-slate-600">Name</label>
          <input
            required
            className="mt-2 w-full rounded-lg border px-4 py-2"
            placeholder="E.g., In memory of Asha"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-slate-600">Project Type</label>
          <select
            className="mt-2 w-full rounded-lg border px-4 py-2"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
          >
            <option value="trees">Tree Plantation</option>
            <option value="water">Clean Water</option>
            <option value="carbon">Carbon Offset</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-600">Amount (INR)</label>
          <input
            type="number"
            className="mt-2 w-full rounded-lg border px-4 py-2"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-sm text-slate-600">Message</label>
          <input
            className="mt-2 w-full rounded-lg border px-4 py-2"
            placeholder={suggestions[projectType]}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-emerald-600 text-white"
          >
            {loading ? "Creating..." : "Create Legacy"}
          </button>
          <button className="px-5 py-3 rounded-xl border">Preview</button>
        </div>

      </form>
    </Card>
  );
}

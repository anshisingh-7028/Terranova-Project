import Card from "./Card";

export default function Partners() {
  const logos = new Array(6).fill(0).map((_, i) => `https://picsum.photos/seed/p${i}/200/120`);

  return (
    <section className="px-8 mt-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card>
          <h4 className="font-semibold">Our Verified Partners</h4>
          <p className="text-sm text-slate-500 mt-2">Trusted NGOs & climate organizations.</p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {logos.map((l, i) => (
              <img key={i} src={l} className="rounded-lg border w-full h-20 object-cover" />
            ))}
          </div>
        </Card>

        <Card className="md:col-span-2">
          <h4 className="font-semibold">Interactive Map (Mock)</h4>
          <div className="mt-4 h-48 rounded-xl bg-gradient-to-br from-sky-50 to-emerald-50 flex items-center justify-center text-slate-400">
            Map placeholder (Use Mapbox / Leaflet)
          </div>
        </Card>

      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="mt-14 border-t pt-8 pb-12">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-start gap-6">
        
        <div>
          <h3 className="font-bold text-lg">TerraNova</h3>
          <p className="text-sm text-slate-500 mt-2">Turning memorials into measurable environmental impact.</p>
        </div>

        <div className="flex gap-6">
          <div>
            <div className="text-sm font-semibold">Product</div>
            <div className="text-sm text-slate-500 mt-2">Impact<br/>Certificates<br/>AR Memorials</div>
          </div>
          <div>
            <div className="text-sm font-semibold">Company</div>
            <div className="text-sm text-slate-500 mt-2">Partners<br/>Careers<br/>Contact</div>
          </div>
        </div>

      </div>
    </footer>
  );
}

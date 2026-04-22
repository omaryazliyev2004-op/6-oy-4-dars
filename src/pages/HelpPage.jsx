export default function HelpPage() {
  return (
    <section className="py-20 bg-[#F8F8F8] relative">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="bg-white rounded-[10px] shadow-[0px_20px_50px_rgba(0,0,0,0.1)] px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-[400px] text-center lg:text-left">
            <h2 className="text-[35px] font-bold text-[#0B132A] leading-[45px]">
              Subscribe Now for Get Special Features!
            </h2>
            <p className="mt-4 text-[#4F5665]">
              Let's subscribe with us and find the fun.
            </p>
          </div>
          <button className="px-12 py-4 bg-[#F53838] text-white rounded-[10px] shadow-[0px_20px_40px_rgba(245,56,56,0.35)] hover:opacity-90 transition">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}

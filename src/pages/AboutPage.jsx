export default function AboutPage() {
  return (
    <>
      <section className="bg-white py-16">
        <div className="max-w-[1140px] pb-[100px] mx-auto px-4 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
          <div className="max-w-[555px] text-center lg:text-left">
            <h1 className="text-[32px] lg:text-[50px] font-bold leading-[45px] lg:leading-[70px] text-[#0B132A]">
              Want anything to be easy with{" "}
              <span className="font-extrabold">LaslesVPN.</span>
            </h1>

            <p className="mt-5 text-[16px] leading-[30px] text-[#4F5665]">
              Provide a network for all your needs with ease and fun using
              LaslesVPN. discover interesting features from us.
            </p>

            <button className="mt-6 px-12 py-4 bg-[#F53838] text-white rounded-[10px] shadow-[0px_20px_40px_rgba(245,56,56,0.35)] hover:opacity-90 transition">
              Get Started
            </button>
          </div>

          <div className="w-full max-w-[500px]">
            <img
              src="/img/hero.svg"
              alt="hero"
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="mt-[-80px] relative z-10">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="bg-white rounded-[10px] shadow-[0px_20px_50px_rgba(0,0,0,0.1)] py-10 px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-5">
              <div className="w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <img src="/img/icon1.png" alt="user" />
              </div>
              <div>
                <h2 className="text-[25px] font-bold text-[#0B132A]">90+</h2>
                <p className="text-[#4F5665]">Users</p>
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-[125px] bg-[#EEEFF2]"></div>

            <div className="flex items-center gap-5">
              <div className="w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <img src="/img/icon2.png" alt="location" />
              </div>
              <div>
                <h2 className="text-[25px] font-bold text-[#0B132A]">30+</h2>
                <p className="text-[#4F5665]">Locations</p>
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-[125px] bg-[#EEEFF2]"></div>

            <div className="flex items-center gap-5">
              <div className="w-[55px] h-[55px] rounded-full bg-[#FFECEC] flex items-center justify-center">
                <img src="/img/icon3.png" alt="server" />
              </div>
              <div>
                <h2 className="text-[25px] font-bold text-[#0B132A]">50+</h2>
                <p className="text-[#4F5665]">Servers</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

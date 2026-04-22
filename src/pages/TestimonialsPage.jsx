import { useState } from "react";

export default function TestimonialsPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    if (activeIndex === 0) {
      setActiveIndex(2);
    } else {
      setActiveIndex(activeIndex - 1);
    }
  }

  function showNext() {
    if (activeIndex === 2) {
      setActiveIndex(0);
    } else {
      setActiveIndex(activeIndex + 1);
    }
  }

  return (
    <>
      <section className="py-20">
        <div className="max-w-[1140px] mx-auto px-4 text-center">
          <h2 className="text-[35px] font-bold text-[#0B132A] leading-[50px]">
            Huge Global Network of Fast VPN
          </h2>
          <p className="mt-4 text-[#4F5665] max-w-[550px] mx-auto leading-[30px]">
            See LaslesVPN everywhere to make it easier for you when you move locations.
          </p>
          <div className="mt-16">
            <img
              src="/img/map.svg"
              alt="map"
              className="w-full max-w-[1000px] mx-auto object-contain"
            />
          </div>
          <div className="mt-12 flex flex-wrap justify-between items-center gap-10">
            <img src="/img/group1.png" alt="logo" className="h-10 object-contain" />
            <img src="/img/group2.png" alt="logo" className="h-10 object-contain" />
            <img src="/img/group3.png" alt="logo" className="h-10 object-contain" />
            <img src="/img/group4.png" alt="logo" className="h-10 object-contain" />
            <img src="/img/group3.png" alt="logo" className="h-10 object-contain" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F8F8]">
        <div className="max-w-[1140px] mx-auto px-4 text-center">
          <h2 className="text-[35px] font-bold text-[#0B132A] leading-[50px]">
            Trusted by Thousands of Happy Customer
          </h2>

          <p className="mt-4 text-[#4F5665] max-w-[550px] mx-auto leading-[30px]">
            These are the stories of our customers who have joined us with great pleasure.
          </p>

          <div className="mt-12 flex flex-col lg:flex-row gap-6">
            <div className={activeIndex === 0 ? "bg-white border-2 border-[#F53838] rounded-[10px] p-6 text-left shadow-[0px_20px_40px_rgba(245,56,56,0.2)]" : "bg-white border border-[#DDDDDD] rounded-[10px] p-6 text-left"}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src="/img/people1.png" alt="user" className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-[#0B132A]">Viezh Robert</h4>
                    <p className="text-[#4F5665] text-sm">Warsaw, Poland</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[#0B132A] leading-[30px]">
                "Wow... I am very happy to use this VPN, it turned out to be more than my expectations."
              </p>
            </div>

            <div className={activeIndex === 1 ? "bg-white border-2 border-[#F53838] rounded-[10px] p-6 text-left shadow-[0px_20px_40px_rgba(245,56,56,0.2)]" : "bg-white border border-[#DDDDDD] rounded-[10px] p-6 text-left"}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src="/img/people2.png" alt="user" className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-[#0B132A]">Yessica Christy</h4>
                    <p className="text-[#4F5665] text-sm">Shanxi, China</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[#0B132A] leading-[30px]">
                "I like it because I like to travel far and still can connect with high speed."
              </p>
            </div>

            <div className={activeIndex === 2 ? "bg-white border-2 border-[#F53838] rounded-[10px] p-6 text-left shadow-[0px_20px_40px_rgba(245,56,56,0.2)]" : "bg-white border border-[#DDDDDD] rounded-[10px] p-6 text-left"}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src="/img/people3.png" alt="user" className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-[#0B132A]">Kim Young Jou</h4>
                    <p className="text-[#4F5665] text-sm">Seoul, South Korea</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[#0B132A] leading-[30px]">
                "This is very unusual for my business that currently requires a virtual private network."
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className={activeIndex === 0 ? "w-8 h-3 bg-[#F53838] rounded-full" : "w-3 h-3 bg-[#DDE0E4] rounded-full"}
              ></button>
              <button
                type="button"
                onClick={() => setActiveIndex(1)}
                className={activeIndex === 1 ? "w-8 h-3 bg-[#F53838] rounded-full" : "w-3 h-3 bg-[#DDE0E4] rounded-full"}
              ></button>
              <button
                type="button"
                onClick={() => setActiveIndex(2)}
                className={activeIndex === 2 ? "w-8 h-3 bg-[#F53838] rounded-full" : "w-3 h-3 bg-[#DDE0E4] rounded-full"}
              ></button>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={showPrevious}
                className="w-10 h-10 border border-[#F53838] text-[#F53838] rounded-full flex items-center justify-center hover:bg-[#F53838] hover:text-white transition"
              >
                ←
              </button>
              <button
                type="button"
                onClick={showNext}
                className="w-10 h-10 bg-[#F53838] text-white rounded-full flex items-center justify-center shadow-[0px_10px_30px_rgba(245,56,56,0.3)]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

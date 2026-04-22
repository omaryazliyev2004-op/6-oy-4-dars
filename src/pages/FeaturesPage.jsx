export default function FeaturesPage() {
  return (
    <section className="py-20">
      <div className="max-w-[1140px] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="w-full max-w-[500px]">
          <img
            src="/img/features.svg"
            alt="features"
            className="w-full object-contain"
          />
        </div>

        <div className="max-w-[480px]">
          <h2 className="text-[35px] font-bold leading-[50px] text-[#0B132A]">
            We Provide Many Features You Can Use
          </h2>

          <p className="mt-5 text-[#4F5665] leading-[30px]">
            You can explore the features that we provide with fun and have their
            own functions each feature.
          </p>

          <ul className="mt-6 flex flex-col gap-4">
            <li className="flex items-center gap-3">
              <img src="/img/check.png" alt="check" className="w-5 h-5" />
              <span className="text-[#4F5665]">
                Powerfull online protection.
              </span>
            </li>

            <li className="flex items-center gap-3">
              <img src="/img/check.png" alt="check" className="w-5 h-5" />
              <span className="text-[#4F5665]">Internet without borders.</span>
            </li>

            <li className="flex items-center gap-3">
              <img src="/img/check.png" alt="check" className="w-5 h-5" />
              <span className="text-[#4F5665]">Supercharged VPN</span>
            </li>

            <li className="flex items-center gap-3">
              <img src="/img/check.png" alt="check" className="w-5 h-5" />
              <span className="text-[#4F5665]">No specific time limits.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

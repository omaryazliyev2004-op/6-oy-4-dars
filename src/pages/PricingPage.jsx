export default function PricingPage() {
  return (
    <section className="py-20 bg-[#F8F8F8]">
      <div className="max-w-[1140px] mx-auto px-4 text-center">
        <h2 className="text-[35px] font-bold text-[#0B132A]">
          Choose Your Plan
        </h2>

        <p className="mt-4 text-[#4F5665] max-w-[550px] mx-auto">
          Let's choose the package that is best for you and explore it happily and cheerfully.
        </p>

        <div className="mt-12 flex flex-col lg:flex-row gap-8 justify-center items-stretch">
          <div className="bg-white border border-[#DDDDDD] rounded-[10px] p-8 flex flex-col items-center hover:border-[#F53838] transition">
            <img src="/img/free1.png" alt="plan" className="w-[100px]" />

            <h3 className="mt-6 text-[18px] font-medium text-[#0B132A]">
              Free Plan
            </h3>

            <ul className="mt-6 flex flex-col gap-3 text-[#4F5665] text-left">
              <li>Unlimited Bandwitch</li>
              <li>Encrypted Connection</li>
              <li>No Traffic Logs</li>
              <li>Works on All Devices</li>
            </ul>

            <div className="mt-auto text-center">
              <h4 className="mt-6 text-[25px] font-bold">$0</h4>

              <button className="mt-4 px-10 py-2 border border-[#F53838] text-[#F53838] rounded-full hover:bg-[#F53838] hover:text-white transition">
                Select
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-[#F53838] rounded-[10px] p-8 flex flex-col items-center shadow-[0px_20px_40px_rgba(245,56,56,0.2)]">
            <img src="/img/free1.png" alt="plan" className="w-[100px]" />

            <h3 className="mt-6 text-[18px] font-medium text-[#0B132A]">
              Standard Plan
            </h3>

            <ul className="mt-6 flex flex-col gap-3 text-[#4F5665] text-left">
              <li>Unlimited Bandwitch</li>
              <li>Encrypted Connection</li>
              <li>Yes Traffic Logs</li>
              <li>Works on All Devices</li>
              <li>Connect Anywhere</li>
            </ul>

            <div className="mt-auto text-center">
              <h4 className="mt-6 text-[25px] font-bold">
                $9 <span className="text-[#4F5665] font-normal">/ mo</span>
              </h4>

              <button className="mt-4 px-10 py-2 bg-[#F53838] text-white rounded-full shadow-[0px_10px_30px_rgba(245,56,56,0.3)] hover:opacity-90 transition">
                Select
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#DDDDDD] rounded-[10px] p-8 flex flex-col items-center hover:border-[#F53838] transition">
            <img src="/img/free1.png" alt="plan" className="w-[100px]" />

            <h3 className="mt-6 text-[18px] font-medium text-[#0B132A]">
              Premium Plan
            </h3>

            <ul className="mt-6 flex flex-col gap-3 text-[#4F5665] text-left">
              <li>Unlimited Bandwitch</li>
              <li>Encrypted Connection</li>
              <li>Yes Traffic Logs</li>
              <li>Works on All Devices</li>
              <li>Connect Anywhere</li>
              <li>Get New Features</li>
            </ul>

            <div className="mt-auto text-center">
              <h4 className="mt-6 text-[25px] font-bold">
                $12 <span className="text-[#4F5665] font-normal">/ mo</span>
              </h4>

              <button className="mt-4 px-10 py-2 border border-[#F53838] text-[#F53838] rounded-full hover:bg-[#F53838] hover:text-white transition">
                Select
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

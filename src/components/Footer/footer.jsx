export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="max-w-[300px]">
            <div className="flex items-center gap-2">
              <img src="/img/logo.svg" alt="logo" />
            </div>
            <p className="mt-5 text-[#4F5665] leading-[30px]">
              LaslesVPN is a private virtual network that has unique features and has high security.
            </p>
            <p className="mt-6 text-[#AFB5C0]">©2026 LaslesVPN</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-bold text-[#0B132A] mb-4">Product</h3>
              <ul className="space-y-3 text-[#4F5665]">
                <li>Download</li>
                <li>Pricing</li>
                <li>Locations</li>
                <li>Server</li>
                <li>Countries</li>
                <li>Blog</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#0B132A] mb-4">Engage</h3>
              <ul className="space-y-3 text-[#4F5665]">
                <li>LaslesVPN ?</li>
                <li>FAQ</li>
                <li>Tutorials</li>
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#0B132A] mb-4">Earn Money</h3>
              <ul className="space-y-3 text-[#4F5665]">
                <li>Affiliate</li>
                <li>Become Partner</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

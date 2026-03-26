import { Heart } from "lucide-react";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";

const currentYear = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    icon: <SiInstagram size={16} />,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: <SiYoutube size={16} />,
    href: "https://youtube.com",
    label: "YouTube",
  },
  { icon: <SiX size={16} />, href: "https://x.com", label: "X" },
];

const SHOP_LINKS = [
  "Whey Protein",
  "Pre-Workout",
  "Creatine",
  "BCAA",
  "All Products",
];
const COMPANY_LINKS = [
  "About Us",
  "Our Story",
  "Lab Reports",
  "Careers",
  "Press",
];
const SUPPORT_LINKS = [
  "FAQ",
  "Shipping Policy",
  "Returns",
  "Contact Us",
  "Track Order",
];

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <a
        href="/"
        className="text-xs transition-colors"
        style={{ color: "#a7b0b6" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#00ff88";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "#a7b0b6";
        }}
      >
        {label}
      </a>
    </li>
  );
}

export default function Footer() {
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const cafLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #07161b 0%, #000 100%)",
        borderTop: "1px solid #00ff8822",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo / Description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-black"
                style={{ background: "#00ff88", color: "#000" }}
              >
                BP
              </div>
              <div>
                <div
                  className="font-black text-xs tracking-widest"
                  style={{ color: "#00ff88" }}
                >
                  BODYPRIME
                </div>
                <div className="font-black text-xs tracking-widest text-white">
                  NUTRITION
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#a7b0b6" }}>
              Premium supplements engineered for peak athletic performance.
              Science. Results. Excellence.
            </p>
            <div className="flex gap-3 mt-5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                  style={{ border: "1px solid #00ff8833", color: "#a7b0b6" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#00ff88";
                    e.currentTarget.style.borderColor = "#00ff8888";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#a7b0b6";
                    e.currentTarget.style.borderColor = "#00ff8833";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4
              className="font-black text-xs uppercase tracking-widest mb-4"
              style={{ color: "#00ff88" }}
            >
              SHOP
            </h4>
            <ul className="flex flex-col gap-2">
              {SHOP_LINKS.map((item) => (
                <FooterLink key={item} label={item} />
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4
              className="font-black text-xs uppercase tracking-widest mb-4"
              style={{ color: "#00ff88" }}
            >
              COMPANY
            </h4>
            <ul className="flex flex-col gap-2">
              {COMPANY_LINKS.map((item) => (
                <FooterLink key={item} label={item} />
              ))}
            </ul>
          </div>

          {/* Support + Newsletter */}
          <div>
            <h4
              className="font-black text-xs uppercase tracking-widest mb-4"
              style={{ color: "#00ff88" }}
            >
              SUPPORT
            </h4>
            <ul className="flex flex-col gap-2 mb-6">
              {SUPPORT_LINKS.map((item) => (
                <FooterLink key={item} label={item} />
              ))}
            </ul>

            <div
              className="p-4 rounded-xl"
              style={{ background: "#0f1416", border: "1px solid #00ff8822" }}
            >
              <p className="text-xs font-bold text-white mb-3">
                GET 10% OFF YOUR FIRST ORDER
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 text-xs px-3 py-2 rounded-lg outline-none"
                  style={{
                    background: "#0a0a0a",
                    border: "1px solid #00ff8833",
                    color: "#f2f5f7",
                  }}
                  data-ocid="footer.newsletter.input"
                />
                <button
                  type="button"
                  className="btn-green px-3 py-2 text-xs"
                  data-ocid="footer.newsletter.submit_button"
                >
                  GO
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid #00ff8811" }}
        >
          <p className="text-xs" style={{ color: "#a7b0b6" }}>
            \u00a9 {currentYear} BodyPrime Nutrition. All rights reserved.
          </p>
          <p
            className="text-xs flex items-center gap-1"
            style={{ color: "#a7b0b6" }}
          >
            Built with <Heart size={12} fill="#00ff88" color="#00ff88" /> using{" "}
            <a
              href={cafLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: "#00ff88" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

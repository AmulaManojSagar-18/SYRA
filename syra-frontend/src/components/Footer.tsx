import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube, Facebook, Send, CreditCard, Wallet } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  const footerLinks = {
    "Customer Care": [
      "Contact Us",
      "FAQs",
      "Shipping & Returns",
      "Size Guide",
      "Track Order",
    ],
    "About SYRA": [
      "Our Story",
      "Sustainability",
      "Careers",
      "Press",
      "Stores",
    ],
    "Legal": [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Accessibility",
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-syra-black-soft border-t border-syra-white/10">
      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Newsletter Section */}
        <motion.div
          className="max-w-xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display text-2xl md:text-3xl text-syra-white mb-4">
            Join the SYRA World
          </h3>
          <p className="text-syra-gray mb-6">
            Subscribe for exclusive access, early releases, and style inspiration.
          </p>
          <div className="flex gap-2">
            <div className="flex-1 bg-syra-white/5 border border-syra-white/20 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-6 py-3 text-syra-white placeholder:text-syra-gray outline-none"
              />
            </div>
            <button className="bg-syra-red text-syra-white rounded-full px-6 py-3 flex items-center gap-2 font-bold hover:bg-syra-red-dark transition-colors">
              <Send size={18} />
              <span className="hidden md:inline">Subscribe</span>
            </button>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Logo & Social */}
          <div className="col-span-2 md:col-span-1">
            <Logo className="text-3xl text-syra-white mb-4" isInHeader />
            <p className="text-syra-gray text-sm mb-6">
              Premium menswear for the modern gentleman.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2.5 rounded-full bg-syra-white/5 border border-syra-white/10 text-syra-white/70 hover:text-syra-red hover:border-syra-red/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-syra-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-syra-gray hover:text-syra-red text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-syra-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-syra-gray text-xs">We accept:</span>
              <div className="flex items-center gap-2">
                {["Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
                  <div
                    key={method}
                    className="px-3 py-1.5 rounded text-xs font-semibold text-syra-white/70 bg-syra-white/5 border border-syra-white/10"
                  >
                    {method}
                  </div>
                ))}
                <div className="p-1.5 rounded bg-syra-white/5 border border-syra-white/10">
                  <CreditCard size={16} className="text-syra-white/70" />
                </div>
                <div className="p-1.5 rounded bg-syra-white/5 border border-syra-white/10">
                  <Wallet size={16} className="text-syra-white/70" />
                </div>
              </div>
            </div>

            {/* Copyright */}
            <p className="text-syra-gray text-xs">
              © 2024 SYRA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

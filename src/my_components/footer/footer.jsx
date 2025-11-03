import { Card, CardContent } from "@/components/ui/card";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="w-full bg-gray-950 dark:bg-neutral-900 bg text-gray-200 py-12 mt-10 md:mt-0 px-4 sm:px-6 md:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-10">
        {/* Brand & Description */}
        <div className="flex-1 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Anwar&apos;s
          </h3>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm">
            Authentic Indian Cuisine in Hatfield Heath. Serving fresh, flavorful
            dishes with love and care.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 transition-colors"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 transition-colors"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex-1 flex flex-col sm:flex-row justify-between gap-6 md:gap-12">
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-white text-lg">Explore</h4>
            <a href="/" className="hover:text-orange-500 transition-colors">
              Home
            </a>
            <a href="/menu" className="hover:text-orange-500 transition-colors">
              Menu
            </a>
            <a
              href="/#reservations"
              className="hover:text-orange-500 transition-colors"
            >
              Reservations
            </a>
            <a
              href="/#contact"
              className="hover:text-orange-500 transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-white text-lg">Contact</h4>
            <p className="text-gray-400 text-sm sm:text-base">
              Hatfield Heath, CM22 7EB
            </p>
            <a
              href="tel:+441234567890"
              className="hover:text-orange-500 transition-colors"
            >
              +44 1234 567890
            </a>
            <a
              href="mailto:info@anwars.co.uk"
              className="hover:text-orange-500 transition-colors"
            >
              info@anwars.co.uk
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm sm:text-base">
        © {new Date().getFullYear()} Anwar&apos;s. All rights reserved.
      </div>
    </footer>
  );
}

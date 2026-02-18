import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-lg">F</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Faraz Garments</h3>
                <p className="text-xs text-white/70">Pakistani Fashion</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Premium Pakistani clothing for men, women, and kids. From everyday
              wear to luxury bridal collections, we deliver authentic Pakistani
              fashion across the country.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=men_shalwar_kameez"
                  className="hover:text-white transition-colors"
                >
                  Men&apos;s Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=women_unstitched"
                  className="hover:text-white transition-colors"
                >
                  Women&apos;s Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=kids_boys"
                  className="hover:text-white transition-colors"
                >
                  Kids Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Customer Service</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Delivery in 3-5 business days</li>
              <li>Easy returns within 7 days</li>
              <li>Cash on delivery available</li>
              <li>Free shipping above Rs. 3,000</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>0300-1234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@farazgarments.pk</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>Shop #12, Tariq Road, Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} Faraz Garments. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span>JazzCash</span>
            <span>EasyPaisa</span>
            <span>Bank Transfer</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { ROUTES } from "@/constants/routes";
import { getCategories } from "@/lib/repositories/categories";
import { getSiteSettings } from "@/lib/repositories/settings";

export async function Footer() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);

  return (
    <footer
      id="footer"
      className="bg-deep-green scroll-mt-[88px] px-6 pt-20 pb-10 text-[#d8cfc0] md:px-10"
    >
      <Container>
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="text-cream mb-4 font-serif text-[22px] font-semibold">
              Ngọc Phỉ Thúy Đặng Gia
            </div>
            <div className="text-[14px] leading-[1.8]">
              Trang sức · Ngọc phỉ thúy · Ngọc bích · Bạc · Vật phẩm phong thủy · Quà tặng
            </div>
          </div>

          <div>
            <div className="text-gold mb-4 text-[13px] tracking-[0.1em]">DANH MỤC</div>
            <Link
              href={ROUTES.listing}
              className="hover:text-cream mb-2.5 block text-[14px]"
            >
              Tất cả sản phẩm
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`${ROUTES.listing}?category=${category.slug}`}
                className="hover:text-cream mb-2.5 block text-[14px]"
              >
                {category.name}
              </Link>
            ))}
          </div>

          <div>
            <div className="text-gold mb-4 text-[13px] tracking-[0.1em]">LIÊN HỆ</div>
            <div className="space-y-2.5">
              {settings.hotlines.map((phone) => (
                <div key={phone} className="flex items-center gap-2.5 text-[14px]">
                  <Phone className="text-gold size-3.5 shrink-0" />
                  <span>{phone}</span>
                </div>
              ))}
              {settings.storeLocations.map((location) => (
                <div key={location.label} className="flex items-start gap-2.5 text-[14px]">
                  <MapPin className="text-gold mt-0.5 size-3.5 shrink-0" />
                  <span>{location.address}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-deep-green-lighter mt-14 border-t pt-6 text-[12px] text-[#93a08f]">
          © {new Date().getFullYear()} Ngọc Phỉ Thúy Đặng Gia
        </div>
      </Container>
    </footer>
  );
}

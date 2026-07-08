import Link from "next/link";

import { Container } from "@/components/common/container";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-32 text-center">
      <h1 className="text-ink font-serif text-[34px] font-semibold">
        Không tìm thấy trang
      </h1>
      <p className="text-ink-muted text-[16px]">
        Sản phẩm hoặc trang bạn tìm không tồn tại, hoặc đã bị gỡ bỏ.
      </p>
      <Link href={ROUTES.home}>
        <span className="text-deep-green hover:text-gold text-[14px] tracking-[0.08em] underline underline-offset-4 transition-colors">
          Quay về Danh mục sản phẩm
        </span>
      </Link>
    </Container>
  );
}

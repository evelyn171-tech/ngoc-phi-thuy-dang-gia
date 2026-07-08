import { Container } from "@/components/common/container";
import { Eyebrow } from "@/components/common/eyebrow";
import { CategoryMenu } from "@/components/product/category-menu";
import { ProductCard } from "@/components/product/product-card";
import { ProductFilter } from "@/components/product/product-filter";
import { getCategories } from "@/lib/repositories/categories";
import { getFeaturedProducts } from "@/lib/repositories/products";

const HOME_PRODUCTS_LIMIT = 9;

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts(HOME_PRODUCTS_LIMIT),
  ]);

  return (
    <div>
      {/* Philosophy */}
      <section className="mx-auto max-w-[640px] px-6 pt-24 pb-[100px] text-center">
        <Eyebrow className="mb-6">TRIẾT LÝ ĐẶNG GIA</Eyebrow>
        <p className="text-ink-soft font-serif text-[28px] leading-[1.7]">
          Chúng tôi không bán trang sức. Chúng tôi gìn giữ những viên ngọc được chọn lọc
          kỹ lưỡng, chế tác tinh tế, và trao gửi giá trị bền lâu — như một phần ký ức của
          bạn.
        </p>
      </section>

      {/* Product catalog */}
      <Container className="pb-[100px] sm:pb-[140px]">
        <div className="mb-8 sm:mb-10 sm:text-center">
          <div className="mb-3 flex justify-end sm:hidden">
            <CategoryMenu categories={categories} />
          </div>
          <Eyebrow className="mb-3">BỘ SƯU TẬP</Eyebrow>
          <h2 className="text-ink font-serif text-[26px] font-semibold sm:text-[34px]">
            Danh mục sản phẩm
          </h2>
        </div>

        <div className="mb-16 hidden sm:block">
          <ProductFilter categories={categories} />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}

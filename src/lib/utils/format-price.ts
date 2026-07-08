export function formatPrice(price: number | null): string {
  if (price === null) return "Liên hệ";
  return `${new Intl.NumberFormat("vi-VN").format(price)}đ`;
}

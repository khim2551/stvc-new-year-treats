"use client";
type Product = { id: string; name: string; detail: string; price: number; emoji: string };
export default function ProductCard({ product, quantity, onQuantityChange }: {
  product: Product; quantity: number; onQuantityChange: (value: number) => void;
}) {
  return <article className="product-card">
    <div className="product-emoji" aria-hidden="true">{product.emoji}</div>
    <div className="product-info"><h3>{product.name}</h3><p>{product.detail}</p><strong>฿{product.price.toLocaleString("th-TH")}</strong></div>
    <label className="quantity-label">จำนวน
      <input aria-label={`จำนวน${product.name}`} type="number" min="0" step="1" value={quantity}
        onChange={e => onQuantityChange(Number(e.target.value))} />
    </label>
  </article>;
}

export default function SummaryCard({ subtotal, discount, deposit, remaining }: {
  subtotal: number; discount: number; deposit: number; remaining: number;
}) {
  const total = subtotal - discount;
  const money = (n: number) => `฿${n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return <section className="summary-card" aria-live="polite">
    <div className="summary-line"><span>ยอดรวมสินค้า</span><b>{money(subtotal)}</b></div>
    <div className="summary-line discount"><span>ส่วนลด</span><b>− {money(discount)}</b></div>
    <div className="summary-line total"><span>ยอดสุทธิ</span><b>{money(total)}</b></div>
    <div className="summary-line"><span>มัดจำ 50%</span><b>{money(deposit)}</b></div>
    <div className="summary-line"><span>ยอดคงเหลือ</span><b>{money(remaining)}</b></div>
  </section>;
}

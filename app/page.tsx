"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SummaryCard from "@/components/SummaryCard";

const products = [
  { id: "cake", name: "เค้กเนยสด", detail: "เนื้อนุ่ม หอมเนย • 1 ปอนด์", price: 350, emoji: "🎂" },
  { id: "cookie", name: "คุกกี้เนย", detail: "กรอบหอมเนย • กล่อง 10 ชิ้น", price: 120, emoji: "🍪" },
  { id: "brownie", name: "บราวนี่", detail: "เข้มข้นช็อกโกแลต • กล่อง 4 ชิ้น", price: 160, emoji: "🍫" }
];
type Delivery = "pickup" | "delivery";
const money = (n: number) => `฿${n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function Home() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [quantities, setQuantities] = useState<Record<string, number>>({ cake: 0, cookie: 0, brownie: 0 });
  const [delivery, setDelivery] = useState<Delivery>("pickup");
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [orderId] = useState(() => `STVC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);

  const subtotal = useMemo(() => products.reduce((sum, p) => sum + p.price * (quantities[p.id] || 0), 0), [quantities]);
  const itemCount = Object.values(quantities).reduce((a, b) => a + b, 0);
  const discount = subtotal >= 500 ? subtotal * 0.10 : itemCount >= 5 ? subtotal * 0.05 : 0;
  const total = subtotal - discount;
  const deposit = Math.ceil(total * 0.5 * 100) / 100;
  const remaining = total - deposit;

  function updateQuantity(id: string, value: number) {
    if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
      setError("กรุณากรอกจำนวนเป็นเลขจำนวนเต็มตั้งแต่ 0 ขึ้นไป");
      return;
    }
    setError("");
    setQuantities(prev => ({ ...prev, [id]: value }));
  }
  function goSummary() {
    if (itemCount <= 0) { setError("กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น"); return; }
    setError(""); setStep(2);
  }
  function confirmOrder() {
    if (!customer.trim() || !/^0[0-9]{9}$/.test(phone)) {
      setError("กรุณากรอกชื่อและเบอร์โทรศัพท์ 10 หลักให้ถูกต้อง"); return;
    }
    setError(""); setStep(3);
  }

  return <main className="app-shell">
    <header className="topbar">
      <div className="brand-mark">STVC</div>
      <div><p className="eyebrow">NEW YEAR COLLECTION 2027</p><h1>New Year Treats</h1></div>
      <span className="year-pill">2027</span>
    </header>
    <div className="hero">
      <p className="hero-kicker">A LITTLE BOX OF HAPPINESS</p>
      <h2>ส่งต่อความสุข<br/>ด้วยขนมอบแสนอร่อย</h2>
      <p>เปิดรับจองเบเกอรี่ต้อนรับปีใหม่แล้ววันนี้</p>
      <div className="hero-decoration">🎄 ✨ 🍪</div>
    </div>
    <nav className="stepper" aria-label="ขั้นตอนการสั่งซื้อ">
      {[["1","เลือกสินค้า"],["2","สรุปยอด"],["3","ยืนยัน"]].map(([n,label], i) =>
        <div className={`step ${step >= i+1 ? "active" : ""}`} key={n}><span>{n}</span><small>{label}</small></div>
      )}
    </nav>

    {step === 1 && <section className="content">
      <div className="section-heading"><div><p className="eyebrow">OUR BAKERY</p><h2>เลือกขนมที่ชอบ</h2></div><span className="mini-note">ราคา/หน่วย</span></div>
      <div className="product-list">{products.map(product =>
        <ProductCard key={product.id} product={product} quantity={quantities[product.id] || 0}
          onQuantityChange={v => updateQuantity(product.id, v)} />
      )}</div>
      <div className="delivery-box"><h3>วิธีรับสินค้า</h3>
        <label className={`delivery-option ${delivery === "pickup" ? "selected" : ""}`}>
          <input type="radio" name="delivery" checked={delivery === "pickup"} onChange={() => setDelivery("pickup")} />
          <span className="delivery-icon">🏫</span><span><b>รับที่จุดจำหน่าย</b><small>ไม่มีค่าจัดส่ง</small></span>
        </label>
        <label className={`delivery-option ${delivery === "delivery" ? "selected" : ""}`}>
          <input type="radio" name="delivery" checked={delivery === "delivery"} onChange={() => setDelivery("delivery")} />
          <span className="delivery-icon">🛵</span><span><b>จัดส่ง</b><small>ค่าจัดส่งคิด ณ วันส่งมอบ</small></span>
        </label>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="bottom-action"><div><small>ยอดรวมเบื้องต้น</small><strong>{money(subtotal)}</strong></div><button onClick={goSummary}>ดูสรุปคำสั่งซื้อ <span>→</span></button></div>
    </section>}

    {step === 2 && <section className="content">
      <button className="back-link" onClick={() => {setError(""); setStep(1);}}>← กลับไปแก้ไขสินค้า</button>
      <p className="eyebrow">ORDER SUMMARY</p><h2 className="page-title">สรุปยอดคำสั่งซื้อ</h2>
      <div className="order-items">{products.filter(p => quantities[p.id] > 0).map(p =>
        <div className="summary-product" key={p.id}><span>{p.emoji}</span><div><b>{p.name}</b><small>{quantities[p.id]} × {money(p.price)}</small></div><strong>{money(p.price * quantities[p.id])}</strong></div>
      )}</div>
      <div className="discount-note"><span>🎁</span><div><b>โปรโมชันต้อนรับปีใหม่</b><p>{subtotal >= 500 ? "ยอดซื้อครบ 500 บาท รับส่วนลด 10%" : itemCount >= 5 ? "ซื้อครบ 5 ชิ้น รับส่วนลด 5%" : "ซื้อครบ 500 บาท ลดทันที 10% หรือซื้อครบ 5 ชิ้น ลด 5%"}</p></div></div>
      <SummaryCard subtotal={subtotal} discount={discount} deposit={deposit} remaining={remaining}/>
      <div className="customer-form"><h3>ข้อมูลผู้จอง</h3>
        <label>ชื่อผู้จอง<input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="ชื่อ-นามสกุล"/></label>
        <label>เบอร์โทรศัพท์<input value={phone} onChange={e => setPhone(e.target.value)} inputMode="numeric" maxLength={10} placeholder="08XXXXXXXX"/></label>
        <p className="helper">วิธีรับสินค้า: {delivery === "pickup" ? "รับที่จุดจำหน่าย" : "จัดส่ง (ยังไม่รวมค่าจัดส่ง)"}</p>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="bottom-action"><div><small>ยอดมัดจำ 50%</small><strong>{money(deposit)}</strong></div><button onClick={confirmOrder}>ยืนยันการจอง <span>→</span></button></div>
    </section>}

    {step === 3 && <section className="content confirmation">
      <div className="success-icon">✓</div><p className="eyebrow">ORDER RECEIVED</p><h2>จองสำเร็จแล้ว!</h2>
      <p className="confirm-copy">ขอบคุณที่เลือก STVC New Year Treats<br/>ระบบได้รับคำสั่งซื้อของคุณแล้ว</p>
      <div className="ticket">
        <span className="ticket-label">รหัสคำสั่งซื้อ</span><strong>{orderId}</strong><div className="ticket-divider"/>
        <div className="summary-line"><span>ผู้จอง</span><b>{customer}</b></div>
        <div className="summary-line"><span>ยอดสุทธิ</span><b>{money(total)}</b></div>
        <div className="summary-line"><span>ยอดมัดจำ</span><b>{money(deposit)}</b></div>
        <div className="summary-line"><span>ยอดคงเหลือ</span><b>{money(remaining)}</b></div>
        <div className="status"><span className="status-dot"/>สถานะ: รอตรวจสอบการชำระเงิน</div>
      </div>
      <p className="confirm-foot">โปรดแสดงรหัสคำสั่งซื้อเมื่อติดต่อรับสินค้า</p>
      <button className="primary full" onClick={() => {setStep(1); setQuantities({cake:0,cookie:0,brownie:0});setCustomer("");setPhone("");}}>ทำรายการใหม่</button>
    </section>}
    <footer>STVC · BAKED WITH LOVE <span>✦</span> HAPPY NEW YEAR 2027</footer>
  </main>;
}

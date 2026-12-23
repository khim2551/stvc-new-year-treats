# Design notes

- Artboard reference: 390 × 844 px per mobile screen.
- Wireframe: `public/design/wireframe-3-screens.svg` (three grayscale screen structures).
- Mockup: `public/design/mockup-3-screens.svg` (cream / bakery brown / festive red visual system).
- Responsive app max-width: 430px; mobile-first, no horizontal overflow.
- Discount precedence: subtotal >= 500 → 10%; otherwise item count >= 5 → 5%; otherwise no discount.
- Deposit: 50% of net total; remaining = net total − deposit.
- Validation: at least one item, integer quantity >= 0, customer name, and 10-digit Thai mobile number.

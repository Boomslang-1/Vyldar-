# VYLDAR pre-launch test run (use Paystack TEST keys)

## Setup
- [ ] Supabase: schema.sql run (incl. login_attempts), public storage bucket `products` created
- [ ] All env vars set locally and on Vercel; Paystack webhook URL set (use a Vercel preview URL or ngrok for tests)
- [ ] Secret keys appear nowhere in browser DevTools > Sources/Network responses

## Admin
- [ ] /admin redirects to /admin/login when signed out
- [ ] Wrong password 5 times -> 6th attempt shows "Too many attempts"; correct login works after clearing rows in login_attempts
- [ ] Sign in; add a product with 2 images, sizes S,M,L, colours, stock 3, featured + new
- [ ] Edit its price; delete a throwaway product; images display on the storefront

## Storefront
- [ ] Homepage shows the product in Featured and New Arrivals; cards link to the product page
- [ ] Product page: gallery switches, size/colour required, quantity cannot exceed stock
- [ ] Add to cart: drawer totals right; qty +/- and remove work; refresh page, cart persists
- [ ] Delivery fee: ₦3,000 under ₦100,000, free at/over
- [ ] Check on a phone-width screen and a tablet

## Payment (Paystack test card from their docs; also test a failure)
- [ ] Checkout rejects empty fields; summary matches the cart
- [ ] Successful payment -> /order/VYL-... shows ORDER CONFIRMED
- [ ] Admin: order shows `paid`; stock dropped by the quantity (exactly once)
- [ ] Confirmation email arrives (and your BCC copy); check spam
- [ ] Declined/abandoned payment -> order stays unpaid/failed, stock unchanged, TRY AGAIN works
- [ ] Pay, then close the tab before redirect -> webhook still marks it paid (check Paystack dashboard webhook log)
- [ ] Tamper test: change a price in the browser's localStorage cart, then pay -> charged amount still uses the database price
- [ ] Order for more than available stock is refused at checkout
- [ ] Admin: change fulfilment status to shipped; it saves

## Before switching to live keys
- [ ] Swap in live Paystack keys; do one real small-value order and refund it
- [ ] Domain, HTTPS and sending domain verified; real photography uploaded
- [ ] Add Privacy, Terms and Shipping & Returns pages (footer text currently links nowhere)

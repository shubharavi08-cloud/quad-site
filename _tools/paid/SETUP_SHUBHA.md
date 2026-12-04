# Paid access: your 4 setup steps (about 15 minutes, all free plans)
Test mode first. Never paste keys into chat.

1. Cloudflare (free): https://dash.cloudflare.com/ -> Workers & Pages -> KV -> Create namespace "QA". Copy its ID into worker/wrangler.toml (I will do this if you send me the ID, not any keys).
2. Razorpay TEST keys: https://dashboard.razorpay.com/app/website-app-settings/api-keys (switch the top toggle to Test mode) -> Generate key. In Cloudflare -> Workers -> qa-access -> Settings -> Variables and Secrets, add yourself: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET.
3. Razorpay webhook: https://dashboard.razorpay.com/app/webhooks -> Add -> URL: <worker URL>/api/webhook, events: payment.captured, order.paid, set a secret; add the same secret in Cloudflare as RAZORPAY_WEBHOOK_SECRET.
4. Firebase email-link sign-in (for Yahoo/Rediffmail): https://console.firebase.google.com/project/quad-academy-by-osh/authentication/providers -> Email/Password -> turn on "Email link (passwordless sign-in)".

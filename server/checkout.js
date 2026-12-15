import "dotenv/config";
import express from "express";
import cors from "cors";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors());
app.use(express.json());

/** Map shop product ids → Stripe Price IDs (replace placeholders in .env). */
const PRICE_BY_PRODUCT = {
  "proclamations-deseret": process.env.STRIPE_PRICE_PROCLAMATIONS_DESERET,
  "proclamations-aurebesh-canon":
    process.env.STRIPE_PRICE_PROCLAMATIONS_AUREBESH_CANON,
  "proclamations-aurebesh-legends":
    process.env.STRIPE_PRICE_PROCLAMATIONS_AUREBESH_LEGENDS,
  "proclamations-baybayin": process.env.STRIPE_PRICE_PROCLAMATIONS_BAYBAYIN,
};

const PORT = process.env.PORT || 4243;
const DOMAIN =
  process.env.DOMAIN || "http://localhost:5173/the-baybayin-project";
const MAX_QUANTITY = 20;

function rawCheckoutItems(body) {
  if (Array.isArray(body?.items)) return body.items;
  if (typeof body?.productId === "string" && body.productId) {
    return [{ productId: body.productId, quantity: 1 }];
  }
  return null;
}

function lineItemsForCheckout(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    const error = new Error("Add at least one print set before checkout.");
    error.status = 400;
    throw error;
  }

  const quantities = new Map();
  for (const item of rawItems) {
    const productId = item?.productId;
    const quantity = item?.quantity;
    const priceId = PRICE_BY_PRODUCT[productId];

    if (!priceId || String(priceId).startsWith("price_...")) {
      const error = new Error(
        "Unknown product or missing Stripe Price ID. Set STRIPE_PRICE_* in .env.",
      );
      error.status = 400;
      throw error;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      const error = new Error(
        `Each set quantity must be a whole number from 1 to ${MAX_QUANTITY}.`,
      );
      error.status = 400;
      throw error;
    }

    quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
  }

  for (const quantity of quantities.values()) {
    if (quantity > MAX_QUANTITY) {
      const error = new Error(
        `Each set quantity must be a whole number from 1 to ${MAX_QUANTITY}.`,
      );
      error.status = 400;
      throw error;
    }
  }

  return [...quantities.entries()].map(([productId, quantity]) => ({
    price: PRICE_BY_PRODUCT[productId],
    quantity,
  }));
}

app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const lineItems = lineItemsForCheckout(rawCheckoutItems(req.body));

    // One-time print pre-orders (not subscriptions).
    const mode = "payment";

    const sessionParams = {
      ui_mode: "hosted_page",
      mode,
      billing_address_collection: "auto",
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      allow_promotion_codes: false,
      submit_type: "auto",
      integration_identifier: "hosted_web_0002",
      origin_context: "web",
      success_url: `${DOMAIN}/#/shop?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${DOMAIN}/#/shop?checkout=cancel`,
      line_items: lineItems,
    };

    // payment_method_collection only applies to subscription mode.

    const session = await stripe.checkout.sessions.create(sessionParams);

    if (!session.url) {
      return res.status(500).json({ error: "Checkout Session missing URL." });
    }

    return res.json({ url: session.url });
  } catch (err) {
    const status = err.status || 500;
    console.error("create-checkout-session failed:", err.message);
    return res
      .status(status)
      .json({ error: err.message || "Checkout failed." });
  }
});

app.listen(PORT, () => {
  console.log(`Stripe checkout server on http://localhost:${PORT}`);
});

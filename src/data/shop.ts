import deseretPhysical from "../assets/images/shop/Proclamations/Deseret/Deseret Physical Shot.png";
import deseretSet2x2 from "../assets/images/shop/Proclamations/Deseret/Deseret 2x2.png";
import deseretSet1x4 from "../assets/images/shop/Proclamations/Deseret/Deseret - 1x4.png";
import deseretChrist from "../assets/images/shop/Proclamations/Deseret/Christ - Deseret.png";
import deseretFamily from "../assets/images/shop/Proclamations/Deseret/Family - Deseret.png";
import deseretRestoration from "../assets/images/shop/Proclamations/Deseret/Restoration - Deseret.png";
import deseretFaith from "../assets/images/shop/Proclamations/Deseret/Faith - Deseret.png";

import aurebeshCanonPhysical from "../assets/images/shop/Proclamations/Aurebesh/Aurebesh Canon Physical Shot.png";
import aurebeshCanonSet2x2 from "../assets/images/shop/Proclamations/Aurebesh/Canon/Aurebesh - Canon 2x2.png";
import aurebeshCanonSet1x4 from "../assets/images/shop/Proclamations/Aurebesh/Canon/Aurebesh - Canon - 1x4.png";
import aurebeshCanonChrist from "../assets/images/shop/Proclamations/Aurebesh/Canon/Christ - Aure - Can.png";
import aurebeshCanonFamily from "../assets/images/shop/Proclamations/Aurebesh/Canon/Family - Aure - Can.png";
import aurebeshCanonRestoration from "../assets/images/shop/Proclamations/Aurebesh/Canon/Restoration - Aure - Can.png";
import aurebeshCanonFaith from "../assets/images/shop/Proclamations/Aurebesh/Canon/Faith - Aure - Can.png";

import aurebeshLegendsPhysical from "../assets/images/shop/Proclamations/Aurebesh/Aurebesh Legends Physical Shot.png";
import aurebeshLegendsSet2x2 from "../assets/images/shop/Proclamations/Aurebesh/Legends/Aurebesh - Legends 2x2.png";
import aurebeshLegendsSet1x4 from "../assets/images/shop/Proclamations/Aurebesh/Legends/Aurebesh - Legends - 1x4.png";
import aurebeshLegendsChrist from "../assets/images/shop/Proclamations/Aurebesh/Legends/Christ - Aure - Leg.png";
import aurebeshLegendsFamily from "../assets/images/shop/Proclamations/Aurebesh/Legends/Family - Aure - Leg.png";
import aurebeshLegendsRestoration from "../assets/images/shop/Proclamations/Aurebesh/Legends/Restoration - Aure - Leg.png";
import aurebeshLegendsFaith from "../assets/images/shop/Proclamations/Aurebesh/Legends/Faith - Aure - Leg.png";

import baybayinPhysical from "../assets/images/shop/Proclamations/Baybayin/Baybayin Physical Shot.png";
import baybayinSet2x2 from "../assets/images/shop/Proclamations/Baybayin/Baybayin 2x2.png";
import baybayinSet1x4 from "../assets/images/shop/Proclamations/Baybayin/Baybayin - 1x4.png";
import baybayinChrist from "../assets/images/shop/Proclamations/Baybayin/Christ - Baybayin.png";
import baybayinFamily from "../assets/images/shop/Proclamations/Baybayin/Family - Baybayin.png";
import baybayinRestoration from "../assets/images/shop/Proclamations/Baybayin/Restoration - Baybayin.png";
import baybayinFaith from "../assets/images/shop/Proclamations/Baybayin/Faith - Baybayin.png";

export const SHOP_INTEREST_EMAIL = "the.baybayin.project@gmail.com";

/** Most sets of one proclamation listing that can be in the cart or a checkout. */
export const SHOP_MAX_QUANTITY = 20;

/** Shared print specs for proclamation sets. */
export const SHOP_PRINT_SPECS =
  "8.5×11 · ivory premium cardstock · black and white";

const PROCLAMATIONS_BLURB =
  "Each set includes four Latter-day Saint proclamations as display prints: The Living Christ, The Family: A Proclamation to the World, The Restoration of the Fulness of the Gospel of Jesus Christ, and The Articles of Faith.";

/** Server endpoint that creates a Stripe Checkout Session. Set in `.env` as VITE_CHECKOUT_API_URL. */
export const CHECKOUT_API_URL = import.meta.env.VITE_CHECKOUT_API_URL ?? "";

export type ShopImage = {
  src: string;
  alt: string;
  label: string;
};

export type ShopProduct = {
  id: string;
  name: string;
  description: string[];
  images: ShopImage[];
  status: "preorder";
};

function proclamationImages(
  scriptName: string,
  files: {
    physical: string;
    set2x2: string;
    set1x4: string;
    christ: string;
    family: string;
    restoration: string;
    faith: string;
  },
): ShopImage[] {
  return [
    {
      src: files.physical,
      label: "Printed set",
      alt: `Four ${scriptName} proclamation prints fanned out on a wooden table`,
    },
    {
      src: files.set2x2,
      label: "2×2 set",
      alt: `Four ${scriptName} proclamation prints hung in a two-by-two grid`,
    },
    {
      src: files.set1x4,
      label: "1×4 row",
      alt: `Four ${scriptName} proclamation prints hung in a row`,
    },
    {
      src: files.christ,
      label: "Living Christ",
      alt: `The Living Christ proclamation printed in the ${scriptName}`,
    },
    {
      src: files.family,
      label: "The Family",
      alt: `The Family proclamation printed in the ${scriptName}`,
    },
    {
      src: files.restoration,
      label: "The Restoration",
      alt: `The Restoration proclamation printed in the ${scriptName}`,
    },
    {
      src: files.faith,
      label: "Articles of Faith",
      alt: `The Articles of Faith printed in the ${scriptName}`,
    },
  ];
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "proclamations-deseret",
    name: "The LDS Proclamations: Deseret Alphabet",
    description: [
      PROCLAMATIONS_BLURB,
      "The Deseret Alphabet is a phonetic writing system commissioned by Brigham Young in the mid-1800s for Latter-day Saints. This set renders the proclamations in that historic alphabet.",
    ],
    images: proclamationImages("Deseret Alphabet", {
      physical: deseretPhysical,
      set2x2: deseretSet2x2,
      set1x4: deseretSet1x4,
      christ: deseretChrist,
      family: deseretFamily,
      restoration: deseretRestoration,
      faith: deseretFaith,
    }),
    status: "preorder",
  },
  {
    id: "proclamations-aurebesh-canon",
    name: "The LDS Proclamations: Aurebesh Alphabet (Canon)",
    description: [
      PROCLAMATIONS_BLURB,
      "Aurebesh is a writing system inspired by Star Wars. This Canon edition uses the letterforms and mapping familiar from current Star Wars media.",
    ],
    images: proclamationImages("Canon Aurebesh", {
      physical: aurebeshCanonPhysical,
      set2x2: aurebeshCanonSet2x2,
      set1x4: aurebeshCanonSet1x4,
      christ: aurebeshCanonChrist,
      family: aurebeshCanonFamily,
      restoration: aurebeshCanonRestoration,
      faith: aurebeshCanonFaith,
    }),
    status: "preorder",
  },
  {
    id: "proclamations-aurebesh-legends",
    name: "The LDS Proclamations: Aurebesh Alphabet (Legends)",
    description: [
      PROCLAMATIONS_BLURB,
      "Aurebesh is a writing system inspired by Star Wars. This Legends edition uses the older Legends-style Aurebesh mapping and letterforms.",
    ],
    images: proclamationImages("Legends Aurebesh", {
      physical: aurebeshLegendsPhysical,
      set2x2: aurebeshLegendsSet2x2,
      set1x4: aurebeshLegendsSet1x4,
      christ: aurebeshLegendsChrist,
      family: aurebeshLegendsFamily,
      restoration: aurebeshLegendsRestoration,
      faith: aurebeshLegendsFaith,
    }),
    status: "preorder",
  },
  {
    id: "proclamations-baybayin",
    name: "The LDS Proclamations: Baybayin Abugida",
    description: [
      PROCLAMATIONS_BLURB,
      "Baybayin is a traditional Filipino abugida — a pre-colonial Philippine writing system. This set presents the proclamations in the Tagalog language written in the Baybayin abugida.",
    ],
    images: proclamationImages("Tagalog Baybayin", {
      physical: baybayinPhysical,
      set2x2: baybayinSet2x2,
      set1x4: baybayinSet1x4,
      christ: baybayinChrist,
      family: baybayinFamily,
      restoration: baybayinRestoration,
      faith: baybayinFaith,
    }),
    status: "preorder",
  },
];

export function getShopProduct(productId: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((product) => product.id === productId);
}

export type ShopCheckoutItem = {
  productId: string;
  quantity: number;
};

export function shopHasLiveCheckout(): boolean {
  return Boolean(CHECKOUT_API_URL);
}

export async function startCheckout(items: ShopCheckoutItem[]): Promise<string> {
  if (!CHECKOUT_API_URL) {
    throw new Error("Checkout API URL is not configured.");
  }
  if (items.length === 0) {
    throw new Error("Add at least one print set before checkout.");
  }

  let response: Response;
  try {
    response = await fetch(CHECKOUT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
  } catch {
    const isLocalApi = /localhost|127\.0\.0\.1/.test(CHECKOUT_API_URL);
    throw new Error(
      isLocalApi
        ? "Checkout server is not reachable. For local testing, run `npm run dev:server` (or `npm run dev:all`). The live GitHub Pages site needs a hosted checkout API URL, not localhost."
        : "Checkout server is not reachable. Check that the checkout API is running and that VITE_CHECKOUT_API_URL points at it.",
    );
  }

  const data = (await response.json()) as { url?: string; error?: string };

  if (!response.ok || !data.url) {
    throw new Error(data.error || "Unable to start checkout.");
  }

  return data.url;
}

export function shopCartMailto(
  lines: { name: string; quantity: number }[],
): string {
  const subject = "Proclamation print pre-order";
  const list = lines
    .map((line) => `${line.quantity} × ${line.name}`)
    .join("\n");
  const body = [
    "Hi Chaz,",
    "",
    "I'd like to pre-order these proclamation print sets:",
    "",
    list,
    "",
    "Shipping city/country:",
    "",
    "Thanks!",
  ].join("\n");
  return `mailto:${SHOP_INTEREST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

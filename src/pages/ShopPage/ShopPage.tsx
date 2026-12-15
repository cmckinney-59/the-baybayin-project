import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import {
  AiOutlineClose,
  AiOutlineLeft,
  AiOutlineRight,
  AiOutlineZoomIn,
  AiOutlineZoomOut,
} from "react-icons/ai";
import PageTitle from "../../components/PageTitle/PageTitle";
import { useCart } from "../../contexts/CartContext";
import {
  SHOP_MAX_QUANTITY,
  SHOP_PRINT_SPECS,
  SHOP_PRODUCTS,
  getShopProduct,
  shopCartMailto,
  shopHasLiveCheckout,
  startCheckout,
  type ShopImage,
  type ShopProduct,
} from "../../data/shop";
import "./ShopPage.css";

const LIGHTBOX_MIN_ZOOM = 1;
const LIGHTBOX_MAX_ZOOM = 4;
const LIGHTBOX_ZOOM_STEP = 0.35;

function clampZoom(value: number) {
  return Math.min(LIGHTBOX_MAX_ZOOM, Math.max(LIGHTBOX_MIN_ZOOM, value));
}

function ShopImageLightbox({
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: {
  images: ShopImage[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(index);
  const onCloseRef = useRef(onClose);
  const onIndexChangeRef = useRef(onIndexChange);
  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const labelId = useId();
  const current = images[index];
  const count = images.length;
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  indexRef.current = index;
  onCloseRef.current = onClose;
  onIndexChangeRef.current = onIndexChange;
  scaleRef.current = scale;
  offsetRef.current = offset;

  function resetZoom() {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }

  function showPrevious() {
    resetZoom();
    onIndexChange((index - 1 + count) % count);
  }

  function showNext() {
    resetZoom();
    onIndexChange((index + 1) % count);
  }

  function zoomTo(nextScale: number, originClientX?: number, originClientY?: number) {
    const viewport = viewportRef.current;
    const clamped = clampZoom(nextScale);
    const previousScale = scaleRef.current;

    if (!viewport || clamped === previousScale) {
      setScale(clamped);
      if (clamped === 1) setOffset({ x: 0, y: 0 });
      return;
    }

    const rect = viewport.getBoundingClientRect();
    const focusX =
      originClientX === undefined ? rect.left + rect.width / 2 : originClientX;
    const focusY =
      originClientY === undefined ? rect.top + rect.height / 2 : originClientY;
    const pointX = focusX - rect.left - rect.width / 2;
    const pointY = focusY - rect.top - rect.height / 2;
    const previousOffset = offsetRef.current;
    const nextOffset =
      clamped === 1
        ? { x: 0, y: 0 }
        : {
            x: pointX - ((pointX - previousOffset.x) * clamped) / previousScale,
            y: pointY - ((pointY - previousOffset.y) * clamped) / previousScale,
          };

    setScale(clamped);
    setOffset(nextOffset);
  }

  function zoomBy(delta: number, originClientX?: number, originClientY?: number) {
    zoomTo(scaleRef.current + delta, originClientX, originClientY);
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (scaleRef.current > 1) {
          resetZoom();
        } else {
          onCloseRef.current();
        }
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomBy(LIGHTBOX_ZOOM_STEP);
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        zoomBy(-LIGHTBOX_ZOOM_STEP);
      } else if (event.key === "0") {
        event.preventDefault();
        resetZoom();
      } else if (event.key === "ArrowLeft" && scaleRef.current === 1) {
        event.preventDefault();
        resetZoom();
        onIndexChangeRef.current((indexRef.current - 1 + count) % count);
      } else if (event.key === "ArrowRight" && scaleRef.current === 1) {
        event.preventDefault();
        resetZoom();
        onIndexChangeRef.current((indexRef.current + 1) % count);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [count]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, [index]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    function onWheel(event: WheelEvent) {
      event.preventDefault();
      zoomBy(
        event.deltaY < 0 ? LIGHTBOX_ZOOM_STEP : -LIGHTBOX_ZOOM_STEP,
        event.clientX,
        event.clientY,
      );
    }

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [index]);

  return createPortal(
    <div
      className="shop-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      onClick={onClose}
    >
      <div
        className="shop-lightbox-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="shop-lightbox-close"
          aria-label="Close image preview"
          onClick={onClose}
        >
          <AiOutlineClose aria-hidden="true" />
        </button>

        {scale > 1 && (
          <div className="shop-lightbox-zoom-controls" role="group" aria-label="Zoom">
            <button
              type="button"
              className="shop-lightbox-zoom"
              aria-label="Zoom out"
              onClick={() => zoomBy(-LIGHTBOX_ZOOM_STEP)}
            >
              <AiOutlineZoomOut aria-hidden="true" />
            </button>
            <button
              type="button"
              className="shop-lightbox-zoom-reset"
              aria-label="Reset zoom"
              onClick={resetZoom}
            >
              {Math.round(scale * 100)}%
            </button>
            <button
              type="button"
              className="shop-lightbox-zoom"
              aria-label="Zoom in"
              disabled={scale >= LIGHTBOX_MAX_ZOOM}
              onClick={() => zoomBy(LIGHTBOX_ZOOM_STEP)}
            >
              <AiOutlineZoomIn aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          className="shop-lightbox-nav shop-lightbox-prev"
          aria-label="Previous image"
          onClick={showPrevious}
        >
          <AiOutlineLeft aria-hidden="true" />
        </button>

        <figure className="shop-lightbox-figure">
          <div
            ref={viewportRef}
            className={`shop-lightbox-viewport${scale > 1 ? " is-zoomed" : ""}`}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              dragRef.current = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                originX: offsetRef.current.x,
                originY: offsetRef.current.y,
                moved: false,
              };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const drag = dragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;
              if (scaleRef.current <= 1) return;

              const dx = event.clientX - drag.startX;
              const dy = event.clientY - drag.startY;
              if (Math.abs(dx) > 2 || Math.abs(dy) > 2) drag.moved = true;
              setOffset({
                x: drag.originX + dx,
                y: drag.originY + dy,
              });
            }}
            onPointerUp={(event) => {
              const drag = dragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;
              dragRef.current = null;
              try {
                event.currentTarget.releasePointerCapture(event.pointerId);
              } catch {
                /* already released */
              }

              if (!drag.moved) {
                if (scaleRef.current > 1) {
                  resetZoom();
                } else {
                  zoomTo(2, event.clientX, event.clientY);
                }
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
          >
            <img
              src={current.src}
              alt={current.alt}
              className="shop-lightbox-image"
              draggable={false}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              }}
            />
          </div>
          <figcaption id={labelId} className="shop-lightbox-caption">
            <span className="shop-lightbox-title">{title}</span>
            <span className="shop-lightbox-meta">
              {current.label} · {index + 1} / {count}
              {scale > 1 ? " · drag to pan" : " · click or scroll to zoom"}
            </span>
          </figcaption>
        </figure>

        <button
          type="button"
          className="shop-lightbox-nav shop-lightbox-next"
          aria-label="Next image"
          onClick={showNext}
        >
          <AiOutlineRight aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body,
  );
}

function ShopProductGallery({ product }: { product: ShopProduct }) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const current = product.images[index];

  return (
    <div className="shop-gallery">
      <button
        type="button"
        className="shop-card-image-button"
        onClick={() => setLightboxOpen(true)}
        aria-label={`View larger: ${current.label}`}
      >
        <img
          src={current.src}
          alt={current.alt}
          className="shop-card-image"
          loading="lazy"
        />
      </button>
      <p className="shop-gallery-label">{current.label}</p>
      <div
        className="shop-thumbs"
        role="group"
        aria-label={`${product.name} print views`}
      >
        {product.images.map((image, imageIndex) => (
          <button
            key={image.label}
            type="button"
            className="shop-thumb"
            aria-pressed={imageIndex === index}
            aria-label={image.label}
            onClick={() => setIndex(imageIndex)}
          >
            <img src={image.src} alt="" />
            <span className="shop-thumb-label">{image.label}</span>
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <ShopImageLightbox
          images={product.images}
          index={index}
          title={product.name}
          onClose={() => setLightboxOpen(false)}
          onIndexChange={setIndex}
        />
      )}
    </div>
  );
}

function setsLabel(count: number): string {
  return `${count} ${count === 1 ? "set" : "sets"}`;
}

function QuantityStepper({
  value,
  min,
  max,
  label,
  onChange,
  disabled,
}: {
  value: number;
  min: number;
  max: number;
  label: string;
  onChange: (quantity: number) => void;
  disabled?: boolean;
}) {
  const [text, setText] = useState(String(value));
  const [lastValue, setLastValue] = useState(value);

  if (value !== lastValue) {
    setLastValue(value);
    setText(String(value));
  }

  function commit(raw: string) {
    const parsed = Number(raw);
    if (!Number.isInteger(parsed)) {
      setText(String(value));
      return;
    }
    onChange(Math.min(max, Math.max(min, parsed)));
  }

  return (
    <div className="shop-qty" role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label="Quantity"
        value={text}
        disabled={disabled}
        onChange={(event) => setText(event.target.value.replace(/[^\d]/g, ""))}
        onBlur={() => commit(text)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
      />
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}

function CartCheckout({
  checkoutReady,
  checkingOut,
  mailto,
  onCheckout,
  className,
}: {
  checkoutReady: boolean;
  checkingOut: boolean;
  mailto: string;
  onCheckout: () => void;
  className: string;
}) {
  if (checkoutReady) {
    return (
      <button
        type="button"
        className={className}
        disabled={checkingOut}
        onClick={onCheckout}
      >
        {checkingOut ? "Redirecting…" : "Pre-order now!"}
      </button>
    );
  }

  return (
    <a className={className} href={mailto}>
      Pre-order now!
    </a>
  );
}

function ShopProductCard({
  product,
  disabled,
}: {
  product: ShopProduct;
  disabled: boolean;
}) {
  const { items, addItem } = useCart();
  const inCart =
    items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const room = SHOP_MAX_QUANTITY - inCart;
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (room >= 1 && quantity > room) setQuantity(room);
  }, [quantity, room]);

  return (
    <li className="shop-card">
      <div className="shop-card-body">
        <p className="shop-card-status">Pre-order</p>
        <h3 className="shop-card-title">{product.name}</h3>
        <p className="shop-card-specs">{SHOP_PRINT_SPECS}</p>
        <div className="shop-card-description">
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="shop-add">
          <QuantityStepper
            value={room >= 1 ? quantity : 1}
            min={1}
            max={Math.max(room, 1)}
            label={`How many ${product.name} sets to add`}
            disabled={disabled || room < 1}
            onChange={setQuantity}
          />
          <button
            type="button"
            className="shop-card-action"
            disabled={disabled || room < 1}
            onClick={() => addItem(product.id, quantity)}
          >
            {room < 1 ? "Maximum in cart" : "Add to cart"}
          </button>
        </div>
        {inCart > 0 && (
          <p className="shop-in-cart">{setsLabel(inCart)} in cart</p>
        )}
      </div>
      <ShopProductGallery product={product} />
    </li>
  );
}

function ShopCart({
  checkoutReady,
  checkingOut,
  onCheckout,
}: {
  checkoutReady: boolean;
  checkingOut: boolean;
  onCheckout: () => void;
}) {
  const { items, itemCount, setQuantity, removeItem } = useCart();
  const lines = items.flatMap((item) => {
    const product = getShopProduct(item.productId);
    return product ? [{ item, product }] : [];
  });
  const mailto = shopCartMailto(
    lines.map(({ item, product }) => ({
      name: product.name,
      quantity: item.quantity,
    })),
  );

  return (
    <section className="shop-cart" id="shop-cart" aria-labelledby="shop-cart-title">
      <h2 id="shop-cart-title" className="shop-section-title">
        Your cart
      </h2>
      {lines.length === 0 ? (
        <p className="shop-cart-empty">
          Your cart is empty. Add one or more print sets, then pre-order them
          together.
        </p>
      ) : (
        <>
          <ul className="shop-cart-list">
            {lines.map(({ item, product }) => (
              <li key={item.productId} className="shop-cart-line">
                <img
                  className="shop-cart-thumb"
                  src={product.images[0]?.src}
                  alt=""
                />
                <div className="shop-cart-line-main">
                  <p className="shop-cart-line-title">{product.name}</p>
                  <div className="shop-cart-line-actions">
                    <QuantityStepper
                      value={item.quantity}
                      min={1}
                      max={SHOP_MAX_QUANTITY}
                      label={`Quantity for ${product.name}`}
                      disabled={checkingOut}
                      onChange={(quantity) => setQuantity(item.productId, quantity)}
                    />
                    <button
                      type="button"
                      className="shop-cart-remove"
                      disabled={checkingOut}
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="shop-cart-footer">
            <p className="shop-cart-count">{setsLabel(itemCount)} total</p>
            <CartCheckout
              checkoutReady={checkoutReady}
              checkingOut={checkingOut}
              mailto={mailto}
              onCheckout={onCheckout}
              className="shop-card-action"
            />
          </div>
        </>
      )}
    </section>
  );
}

export default function ShopPage() {
  const checkoutReady = shopHasLiveCheckout();
  const { items, itemCount, clearCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const checkoutStatus = searchParams.get("checkout");
  const [notice, setNotice] = useState(checkoutStatus);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (checkoutStatus !== "success" && checkoutStatus !== "cancel") return;
    if (checkoutStatus === "success") clearCart();
    setNotice(checkoutStatus);
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete("checkout");
        next.delete("session_id");
        return next;
      },
      { replace: true },
    );
  }, [checkoutStatus, clearCart, setSearchParams]);

  const mailto = shopCartMailto(
    items.flatMap((item) => {
      const product = getShopProduct(item.productId);
      return product ? [{ name: product.name, quantity: item.quantity }] : [];
    }),
  );

  async function handleCheckout() {
    setError(null);
    setCheckingOut(true);
    try {
      const url = await startCheckout(
        items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      );
      window.location.assign(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
      setCheckingOut(false);
    }
  }

  function viewCart() {
    document.getElementById("shop-cart")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <article className={`shop-page${itemCount > 0 ? " has-cart-bar" : ""}`}>
      <PageTitle title="Shop" />

      <section className="shop-intro">
        <p>
          Proclamation prints from ScriptWorks are open for pre-order. Add any
          combination of sets to your cart and check out once. Production
          starts after the pre-order window, and you&apos;ll get a ship
          estimate before anything goes to print.
        </p>
      </section>

      {notice === "success" && (
        <p className="shop-status" role="status">
          Thanks — your pre-order checkout completed. You&apos;ll get a
          confirmation email from Stripe shortly.
        </p>
      )}
      {notice === "cancel" && (
        <p className="shop-status" role="status">
          Checkout was cancelled. You can try again whenever you&apos;re ready.
        </p>
      )}
      {error && (
        <p className="shop-status" role="alert">
          {error}
        </p>
      )}

      <section
        className="shop-catalog"
        aria-label="Prints available for pre-order"
      >
        <h2 className="shop-section-title">Prints</h2>
        <ul className="shop-grid">
          {SHOP_PRODUCTS.map((product) => (
            <ShopProductCard
              key={product.id}
              product={product}
              disabled={checkingOut}
            />
          ))}
        </ul>
      </section>

      <ShopCart
        checkoutReady={checkoutReady}
        checkingOut={checkingOut}
        onCheckout={handleCheckout}
      />

      {itemCount > 0 && (
        <div className="shop-cart-bar" role="region" aria-label="Cart checkout">
          <p className="shop-cart-bar-count">{setsLabel(itemCount)} in your cart</p>
          <div className="shop-cart-bar-actions">
            <button type="button" className="shop-cart-view" onClick={viewCart}>
              View cart
            </button>
            <CartCheckout
              checkoutReady={checkoutReady}
              checkingOut={checkingOut}
              mailto={mailto}
              onCheckout={handleCheckout}
              className="shop-card-action"
            />
          </div>
        </div>
      )}
    </article>
  );
}

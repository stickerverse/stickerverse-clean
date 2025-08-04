(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1982],
  {
    12e3: (e, a, t) => {
      "use strict";
      t.r(a), t.d(a, { default: () => v });
      var s = t(37876),
        r = t(94250),
        l = t.n(r),
        n = t(63448),
        i = t(14232),
        o = t(94361),
        d = t(13160),
        c = t(27867),
        x = t(93183),
        m = t(67759),
        f = t(72354),
        p = t(89099),
        u = t(7931);
      function b(e) {
        let { initialBasePricing: a, realPricingData: t } = e,
          {
            addToCart: r,
            isRushOrder: n,
            updateAllItemsRushOrder: b,
          } = (0, m._)(),
          g = (0, p.useRouter)(),
          [h, j] = (0, i.useState)(a),
          [y, w] = (0, i.useState)("Custom Shape"),
          [v, N] = (0, i.useState)("Matte"),
          [k, S] = (0, i.useState)('Medium (3")'),
          [C, z] = (0, i.useState)(""),
          [P, D] = (0, i.useState)(""),
          [I, F] = (0, i.useState)("100"),
          [q, _] = (0, i.useState)(""),
          [E, A] = (0, i.useState)(!0),
          [L, M] = (0, i.useState)(!1),
          [$, O] = (0, i.useState)(""),
          [R, V] = (0, i.useState)(""),
          [W, B] = (0, i.useState)(!1),
          [U, T] = (0, i.useState)(""),
          [H, G] = (0, i.useState)(""),
          [X, Y] = (0, i.useState)(null),
          [Q, J] = (0, i.useState)(!1),
          [K, Z] = (0, i.useState)(!1),
          [ee, ea] = (0, i.useState)(null),
          [et, es] = (0, i.useState)(!1),
          [er, el] = (0, i.useState)(null),
          [en, ei] = (0, i.useState)(null),
          [eo, ed] = (0, i.useState)(!1),
          [ec, ex] = (0, i.useState)(null),
          [em, ef] = (0, i.useState)(null),
          [ep, eu] = (0, i.useState)(!1),
          [eb, eg] = (0, i.useState)(!1);
        (0, i.useEffect)(() => {
          let e = () => {
            Z(window.innerWidth < 768);
          };
          return (
            e(),
            window.addEventListener("resize", e),
            () => window.removeEventListener("resize", e)
          );
        }, []),
          (0, i.useEffect)(() => {
            let e = (e) => {
              ep && !e.target.closest(".info-tooltip-container") && eu(!1);
            };
            return (
              document.addEventListener("click", e),
              () => document.removeEventListener("click", e)
            );
          }, [ep]),
          (0, i.useEffect)(() => {
            (async () => {
              try {
                let e = await (0, u.b)(),
                  {
                    data: { user: a },
                  } = await e.auth.getUser();
                if ((ex(a), a)) {
                  let { data: t } = await e
                    .from("user_profiles")
                    .select("*")
                    .eq("user_id", a.id)
                    .single();
                  ef(t);
                }
              } catch (e) {
                console.error("Error fetching user data:", e);
              }
            })();
          }, []);
        let eh = () =>
            em && em.is_wholesale_customer && "approved" === em.wholesale_status
              ? em.wholesale_credit_rate || 0.025
              : 0.05,
          ej = () =>
            !!em &&
            em.is_wholesale_customer &&
            "approved" === em.wholesale_status,
          ey = (e) => {
            if (!ej()) return { discountAmount: 0, finalPrice: e };
            let a = 0.15 * e;
            return { discountAmount: a, finalPrice: e - a };
          };
        (0, i.useEffect)(() => {
          let e = document.querySelector(
            'textarea[placeholder*="instructions"]'
          );
          e &&
            H &&
            ((e.style.height = "auto"),
            (e.style.height = Math.max(50, e.scrollHeight) + "px"));
        }, [H]),
          (0, i.useEffect)(() => {
            console.log("\uD83D\uDE80 Global rush order state changed:", n);
          }, [n]),
          (0, i.useEffect)(() => {
            ej() && W && (B(!1), T(""));
          }, [em, W]);
        let ew = (e) => {
            if (!e || "string" != typeof e)
              return (
                console.warn(
                  "getSizeInInches: sizeString is undefined or not a string, using default 3 inches",
                  e
                ),
                3
              );
            if ("Custom size" === e) return 0;
            if (e.includes("Small")) return 2;
            if (e.includes("Medium")) return 3;
            if (e.includes("Large") && !e.includes("X-Large")) return 4;
            if (e.includes("X-Large")) return 5;
            try {
              let a = e.match(/(\d+)"/);
              return a ? Number.parseInt(a[1]) : 3;
            } catch (e) {
              return (
                console.warn("getSizeInInches: Error parsing size string:", e),
                3
              );
            }
          },
          ev = (0, i.useCallback)(() => {
            let e = eN(k, C, P),
              a = "Custom" === I ? Number.parseInt(q) || 0 : Number.parseInt(I);
            if (
              (console.log("\n--- Pricing Update ---"),
              console.log(
                "Size: "
                  .concat(k, ", Custom Width: ")
                  .concat(C, ", Custom Height: ")
                  .concat(P)
              ),
              console.log(
                "Calculated Area: ".concat(e.toFixed(2), " sq inches")
              ),
              console.log("Quantity: ".concat(a)),
              e > 0 && a >= 15)
            ) {
              let { total: t, perSticker: s } = ek(a, e, n);
              console.log("Total Price: $".concat(t.toFixed(2))),
                console.log("Price Per Sticker: $".concat(s.toFixed(2))),
                O("$".concat(t.toFixed(2))),
                V("$".concat(s.toFixed(2), "/ea."));
            } else
              console.log(
                "Invalid area or quantity, or quantity below minimum (15), pricing not calculated"
              ),
                O(""),
                V("");
          }, [k, C, P, I, q, n]);
        (0, i.useEffect)(() => {
          console.log("Recalculating price due to size or quantity change"),
            ev();
        }, [ev]),
          (0, i.useEffect)(() => {
            (() => {
              try {
                let p = localStorage.getItem("reorderData");
                if (p) {
                  console.log(
                    "\uD83D\uDD04 Loading reorder data for vinyl stickers..."
                  );
                  let u = JSON.parse(p);
                  if (u.items && u.items.length > 0) {
                    var e, a, t, s, r, l, n, i, o, d, c, x, m, f;
                    u.items[0];
                    let p = u.items[0];
                    if (
                      (console.log("\uD83D\uDCCB Reorder item data:", p),
                      (null == (e = p._fullItemData)
                        ? void 0
                        : e.calculatorSelections) || p.calculatorSelections)
                    ) {
                      let e =
                        (null == (l = p._fullItemData)
                          ? void 0
                          : l.calculatorSelections) || p.calculatorSelections;
                      if (
                        ((null == (n = e.cut) ? void 0 : n.displayValue) &&
                          w(e.cut.displayValue),
                        (null == (i = e.material) ? void 0 : i.displayValue) &&
                          N(e.material.displayValue),
                        (null == (o = e.size) ? void 0 : o.displayValue) &&
                          (S(e.size.displayValue),
                          "Custom size" === e.size.displayValue ||
                            (null == (x = e.size.value)
                              ? void 0
                              : x.includes("x"))))
                      ) {
                        let a = e.size.value || e.size.displayValue;
                        if (a.includes("x")) {
                          let [e, t] = a
                            .split("x")
                            .map((e) => e.replace(/['"]/g, "").trim());
                          z(e), D(t);
                        }
                      }
                      (null == (d = e.rush) ? void 0 : d.value) === !0 && b(!0),
                        (null == (c = e.proof) ? void 0 : c.value) === !1 &&
                          A(!1);
                    }
                    if (p.quantity) {
                      let e = p.quantity.toString();
                      [
                        "50",
                        "100",
                        "200",
                        "300",
                        "500",
                        "750",
                        "1000",
                        "2500",
                      ].includes(e)
                        ? F(e)
                        : (F("Custom"), _(e));
                    }
                    let g = (null == (a = p._fullItemData)
                      ? void 0
                      : a.customFiles) ||
                      (null == (t = p._fullItemData)
                        ? void 0
                        : t.custom_files) ||
                      p.customFiles ||
                      p.custom_files || [p.image];
                    if (g && g.length > 0 && g[0]) {
                      console.log(
                        "\uD83D\uDDBC️ Preloading original image:",
                        g[0]
                      );
                      let e = {
                        secure_url: g[0],
                        public_id: "reorder-".concat(Date.now()),
                        original_filename: "reorder-image",
                        width: 800,
                        height: 600,
                        format: "png",
                        bytes: 0,
                      };
                      ea(e), M(!1);
                    }
                    ((null == (s = p._fullItemData)
                      ? void 0
                      : s.customerNotes) ||
                      (null == (r = p._fullItemData)
                        ? void 0
                        : r.customer_notes) ||
                      p.notes) &&
                      G(
                        (null == (m = p._fullItemData)
                          ? void 0
                          : m.customerNotes) ||
                          (null == (f = p._fullItemData)
                            ? void 0
                            : f.customer_notes) ||
                          p.notes ||
                          ""
                      ),
                      console.log("✅ Reorder data loaded successfully");
                  }
                  localStorage.removeItem("reorderData");
                }
              } catch (e) {
                console.error("❌ Error loading reorder data:", e),
                  localStorage.removeItem("reorderData");
              }
            })();
          }, []);
        let eN = function (e) {
            var a, t, s, r, l;
            let n =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : "",
              i =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : "";
            if (!e || "string" != typeof e)
              return (
                console.warn(
                  "calculateArea: size is undefined or not a string, using default Medium",
                  e
                ),
                (null === d.$2 || void 0 === d.$2 || null == (l = d.$2.medium)
                  ? void 0
                  : l.sqInches) || 9
              );
            if ("Custom size" === e) {
              let e = Number.parseFloat(n) || 0,
                a = Number.parseFloat(i) || 0,
                t = (0, d.An)(e, a);
              return (
                console.log(
                  "Custom size: "
                    .concat(e, '" x ')
                    .concat(a, '", Area: ')
                    .concat(t.toFixed(2), " sq inches")
                ),
                t
              );
            }
            if (e.includes("Small"))
              return (
                (null === d.$2 || void 0 === d.$2 || null == (a = d.$2.small)
                  ? void 0
                  : a.sqInches) || 4
              );
            if (e.includes("Medium"))
              return (
                (null === d.$2 || void 0 === d.$2 || null == (t = d.$2.medium)
                  ? void 0
                  : t.sqInches) || 9
              );
            if (e.includes("Large") && !e.includes("X-Large"))
              return (
                (null === d.$2 || void 0 === d.$2 || null == (s = d.$2.large)
                  ? void 0
                  : s.sqInches) || 16
              );
            if (e.includes("X-Large"))
              return (
                (null === d.$2 || void 0 === d.$2 || null == (r = d.$2.xlarge)
                  ? void 0
                  : r.sqInches) || 25
              );
            let o = ew(e),
              c = o * o;
            return (
              console.log(
                "Standard size: "
                  .concat(o, '", Area: ')
                  .concat(c.toFixed(2), " sq inches")
              ),
              c
            );
          },
          ek = (e, a, s) => {
            let r = 0,
              l = 0;
            if (t && t.basePricing && t.quantityDiscounts) {
              console.log("Using real pricing data for calculation");
              let r = (0, d.Yx)(t.basePricing, t.quantityDiscounts, a, e, s);
              return (
                console.log(
                  "Real Pricing - Quantity: "
                    .concat(e, ", Area: ")
                    .concat(a, ", Total: $")
                    .concat(r.totalPrice.toFixed(2), ", Per sticker: $")
                    .concat(r.finalPricePerSticker.toFixed(2))
                ),
                { total: r.totalPrice, perSticker: r.finalPricePerSticker }
              );
            }
            console.log("Using legacy pricing calculation");
            let n = (a / 9) * 1.36,
              i = 50;
            for (let a of [50, 100, 200, 300, 500, 750, 1e3, 2500])
              if (e >= a) i = a;
              else break;
            return (
              (r =
                (l =
                  n *
                  ({
                    50: 1,
                    100: 0.647,
                    200: 0.463,
                    300: 0.39,
                    500: 0.324,
                    750: 0.24,
                    1e3: 0.19,
                    2500: 0.213,
                  }[i] || 1)) * e),
              s && ((r *= 1.4), (l *= 1.4)),
              console.log(
                "Legacy Pricing - Quantity: "
                  .concat(e, ", Area: ")
                  .concat(a, ", Total price: $")
                  .concat(r.toFixed(2), ", Price per sticker: $")
                  .concat(l.toFixed(2))
              ),
              { total: r, perSticker: l }
            );
          },
          eS = (e) => {
            S(e), "Custom size" !== e && (z(""), D(""), ed(!1));
          },
          eC = (e, a) => {
            let t = a.replace(/[^0-9.]/g, ""),
              s = parseFloat(t),
              r =
                (null == ec ? void 0 : ec.email) === "justin@stickerverse.com"
                  ? 50
                  : 14;
            if ((s < 0.5 && "" !== t) || s > r) return void ed(!0);
            eo && s >= 0.5 && s <= r && ed(!1), "width" === e ? z(t) : D(t);
          },
          ez = (e) => {
            F(e), "Custom" !== e && _("");
          },
          eP = (e) => {
            _(e);
            let a = Number.parseInt(e) || 0;
            e && a > 0 && a < 15 ? eg(!0) : eg(!1),
              a >= 1e3
                ? (J(!0),
                  setTimeout(() => {
                    J(!1);
                  }, 3e3))
                : J(!1);
          },
          eD = (e) => {
            if (e.size > 0x1900000)
              return {
                valid: !1,
                error:
                  "Your file is too large. Please compress your image or use a smaller file (max 25MB).",
              };
            let a = e.name.toLowerCase().split(".").pop(),
              t = [
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/gif",
                "image/webp",
                "image/svg+xml",
                "application/postscript",
                "application/illustrator",
                "image/vnd.adobe.photoshop",
                "application/octet-stream",
                "application/pdf",
              ].includes(e.type),
              s =
                a &&
                [
                  "jpg",
                  "jpeg",
                  "png",
                  "gif",
                  "webp",
                  "svg",
                  "ai",
                  "eps",
                  "psd",
                  "pdf",
                ].includes(a);
            return t || s
              ? { valid: !0 }
              : {
                  valid: !1,
                  error:
                    "Invalid file format. Please use .AI, .EPS, .PSD, .SVG, .PNG, .JPG, or .PDF files.",
                };
          },
          eI = async (e) => {
            ei(null), el(null);
            let a = eD(e);
            if (!a.valid) return void ei(a.error || "Invalid file");
            es(!0);
            try {
              let a = eN(k, C, P);
              "Custom" === I ? Number.parseInt(q) : Number.parseInt(I);
              let t = await (0, c.uploadToCloudinary)(
                e,
                {
                  selectedCut: y,
                  selectedMaterial: v,
                  selectedSize: k,
                  customWidth: C || void 0,
                  customHeight: P || void 0,
                  selectedQuantity: I,
                  customQuantity: q || void 0,
                  sendProof: E,
                  uploadLater: L,
                  rushOrder: n,
                  postToInstagram: W,
                  instagramHandle: U || void 0,
                  totalPrice: $ || void 0,
                  costPerSticker: R || void 0,
                  calculatedArea: a > 0 ? a : void 0,
                },
                (e) => {
                  el(e);
                }
              );
              ea(t),
                M(!1),
                console.log("File uploaded successfully with metadata:", t);
            } catch (a) {
              console.error("Upload failed:", a);
              let e = "Upload failed. Please try again.";
              if (a instanceof Error) {
                let t = a.message.toLowerCase();
                t.includes("file size too large") || t.includes("maximum is")
                  ? (e =
                      "Your file is too large. Please compress your image or use a smaller file (max 25MB).")
                  : t.includes("network error") || t.includes("timeout")
                  ? (e =
                      "Connection issue. Please check your internet and try again.")
                  : t.includes("invalid") || t.includes("format")
                  ? (e =
                      "Invalid file format. Please use .AI, .EPS, .PSD, .SVG, .PNG, .JPG, or .PDF files.")
                  : (t.includes("400") || t.includes("413")) &&
                    (e =
                      "File upload failed. Please try a different file or contact support.");
              }
              ei(e);
            } finally {
              es(!1), el(null);
            }
          },
          eF = (e) => {
            let a = e.toLowerCase();
            return "ai" === a
              ? "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1751503976/Adobe_Illustrator_.AI_File_Icon_v3wshr.png"
              : "psd" === a
              ? "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1751504068/PSD_file_icon.svg_sbi8dh.png"
              : "eps" === a
              ? "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1751504098/9034333_ykhb8f.png"
              : "pdf" === a
              ? "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1751504123/PDF_file_icon.svg_uovjbk.png"
              : null;
          },
          eq = () => {
            let e = eN(k, C, P),
              a = "Custom" === I ? Number.parseInt(q) || 0 : Number.parseInt(I),
              { total: t, perSticker: s } = ek(a, e, n),
              { discountAmount: r, finalPrice: l } = ey(t),
              i = ej() ? l / a : s,
              o = ej() ? l : t;
            return {
              id: (0, f.e$)(),
              product: {
                id: "vinyl-stickers",
                sku: "SS-VS-CUSTOM",
                name: "Vinyl Stickers",
                category: "vinyl-stickers",
                description:
                  "Premium custom vinyl stickers with durable, weatherproof material",
                shortDescription: "Premium vinyl stickers built to last",
                basePrice: i,
                pricingModel: "per-unit",
                images: [],
                defaultImage: "",
                features: [],
                attributes: [],
                customizable: !0,
                isActive: !0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              },
              customization: {
                productId: "vinyl-stickers",
                selections: {
                  cut: {
                    type: "shape",
                    value: y,
                    displayValue: y,
                    priceImpact: 0,
                  },
                  material: {
                    type: "finish",
                    value: v,
                    displayValue: v,
                    priceImpact: 0,
                  },
                  size: {
                    type: "size-preset",
                    value:
                      "Custom size" === k
                        ? "".concat(C, '"x').concat(P, '"')
                        : k,
                    displayValue:
                      "Custom size" === k
                        ? "".concat(C, '"x').concat(P, '"')
                        : k,
                    priceImpact: 0,
                  },
                  proof: {
                    type: "finish",
                    value: E,
                    displayValue: E ? "Send Proof" : "No Proof",
                    priceImpact: 0,
                  },
                  rush: {
                    type: "finish",
                    value: n,
                    displayValue: n ? "Rush Order" : "Standard",
                    priceImpact: n ? 0.4 * o : 0,
                  },
                  ...(W &&
                    !ej() && {
                      instagram: {
                        type: "finish",
                        value: U,
                        displayValue: U ? "@".concat(U) : "Instagram Opt-in",
                        priceImpact: 0,
                      },
                    }),
                },
                totalPrice: o,
                customFiles: ee ? [ee.secure_url] : [],
                notes: H.trim(),
                instagramOptIn: W && !ej(),
                additionalInfo: {
                  instagramHandle: W && !ej() ? U : void 0,
                  uploadLater: L,
                  ...(ej() && { originalPrice: t, wholesaleDiscount: r }),
                },
              },
              quantity: a,
              unitPrice: i,
              totalPrice: o,
              addedAt: new Date().toISOString(),
            };
          };
        return (0, s.jsxs)("div", {
          className: "jsx-7790a4e152f882db transition-colors duration-200",
          children: [
            (0, s.jsx)(l(), {
              id: "7790a4e152f882db",
              children:
                "@-webkit-keyframes bounce-in{0%{opacity:0;-webkit-transform:translatex(-50%)translatey(20px)scale(.5);transform:translatex(-50%)translatey(20px)scale(.5)}60%{opacity:1;-webkit-transform:translatex(-50%)translatey(-10px)scale(1.1);transform:translatex(-50%)translatey(-10px)scale(1.1)}100%{opacity:1;-webkit-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}}@-moz-keyframes bounce-in{0%{opacity:0;-moz-transform:translatex(-50%)translatey(20px)scale(.5);transform:translatex(-50%)translatey(20px)scale(.5)}60%{opacity:1;-moz-transform:translatex(-50%)translatey(-10px)scale(1.1);transform:translatex(-50%)translatey(-10px)scale(1.1)}100%{opacity:1;-moz-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}}@-o-keyframes bounce-in{0%{opacity:0;-o-transform:translatex(-50%)translatey(20px)scale(.5);transform:translatex(-50%)translatey(20px)scale(.5)}60%{opacity:1;-o-transform:translatex(-50%)translatey(-10px)scale(1.1);transform:translatex(-50%)translatey(-10px)scale(1.1)}100%{opacity:1;-o-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}}@keyframes bounce-in{0%{opacity:0;-webkit-transform:translatex(-50%)translatey(20px)scale(.5);-moz-transform:translatex(-50%)translatey(20px)scale(.5);-o-transform:translatex(-50%)translatey(20px)scale(.5);transform:translatex(-50%)translatey(20px)scale(.5)}60%{opacity:1;-webkit-transform:translatex(-50%)translatey(-10px)scale(1.1);-moz-transform:translatex(-50%)translatey(-10px)scale(1.1);-o-transform:translatex(-50%)translatey(-10px)scale(1.1);transform:translatex(-50%)translatey(-10px)scale(1.1)}100%{opacity:1;-webkit-transform:translatex(-50%)translatey(0)scale(1);-moz-transform:translatex(-50%)translatey(0)scale(1);-o-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}}@-webkit-keyframes fade-out{0%{opacity:1;-webkit-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}100%{opacity:0;-webkit-transform:translatex(-50%)translatey(-20px)scale(.8);transform:translatex(-50%)translatey(-20px)scale(.8)}}@-moz-keyframes fade-out{0%{opacity:1;-moz-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}100%{opacity:0;-moz-transform:translatex(-50%)translatey(-20px)scale(.8);transform:translatex(-50%)translatey(-20px)scale(.8)}}@-o-keyframes fade-out{0%{opacity:1;-o-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}100%{opacity:0;-o-transform:translatex(-50%)translatey(-20px)scale(.8);transform:translatex(-50%)translatey(-20px)scale(.8)}}@keyframes fade-out{0%{opacity:1;-webkit-transform:translatex(-50%)translatey(0)scale(1);-moz-transform:translatex(-50%)translatey(0)scale(1);-o-transform:translatex(-50%)translatey(0)scale(1);transform:translatex(-50%)translatey(0)scale(1)}100%{opacity:0;-webkit-transform:translatex(-50%)translatey(-20px)scale(.8);-moz-transform:translatex(-50%)translatey(-20px)scale(.8);-o-transform:translatex(-50%)translatey(-20px)scale(.8);transform:translatex(-50%)translatey(-20px)scale(.8)}}@-webkit-keyframes float{0%,100%{-webkit-transform:translatey(0px);transform:translatey(0px)}50%{-webkit-transform:translatey(-3px);transform:translatey(-3px)}}@-moz-keyframes float{0%,100%{-moz-transform:translatey(0px);transform:translatey(0px)}50%{-moz-transform:translatey(-3px);transform:translatey(-3px)}}@-o-keyframes float{0%,100%{-o-transform:translatey(0px);transform:translatey(0px)}50%{-o-transform:translatey(-3px);transform:translatey(-3px)}}@keyframes float{0%,100%{-webkit-transform:translatey(0px);-moz-transform:translatey(0px);-o-transform:translatey(0px);transform:translatey(0px)}50%{-webkit-transform:translatey(-3px);-moz-transform:translatey(-3px);-o-transform:translatey(-3px);transform:translatey(-3px)}}.animate-bounce-in.jsx-7790a4e152f882db{-webkit-animation:bounce-in.4s ease-out;-moz-animation:bounce-in.4s ease-out;-o-animation:bounce-in.4s ease-out;animation:bounce-in.4s ease-out}.animate-fade-out.jsx-7790a4e152f882db{-webkit-animation:fade-out.3s ease-in forwards;-moz-animation:fade-out.3s ease-in forwards;-o-animation:fade-out.3s ease-in forwards;animation:fade-out.3s ease-in forwards}.animate-glow-purple.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(168,85,247,.4),0 0 25px rgba(168,85,247,.2);-moz-box-shadow:0 0 15px rgba(168,85,247,.4),0 0 25px rgba(168,85,247,.2);box-shadow:0 0 15px rgba(168,85,247,.4),0 0 25px rgba(168,85,247,.2)}.animate-glow-green.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(34,197,94,.4),0 0 25px rgba(34,197,94,.2);-moz-box-shadow:0 0 15px rgba(34,197,94,.4),0 0 25px rgba(34,197,94,.2);box-shadow:0 0 15px rgba(34,197,94,.4),0 0 25px rgba(34,197,94,.2)}.animate-glow-yellow.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(234,179,8,.4),0 0 25px rgba(234,179,8,.2);-moz-box-shadow:0 0 15px rgba(234,179,8,.4),0 0 25px rgba(234,179,8,.2);box-shadow:0 0 15px rgba(234,179,8,.4),0 0 25px rgba(234,179,8,.2)}.animate-glow-red.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(239,68,68,.4),0 0 25px rgba(239,68,68,.2);-moz-box-shadow:0 0 15px rgba(239,68,68,.4),0 0 25px rgba(239,68,68,.2);box-shadow:0 0 15px rgba(239,68,68,.4),0 0 25px rgba(239,68,68,.2)}.animate-glow-blue.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(59,130,246,.4),0 0 25px rgba(59,130,246,.2);-moz-box-shadow:0 0 15px rgba(59,130,246,.4),0 0 25px rgba(59,130,246,.2);box-shadow:0 0 15px rgba(59,130,246,.4),0 0 25px rgba(59,130,246,.2)}.animate-glow-orange.jsx-7790a4e152f882db{-webkit-box-shadow:0 0 15px rgba(249,115,22,.4),0 0 25px rgba(249,115,22,.2);-moz-box-shadow:0 0 15px rgba(249,115,22,.4),0 0 25px rgba(249,115,22,.2);box-shadow:0 0 15px rgba(249,115,22,.4),0 0 25px rgba(249,115,22,.2)}.container-style.jsx-7790a4e152f882db{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);-webkit-box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);-moz-box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);-webkit-border-radius:16px;-moz-border-radius:16px;border-radius:16px}.button-interactive.jsx-7790a4e152f882db{-webkit-transition:all.2s cubic-bezier(.4,0,.2,1);-moz-transition:all.2s cubic-bezier(.4,0,.2,1);-o-transition:all.2s cubic-bezier(.4,0,.2,1);transition:all.2s cubic-bezier(.4,0,.2,1);position:relative;overflow:hidden}.button-interactive.jsx-7790a4e152f882db:hover{-webkit-transform:translatey(-1px);-moz-transform:translatey(-1px);-ms-transform:translatey(-1px);-o-transform:translatey(-1px);transform:translatey(-1px)}.button-interactive.jsx-7790a4e152f882db:active{-webkit-transform:translatey(0)scale(.98);-moz-transform:translatey(0)scale(.98);-ms-transform:translatey(0)scale(.98);-o-transform:translatey(0)scale(.98);transform:translatey(0)scale(.98)}.button-selected.jsx-7790a4e152f882db{position:relative}",
            }),
            (0, s.jsx)("div", {
              className: "jsx-7790a4e152f882db ",
              children: (0, s.jsxs)("div", {
                className: "jsx-7790a4e152f882db rounded-3xl",
                children: [
                  (0, s.jsxs)("div", {
                    className:
                      "jsx-7790a4e152f882db grid grid-cols-1 md:grid-cols-3 lg:grid-cols-18 gap-4 lg:gap-6 mb-4 lg:mb-6",
                    children: [
                      (0, s.jsxs)("div", {
                        className:
                          "jsx-7790a4e152f882db md:col-span-1 lg:col-span-4 container-style p-4 lg:p-6 transition-colors duration-200",
                        children: [
                          (0, s.jsxs)("h2", {
                            className:
                              "jsx-7790a4e152f882db text-lg font-semibold mb-4 flex items-center gap-2 text-white",
                            children: [
                              (0, s.jsx)("span", {
                                className:
                                  "jsx-7790a4e152f882db text-purple-400",
                                children: "✂️",
                              }),
                              "Select a Cut",
                            ],
                          }),
                          (0, s.jsx)("div", {
                            className: "jsx-7790a4e152f882db space-y-3",
                            children: [
                              "Custom Shape",
                              "Circle",
                              "Oval",
                              "Rectangle",
                              "Square",
                            ].map((e) =>
                              (0, s.jsxs)(
                                "button",
                                {
                                  onClick: () => w(e),
                                  className:
                                    "jsx-7790a4e152f882db " +
                                    "button-interactive relative w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all border backdrop-blur-md\n                      ".concat(
                                      y === e
                                        ? "bg-purple-500/20 text-purple-200 font-medium border-purple-400/50 button-selected animate-glow-purple"
                                        : "hover:bg-white/10 border-white/20 text-white/80"
                                    ),
                                  children: [
                                    e,
                                    "Custom Shape" === e &&
                                      (0, s.jsx)("span", {
                                        className:
                                          "jsx-7790a4e152f882db absolute top-1 right-2 text-[10px] text-purple-300 font-medium",
                                        children: "Most Popular",
                                      }),
                                  ],
                                },
                                e
                              )
                            ),
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className:
                          "jsx-7790a4e152f882db md:col-span-1 lg:col-span-4 container-style p-4 lg:p-6 transition-colors duration-200",
                        children: [
                          (0, s.jsxs)("h2", {
                            className:
                              "jsx-7790a4e152f882db text-lg font-semibold mb-4 flex items-center gap-2 text-white",
                            children: [
                              (0, s.jsx)("span", {
                                role: "img",
                                "aria-label": "material",
                                className:
                                  "jsx-7790a4e152f882db text-green-400",
                                children: "\uD83E\uDDFB",
                              }),
                              "Material",
                            ],
                          }),
                          (0, s.jsx)("div", {
                            className: "jsx-7790a4e152f882db space-y-3",
                            children: ["Matte", "Gloss", "Shimmer Gloss"].map(
                              (e) =>
                                (0, s.jsxs)(
                                  "button",
                                  {
                                    onClick: () => N(e),
                                    className:
                                      "jsx-7790a4e152f882db " +
                                      "button-interactive relative w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all border backdrop-blur-md\n                      ".concat(
                                        v === e
                                          ? "bg-green-500/20 text-green-200 font-medium border-green-400/50 button-selected animate-glow-green"
                                          : "hover:bg-white/10 border-white/20 text-white/80"
                                      ),
                                    children: [
                                      e,
                                      "Matte" === e &&
                                        (0, s.jsx)("span", {
                                          className:
                                            "jsx-7790a4e152f882db absolute top-1 right-2 text-[10px] text-green-300 font-medium",
                                          children: "Most Popular",
                                        }),
                                    ],
                                  },
                                  e
                                )
                            ),
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className:
                          "jsx-7790a4e152f882db md:col-span-1 lg:col-span-4 container-style p-4 lg:p-6 transition-colors duration-200",
                        children: [
                          (0, s.jsxs)("h2", {
                            className:
                              "jsx-7790a4e152f882db text-lg font-semibold mb-4 flex items-center gap-2 text-white",
                            children: [
                              (0, s.jsx)("span", {
                                role: "img",
                                "aria-label": "ruler",
                                className:
                                  "jsx-7790a4e152f882db text-purple-400",
                                children: "\uD83D\uDCCF",
                              }),
                              "Select a size",
                            ],
                          }),
                          (0, s.jsx)("div", {
                            className: "jsx-7790a4e152f882db space-y-3",
                            children: [
                              'Small (2")',
                              'Medium (3")',
                              'Large (4")',
                              'X-Large (5")',
                              "Custom size",
                            ].map((e) =>
                              (0, s.jsxs)(
                                "button",
                                {
                                  onClick: () => eS(e),
                                  className:
                                    "jsx-7790a4e152f882db " +
                                    "button-interactive relative w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all border backdrop-blur-md\n                      ".concat(
                                      k === e
                                        ? "bg-purple-500/20 text-purple-200 font-medium border-purple-400/50 button-selected animate-glow-purple"
                                        : "hover:bg-white/10 border-white/20 text-white/80"
                                    ),
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: "jsx-7790a4e152f882db",
                                      children: e,
                                    }),
                                    'Medium (3")' === e &&
                                      (0, s.jsx)("span", {
                                        className:
                                          "jsx-7790a4e152f882db absolute top-1 right-2 text-[10px] text-purple-300 font-medium",
                                        children: "Most Popular",
                                      }),
                                  ],
                                },
                                e
                              )
                            ),
                          }),
                          "Custom size" === k &&
                            (0, s.jsxs)("div", {
                              className: "jsx-7790a4e152f882db mt-3 space-y-2",
                              children: [
                                (0, s.jsxs)("div", {
                                  className: "jsx-7790a4e152f882db flex gap-3",
                                  children: [
                                    (0, s.jsx)("input", {
                                      type: "number",
                                      placeholder: "W",
                                      value: C,
                                      onChange: (e) =>
                                        eC("width", e.target.value),
                                      max:
                                        (null == ec ? void 0 : ec.email) ===
                                        "justin@stickerverse.com"
                                          ? "50"
                                          : "14",
                                      step: "0.1",
                                      className:
                                        "jsx-7790a4e152f882db w-1/2 px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-purple-400 backdrop-blur-md button-interactive [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                                    }),
                                    (0, s.jsx)("input", {
                                      type: "number",
                                      placeholder: "H",
                                      value: P,
                                      onChange: (e) =>
                                        eC("height", e.target.value),
                                      max:
                                        (null == ec ? void 0 : ec.email) ===
                                        "justin@stickerverse.com"
                                          ? "50"
                                          : "14",
                                      step: "0.1",
                                      className:
                                        "jsx-7790a4e152f882db w-1/2 px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-purple-400 backdrop-blur-md button-interactive [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                                    }),
                                  ],
                                }),
                                eo &&
                                  (0, s.jsxs)("div", {
                                    className:
                                      "jsx-7790a4e152f882db text-xs text-orange-300 font-medium",
                                    children: [
                                      '\uD83D\uDCCF Size must be between 0.5" and ',
                                      (null == ec ? void 0 : ec.email) ===
                                      "justin@stickerverse.com"
                                        ? "50"
                                        : "14",
                                      '". Please enter a valid size.',
                                    ],
                                  }),
                              ],
                            }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className:
                          "jsx-7790a4e152f882db md:col-span-3 lg:col-span-6 container-style p-4 lg:p-6 transition-colors duration-200",
                        children: [
                          (0, s.jsx)("h2", {
                            className:
                              "jsx-7790a4e152f882db text-lg font-semibold mb-4 flex items-center justify-between text-white",
                            children: (0, s.jsxs)("span", {
                              className:
                                "jsx-7790a4e152f882db flex items-center gap-2",
                              children: [
                                (0, s.jsx)("span", {
                                  className:
                                    "jsx-7790a4e152f882db text-green-400",
                                  children: "#️⃣",
                                }),
                                "Select a quantity",
                              ],
                            }),
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-7790a4e152f882db space-y-2 relative",
                            children: [
                              "50",
                              "100",
                              "200",
                              "300",
                              "500",
                              "1,000",
                              "2,500",
                              "Custom",
                            ].map((e) => {
                              let a = Number.parseInt(e.replace(",", "")),
                                r = eN(k, C, P),
                                l = "",
                                n = "";
                              if (r > 0 && "Custom" !== e) {
                                let { perSticker: e } = ek(a, r, !1),
                                  s = 0;
                                if (t && t.quantityDiscounts && a > 50) {
                                  let e = 50;
                                  for (let s of t.quantityDiscounts)
                                    if (a >= s.quantity) e = s.quantity;
                                    else break;
                                  let l = t.quantityDiscounts.find(
                                    (a) => a.quantity === e
                                  );
                                  if (l) {
                                    let t = Object.keys(l.discounts)
                                        .map((e) => parseInt(e))
                                        .sort((e, a) => e - a),
                                      n = t[0];
                                    for (let e of t)
                                      if (r >= e) n = e;
                                      else break;
                                    (s = 100 * (l.discounts[n] || 0)),
                                      console.log(
                                        "Discount calc: Qty "
                                          .concat(a, " -> ")
                                          .concat(e, ", Area ")
                                          .concat(r, " -> ")
                                          .concat(n, "sq, Discount: ")
                                          .concat(s.toFixed(1), "%")
                                      );
                                  }
                                }
                                (l = "$".concat(e.toFixed(2), "/ea.")),
                                  s > 0.5 &&
                                    (n = "".concat(Math.round(s), "% off"));
                              }
                              let i =
                                  I === a.toString() ||
                                  ("Custom" === I && "Custom" === e),
                                o = a >= 1e3 && "Custom" !== e,
                                d = o && X === a;
                              return (0, s.jsx)(
                                "div",
                                {
                                  className: "jsx-7790a4e152f882db relative",
                                  children: (0, s.jsxs)("button", {
                                    onClick: () => {
                                      ez(
                                        "Custom" === e ? "Custom" : a.toString()
                                      );
                                    },
                                    onMouseEnter: () => {
                                      o && Y(a);
                                    },
                                    onMouseLeave: () => {
                                      o && Y(null);
                                    },
                                    className:
                                      "jsx-7790a4e152f882db " +
                                      "button-interactive relative w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-500 border group backdrop-blur-md overflow-hidden\n                          ".concat(
                                        i
                                          ? o
                                            ? "bg-gradient-to-r from-yellow-500/30 via-amber-400/30 to-yellow-600/30 text-yellow-100 font-medium border-yellow-400/60 button-selected shadow-lg shadow-yellow-500/20"
                                            : "bg-green-500/20 text-green-200 font-medium border-green-400/50 button-selected animate-glow-green"
                                          : o && X === a
                                          ? "bg-gradient-to-r from-yellow-500/20 via-amber-400/20 to-yellow-600/20 text-yellow-100 border-yellow-400/40 shadow-lg shadow-yellow-500/10"
                                          : "hover:bg-white/10 border-white/20 text-white/80",
                                        "\n                        "
                                      ),
                                    children: [
                                      (0, s.jsxs)("div", {
                                        className:
                                          "jsx-7790a4e152f882db flex items-center gap-3",
                                        children: [
                                          (0, s.jsx)("span", {
                                            className:
                                              "jsx-7790a4e152f882db font-medium",
                                            children: e,
                                          }),
                                          o &&
                                            (0, s.jsx)("span", {
                                              className:
                                                "jsx-7790a4e152f882db text-yellow-400",
                                              children: "\uD83D\uDC51",
                                            }),
                                        ],
                                      }),
                                      (0, s.jsxs)("div", {
                                        className:
                                          "jsx-7790a4e152f882db flex items-center justify-between",
                                        children: [
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              r > 0 &&
                                                "Custom" !== e &&
                                                (0, s.jsxs)("span", {
                                                  style: {
                                                    background:
                                                      "linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(34, 197, 94, 0.15) 50%, rgba(34, 197, 94, 0.05) 100%)",
                                                    border:
                                                      "1px solid rgba(34, 197, 94, 0.4)",
                                                    backdropFilter:
                                                      "blur(12px)",
                                                  },
                                                  className:
                                                    "jsx-7790a4e152f882db " +
                                                    "px-2 py-1 text-xs font-medium rounded-lg border relative\n                                ".concat(
                                                      I === a.toString() ||
                                                        ("Custom" === I &&
                                                          "Custom" === e)
                                                        ? "text-white"
                                                        : "text-green-200"
                                                    ),
                                                  children: [
                                                    "$",
                                                    ek(a, r, !1).total.toFixed(
                                                      2
                                                    ),
                                                  ],
                                                }),
                                              l &&
                                                "Custom" !== e &&
                                                (0, s.jsx)("span", {
                                                  style: {
                                                    background:
                                                      "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(147, 51, 234, 0.05) 100%)",
                                                    border:
                                                      "1px solid rgba(147, 51, 234, 0.4)",
                                                    backdropFilter:
                                                      "blur(12px)",
                                                  },
                                                  className:
                                                    "jsx-7790a4e152f882db px-2 py-1 text-xs font-medium rounded-lg border text-purple-200 relative",
                                                  children: l,
                                                }),
                                            ],
                                          }),
                                          (0, s.jsx)("div", {
                                            className:
                                              "jsx-7790a4e152f882db min-w-[60px] text-right",
                                            children:
                                              n &&
                                              (0, s.jsx)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db " +
                                                  "text-sm font-medium\n                                ".concat(
                                                    (I === a.toString(),
                                                    "text-green-300")
                                                  ),
                                                children: n,
                                              }),
                                          }),
                                        ],
                                      }),
                                      d &&
                                        (0, s.jsx)("div", {
                                          className:
                                            "jsx-7790a4e152f882db absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 rounded-xl flex items-center justify-center backdrop-blur-md border border-yellow-400/60 z-50",
                                          children: (0, s.jsx)("div", {
                                            className:
                                              "jsx-7790a4e152f882db text-center px-1 sm:px-2 md:px-4 lg:px-6",
                                            children: (0, s.jsxs)("div", {
                                              className:
                                                "jsx-7790a4e152f882db text-xs sm:text-sm font-bold text-yellow-100 flex items-center justify-center gap-1 sm:gap-2",
                                              children: [
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db",
                                                  children: "\uD83C\uDF89",
                                                }),
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db hidden sm:inline",
                                                  children:
                                                    "FREE Overnight Shipping!",
                                                }),
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db sm:hidden",
                                                  children: "FREE Overnight!",
                                                }),
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db",
                                                  children: "\uD83C\uDF89",
                                                }),
                                              ],
                                            }),
                                          }),
                                        }),
                                    ],
                                  }),
                                },
                                e
                              );
                            }),
                          }),
                          "Custom" === I &&
                            (0, s.jsxs)("div", {
                              className:
                                "jsx-7790a4e152f882db mt-3 space-y-2 relative",
                              children: [
                                (0, s.jsx)("input", {
                                  type: "number",
                                  placeholder: "Enter custom quantity (min 15)",
                                  value: q,
                                  onChange: (e) => eP(e.target.value),
                                  className:
                                    "jsx-7790a4e152f882db w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-yellow-400 backdrop-blur-md button-interactive [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                                }),
                                eb &&
                                  (0, s.jsx)("div", {
                                    className:
                                      "jsx-7790a4e152f882db text-red-400 text-sm mt-1",
                                    children:
                                      "15 is the minimum order quantity",
                                  }),
                                Q &&
                                  (0, s.jsxs)("div", {
                                    className:
                                      "jsx-7790a4e152f882db absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 rounded-lg flex items-center justify-center backdrop-blur-md border border-yellow-400/60 z-50",
                                    children: [
                                      (0, s.jsx)("div", {
                                        className:
                                          "jsx-7790a4e152f882db text-center px-1 sm:px-2 md:px-4 lg:px-6 flex-1",
                                        children: (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db text-xs sm:text-sm font-bold text-yellow-100 flex items-center justify-center gap-1 sm:gap-2",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "\uD83C\uDF89",
                                            }),
                                            (0, s.jsx)("span", {
                                              className:
                                                "jsx-7790a4e152f882db hidden sm:inline",
                                              children:
                                                "FREE Overnight Shipping!",
                                            }),
                                            (0, s.jsx)("span", {
                                              className:
                                                "jsx-7790a4e152f882db sm:hidden",
                                              children: "FREE Overnight!",
                                            }),
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "\uD83C\uDF89",
                                            }),
                                          ],
                                        }),
                                      }),
                                      (0, s.jsx)("button", {
                                        onClick: () => J(!1),
                                        className:
                                          "jsx-7790a4e152f882db absolute top-1 right-1 sm:top-2 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-yellow-100 hover:text-white hover:bg-yellow-600/30 rounded-full transition-colors cursor-pointer text-xs sm:text-sm",
                                        children: "✕",
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          $ &&
                            (0, s.jsxs)("div", {
                              className: "jsx-7790a4e152f882db mt-3 space-y-1",
                              children: [
                                ej() &&
                                  $ &&
                                  (0, s.jsx)("div", {
                                    style: {
                                      background:
                                        "linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(34, 197, 94, 0.15) 50%, rgba(34, 197, 94, 0.05) 100%)",
                                      border:
                                        "1px solid rgba(34, 197, 94, 0.4)",
                                      backdropFilter: "blur(12px)",
                                    },
                                    className:
                                      "jsx-7790a4e152f882db mb-3 p-3 rounded-lg text-sm",
                                    children: (0, s.jsxs)("div", {
                                      className:
                                        "jsx-7790a4e152f882db space-y-1",
                                      children: [
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db flex justify-between items-center text-white/80",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "Competitive Price:",
                                            }),
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: $,
                                            }),
                                          ],
                                        }),
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db flex justify-between items-center text-orange-300 font-medium",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "Aggressive Price:",
                                            }),
                                            (0, s.jsxs)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: [
                                                "$",
                                                (
                                                  1.3 *
                                                  parseFloat($.replace("$", ""))
                                                ).toFixed(2),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db flex justify-between items-center text-red-300 font-medium",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "Homerun Price:",
                                            }),
                                            (0, s.jsxs)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: [
                                                "$",
                                                (
                                                  1.5 *
                                                  parseFloat($.replace("$", ""))
                                                ).toFixed(2),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db flex justify-between items-center text-green-300 font-medium",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "Your Price:",
                                            }),
                                            (0, s.jsxs)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: [
                                                "$",
                                                ey(
                                                  parseFloat($.replace("$", ""))
                                                ).finalPrice.toFixed(2),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                (0, s.jsx)("div", {
                                  className:
                                    "jsx-7790a4e152f882db flex justify-between items-center",
                                  children: ej()
                                    ? (0, s.jsxs)(s.Fragment, {
                                        children: [
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              (0, s.jsx)("span", {
                                                style: {
                                                  background:
                                                    "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(147, 51, 234, 0.05) 100%)",
                                                  border:
                                                    "1px solid rgba(147, 51, 234, 0.4)",
                                                  backdropFilter: "blur(12px)",
                                                },
                                                className:
                                                  "jsx-7790a4e152f882db px-2 py-1 text-xs font-medium rounded-lg border text-purple-200 relative",
                                                children: (() => {
                                                  let e = ey(
                                                      parseFloat(
                                                        $.replace("$", "")
                                                      )
                                                    ).finalPrice,
                                                    a =
                                                      "Custom" === I
                                                        ? Number.parseInt(q) ||
                                                          0
                                                        : Number.parseInt(I);
                                                  return "$".concat(
                                                    (e / a).toFixed(2),
                                                    "/ea."
                                                  );
                                                })(),
                                              }),
                                              (() => {
                                                let e = eN(k, C, P),
                                                  a =
                                                    "Custom" === I
                                                      ? Number.parseInt(q) || 0
                                                      : Number.parseInt(I);
                                                if (e > 0 && a > 0) {
                                                  let r = 0;
                                                  if (
                                                    t &&
                                                    t.quantityDiscounts &&
                                                    a > 50
                                                  ) {
                                                    let s = 50;
                                                    for (let e of t.quantityDiscounts)
                                                      if (a >= e.quantity)
                                                        s = e.quantity;
                                                      else break;
                                                    let l =
                                                      t.quantityDiscounts.find(
                                                        (e) => e.quantity === s
                                                      );
                                                    if (l) {
                                                      let a = Object.keys(
                                                          l.discounts
                                                        )
                                                          .map((e) =>
                                                            parseInt(e)
                                                          )
                                                          .sort(
                                                            (e, a) => e - a
                                                          ),
                                                        t = a[0];
                                                      for (let s of a)
                                                        if (e >= s) t = s;
                                                        else break;
                                                      r =
                                                        100 *
                                                        (l.discounts[t] || 0);
                                                    }
                                                  }
                                                  if (r > 0.5)
                                                    return (0, s.jsxs)("span", {
                                                      className:
                                                        "jsx-7790a4e152f882db text-sm font-medium text-green-300",
                                                      children: [
                                                        Math.round(r),
                                                        "% off",
                                                      ],
                                                    });
                                                }
                                                return null;
                                              })(),
                                            ],
                                          }),
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              (0, s.jsx)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db text-lg font-semibold text-white/80",
                                                children: "Total:",
                                              }),
                                              (0, s.jsxs)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db text-lg font-medium text-green-200",
                                                children: [
                                                  "$",
                                                  ey(
                                                    parseFloat(
                                                      $.replace("$", "")
                                                    )
                                                  ).finalPrice.toFixed(2),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      })
                                    : (0, s.jsxs)(s.Fragment, {
                                        children: [
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              (0, s.jsx)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db text-lg font-semibold text-white/80",
                                                children: "Total:",
                                              }),
                                              (0, s.jsx)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db text-lg font-medium text-green-200",
                                                children: $,
                                              }),
                                            ],
                                          }),
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              (0, s.jsx)("span", {
                                                style: {
                                                  background:
                                                    "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(147, 51, 234, 0.05) 100%)",
                                                  border:
                                                    "1px solid rgba(147, 51, 234, 0.4)",
                                                  backdropFilter: "blur(12px)",
                                                },
                                                className:
                                                  "jsx-7790a4e152f882db px-2 py-1 text-xs font-medium rounded-lg border text-purple-200 relative",
                                                children: R,
                                              }),
                                              (() => {
                                                let e = eN(k, C, P),
                                                  a =
                                                    "Custom" === I
                                                      ? Number.parseInt(q) || 0
                                                      : Number.parseInt(I);
                                                if (e > 0 && a > 0) {
                                                  let r = 0;
                                                  if (
                                                    t &&
                                                    t.quantityDiscounts &&
                                                    a > 50
                                                  ) {
                                                    let s = 50;
                                                    for (let e of t.quantityDiscounts)
                                                      if (a >= e.quantity)
                                                        s = e.quantity;
                                                      else break;
                                                    let l =
                                                      t.quantityDiscounts.find(
                                                        (e) => e.quantity === s
                                                      );
                                                    if (l) {
                                                      let a = Object.keys(
                                                          l.discounts
                                                        )
                                                          .map((e) =>
                                                            parseInt(e)
                                                          )
                                                          .sort(
                                                            (e, a) => e - a
                                                          ),
                                                        t = a[0];
                                                      for (let s of a)
                                                        if (e >= s) t = s;
                                                        else break;
                                                      r =
                                                        100 *
                                                        (l.discounts[t] || 0);
                                                    }
                                                  }
                                                  if (r > 0.5)
                                                    return (0, s.jsxs)("span", {
                                                      className:
                                                        "jsx-7790a4e152f882db text-sm font-medium text-green-300",
                                                      children: [
                                                        Math.round(r),
                                                        "% off",
                                                      ],
                                                    });
                                                }
                                                return null;
                                              })(),
                                            ],
                                          }),
                                        ],
                                      }),
                                }),
                                $ &&
                                  (0, s.jsx)("div", {
                                    style: {
                                      background:
                                        "linear-gradient(135deg, rgba(255, 215, 0, 0.3) 0%, rgba(255, 215, 0, 0.15) 50%, rgba(255, 215, 0, 0.05) 100%)",
                                      border:
                                        "1px solid rgba(255, 215, 0, 0.4)",
                                      backdropFilter: "blur(12px)",
                                    },
                                    className:
                                      "jsx-7790a4e152f882db mt-2 mb-2 px-3 py-1.5 rounded-lg text-xs font-medium text-left",
                                    children: (0, s.jsxs)("span", {
                                      className:
                                        "jsx-7790a4e152f882db flex items-center justify-start gap-1.5 text-yellow-200",
                                      children: [
                                        (0, s.jsx)("i", {
                                          className:
                                            "jsx-7790a4e152f882db fas fa-coins text-yellow-300",
                                        }),
                                        "You'll earn $",
                                        (() => {
                                          let e = parseFloat(
                                            $.replace("$", "")
                                          );
                                          return (
                                            (ej() ? ey(e).finalPrice : e) * eh()
                                          ).toFixed(2);
                                        })(),
                                        " in store credit on this order!",
                                      ],
                                    }),
                                  }),
                                (0, s.jsx)("div", {
                                  className: "jsx-7790a4e152f882db h-4 mb-2",
                                  children:
                                    n &&
                                    (0, s.jsx)("div", {
                                      className:
                                        "jsx-7790a4e152f882db text-xs text-red-300 font-medium transition-opacity duration-300",
                                      children: "*Rush Order Fee Applied",
                                    }),
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className: "jsx-7790a4e152f882db mb-4 lg:mb-6",
                    children: (0, s.jsx)("div", {
                      className:
                        "jsx-7790a4e152f882db container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className:
                          "jsx-7790a4e152f882db grid grid-cols-1 lg:grid-cols-2 gap-6",
                        children: [
                          (0, s.jsxs)("div", {
                            className: "jsx-7790a4e152f882db",
                            children: [
                              (0, s.jsx)("input", {
                                id: "file-input",
                                type: "file",
                                accept:
                                  ".ai,.svg,.eps,.png,.jpg,.jpeg,.psd,.zip",
                                onChange: (e) => {
                                  var a;
                                  let t =
                                    null == (a = e.target.files)
                                      ? void 0
                                      : a[0];
                                  if (t) {
                                    let e = eD(t);
                                    if (!e.valid)
                                      return void ei(e.error || "Invalid file");
                                    eI(t);
                                  }
                                },
                                "aria-label": "Upload artwork file",
                                className: "jsx-7790a4e152f882db hidden",
                              }),
                              ee
                                ? (0, s.jsx)("div", {
                                    className:
                                      "jsx-7790a4e152f882db border border-green-400/50 rounded-xl p-4 bg-green-500/10 backdrop-blur-md",
                                    children: (0, s.jsxs)("div", {
                                      className:
                                        "jsx-7790a4e152f882db flex flex-col md:flex-row gap-4 items-start",
                                      children: [
                                        (0, s.jsx)("div", {
                                          className:
                                            "jsx-7790a4e152f882db w-full h-48 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-xl overflow-hidden border border-green-400/30 bg-white/5 backdrop-blur-md p-3 flex items-center justify-center flex-shrink-0",
                                          children: (0, s.jsx)(x.Ay, {
                                            src: ee.secure_url,
                                            filename: ee.original_filename,
                                            alt: ee.original_filename,
                                            className:
                                              "w-full h-full object-contain",
                                            size: "preview",
                                            showFileType: !1,
                                          }),
                                        }),
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db flex-1 min-w-0 w-full",
                                          children: [
                                            (0, s.jsxs)("div", {
                                              className:
                                                "jsx-7790a4e152f882db flex items-center justify-between mb-3",
                                              children: [
                                                (0, s.jsxs)("div", {
                                                  className:
                                                    "jsx-7790a4e152f882db flex items-center gap-3 min-w-0 flex-1",
                                                  children: [
                                                    (0, s.jsx)("div", {
                                                      className:
                                                        "jsx-7790a4e152f882db text-green-400 text-xl",
                                                      children: "\uD83D\uDCCE",
                                                    }),
                                                    (0, s.jsx)("div", {
                                                      className:
                                                        "jsx-7790a4e152f882db min-w-0 flex-1",
                                                      children: (0, s.jsx)(
                                                        "p",
                                                        {
                                                          className:
                                                            "jsx-7790a4e152f882db text-green-200 font-medium break-words text-lg",
                                                          children:
                                                            ee.original_filename,
                                                        }
                                                      ),
                                                    }),
                                                  ],
                                                }),
                                                (0, s.jsxs)("div", {
                                                  className:
                                                    "jsx-7790a4e152f882db flex items-center gap-2 flex-shrink-0",
                                                  children: [
                                                    (0, s.jsx)("button", {
                                                      onClick: () => {
                                                        var e;
                                                        return null ==
                                                          (e =
                                                            document.getElementById(
                                                              "file-input"
                                                            ))
                                                          ? void 0
                                                          : e.click();
                                                      },
                                                      title: "Replace file",
                                                      className:
                                                        "jsx-7790a4e152f882db text-blue-300 hover:text-blue-200 p-2 hover:bg-blue-500/20 rounded-lg transition-colors cursor-pointer",
                                                      children: "\uD83D\uDD04",
                                                    }),
                                                    (0, s.jsx)("button", {
                                                      onClick: () => {
                                                        ea(null), ei(null);
                                                      },
                                                      title: "Remove file",
                                                      className:
                                                        "jsx-7790a4e152f882db text-red-300 hover:text-red-200 p-2 hover:bg-red-500/20 rounded-lg transition-colors cursor-pointer",
                                                      children: "\uD83D\uDDD1️",
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, s.jsxs)("div", {
                                              className:
                                                "jsx-7790a4e152f882db space-y-2 mb-3",
                                              children: [
                                                (0, s.jsxs)("div", {
                                                  className:
                                                    "jsx-7790a4e152f882db flex flex-wrap items-center gap-3 text-green-300/80 text-sm",
                                                  children: [
                                                    (0, s.jsxs)("span", {
                                                      className:
                                                        "jsx-7790a4e152f882db flex items-center gap-1",
                                                      children: [
                                                        (0, s.jsx)("span", {
                                                          className:
                                                            "jsx-7790a4e152f882db text-green-400",
                                                          children:
                                                            "\uD83D\uDCCF",
                                                        }),
                                                        (
                                                          ee.bytes /
                                                          1024 /
                                                          1024
                                                        ).toFixed(2),
                                                        " MB",
                                                      ],
                                                    }),
                                                    (0, s.jsxs)("span", {
                                                      className:
                                                        "jsx-7790a4e152f882db flex items-center gap-1",
                                                      children: [
                                                        (0, s.jsx)("span", {
                                                          className:
                                                            "jsx-7790a4e152f882db text-green-400",
                                                          children:
                                                            "\uD83C\uDFA8",
                                                        }),
                                                        ee.format.toUpperCase(),
                                                      ],
                                                    }),
                                                    ee.width &&
                                                      ee.height &&
                                                      (0, s.jsxs)("span", {
                                                        className:
                                                          "jsx-7790a4e152f882db flex items-center gap-1",
                                                        children: [
                                                          (0, s.jsx)("span", {
                                                            className:
                                                              "jsx-7790a4e152f882db text-green-400",
                                                            children:
                                                              "\uD83D\uDCD0",
                                                          }),
                                                          ee.width,
                                                          "x",
                                                          ee.height,
                                                          "px",
                                                        ],
                                                      }),
                                                  ],
                                                }),
                                                eF(ee.format) &&
                                                  (0, s.jsxs)("div", {
                                                    className:
                                                      "jsx-7790a4e152f882db flex items-center gap-2",
                                                    children: [
                                                      (0, s.jsx)("img", {
                                                        src: eF(ee.format),
                                                        alt: "".concat(
                                                          ee.format.toUpperCase(),
                                                          " file"
                                                        ),
                                                        className:
                                                          "jsx-7790a4e152f882db w-6 h-6 object-contain opacity-80",
                                                      }),
                                                      (0, s.jsx)("span", {
                                                        className:
                                                          "jsx-7790a4e152f882db text-xs text-green-300/60",
                                                        children:
                                                          "Professional design file detected",
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            (0, s.jsxs)("div", {
                                              className:
                                                "jsx-7790a4e152f882db flex items-center gap-2 text-green-300 text-sm",
                                              children: [
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db text-green-400",
                                                  children: "✅",
                                                }),
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db",
                                                  children:
                                                    "File uploaded successfully!",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  })
                                : (0, s.jsx)("div", {
                                    onDrop: (e) => {
                                      var a;
                                      e.preventDefault();
                                      let t =
                                        null == (a = e.dataTransfer.files)
                                          ? void 0
                                          : a[0];
                                      if (t) {
                                        let e = eD(t);
                                        if (!e.valid)
                                          return void ei(
                                            e.error || "Invalid file"
                                          );
                                        eI(t);
                                      }
                                    },
                                    onDragOver: (e) => {
                                      e.preventDefault();
                                    },
                                    onClick: () => {
                                      var e;
                                      return null ==
                                        (e =
                                          document.getElementById("file-input"))
                                        ? void 0
                                        : e.click();
                                    },
                                    className:
                                      "jsx-7790a4e152f882db border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-purple-400 transition-colors cursor-pointer backdrop-blur-md relative",
                                    children: et
                                      ? (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db mb-4",
                                          children: [
                                            (0, s.jsx)("div", {
                                              className:
                                                "jsx-7790a4e152f882db text-4xl mb-3",
                                              children: "⏳",
                                            }),
                                            (0, s.jsx)("p", {
                                              className:
                                                "jsx-7790a4e152f882db text-white font-medium text-base mb-2",
                                              children: "Uploading...",
                                            }),
                                            er &&
                                              (0, s.jsx)("div", {
                                                className:
                                                  "jsx-7790a4e152f882db w-full bg-white/20 rounded-full h-2 mb-2",
                                                children: (0, s.jsx)("div", {
                                                  style: {
                                                    width: "".concat(
                                                      er.percentage,
                                                      "%"
                                                    ),
                                                  },
                                                  className:
                                                    "jsx-7790a4e152f882db bg-purple-400 h-2 rounded-full transition-all duration-300",
                                                }),
                                              }),
                                            er &&
                                              (0, s.jsxs)("p", {
                                                className:
                                                  "jsx-7790a4e152f882db text-white/80 text-sm",
                                                children: [
                                                  er.percentage,
                                                  "% complete",
                                                ],
                                              }),
                                          ],
                                        })
                                      : (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db mb-4",
                                          children: [
                                            (0, s.jsx)("div", {
                                              className:
                                                "jsx-7790a4e152f882db mb-3 flex justify-center -ml-4",
                                              children: (0, s.jsx)("img", {
                                                src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1751341811/StickerShuttleFileIcon4_gkhsu5.png",
                                                alt: "Upload file",
                                                className:
                                                  "jsx-7790a4e152f882db w-20 h-20 object-contain",
                                              }),
                                            }),
                                            (0, s.jsx)("p", {
                                              className:
                                                "jsx-7790a4e152f882db text-white font-medium text-base mb-2 hidden md:block",
                                              children:
                                                "Drag or click to upload your file",
                                            }),
                                            (0, s.jsx)("p", {
                                              className:
                                                "jsx-7790a4e152f882db text-white font-medium text-base mb-2 md:hidden",
                                              children: "Tap to add file",
                                            }),
                                            (0, s.jsxs)("p", {
                                              className:
                                                "jsx-7790a4e152f882db text-white/80 text-sm",
                                              children: [
                                                "All formats supported. Max file size: 25MB ",
                                                (0, s.jsx)("span", {
                                                  className:
                                                    "jsx-7790a4e152f882db hidden sm:inline",
                                                  children: "|",
                                                }),
                                                " 1 file per order",
                                              ],
                                            }),
                                          ],
                                        }),
                                  }),
                              en &&
                                (0, s.jsx)("div", {
                                  className:
                                    "jsx-7790a4e152f882db mt-3 p-3 bg-red-500/20 border border-red-400/50 rounded-lg",
                                  children: (0, s.jsxs)("p", {
                                    className:
                                      "jsx-7790a4e152f882db text-red-200 text-sm flex items-center gap-2",
                                    children: [
                                      (0, s.jsx)("span", {
                                        className: "jsx-7790a4e152f882db",
                                        children: "⚠️",
                                      }),
                                      en,
                                    ],
                                  }),
                                }),
                              !ee &&
                                (0, s.jsxs)("div", {
                                  style: {
                                    background:
                                      "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(147, 51, 234, 0.05) 100%)",
                                    border: "1px solid rgba(147, 51, 234, 0.4)",
                                    backdropFilter: "blur(12px)",
                                  },
                                  className:
                                    "jsx-7790a4e152f882db mt-4 flex items-center justify-start gap-3 p-3 rounded-lg text-sm font-medium",
                                  children: [
                                    (0, s.jsx)("button", {
                                      onClick: () => M(!L),
                                      disabled: !!ee,
                                      title: L
                                        ? "Disable upload later"
                                        : "Enable upload later",
                                      className:
                                        "jsx-7790a4e152f882db " +
                                        "w-12 h-6 rounded-full transition-colors "
                                          .concat(
                                            L ? "bg-purple-500" : "bg-white/20",
                                            " "
                                          )
                                          .concat(
                                            ee
                                              ? "opacity-50 cursor-not-allowed"
                                              : ""
                                          ),
                                      children: (0, s.jsx)("div", {
                                        className:
                                          "jsx-7790a4e152f882db " +
                                          "w-4 h-4 bg-white rounded-full transition-transform ".concat(
                                            L
                                              ? "translate-x-7"
                                              : "translate-x-1"
                                          ),
                                      }),
                                    }),
                                    (0, s.jsx)("label", {
                                      className:
                                        "jsx-7790a4e152f882db " +
                                        "text-sm font-medium ".concat(
                                          ee
                                            ? "text-white/50"
                                            : "text-purple-200"
                                        ),
                                      children: "Upload Artwork Later",
                                    }),
                                  ],
                                }),
                              L &&
                                !ee &&
                                (0, s.jsxs)("div", {
                                  className:
                                    "jsx-7790a4e152f882db mt-2 text-white/80 text-sm italic flex items-center",
                                  children: [
                                    (0, s.jsx)("span", {
                                      role: "img",
                                      "aria-label": "caution",
                                      className: "jsx-7790a4e152f882db mr-1",
                                      children: "⚠️",
                                    }),
                                    "Note: Please try to have your artwork submitted within 48hrs of placing an order.",
                                  ],
                                }),
                            ],
                          }),
                          (0, s.jsxs)("div", {
                            className: "jsx-7790a4e152f882db space-y-4",
                            children: [
                              (0, s.jsxs)("div", {
                                className: "jsx-7790a4e152f882db",
                                children: [
                                  (0, s.jsxs)("div", {
                                    style: {
                                      background: E
                                        ? "linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(34, 197, 94, 0.15) 50%, rgba(34, 197, 94, 0.05) 100%)"
                                        : "linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(239, 68, 68, 0.15) 50%, rgba(239, 68, 68, 0.05) 100%)",
                                      border: E
                                        ? "1px solid rgba(34, 197, 94, 0.4)"
                                        : "1px solid rgba(239, 68, 68, 0.4)",
                                      backdropFilter: "blur(12px)",
                                    },
                                    className:
                                      "jsx-7790a4e152f882db flex items-center justify-start gap-3 p-3 rounded-lg text-sm font-medium",
                                    children: [
                                      (0, s.jsx)("button", {
                                        onClick: () => A(!E),
                                        title: E
                                          ? "Don't send proof"
                                          : "Send free proof",
                                        className:
                                          "jsx-7790a4e152f882db " +
                                          "w-12 h-6 rounded-full transition-colors ".concat(
                                            E ? "bg-green-500" : "bg-red-500"
                                          ),
                                        children: (0, s.jsx)("div", {
                                          className:
                                            "jsx-7790a4e152f882db " +
                                            "w-4 h-4 bg-white rounded-full transition-transform ".concat(
                                              E
                                                ? "translate-x-7"
                                                : "translate-x-1"
                                            ),
                                        }),
                                      }),
                                      (0, s.jsx)("label", {
                                        className:
                                          "jsx-7790a4e152f882db " +
                                          "text-sm font-medium ".concat(
                                            E
                                              ? "text-green-200"
                                              : "text-red-200"
                                          ),
                                        children: E
                                          ? "✅ Send FREE Proof"
                                          : "❌ Don't Send Proof",
                                      }),
                                    ],
                                  }),
                                  !E &&
                                    (0, s.jsx)("div", {
                                      className:
                                        "jsx-7790a4e152f882db mt-4 text-sm text-red-200/80",
                                      children: (0, s.jsx)("p", {
                                        className: "jsx-7790a4e152f882db",
                                        children:
                                          "Your order will proceed directly to production without proof approval. This speeds up delivery time.",
                                      }),
                                    }),
                                ],
                              }),
                              (0, s.jsxs)("div", {
                                className: "jsx-7790a4e152f882db",
                                children: [
                                  (0, s.jsxs)("div", {
                                    style: {
                                      background: n
                                        ? "linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(239, 68, 68, 0.15) 50%, rgba(239, 68, 68, 0.05) 100%)"
                                        : "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(59, 130, 246, 0.15) 50%, rgba(59, 130, 246, 0.05) 100%)",
                                      border: n
                                        ? "1px solid rgba(239, 68, 68, 0.4)"
                                        : "1px solid rgba(59, 130, 246, 0.4)",
                                      backdropFilter: "blur(12px)",
                                    },
                                    className:
                                      "jsx-7790a4e152f882db flex items-center justify-start gap-3 p-3 rounded-lg text-sm font-medium relative",
                                    children: [
                                      (0, s.jsx)("button", {
                                        onClick: () => b(!n),
                                        title: n
                                          ? "Disable rush order for all cart items"
                                          : "Enable rush order for all cart items",
                                        className:
                                          "jsx-7790a4e152f882db " +
                                          "w-12 h-6 rounded-full transition-colors ".concat(
                                            n ? "bg-red-500" : "bg-blue-500"
                                          ),
                                        children: (0, s.jsx)("div", {
                                          className:
                                            "jsx-7790a4e152f882db " +
                                            "w-4 h-4 bg-white rounded-full transition-transform ".concat(
                                              n
                                                ? "translate-x-7"
                                                : "translate-x-1"
                                            ),
                                        }),
                                      }),
                                      (0, s.jsxs)("div", {
                                        className:
                                          "jsx-7790a4e152f882db flex-1",
                                        children: [
                                          (0, s.jsx)("label", {
                                            className:
                                              "jsx-7790a4e152f882db " +
                                              "text-sm font-medium ".concat(
                                                n
                                                  ? "text-red-200"
                                                  : "text-blue-200"
                                              ),
                                            children: n
                                              ? "\uD83D\uDE80 Rush Order (+40%)"
                                              : "\uD83D\uDD52 Standard Production Time",
                                          }),
                                          n &&
                                            (0, s.jsx)("div", {
                                              className:
                                                "jsx-7790a4e152f882db text-xs text-orange-200 mt-1 font-medium",
                                              children:
                                                "\uD83D\uDED2 Applied to entire cart",
                                            }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  n &&
                                    (0, s.jsxs)("div", {
                                      className:
                                        "jsx-7790a4e152f882db mt-3 space-y-2",
                                      children: [
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db text-xs text-orange-300 font-medium flex items-center gap-2",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children: "⚡",
                                            }),
                                            (0, s.jsx)("span", {
                                              className: "jsx-7790a4e152f882db",
                                              children:
                                                "Rush order is now active for ALL items in your cart (+40% to each item)",
                                            }),
                                          ],
                                        }),
                                        (0, s.jsx)("div", {
                                          className:
                                            "jsx-7790a4e152f882db text-xs text-white/70 leading-relaxed",
                                          children:
                                            "*Rush Orders are prioritized in our production queue and completed within 24 hours. Orders under 3,000 stickers are usually completed on time. If you have a tight deadline or specific concerns, feel free to contact us.",
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              !ej() &&
                                (0, s.jsxs)("div", {
                                  className: "jsx-7790a4e152f882db",
                                  children: [
                                    (0, s.jsxs)("div", {
                                      style: {
                                        background:
                                          "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(147, 51, 234, 0.05) 100%)",
                                        border:
                                          "1px solid rgba(147, 51, 234, 0.4)",
                                        backdropFilter: "blur(12px)",
                                      },
                                      className:
                                        "jsx-7790a4e152f882db flex items-center justify-start gap-3 p-3 rounded-lg text-sm font-medium",
                                      children: [
                                        (0, s.jsx)("button", {
                                          onClick: () => B(!W),
                                          title: W
                                            ? "Disable Instagram posting"
                                            : "Enable Instagram posting",
                                          className:
                                            "jsx-7790a4e152f882db " +
                                            "w-12 h-6 rounded-full transition-colors ".concat(
                                              W
                                                ? "bg-purple-500"
                                                : "bg-white/20"
                                            ),
                                          children: (0, s.jsx)("div", {
                                            className:
                                              "jsx-7790a4e152f882db " +
                                              "w-4 h-4 bg-white rounded-full transition-transform ".concat(
                                                W
                                                  ? "translate-x-7"
                                                  : "translate-x-1"
                                              ),
                                          }),
                                        }),
                                        (0, s.jsx)(o.A, {
                                          className: "h-5 w-5 text-purple-400",
                                        }),
                                        (0, s.jsx)("label", {
                                          className:
                                            "jsx-7790a4e152f882db text-sm font-medium text-purple-200",
                                          children:
                                            "Post this order to Instagram",
                                        }),
                                        (0, s.jsxs)("div", {
                                          className:
                                            "jsx-7790a4e152f882db relative info-tooltip-container",
                                          children: [
                                            (0, s.jsx)("span", {
                                              onClick: () => eu(!ep),
                                              className:
                                                "jsx-7790a4e152f882db text-purple-300 cursor-pointer text-sm font-medium select-none hover:text-purple-200 transition-colors",
                                              children: "ⓘ",
                                            }),
                                            ep &&
                                              (0, s.jsx)("div", {
                                                className:
                                                  "jsx-7790a4e152f882db absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 z-50 w-72 sm:w-64",
                                                children: (0, s.jsxs)("div", {
                                                  style: {
                                                    background:
                                                      "rgba(30, 41, 59, 0.95)",
                                                    border:
                                                      "1px solid rgba(255, 255, 255, 0.2)",
                                                    boxShadow:
                                                      "rgba(0, 0, 0, 0.3) 0px 8px 32px, rgba(255, 255, 255, 0.1) 0px 1px 0px inset",
                                                    backdropFilter:
                                                      "blur(12px)",
                                                  },
                                                  className:
                                                    "jsx-7790a4e152f882db text-white text-xs rounded-lg px-3 py-2 whitespace-normal",
                                                  children: [
                                                    "We may still post your order on Instagram even if not selected, put in the notes below if you explicitly don't want us to post your order.",
                                                    (0, s.jsx)("div", {
                                                      className:
                                                        "jsx-7790a4e152f882db absolute top-full right-4 sm:left-1/2 sm:-translate-x-1/2 border-4 border-transparent border-t-slate-700",
                                                    }),
                                                  ],
                                                }),
                                              }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    W &&
                                      (0, s.jsxs)("div", {
                                        className:
                                          "jsx-7790a4e152f882db mt-3 space-y-2",
                                        children: [
                                          (0, s.jsxs)("div", {
                                            className:
                                              "jsx-7790a4e152f882db flex items-center gap-2",
                                            children: [
                                              (0, s.jsx)("span", {
                                                className:
                                                  "jsx-7790a4e152f882db text-white text-xl",
                                                children: "@",
                                              }),
                                              (0, s.jsx)("div", {
                                                style: {
                                                  background:
                                                    "rgba(255, 255, 255, 0.05)",
                                                  border:
                                                    "1px solid rgba(255, 255, 255, 0.1)",
                                                  boxShadow:
                                                    "rgba(0, 0, 0, 0.3) 0px 8px 32px, rgba(255, 255, 255, 0.1) 0px 1px 0px inset",
                                                },
                                                className:
                                                  "jsx-7790a4e152f882db flex-grow p-3 rounded-lg backdrop-blur-md",
                                                children: (0, s.jsx)("input", {
                                                  type: "text",
                                                  placeholder:
                                                    "Enter your Instagram handle",
                                                  value: U,
                                                  onChange: (e) =>
                                                    T(e.target.value),
                                                  className:
                                                    "jsx-7790a4e152f882db w-full bg-transparent text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all border-0",
                                                }),
                                              }),
                                            ],
                                          }),
                                          (0, s.jsx)("div", {
                                            className:
                                              "jsx-7790a4e152f882db text-xs text-white/70 italic",
                                            children:
                                              "You are opting in to let Stickerverse post and tag you in the making of your stickers on their Instagram.",
                                          }),
                                          (0, s.jsx)("div", {
                                            className:
                                              "jsx-7790a4e152f882db text-xs",
                                            children: (0, s.jsx)("a", {
                                              href: "https://www.instagram.com/stickershuttle/",
                                              target: "_blank",
                                              rel: "noopener noreferrer",
                                              className:
                                                "jsx-7790a4e152f882db text-purple-300 hover:text-purple-200 underline",
                                              children:
                                                "Follow @stickershuttle • 24.9k followers",
                                            }),
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                              (0, s.jsx)("div", {
                                className: "jsx-7790a4e152f882db",
                                children: (0, s.jsx)("div", {
                                  style: {
                                    background: "rgba(255, 255, 255, 0.05)",
                                    border:
                                      "1px solid rgba(255, 255, 255, 0.1)",
                                    boxShadow:
                                      "rgba(0, 0, 0, 0.3) 0px 8px 32px, rgba(255, 255, 255, 0.1) 0px 1px 0px inset",
                                  },
                                  className:
                                    "jsx-7790a4e152f882db p-3 rounded-xl backdrop-blur-md",
                                  children: (0, s.jsx)("textarea", {
                                    value: H,
                                    onChange: (e) => {
                                      G(e.target.value),
                                        setTimeout(() => {
                                          (e.target.style.height = "auto"),
                                            (e.target.style.height =
                                              Math.max(
                                                50,
                                                e.target.scrollHeight
                                              ) + "px");
                                        }, 0);
                                    },
                                    placeholder: K
                                      ? "Additional instructions here..."
                                      : "Enter any additional instructions here...",
                                    style: {
                                      WebkitAppearance: "none",
                                      MozAppearance: "none",
                                      height: H ? "auto" : "50px",
                                      minHeight: "50px",
                                      lineHeight: "1.4",
                                    },
                                    className:
                                      "jsx-7790a4e152f882db w-full min-h-[50px] rounded-xl border-0 p-3 resize-none bg-transparent text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all appearance-none overflow-hidden",
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                  (0, s.jsxs)("div", {
                    className: "jsx-7790a4e152f882db space-y-3",
                    children: [
                      $ && (ee || L)
                        ? (0, s.jsxs)("div", {
                            className:
                              "jsx-7790a4e152f882db flex flex-col sm:flex-row gap-3",
                            children: [
                              (0, s.jsx)("button", {
                                onClick: () => {
                                  r(eq()), g.push("/products?added=true");
                                },
                                style: {
                                  background:
                                    "linear-gradient(135deg, #ffd713, #ffed4e)",
                                  color: "#030140",
                                  fontWeight: "bold",
                                  border: "0.03125rem solid #e6c211",
                                  boxShadow:
                                    "2px 2px #cfaf13, 0 0 20px rgba(255, 215, 19, 0.3)",
                                },
                                className:
                                  "jsx-7790a4e152f882db w-full sm:w-4/5 py-4 px-6 rounded-xl text-lg font-semibold transition-all duration-300 relative overflow-hidden group hover:scale-[1.0025] cursor-pointer",
                                children: (0, s.jsxs)("span", {
                                  className:
                                    "jsx-7790a4e152f882db relative z-10 flex items-center justify-center gap-2",
                                  children: [
                                    (0, s.jsx)("svg", {
                                      fill: "none",
                                      viewBox: "0 0 24 24",
                                      stroke: "currentColor",
                                      className: "jsx-7790a4e152f882db w-5 h-5",
                                      children: (0, s.jsx)("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M12 4v16m8-8H4",
                                        className: "jsx-7790a4e152f882db",
                                      }),
                                    }),
                                    (0, s.jsx)("span", {
                                      className:
                                        "jsx-7790a4e152f882db hidden sm:inline",
                                      children: "Add & Keep Shopping",
                                    }),
                                    (0, s.jsx)("span", {
                                      className:
                                        "jsx-7790a4e152f882db sm:hidden",
                                      children: "Add & Keep Shopping",
                                    }),
                                  ],
                                }),
                              }),
                              (0, s.jsx)("button", {
                                onClick: () => {
                                  r(eq()), g.push("/cart");
                                },
                                style: {
                                  background:
                                    "linear-gradient(135deg, rgba(59, 130, 246, 0.4) 0%, rgba(59, 130, 246, 0.25) 50%, rgba(59, 130, 246, 0.1) 100%)",
                                  backdropFilter: "blur(25px) saturate(180%)",
                                  border: "1px solid rgba(59, 130, 246, 0.4)",
                                  boxShadow:
                                    "rgba(59, 130, 246, 0.3) 0px 8px 32px, rgba(255, 255, 255, 0.2) 0px 1px 0px inset",
                                  color: "white",
                                  fontWeight: "bold",
                                },
                                className:
                                  "jsx-7790a4e152f882db w-full sm:w-1/5 py-4 px-6 rounded-xl text-lg font-semibold transition-all duration-300 relative overflow-hidden group hover:scale-[1.025] cursor-pointer",
                                children: (0, s.jsxs)("span", {
                                  className:
                                    "jsx-7790a4e152f882db relative z-10 flex items-center justify-center gap-2",
                                  children: [
                                    (0, s.jsx)("svg", {
                                      fill: "none",
                                      viewBox: "0 0 24 24",
                                      stroke: "currentColor",
                                      className: "jsx-7790a4e152f882db w-5 h-5",
                                      children: (0, s.jsx)("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
                                        className: "jsx-7790a4e152f882db",
                                      }),
                                    }),
                                    (0, s.jsx)("span", {
                                      className: "jsx-7790a4e152f882db",
                                      children: "Checkout",
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          })
                        : (0, s.jsx)("button", {
                            disabled: !0,
                            style: {
                              background: "#666",
                              color: "white",
                              fontWeight: "bold",
                            },
                            className:
                              "jsx-7790a4e152f882db w-full py-4 px-6 rounded-xl text-lg font-semibold transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed",
                            children: (0, s.jsxs)("span", {
                              className:
                                "jsx-7790a4e152f882db relative z-10 flex items-center justify-center gap-2",
                              children: [
                                (0, s.jsx)("svg", {
                                  fill: "none",
                                  viewBox: "0 0 24 24",
                                  stroke: "currentColor",
                                  className: "jsx-7790a4e152f882db w-5 h-5",
                                  children: (0, s.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
                                    className: "jsx-7790a4e152f882db",
                                  }),
                                }),
                                $
                                  ? "Please Upload Artwork or Select Upload Later"
                                  : "Please Configure Your Order Above",
                              ],
                            }),
                          }),
                      (0, s.jsx)("div", {
                        className: "jsx-7790a4e152f882db text-center py-2",
                        children: (0, s.jsx)("p", {
                          className:
                            "jsx-7790a4e152f882db text-white/60 text-sm",
                          children:
                            $ && (ee || L)
                              ? "Items will be added to your cart for review before checkout"
                              : "Complete your configuration to proceed",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var g = t(68272),
        h = t(48230),
        j = t.n(h),
        y = t(77328),
        w = t.n(y);
      function v() {
        let [e, a] = (0, i.useState)(null),
          [t, r] = (0, i.useState)(null),
          [o, c] = (0, i.useState)(null),
          [x, m] = (0, i.useState)(!0),
          [f, p] = (0, i.useState)(!0);
        (0, i.useEffect)(() => {
          (async () => {
            try {
              p(!0),
                console.log("\uD83D\uDD04 Starting CSV pricing data load...");
              let e = await (0, d.nH)();
              a(e),
                r(null),
                console.log("✅ Successfully loaded real pricing data:", e);
            } catch (e) {
              console.error("❌ Failed to load real pricing data:", e),
                r(
                  e instanceof Error
                    ? e.message
                    : "Failed to load real pricing data from CSV files"
                ),
                a({
                  basePricing: [
                    { sqInches: 1, basePrice: 1.17 },
                    { sqInches: 2, basePrice: 1.2 },
                    { sqInches: 3, basePrice: 1.25 },
                    { sqInches: 4, basePrice: 1.3 },
                    { sqInches: 6, basePrice: 1.32 },
                    { sqInches: 9, basePrice: 1.35 },
                    { sqInches: 12, basePrice: 1.45 },
                    { sqInches: 16, basePrice: 1.62 },
                    { sqInches: 20, basePrice: 1.75 },
                    { sqInches: 25, basePrice: 1.91 },
                    { sqInches: 30, basePrice: 2.1 },
                    { sqInches: 36, basePrice: 2.25 },
                    { sqInches: 49, basePrice: 2.5 },
                  ],
                  quantityDiscounts: [
                    {
                      quantity: 50,
                      discounts: {
                        1: 0,
                        4: 0,
                        9: 0,
                        16: 0,
                        25: 0,
                        36: 0,
                        49: 0,
                      },
                    },
                    {
                      quantity: 100,
                      discounts: {
                        1: 0.35,
                        4: 0.35,
                        9: 0.35,
                        16: 0.25,
                        25: 0.25,
                        36: 0.2,
                        49: 0.2,
                      },
                    },
                    {
                      quantity: 200,
                      discounts: {
                        1: 0.53,
                        4: 0.53,
                        9: 0.53,
                        16: 0.4,
                        25: 0.4,
                        36: 0.35,
                        49: 0.35,
                      },
                    },
                    {
                      quantity: 300,
                      discounts: {
                        1: 0.61,
                        4: 0.61,
                        9: 0.61,
                        16: 0.5,
                        25: 0.5,
                        36: 0.45,
                        49: 0.45,
                      },
                    },
                    {
                      quantity: 500,
                      discounts: {
                        1: 0.68,
                        4: 0.68,
                        9: 0.68,
                        16: 0.58,
                        25: 0.58,
                        36: 0.53,
                        49: 0.53,
                      },
                    },
                    {
                      quantity: 750,
                      discounts: {
                        1: 0.76,
                        4: 0.76,
                        9: 0.76,
                        16: 0.65,
                        25: 0.65,
                        36: 0.6,
                        49: 0.6,
                      },
                    },
                    {
                      quantity: 1e3,
                      discounts: {
                        1: 0.81,
                        4: 0.81,
                        9: 0.81,
                        16: 0.7,
                        25: 0.7,
                        36: 0.65,
                        49: 0.65,
                      },
                    },
                    {
                      quantity: 2500,
                      discounts: {
                        1: 0.79,
                        4: 0.79,
                        9: 0.79,
                        16: 0.68,
                        25: 0.68,
                        36: 0.63,
                        49: 0.63,
                      },
                    },
                  ],
                }),
                console.log(
                  "\uD83D\uDD04 Using enhanced fallback pricing data"
                );
            } finally {
              p(!1);
            }
          })(),
            h();
        }, []);
        let h = async () => {
          try {
            {
              let e = (0, u.b)(),
                {
                  data: { session: a },
                } = await e.auth.getSession();
              c((null == a ? void 0 : a.user) || null);
            }
          } catch (e) {
            console.error("Error checking user:", e);
          } finally {
            m(!1);
          }
        };
        return (0, s.jsxs)(n.A, {
          title: "Vinyl Stickers - Waterproof & UV Resistant | Stickerverse",
          description:
            "Premium vinyl stickers perfect for laptops, water bottles, and outdoor use - waterproof, scratch-resistant, and dishwasher safe.",
          ogImage:
            "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749652894/StickerShuttle_Banner_PurpleCustomStickers_zxst8r.webp",
          children: [
            (0, s.jsxs)(w(), {
              children: [
                (0, s.jsx)("link", {
                  rel: "preload",
                  href: "/orbit/base-price.csv",
                  as: "fetch",
                  crossOrigin: "anonymous",
                  className: "jsx-f702487f1d95cae8",
                }),
                (0, s.jsx)("link", {
                  rel: "preload",
                  href: "/orbit/qty-sq.csv",
                  as: "fetch",
                  crossOrigin: "anonymous",
                  className: "jsx-f702487f1d95cae8",
                }),
              ],
            }),
            (0, s.jsx)(l(), {
              id: "f702487f1d95cae8",
              children:
                ".container-style.jsx-f702487f1d95cae8{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);-webkit-box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);-moz-box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);box-shadow:0 8px 32px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);-webkit-border-radius:16px;-moz-border-radius:16px;border-radius:16px}.rocket-shake.jsx-f702487f1d95cae8{-webkit-animation:rocketShake 2s ease-in-out infinite;-moz-animation:rocketShake 2s ease-in-out infinite;-o-animation:rocketShake 2s ease-in-out infinite;animation:rocketShake 2s ease-in-out infinite}@-webkit-keyframes rocketShake{0%,100%{-webkit-transform:translatex(0)translatey(0);transform:translatex(0)translatey(0)}25%{-webkit-transform:translatex(-1px)translatey(-1px);transform:translatex(-1px)translatey(-1px)}50%{-webkit-transform:translatex(1px)translatey(1px);transform:translatex(1px)translatey(1px)}75%{-webkit-transform:translatex(-1px)translatey(1px);transform:translatex(-1px)translatey(1px)}}@-moz-keyframes rocketShake{0%,100%{-moz-transform:translatex(0)translatey(0);transform:translatex(0)translatey(0)}25%{-moz-transform:translatex(-1px)translatey(-1px);transform:translatex(-1px)translatey(-1px)}50%{-moz-transform:translatex(1px)translatey(1px);transform:translatex(1px)translatey(1px)}75%{-moz-transform:translatex(-1px)translatey(1px);transform:translatex(-1px)translatey(1px)}}@-o-keyframes rocketShake{0%,100%{-o-transform:translatex(0)translatey(0);transform:translatex(0)translatey(0)}25%{-o-transform:translatex(-1px)translatey(-1px);transform:translatex(-1px)translatey(-1px)}50%{-o-transform:translatex(1px)translatey(1px);transform:translatex(1px)translatey(1px)}75%{-o-transform:translatex(-1px)translatey(1px);transform:translatex(-1px)translatey(1px)}}@keyframes rocketShake{0%,100%{-webkit-transform:translatex(0)translatey(0);-moz-transform:translatex(0)translatey(0);-o-transform:translatex(0)translatey(0);transform:translatex(0)translatey(0)}25%{-webkit-transform:translatex(-1px)translatey(-1px);-moz-transform:translatex(-1px)translatey(-1px);-o-transform:translatex(-1px)translatey(-1px);transform:translatex(-1px)translatey(-1px)}50%{-webkit-transform:translatex(1px)translatey(1px);-moz-transform:translatex(1px)translatey(1px);-o-transform:translatex(1px)translatey(1px);transform:translatex(1px)translatey(1px)}75%{-webkit-transform:translatex(-1px)translatey(1px);-moz-transform:translatex(-1px)translatey(1px);-o-transform:translatex(-1px)translatey(1px);transform:translatex(-1px)translatey(1px)}}@-webkit-keyframes stellar-drift{0%,100%{background-position:0%0%,20%20%,40%60%,60%40%,80%80%,10%30%}25%{background-position:20%30%,40%50%,60%80%,80%60%,10%10%,30%60%}50%{background-position:40%60%,60%80%,80%10%,10%20%,30%40%,50%90%}75%{background-position:60%90%,80%10%,10%40%,30%70%,50%50%,70%20%}}@-moz-keyframes stellar-drift{0%,100%{background-position:0%0%,20%20%,40%60%,60%40%,80%80%,10%30%}25%{background-position:20%30%,40%50%,60%80%,80%60%,10%10%,30%60%}50%{background-position:40%60%,60%80%,80%10%,10%20%,30%40%,50%90%}75%{background-position:60%90%,80%10%,10%40%,30%70%,50%50%,70%20%}}@-o-keyframes stellar-drift{0%,100%{background-position:0%0%,20%20%,40%60%,60%40%,80%80%,10%30%}25%{background-position:20%30%,40%50%,60%80%,80%60%,10%10%,30%60%}50%{background-position:40%60%,60%80%,80%10%,10%20%,30%40%,50%90%}75%{background-position:60%90%,80%10%,10%40%,30%70%,50%50%,70%20%}}@keyframes stellar-drift{0%,100%{background-position:0%0%,20%20%,40%60%,60%40%,80%80%,10%30%}25%{background-position:20%30%,40%50%,60%80%,80%60%,10%10%,30%60%}50%{background-position:40%60%,60%80%,80%10%,10%20%,30%40%,50%90%}75%{background-position:60%90%,80%10%,10%40%,30%70%,50%50%,70%20%}}",
            }),
            (0, s.jsx)("section", {
              className: "jsx-f702487f1d95cae8 pt-[20px] pb-2 md:pb-4",
              children: (0, s.jsx)("div", {
                className:
                  "jsx-f702487f1d95cae8 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4",
                children: (0, s.jsxs)("div", {
                  style: {
                    backgroundImage:
                      "url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749652894/StickerShuttle_Banner_PurpleCustomStickers_zxst8r.webp)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  },
                  className:
                    "jsx-f702487f1d95cae8 bg-white bg-opacity-5 backdrop-blur-sm rounded-2xl pt-12 pb-4 px-8 md:px-12 md:p-12 relative overflow-hidden",
                  children: [
                    (0, s.jsx)(j(), {
                      href: "/products",
                      className:
                        "absolute top-4 left-4 z-20 flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:scale-110",
                      style: {
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow:
                          "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(12px)",
                      },
                      children: (0, s.jsx)("svg", {
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        className: "jsx-f702487f1d95cae8 w-5 h-5 text-white",
                        children: (0, s.jsx)("path", {
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          strokeWidth: 2,
                          d: "M15 19l-7-7 7-7",
                          className: "jsx-f702487f1d95cae8",
                        }),
                      }),
                    }),
                    (0, s.jsx)("div", {
                      style: {
                        background:
                          "linear-gradient(135deg, #0a0a2e 0%, #1a1a4a 25%, #2d1b6b 50%, #4c1d95 75%, #7c3aed 100%)",
                        backgroundImage:
                          "\n                  radial-gradient(ellipse at 25% 30%, rgba(139, 92, 246, 0.5) 0%, transparent 60%),\n                  radial-gradient(ellipse at 75% 70%, rgba(124, 58, 237, 0.4) 0%, transparent 50%),\n                  radial-gradient(ellipse at 50% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 40%),\n                  radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15) 1px, transparent 1px),\n                  radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.12) 1px, transparent 1px),\n                  radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.18) 1px, transparent 1px)\n                ",
                        backgroundSize:
                          "200% 200%, 200% 200%, 200% 200%, 100px 100px, 150px 150px, 80px 80px",
                        animation: "stellar-drift 8s ease-in-out infinite",
                        backgroundPosition:
                          "0% 0%, 20% 20%, 40% 60%, 60% 40%, 80% 80%, 10% 30%",
                      },
                      className:
                        "jsx-f702487f1d95cae8 absolute inset-0 md:hidden rounded-2xl",
                    }),
                    (0, s.jsxs)("div", {
                      className:
                        "jsx-f702487f1d95cae8 text-left md:text-left text-center relative z-10 md:pl-8",
                      children: [
                        (0, s.jsxs)("div", {
                          className:
                            "jsx-f702487f1d95cae8 hidden md:flex items-center gap-2 mb-4",
                          children: [
                            (0, s.jsx)("div", {
                              className: "jsx-f702487f1d95cae8 flex gap-1",
                              children: Array.from({ length: 5 }).map((e, a) =>
                                (0, s.jsx)(
                                  "div",
                                  {
                                    style: {
                                      clipPath:
                                        "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                                      backgroundColor: "#fbbf24",
                                      boxShadow:
                                        "0 0 8px rgba(251, 191, 36, 0.6), 0 0 16px rgba(251, 191, 36, 0.3)",
                                    },
                                    className: "jsx-f702487f1d95cae8 w-4 h-4",
                                  },
                                  a
                                )
                              ),
                            }),
                            (0, s.jsxs)("div", {
                              className:
                                "jsx-f702487f1d95cae8 flex items-center gap-1",
                              children: [
                                (0, s.jsx)("img", {
                                  src: "https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg",
                                  alt: "Google",
                                  className:
                                    "jsx-f702487f1d95cae8 h-4 w-4 opacity-80",
                                }),
                                (0, s.jsx)("div", {
                                  style: {
                                    clipPath:
                                      "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                                    backgroundColor: "#00b67a",
                                  },
                                  className:
                                    "jsx-f702487f1d95cae8 w-4 h-4 opacity-80",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className:
                            "jsx-f702487f1d95cae8 hidden md:block mb-4",
                          children: [
                            (0, s.jsx)("h1", {
                              style: {
                                fontFamily:
                                  "Rubik, Inter, system-ui, -apple-system, sans-serif",
                                fontWeight: 700,
                              },
                              className:
                                "jsx-f702487f1d95cae8 text-3xl sm:text-4xl md:text-5xl leading-none mb-2",
                              children: "Vinyl Stickers",
                            }),
                            (0, s.jsx)("p", {
                              className:
                                "jsx-f702487f1d95cae8 text-gray-300 text-base",
                              children:
                                "Perfect for any application. The perfect sticker.",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className:
                            "jsx-f702487f1d95cae8 md:hidden flex items-center justify-center gap-2 mb-4",
                          children: [
                            (0, s.jsx)("div", {
                              className: "jsx-f702487f1d95cae8 flex gap-1",
                              children: Array.from({ length: 5 }).map((e, a) =>
                                (0, s.jsx)(
                                  "div",
                                  {
                                    style: {
                                      clipPath:
                                        "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                                      backgroundColor: "#fbbf24",
                                      boxShadow:
                                        "0 0 8px rgba(251, 191, 36, 0.6), 0 0 16px rgba(251, 191, 36, 0.3)",
                                    },
                                    className: "jsx-f702487f1d95cae8 w-4 h-4",
                                  },
                                  a
                                )
                              ),
                            }),
                            (0, s.jsxs)("div", {
                              className:
                                "jsx-f702487f1d95cae8 flex items-center gap-1",
                              children: [
                                (0, s.jsx)("img", {
                                  src: "https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg",
                                  alt: "Google",
                                  className:
                                    "jsx-f702487f1d95cae8 h-4 w-4 opacity-80",
                                }),
                                (0, s.jsx)("div", {
                                  style: {
                                    clipPath:
                                      "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                                    backgroundColor: "#00b67a",
                                  },
                                  className:
                                    "jsx-f702487f1d95cae8 w-4 h-4 opacity-80",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className:
                            "jsx-f702487f1d95cae8 md:hidden mb-4 text-center",
                          children: [
                            (0, s.jsx)("h1", {
                              style: {
                                fontFamily:
                                  "Rubik, Inter, system-ui, -apple-system, sans-serif",
                                fontWeight: 700,
                              },
                              className:
                                "jsx-f702487f1d95cae8 text-4xl leading-none whitespace-nowrap mb-2",
                              children: "Vinyl Stickers",
                            }),
                            (0, s.jsx)("p", {
                              className:
                                "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                              children:
                                "Perfect for any application. The perfect sticker.",
                            }),
                          ],
                        }),
                       
            (0, s.jsx)("section", {
              className: "jsx-f702487f1d95cae8 py-4",
              children: (0, s.jsxs)("div", {
                className:
                  "jsx-f702487f1d95cae8 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4",
                children: [
                  t &&
                    (0, s.jsxs)("div", {
                      className:
                        "jsx-f702487f1d95cae8 mb-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg text-yellow-200 text-sm",
                      children: ["⚠️ ", t, " - Using fallback pricing data"],
                    }),
                  f
                    ? (0, s.jsxs)("div", {
                        className:
                          "jsx-f702487f1d95cae8 flex flex-col items-center justify-center py-20",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mb-4",
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                            children: "Loading pricing data...",
                          }),
                        ],
                      })
                    : e
                    ? (0, s.jsx)(b, {
                        initialBasePricing: [
                          { sqInches: 4, price: 0.5 },
                          { sqInches: 9, price: 0.75 },
                          { sqInches: 16, price: 1 },
                          { sqInches: 25, price: 1.25 },
                        ],
                        realPricingData: e,
                      })
                    : (0, s.jsx)("div", {
                        className:
                          "jsx-f702487f1d95cae8 flex flex-col items-center justify-center py-20",
                        children: (0, s.jsxs)("div", {
                          className:
                            "jsx-f702487f1d95cae8 text-red-400 text-center",
                          children: [
                            (0, s.jsx)("p", {
                              className: "jsx-f702487f1d95cae8 text-lg mb-2",
                              children: "⚠️ Unable to load pricing data",
                            }),
                            (0, s.jsx)("p", {
                              className:
                                "jsx-f702487f1d95cae8 text-sm text-gray-300",
                              children: "Please refresh the page to try again",
                            }),
                          ],
                        }),
                      }),
                ],
              }),
            }),
            (0, s.jsx)("section", {
              className: "jsx-f702487f1d95cae8 pt-4 pb-8",
              children: (0, s.jsx)("div", {
                className:
                  "jsx-f702487f1d95cae8 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4",
                children: (0, s.jsxs)("div", {
                  className:
                    "jsx-f702487f1d95cae8 grid grid-cols-1 md:grid-cols-3 gap-4",
                  children: [
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 flex items-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-10 h-10 mr-4 flex items-center justify-center",
                            children: (0, s.jsx)("svg", {
                              fill: "currentColor",
                              viewBox: "0 0 20 20",
                              className:
                                "jsx-f702487f1d95cae8 w-8 h-8 text-green-400",
                              children: (0, s.jsx)("path", {
                                fillRule: "evenodd",
                                d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
                                clipRule: "evenodd",
                                className: "jsx-f702487f1d95cae8",
                              }),
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className: "jsx-f702487f1d95cae8 font-semibold",
                            children: (0, s.jsx)("span", {
                              className: "jsx-f702487f1d95cae8 text-white",
                              children: "Free Online Proof",
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 flex items-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-10 h-10 mr-4 flex items-center justify-center",
                            children: (0, s.jsx)("svg", {
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              className:
                                "jsx-f702487f1d95cae8 w-8 h-8 text-orange-400",
                              children: (0, s.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                                className: "jsx-f702487f1d95cae8",
                              }),
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className: "jsx-f702487f1d95cae8 font-semibold",
                            children: (0, s.jsx)("span", {
                              className: "jsx-f702487f1d95cae8 text-white",
                              children: "Printed in 24-48 hours",
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 flex items-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-10 h-10 mr-4 flex items-center justify-center",
                            children: (0, s.jsx)("svg", {
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              className:
                                "jsx-f702487f1d95cae8 w-8 h-8 text-blue-400",
                              children: (0, s.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
                                className: "jsx-f702487f1d95cae8",
                              }),
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className: "jsx-f702487f1d95cae8 font-semibold",
                            children: (0, s.jsx)("span", {
                              className: "jsx-f702487f1d95cae8 text-white",
                              children: "Free Shipping, always.",
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            }),
            (0, s.jsx)("section", {
              className: "jsx-f702487f1d95cae8 pb-8",
              children: (0, s.jsx)("div", {
                className:
                  "jsx-f702487f1d95cae8 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4",
                children: (0, s.jsxs)("div", {
                  className:
                    "jsx-f702487f1d95cae8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6",
                  children: [
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 text-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden",
                            children: (0, s.jsx)("img", {
                              src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628948/StickerShuttle_Helmet_atrvi7.webp",
                              alt: "Helmet with custom stickers",
                              className:
                                "jsx-f702487f1d95cae8 w-full h-full object-contain",
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className:
                              "jsx-f702487f1d95cae8 font-semibold text-white mb-2 text-lg",
                            children: 'Small (2")',
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                            children:
                              "Best for phone cases, helmets, or tight spots.",
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 text-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden",
                            children: (0, s.jsx)("img", {
                              src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628951/StickerShuttle_Bottle_m6rxb5.webp",
                              alt: "Water bottle with custom stickers",
                              className:
                                "jsx-f702487f1d95cae8 w-full h-full object-contain",
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className:
                              "jsx-f702487f1d95cae8 font-semibold text-white mb-2 text-lg",
                            children: 'Medium (3")',
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                            children:
                              "Great for water bottles, laptops, or notebooks.",
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 text-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden",
                            children: (0, s.jsx)("img", {
                              src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628956/StickerShuttle_Board_150b2de5-5194-4773-b983-0a4f746602a4_cox6gj.webp",
                              alt: "Skateboard with custom stickers",
                              className:
                                "jsx-f702487f1d95cae8 w-full h-full object-contain",
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className:
                              "jsx-f702487f1d95cae8 font-semibold text-white mb-2 text-lg",
                            children: 'Large (4")',
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                            children:
                              "Commonly used for skateboards, tumblers, or tablets.",
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "jsx-f702487f1d95cae8 container-style p-4 lg:p-6 transition-colors duration-200",
                      children: (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 text-center",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden",
                            children: (0, s.jsx)("img", {
                              src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628960/StickerShuttle_VisitMars_jhm6al.webp",
                              alt: "Cooler with custom stickers",
                              className:
                                "jsx-f702487f1d95cae8 w-full h-full object-contain",
                            }),
                          }),
                          (0, s.jsx)("h3", {
                            className:
                              "jsx-f702487f1d95cae8 font-semibold text-white mb-2 text-lg",
                            children: 'X-Large (5")',
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-sm",
                            children:
                              "Most seen on cars, coolers, fridges, or toolboxes.",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            }),
            !x &&
              !o &&
              (0, s.jsx)("section", {
                className: "jsx-f702487f1d95cae8 py-8",
                children: (0, s.jsx)("div", {
                  className:
                    "jsx-f702487f1d95cae8 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4",
                  children: (0, s.jsxs)("div", {
                    style: {
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      boxShadow:
                        "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                      backdropFilter: "blur(12px)",
                    },
                    className:
                      "jsx-f702487f1d95cae8 text-center p-8 md:p-12 rounded-2xl relative overflow-hidden",
                    children: [
                      (0, s.jsxs)("div", {
                        className:
                          "jsx-f702487f1d95cae8 absolute inset-0 overflow-hidden",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute top-8 left-8 w-3 h-3 bg-yellow-400 rounded-full opacity-60",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute bottom-8 right-8 w-2 h-2 bg-purple-400 rounded-full opacity-60",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute top-16 right-16 w-4 h-4 bg-blue-400 rounded-full opacity-40",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute bottom-16 left-16 w-2 h-2 bg-green-400 rounded-full opacity-60",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute top-12 left-1/2 text-green-400 text-xs",
                            children: "⭐",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "jsx-f702487f1d95cae8 absolute bottom-12 left-1/2 text-pink-400 text-sm",
                            children: "✨",
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className: "jsx-f702487f1d95cae8 relative z-10",
                        children: [
                          (0, s.jsx)("h2", {
                            className:
                              "jsx-f702487f1d95cae8 text-3xl md:text-4xl font-bold text-white mb-4",
                            children: "Already a customer?",
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "jsx-f702487f1d95cae8 text-gray-300 text-lg mb-6 max-w-2xl mx-auto",
                            children:
                              "Quick login to track your orders, reorder favorites, and access exclusive customer perks.",
                          }),
                          (0, s.jsxs)("div", {
                            className:
                              "jsx-f702487f1d95cae8 flex flex-col sm:flex-row gap-4 justify-center items-center",
                            children: [
                              (0, s.jsx)(j(), {
                                href: "/login",
                                children: (0, s.jsx)("button", {
                                  style: {
                                    backgroundColor: "#ffd713",
                                    color: "#030140",
                                    boxShadow:
                                      "2px 2px #cfaf13, 0 0 20px rgba(255, 215, 19, 0.3)",
                                    border: "solid",
                                    borderWidth: "0.03125rem",
                                    borderColor: "#8d9912",
                                  },
                                  className:
                                    "jsx-f702487f1d95cae8 px-8 py-3 font-semibold text-lg transition-all duration-300 transform hover:scale-105 rounded-lg",
                                  children: "Login",
                                }),
                              }),
                              (0, s.jsx)(j(), {
                                href: "/signup",
                                children: (0, s.jsxs)("button", {
                                  className:
                                    "jsx-f702487f1d95cae8 px-8 py-3 font-semibold text-lg text-white hover:text-gray-200 transition-all duration-300 hover:scale-105 rounded-lg border border-gray-400 hover:border-gray-300",
                                  children: [
                                    "New Customer? ",
                                    (0, s.jsx)("span", {
                                      className:
                                        "jsx-f702487f1d95cae8 text-yellow-400",
                                      children: "Sign Up",
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            (0, s.jsx)(g.A, {}),
          ],
        });
      }
    },
    68272: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => o });
      var s = t(37876),
        r = t(94250),
        l = t.n(r),
        n = t(14232),
        i = t(7931);
      function o(e) {
        let { showOnProductPages: a = !0 } = e,
          [t, r] = (0, n.useState)(!1),
          [o, d] = (0, n.useState)(!1),
          [c, x] = (0, n.useState)(null),
          [m, f] = (0, n.useState)(!0);
        (0, n.useEffect)(() => {
          p();
        }, []);
        let p = async () => {
          try {
            {
              let e = (0, i.b)(),
                {
                  data: { session: a },
                } = await e.auth.getSession();
              x((null == a ? void 0 : a.user) || null);
            }
          } catch (e) {
            console.error("Error checking user:", e);
          } finally {
            f(!1);
          }
        };
        return ((0, n.useEffect)(() => {
          if (!m && !c) {
            let e = setTimeout(() => {
              r(!0),
                setTimeout(() => {
                  d(!0);
                }, 500);
            }, 2e3);
            return () => clearTimeout(e);
          }
        }, [m, c]),
        m || c || !t)
          ? null
          : (0, s.jsxs)("div", {
              className:
                "jsx-894b4b768046d18e fixed bottom-6 right-6 z-50 flex items-end gap-3",
              children: [
                (0, s.jsxs)("div", {
                  style: {
                    background: "rgba(255, 255, 255, 0.15)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow:
                      "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
                    animation: o
                      ? "gentle-bounce 2s ease-in-out infinite"
                      : void 0,
                  },
                  className:
                    "jsx-894b4b768046d18e " +
                    "relative rounded-2xl px-4 py-4 max-w-xs transition-all duration-500 backdrop-blur-md ".concat(
                      o ? "animate-bounce" : ""
                    ),
                  children: [
                    (0, s.jsx)("div", {
                      style: {
                        width: 0,
                        height: 0,
                        borderTop: "8px solid transparent",
                        borderBottom: "8px solid transparent",
                        borderLeft: "12px solid rgba(255, 255, 255, 0.15)",
                        filter: "drop-shadow(1px 0 0 rgba(255, 255, 255, 0.2))",
                      },
                      className:
                        "jsx-894b4b768046d18e absolute bottom-4 -right-3",
                    }),
                    (0, s.jsx)("button", {
                      onClick: () => {
                        r(!1);
                      },
                      style: {
                        background: "rgba(255, 255, 255, 0.2)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                      },
                      className:
                        "jsx-894b4b768046d18e absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors text-xs backdrop-blur-sm z-20",
                      children: "✕",
                    }),
                    (0, s.jsxs)("div", {
                      className: "jsx-894b4b768046d18e relative z-10 pr-4",
                      children: [
                        (0, s.jsx)("p", {
                          className:
                            "jsx-894b4b768046d18e text-sm text-white font-medium leading-relaxed drop-shadow-sm mb-2",
                          children:
                            "It's recommended you sign in for the best experience and deals!",
                        }),
                        (0, s.jsxs)("div", {
                          className: "jsx-894b4b768046d18e flex gap-2 mt-3",
                          children: [
                            (0, s.jsx)("a", {
                              href: "/login",
                              style: {
                                background: "rgba(255, 255, 255, 0.05)",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                boxShadow:
                                  "rgba(0, 0, 0, 0.3) 0px 8px 32px, rgba(255, 255, 255, 0.1) 0px 1px 0px inset",
                                backdropFilter: "blur(12px)",
                                color: "white",
                              },
                              className:
                                "jsx-894b4b768046d18e flex-1 px-3 py-2 text-xs font-medium text-center rounded-lg transition-all duration-200 transform hover:scale-105",
                              children: "Login",
                            }),
                            (0, s.jsx)("a", {
                              href: "/signup",
                              className:
                                "jsx-894b4b768046d18e primaryButton flex-1 px-3 py-2 text-xs font-medium text-center rounded-lg transition-all duration-200 transform hover:scale-105",
                              children: "Signup",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsx)("div", {
                  className: "jsx-894b4b768046d18e flex-shrink-0",
                  children: (0, s.jsx)("img", {
                    src: "https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749075558/StickerShuttle_Alien_xfwvvh.svg",
                    alt: "Stickerverse Alien",
                    className:
                      "jsx-894b4b768046d18e w-16 h-16 transition-transform duration-300 hover:scale-110 scale-x-[-1]",
                  }),
                }),
                (0, s.jsx)(l(), {
                  id: "894b4b768046d18e",
                  children:
                    "@-webkit-keyframes gentle-bounce{0%,20%,50%,80%,100%{-webkit-transform:translatey(0);transform:translatey(0)}40%{-webkit-transform:translatey(-8px);transform:translatey(-8px)}60%{-webkit-transform:translatey(-4px);transform:translatey(-4px)}}@-moz-keyframes gentle-bounce{0%,20%,50%,80%,100%{-moz-transform:translatey(0);transform:translatey(0)}40%{-moz-transform:translatey(-8px);transform:translatey(-8px)}60%{-moz-transform:translatey(-4px);transform:translatey(-4px)}}@-o-keyframes gentle-bounce{0%,20%,50%,80%,100%{-o-transform:translatey(0);transform:translatey(0)}40%{-o-transform:translatey(-8px);transform:translatey(-8px)}60%{-o-transform:translatey(-4px);transform:translatey(-4px)}}@keyframes gentle-bounce{0%,20%,50%,80%,100%{-webkit-transform:translatey(0);-moz-transform:translatey(0);-o-transform:translatey(0);transform:translatey(0)}40%{-webkit-transform:translatey(-8px);-moz-transform:translatey(-8px);-o-transform:translatey(-8px);transform:translatey(-8px)}60%{-webkit-transform:translatey(-4px);-moz-transform:translatey(-4px);-o-transform:translatey(-4px);transform:translatey(-4px)}}",
                }),
              ],
            });
      }
    },
    72354: (e, a, t) => {
      "use strict";
      t.d(a, { e$: () => s });
      let s = () =>
        "cart-"
          .concat(Date.now(), "-")
          .concat(Math.random().toString(36).substring(2, 9));
    },
    85436: (e, a, t) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/products/vinyl-stickers",
        function () {
          return t(12e3);
        },
      ]);
    },
    94361: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => x });
      var s = t(14232);
      let r = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
        l = (e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, a, t) =>
            t ? t.toUpperCase() : a.toLowerCase()
          ),
        n = (e) => {
          let a = l(e);
          return a.charAt(0).toUpperCase() + a.slice(1);
        },
        i = function () {
          for (var e = arguments.length, a = Array(e), t = 0; t < e; t++)
            a[t] = arguments[t];
          return a
            .filter((e, a, t) => !!e && "" !== e.trim() && t.indexOf(e) === a)
            .join(" ")
            .trim();
        },
        o = (e) => {
          for (let a in e)
            if (a.startsWith("aria-") || "role" === a || "title" === a)
              return !0;
        };
      var d = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      };
      let c = (0, s.forwardRef)((e, a) => {
          let {
            color: t = "currentColor",
            size: r = 24,
            strokeWidth: l = 2,
            absoluteStrokeWidth: n,
            className: c = "",
            children: x,
            iconNode: m,
            ...f
          } = e;
          return (0, s.createElement)(
            "svg",
            {
              ref: a,
              ...d,
              width: r,
              height: r,
              stroke: t,
              strokeWidth: n ? (24 * Number(l)) / Number(r) : l,
              className: i("lucide", c),
              ...(!x && !o(f) && { "aria-hidden": "true" }),
              ...f,
            },
            [
              ...m.map((e) => {
                let [a, t] = e;
                return (0, s.createElement)(a, t);
              }),
              ...(Array.isArray(x) ? x : [x]),
            ]
          );
        }),
        x = ((e, a) => {
          let t = (0, s.forwardRef)((t, l) => {
            let { className: o, ...d } = t;
            return (0, s.createElement)(c, {
              ref: l,
              iconNode: a,
              className: i("lucide-".concat(r(n(e))), "lucide-".concat(e), o),
              ...d,
            });
          });
          return (t.displayName = n(e)), t;
        })("instagram", [
          [
            "rect",
            {
              width: "20",
              height: "20",
              x: "2",
              y: "2",
              rx: "5",
              ry: "5",
              key: "2e1cvw",
            },
          ],
          [
            "path",
            {
              d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
              key: "9exkf1",
            },
          ],
          [
            "line",
            { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" },
          ],
        ]);
    },
  },
  (e) => {
    var a = (a) => e((e.s = a));
    e.O(0, [8230, 2742, 5681, 3448, 802, 636, 6593, 8792], () => a(85436)),
      (_N_E = e.O());
  },
]);
!(function () {
  try {
    var e =
        "undefined" != typeof window
          ? window
          : "undefined" != typeof global
          ? global
          : "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof self
          ? self
          : {},
      n = new e.Error().stack;
    n &&
      ((e._sentryDebugIds = e._sentryDebugIds || {}),
      (e._sentryDebugIds[n] = "164feda4-6db6-58eb-b400-b42577906627"));
  } catch (e) {}
})();
//# debugId=164feda4-6db6-58eb-b400-b42577906627

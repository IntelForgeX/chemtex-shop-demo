import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search, ShoppingCart, Heart, User, Menu, X, ChevronDown, ChevronRight, Star,
  Plus, Minus, Eye, ArrowRight, Check, Truck, ShieldCheck, Phone, MessageCircle,
  MapPin, Mail, Facebook, Instagram, Linkedin, SlidersHorizontal, Package,
  Award, Users, Beaker, Droplet, Sparkles, FlaskConical, Home as HomeIcon,
  ChevronLeft, Trash2, LockKeyhole, CircleCheck, Clock, RotateCcw, FileText,
  ShieldAlert, Wrench, Info
} from "lucide-react";

/* ---------------------------------------------------------------
   DESIGN TOKENS (red / white)
--------------------------------------------------------------- */
const C = {
  red900: "#3D0A0F",
  red800: "#5C0F17",
  red700: "#7A121A",
  red600: "#9E1621",
  red500: "#C21A26",   // primary brand red
  red400: "#D9414A",
  red300: "#EE8A8F",
  red100: "#F8DADC",
  red50:  "#FCEFEF",
  ink:    "#1B1512",
  ink2:   "#4A423E",
  ink3:   "#7A716C",
  line:   "#EAE2DE",
  line2:  "#DDD2CC",
  paper:  "#FFFFFF",
  cream:  "#FBF8F6",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
    .f-display{font-family:'Space Grotesk',sans-serif;}
    .f-body{font-family:'Inter',sans-serif;}
    .f-mono{font-family:'JetBrains Mono',monospace;}
    .chemtex-root{font-family:'Inter',sans-serif;color:${C.ink};background:${C.paper};}
    .chemtex-root *{box-sizing:border-box;}
    ::-webkit-scrollbar{width:8px;height:8px;}
    ::-webkit-scrollbar-thumb{background:${C.line2};border-radius:4px;}
    @keyframes drift{0%{transform:translate(0,0) rotate(0deg);}50%{transform:translate(-8px,10px) rotate(6deg);}100%{transform:translate(0,0) rotate(0deg);}}
    @keyframes drop{0%{transform:translateY(-6px);opacity:0;}100%{transform:translateY(0);opacity:1;}}
    @keyframes fadeUp{0%{opacity:0;transform:translateY(14px);}100%{opacity:1;transform:translateY(0);}}
    @keyframes slideIn{0%{transform:translateX(100%);}100%{transform:translateX(0);}}
    @keyframes shimmer{0%{background-position:-200px 0;}100%{background-position:200px 0;}}
    .anim-fadeUp{animation:fadeUp .5s ease both;}
    .anim-drift{animation:drift 7s ease-in-out infinite;}
    .anim-slideIn{animation:slideIn .32s cubic-bezier(.16,1,.3,1) both;}
    .card-hover{transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease;}
    .card-hover:hover{transform:translateY(-4px);box-shadow:0 16px 32px -18px rgba(61,10,15,.28);border-color:${C.red300};}
    .btn-press:active{transform:scale(.97);}
    input[type=range]{accent-color:${C.red500};}
  `}</style>
);

/* ---------------------------------------------------------------
   CATEGORY DATA
--------------------------------------------------------------- */
const CATEGORIES = [
  { id: "cleaning-hygiene", name: "Cleaning & Hygiene", desc: "Disinfectants, sanitizers & surface care", icon: Droplet },
  { id: "infection-control", name: "Infection Control", desc: "Hospital-grade antimicrobial solutions", icon: ShieldCheck },
  { id: "room-care", name: "Room Care", desc: "Fresheners, deodorizers & daily care", icon: HomeIcon },
  { id: "kitchen-care", name: "Kitchen Care", desc: "Degreasers & food-safe cleaners", icon: FlaskConical },
  { id: "bathroom-care", name: "Bathroom Care", desc: "Descalers & sanitary cleaners", icon: Sparkles },
  { id: "ro-chemicals", name: "RO Chemicals", desc: "Membrane care & antiscalants", icon: Beaker },
  { id: "general-chemicals", name: "General Chemicals", desc: "Speciality industrial compounds", icon: FlaskConical },
  { id: "car-care", name: "Car Care", desc: "Rust removers & vehicle cleaners", icon: Wrench },
  { id: "garden-care", name: "Garden Care", desc: "Soil, plant & agri solutions", icon: Sparkles },
  { id: "pool-care", name: "Pool Care", desc: "Chlorination & water balance", icon: Droplet },
  { id: "personal-care", name: "Personal Care", desc: "Skin-safe hygiene formulations", icon: Heart },
  { id: "institutional-housekeeping", name: "Institutional Housekeeping", desc: "Bulk facility-grade cleaning", icon: Package },
  { id: "antimicrobial-coating", name: "Antimicrobial Coating", desc: "Long-lasting surface protection", icon: ShieldCheck },
  { id: "utility-chemicals", name: "Utility Chemicals", desc: "Everyday multi-purpose formulas", icon: Wrench },
];
const catName = (id) => CATEGORIES.find((c) => c.id === id)?.name || id;

/* ---------------------------------------------------------------
   PRODUCT DATA (would live in PostgreSQL — see notes at bottom)
--------------------------------------------------------------- */
const PRODUCTS = [
  { id: 1, sku: "CTX-ASH-5L", slug: "chemtex-alstasan-hand-rub", name: "Chemtex Alstasan Hand Rub", category: "cleaning-hygiene", pack: "5L Jar", type: "Alcohol-based Hand Sanitizer", spec: "70% Ethyl Alcohol", price: 1980, mrp: 2500, rating: 4.7, reviews: 214, stock: 86, bestseller: true, tags: ["sanitizer", "hand rub", "alcohol", "hygiene"], short: "Fast-acting 70% ethyl alcohol hand rub for instant germ protection.", desc: "Chemtex Alstasan Hand Rub is a fast-evaporating, 70% ethyl alcohol-based hand sanitizer formulated for high-frequency use in institutional, healthcare and household settings. It eliminates a broad spectrum of germs within seconds without leaving a sticky residue, and is enriched with emollients to prevent skin dryness even with repeated use." },
  { id: 2, sku: "CTX-SLV150M-10L", slug: "alstasan-silvox-150-mist", name: "Alstasan Silvox 150 MIST", category: "infection-control", pack: "10L Jar", type: "Surface Disinfectant Spray", spec: "Accelerated Hydrogen Peroxide", price: 2150, mrp: 2300, rating: 4.6, reviews: 158, stock: 54, bestseller: true, tags: ["sanitizer", "disinfectant", "surface", "mist"], short: "Hospital-grade surface disinfectant using accelerated hydrogen peroxide technology.", desc: "Silvox 150 MIST uses Accelerated Hydrogen Peroxide (AHP) technology to deliver rapid, broad-spectrum disinfection on hard, non-porous surfaces. Designed for high-traffic institutional environments, it breaks down into water and oxygen after use, leaving no harmful residue." },
  { id: 3, sku: "CTX-SLV150F", slug: "alstasan-silvox-150-fume", name: "Alstasan Silvox 150 FUME", category: "infection-control", pack: "5L Jar", type: "Indoor Air Sanitizer", spec: "Air Fumigation Liquid", price: 1415, mrp: 1560, rating: 4.5, reviews: 97, stock: 40, bestseller: false, tags: ["sanitizer", "fumigation", "air", "indoor"], short: "Airborne fumigation liquid that sanitizes enclosed indoor spaces.", desc: "Silvox 150 FUME is engineered for cold-fogging and fumigation of enclosed spaces such as offices, vehicles, warehouses and clinics. It neutralizes airborne pathogens and odour-causing microbes, restoring indoor air hygiene after fumigation cycles." },
  { id: 4, sku: "CTX-ALC25-5L", slug: "chemtex-alstacol-25-plus", name: "Chemtex Alstacol 25+", category: "infection-control", pack: "5L Jar", type: "Alcohol-based Surface Disinfectant", spec: "25%+ Alcohol Blend", price: 2940, mrp: 4200, rating: 4.4, reviews: 71, stock: 33, bestseller: false, tags: ["disinfectant", "surface", "alcohol"], short: "High-strength alcohol blend disinfectant for demanding surface hygiene needs.", desc: "Alstacol 25+ combines a proprietary alcohol blend with stabilising agents to deliver rapid microbial kill on frequently touched surfaces — door handles, counters, equipment — while remaining gentle on most surface finishes." },
  { id: 5, sku: "CTX-ASN256-5L", slug: "chemtex-alstasan-ii-256", name: "Chemtex Alstasan II 256", category: "cleaning-hygiene", pack: "5L Jar", type: "Concentrated Surface Cleaner & Disinfectant", spec: "Dilutable Concentrate", price: 4200, mrp: 6000, rating: 4.8, reviews: 132, stock: 21, bestseller: false, tags: ["cleaner", "disinfectant", "concentrate"], short: "Heavy-duty concentrate that cleans and disinfects in a single pass.", desc: "A concentrated dual-action formula that lifts grime while disinfecting in a single application. Highly dilutable, making it a cost-effective choice for institutional housekeeping teams managing large facility footprints." },
  { id: 6, sku: "CTX-BBHC-P3", slug: "chemtex-biobubble-antimicrobial-handcoat", name: "Chemtex BioBubble Antimicrobial HandCoat", category: "antimicrobial-coating", pack: "Pack of 3", type: "Antimicrobial Hand Protection", spec: "Long-lasting Barrier Film", price: 1517, mrp: 1785, rating: 4.6, reviews: 88, stock: 60, bestseller: true, tags: ["antimicrobial", "coating", "hand protection"], short: "Invisible antimicrobial barrier film that protects hands between washes.", desc: "BioBubble forms an invisible, breathable protective film on skin that continues neutralising microbes for hours after application — ideal for frontline staff who can't wash hands as often as they'd like." },
  { id: 7, sku: "CTX-HGP-5KG", slug: "chemtex-alsta-hydrogel-polymer", name: "Chemtex Alsta Hydrogel Polymer", category: "garden-care", pack: "5kg", type: "Superabsorbent Polymer for Plants", spec: "Potassium Polyacrylate", price: 2940, mrp: 4200, rating: 4.5, reviews: 63, stock: 45, bestseller: true, tags: ["garden", "polymer", "soil", "water retention"], short: "Superabsorbent potassium polyacrylate polymer that cuts irrigation frequency.", desc: "Alsta Hydrogel absorbs and stores hundreds of times its weight in water, releasing it gradually to plant roots. Mixed into soil, it reduces irrigation frequency and improves survival rates in nurseries, landscaping and farms." },
  { id: 8, sku: "CTX-PAA-1L", slug: "chemtex-peracetic-acid-sanitizer", name: "Chemtex Peracetic Acid Sanitizer", category: "general-chemicals", pack: "1L Bottle", type: "PAA Sanitizer", spec: "Peracetic Acid Solution", price: 359, mrp: 399, rating: 4.3, reviews: 41, stock: 120, bestseller: false, tags: ["sanitizer", "paa", "food safe"], short: "Fast-rinsing PAA sanitizer suited to food-contact surfaces.", desc: "A peracetic acid-based sanitizer that breaks down into non-toxic byproducts, making it suitable for CIP systems, food-contact surfaces and water treatment applications requiring rapid microbial reduction." },
  { id: 9, sku: "CTX-GLY-1L", slug: "chemtex-glycerine", name: "Chemtex Glycerine", category: "personal-care", pack: "1L Bottle", type: "Vegetable Glycerine", spec: "99.7% Purity", price: 629, mrp: 699, rating: 4.6, reviews: 76, stock: 95, bestseller: false, tags: ["glycerine", "personal care", "skin"], short: "Pharma-grade 99.7% pure vegetable glycerine for skin & formulation use.", desc: "High-purity vegetable glycerine suitable for cosmetic formulation, skincare use and pharmaceutical applications. Colourless, odourless and highly humectant." },
  { id: 10, sku: "CTX-CUS-900G", slug: "copper-sulphate-crystals", name: "Copper Sulphate Crystals", category: "garden-care", pack: "900g Pouch", type: "Blue Vitriol – Technical Grade", spec: "Agriculture / Pools / Ponds", price: 1619, mrp: 1799, rating: 4.4, reviews: 52, stock: 70, bestseller: false, tags: ["garden", "pool", "copper sulphate", "algae"], short: "Technical-grade blue vitriol crystals for agriculture, pools and ponds.", desc: "Multi-purpose copper sulphate crystals used as a fungicide in agriculture, an algaecide in pools and ponds, and a trace mineral supplement in soil treatment programs." },
  { id: 11, sku: "CTX-SNOW-900G", slug: "chemtex-artificial-snow-powder-900g", name: "Chemtex Artificial Snow Powder", category: "general-chemicals", pack: "900g", type: "Instant Artificial Snow (Reusable)", spec: "Expands ~80x in water", price: 695, mrp: 799, rating: 4.7, reviews: 190, stock: 150, bestseller: false, tags: ["snow", "decor", "event"], short: "Instant reusable artificial snow — just add water.", desc: "A super-absorbent polymer powder that instantly transforms into fluffy, realistic artificial snow when mixed with water. Reusable and long-lasting, popular for events, décor and school projects." },
  { id: 12, sku: "CTX-SNOW-100G", slug: "chemtex-artificial-snow-powder-100g", name: "Chemtex Artificial Snow Powder", category: "general-chemicals", pack: "100g", type: "Instant Artificial Snow", spec: "Makes ~40kg of snow", price: 195, mrp: 210, rating: 4.7, reviews: 88, stock: 200, bestseller: false, tags: ["snow", "decor", "event"], short: "Trial-size pack — makes approximately 40kg of instant snow.", desc: "The same instant artificial snow formula in a smaller trial pack, ideal for first-time buyers or smaller décor projects. Makes approximately 40kg of snow." },
  { id: 13, sku: "CTX-DERUST-700", slug: "chemtex-derust", name: "CHEMTEX DERUST", category: "car-care", pack: "700ml", type: "Ready-to-use Rust Remover Spray", spec: "For iron, steel & machinery", price: 580, mrp: 750, rating: 4.5, reviews: 104, stock: 65, bestseller: false, tags: ["rust", "derust", "car", "machinery"], short: "Ready-to-use spray that dissolves rust from steel & machine parts.", desc: "A ready-to-use rust remover spray that penetrates and dissolves rust on iron, steel equipment and machinery parts without heavy scrubbing — restoring surfaces ahead of repainting or reassembly." },
  { id: 14, sku: "CTX-RFM-500", slug: "chemtex-room-freshener-mist", name: "Chemtex Room Freshener Mist", category: "room-care", pack: "500ml", type: "Long-lasting Room Freshener", spec: "Odour-neutralising formula", price: 245, mrp: 280, rating: 4.2, reviews: 34, stock: 140, bestseller: false, tags: ["room care", "freshener", "odour"], short: "Neutralises odours instead of masking them, with long-lasting fragrance.", desc: "A fine-mist room freshener that neutralises malodour molecules at the source rather than masking them, leaving a clean, lasting fragrance suited to offices, lobbies and living spaces." },
  { id: 15, sku: "CTX-KDG-1L", slug: "chemtex-kitchen-degreaser-concentrate", name: "Chemtex Kitchen Degreaser Concentrate", category: "kitchen-care", pack: "1L Bottle", type: "Heavy-duty Degreaser", spec: "Dilutable 1:20", price: 349, mrp: 420, rating: 4.5, reviews: 58, stock: 110, bestseller: false, tags: ["kitchen", "degreaser", "grease"], short: "Cuts through baked-on grease on chimneys, hobs and exhaust systems.", desc: "A dilutable degreaser concentrate formulated to cut through baked-on kitchen grease on chimneys, exhaust hoods, hobs and stainless surfaces without harsh scrubbing." },
  { id: 16, sku: "CTX-BDP-1L", slug: "chemtex-bathroom-descaler-pro", name: "Chemtex Bathroom Descaler Pro", category: "bathroom-care", pack: "1L Bottle", type: "Acid-based Descaler", spec: "Removes hard water scale", price: 289, mrp: 340, rating: 4.3, reviews: 47, stock: 98, bestseller: false, tags: ["bathroom", "descaler", "hard water"], short: "Dissolves hard-water scale and soap scum from tiles and fittings.", desc: "A fast-acting acid-based descaler that removes hard-water scale, rust stains and soap scum from bathroom tiles, fittings and sanitaryware, restoring shine without abrasive scrubbing." },
  { id: 17, sku: "CTX-ROMC-1KG", slug: "chemtex-ro-membrane-cleaner-alkaline", name: "Chemtex RO Membrane Cleaner (Alkaline)", category: "ro-chemicals", pack: "1kg", type: "Alkaline Membrane Cleaner", spec: "For organic/biological fouling", price: 899, mrp: 1050, rating: 4.4, reviews: 29, stock: 55, bestseller: false, tags: ["ro", "membrane", "cleaner", "alkaline"], short: "Alkaline cleaner that clears organic and biological fouling from RO membranes.", desc: "Formulated for CIP cleaning of RO membranes affected by organic and biological fouling, this alkaline cleaner restores permeate flow and extends membrane service life." },
  { id: 18, sku: "CTX-ROAS-5L", slug: "chemtex-ro-antiscalant-as-100", name: "Chemtex RO Antiscalant AS-100", category: "ro-chemicals", pack: "5L", type: "Antiscalant Dosing Chemical", spec: "Prevents scale formation", price: 2450, mrp: 2800, rating: 4.6, reviews: 37, stock: 40, bestseller: false, tags: ["ro", "antiscalant", "water treatment"], short: "Dosing-grade antiscalant that prevents scale buildup in RO systems.", desc: "A continuous-dosing antiscalant that inhibits calcium, silica and sulphate scale formation in RO systems, protecting membranes and maintaining consistent permeate quality." },
  { id: 19, sku: "CTX-PCG-5KG", slug: "chemtex-pool-chlorine-granules-90", name: "Chemtex Pool Chlorine Granules 90%", category: "pool-care", pack: "5kg", type: "Calcium Hypochlorite Granules", spec: "90% Available Chlorine", price: 1850, mrp: 2100, rating: 4.5, reviews: 66, stock: 50, bestseller: false, tags: ["pool", "chlorine", "sanitizer"], short: "Fast-dissolving 90% chlorine granules for pool disinfection.", desc: "High-strength calcium hypochlorite granules for routine pool disinfection and shock dosing, dissolving quickly with minimal residue for clear, sanitised water." },
  { id: 20, sku: "CTX-CSC-1L", slug: "chemtex-car-shampoo-concentrate", name: "Chemtex Car Shampoo Concentrate", category: "car-care", pack: "1L Bottle", type: "pH-neutral Car Wash Concentrate", spec: "Safe on wax & coatings", price: 399, mrp: 480, rating: 4.4, reviews: 39, stock: 85, bestseller: false, tags: ["car", "shampoo", "wash"], short: "pH-neutral, high-foam shampoo that's safe on wax and ceramic coatings.", desc: "A pH-neutral, high-foaming car shampoo concentrate that lifts road grime without stripping wax or ceramic coatings, leaving a streak-free, glossy finish." },
  { id: 21, sku: "CTX-GIC-500", slug: "chemtex-garden-insect-control-spray", name: "Chemtex Garden Insect Control Spray", category: "garden-care", pack: "500ml", type: "Ready-to-use Insect Control", spec: "Broad-spectrum formula", price: 320, mrp: 380, rating: 4.1, reviews: 22, stock: 75, bestseller: false, tags: ["garden", "insect", "pest"], short: "Ready-to-use spray for common garden pests on ornamental plants.", desc: "A ready-to-use botanical-derived spray that controls common garden pests on ornamental plants without harming beneficial pollinators when used as directed." },
  { id: 22, sku: "CTX-HSG-500", slug: "chemtex-hand-sanitizer-gel", name: "Chemtex Hand Sanitizer Gel", category: "personal-care", pack: "500ml", type: "Moisturising Sanitizer Gel", spec: "70% Alcohol + Aloe Vera", price: 165, mrp: 199, rating: 4.5, reviews: 112, stock: 180, bestseller: false, tags: ["sanitizer", "gel", "personal care"], short: "Aloe-enriched 70% alcohol gel that sanitizes without drying skin.", desc: "A 70% alcohol hand sanitizer gel enriched with aloe vera and glycerine to counter the drying effects of frequent use, while still delivering rapid germ kill." },
  { id: 23, sku: "CTX-IFC-5L", slug: "chemtex-institutional-floor-cleaner-hd", name: "Chemtex Institutional Floor Cleaner HD", category: "institutional-housekeeping", pack: "5L", type: "Heavy-duty Floor Cleaner", spec: "For large facility floors", price: 1290, mrp: 1500, rating: 4.3, reviews: 27, stock: 44, bestseller: false, tags: ["institutional", "floor", "housekeeping"], short: "Heavy-duty concentrate built for large-format facility floor cleaning.", desc: "Engineered for institutional housekeeping teams managing large floor areas — malls, hospitals, warehouses — this heavy-duty concentrate lifts ingrained dirt while remaining safe on sealed flooring." },
  { id: 24, sku: "CTX-MSU-1L", slug: "chemtex-multi-surface-utility-cleaner", name: "Chemtex Multi-Surface Utility Cleaner", category: "utility-chemicals", pack: "1L Bottle", type: "All-purpose Utility Cleaner", spec: "Safe on most hard surfaces", price: 210, mrp: 250, rating: 4.2, reviews: 45, stock: 130, bestseller: false, tags: ["utility", "multi-surface", "all purpose"], short: "One bottle for glass, laminate, plastic and painted surfaces.", desc: "A versatile utility cleaner formulated to work safely across glass, laminate, plastic and painted surfaces — one bottle covering most everyday cleaning tasks." },
].map((p) => ({
  ...p,
  discount: Math.round(((p.mrp - p.price) / p.mrp) * 100),
  isNew: [17, 18, 21, 24].includes(p.id),
}));

/* ---------------------------------------------------------------
   PRODUCT VISUAL — consistent generated bottle/jar icon (no external images)
--------------------------------------------------------------- */
function ProductArt({ product, size = 100 }) {
  const capHue = product.category === "car-care" || product.category === "garden-care" || product.category === "pool-care" ? C.ink : C.red500;
  return (
    <svg viewBox="0 0 120 140" width={size} height={size * 1.16} aria-hidden="true">
      <ellipse cx="60" cy="128" rx="34" ry="6" fill={C.red50} />
      <rect x="30" y="46" width="60" height="76" rx="10" fill={C.paper} stroke={C.line2} strokeWidth="2" />
      <rect x="30" y="46" width="60" height="76" rx="10" fill={C.red50} opacity="0.35" />
      <rect x="38" y="60" width="44" height="34" rx="3" fill={C.paper} stroke={C.red200 || C.line} strokeWidth="1.5" />
      <rect x="41" y="65" width="38" height="4" rx="2" fill={capHue} opacity="0.85" />
      <rect x="41" y="72" width="26" height="3" rx="1.5" fill={C.ink3} opacity="0.5" />
      <rect x="41" y="78" width="30" height="3" rx="1.5" fill={C.ink3} opacity="0.35" />
      <rect x="44" y="22" width="32" height="24" rx="6" fill={capHue} />
      <rect x="50" y="10" width="20" height="16" rx="4" fill={capHue} opacity="0.85" />
      <circle cx="94" cy="58" r="3.5" fill={C.red300} className="anim-drift" style={{ transformOrigin: "94px 58px" }} />
      <circle cx="26" cy="90" r="2.5" fill={C.red300} className="anim-drift" style={{ transformOrigin: "26px 90px", animationDelay: "1.4s" }} />
    </svg>
  );
}

/* ---------------------------------------------------------------
   SMALL SHARED UI
--------------------------------------------------------------- */
function Stars({ rating, size = 13 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.round(rating) ? C.red500 : "none"}
          color={i <= Math.round(rating) ? C.red500 : C.line2}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function PriceTag({ price, mrp, discount, size = "md" }) {
  const big = size === "lg" ? 26 : size === "md" ? 17 : 15;
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
      <span className="f-display" style={{ fontWeight: 700, fontSize: big, color: C.ink }}>
        ₹{price.toLocaleString("en-IN")}
      </span>
      {mrp > price && (
        <span style={{ fontSize: big - 6, color: C.ink3, textDecoration: "line-through" }}>
          ₹{mrp.toLocaleString("en-IN")}
        </span>
      )}
      {discount > 0 && (
        <span style={{ fontSize: 11, fontWeight: 700, color: C.red600, background: C.red50, padding: "2px 6px", borderRadius: 4 }}>
          {discount}% OFF
        </span>
      )}
    </div>
  );
}

function Badge({ children, tone = "red" }) {
  const styles = tone === "red"
    ? { background: C.red500, color: "#fff" }
    : tone === "outline"
    ? { background: "#fff", color: C.red600, border: `1px solid ${C.red300}` }
    : { background: C.ink, color: "#fff" };
  return (
    <span className="f-body" style={{ ...styles, fontSize: 10.5, fontWeight: 700, letterSpacing: 0.4, padding: "3px 8px", borderRadius: 4, textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

function PrimaryButton({ children, onClick, style, disabled, type = "button", full }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="btn-press"
      style={{
        background: disabled ? C.line2 : C.red500,
        color: "#fff",
        border: "none",
        borderRadius: 8,
        padding: "13px 22px",
        fontWeight: 600,
        fontSize: 14.5,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: full ? "100%" : "auto",
        transition: "background .18s ease",
        ...style,
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.background = C.red600; }}
      onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.background = C.red500; }}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, style, full }) {
  return (
    <button
      onClick={onClick}
      className="btn-press"
      style={{
        background: "#fff",
        color: C.ink,
        border: `1.5px solid ${C.line2}`,
        borderRadius: 8,
        padding: "12.5px 22px",
        fontWeight: 600,
        fontSize: 14.5,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: full ? "100%" : "auto",
        transition: "border-color .18s ease, background .18s ease",
        ...style,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.red400; e.currentTarget.style.background = C.red50; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.line2; e.currentTarget.style.background = "#fff"; }}
    >
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------
   PRODUCT CARD
--------------------------------------------------------------- */
function ProductCard({ product, onOpen, onAdd, onWish, wished, onQuick }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="card-hover anim-fadeUp"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ border: `1px solid ${C.line}`, borderRadius: 14, background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column", position: "relative" }}
    >
      <div
        onClick={() => onOpen(product)}
        style={{ position: "relative", background: C.cream, padding: "22px 0 10px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
      >
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {product.bestseller && <Badge>Bestseller</Badge>}
          {product.isNew && <Badge tone="dark">New</Badge>}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onWish(product.id); }}
          aria-label="Toggle wishlist"
          style={{ position: "absolute", top: 8, right: 8, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 999, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <Heart size={15} fill={wished ? C.red500 : "none"} color={wished ? C.red500 : C.ink3} />
        </button>
        <ProductArt product={product} size={92} />
        {hover && (
          <button
            onClick={(e) => { e.stopPropagation(); onQuick(product); }}
            className="btn-press"
            style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", background: C.ink, color: "#fff", fontSize: 12, fontWeight: 600, border: "none", borderRadius: 999, padding: "7px 14px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}
          >
            <Eye size={13} /> Quick view
          </button>
        )}
      </div>
      <div style={{ padding: "14px 14px 16px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <span className="f-mono" style={{ fontSize: 10.5, color: C.red600, fontWeight: 500, letterSpacing: 0.3 }}>{catName(product.category)}</span>
        <h3 onClick={() => onOpen(product)} className="f-display" style={{ fontSize: 15, fontWeight: 600, margin: 0, lineHeight: 1.3, cursor: "pointer" }}>{product.name}</h3>
        <p style={{ fontSize: 12.5, color: C.ink3, margin: 0, lineHeight: 1.5, minHeight: 32 }}>{product.short}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11.5, color: C.ink3 }}>({product.reviews})</span>
        </div>
        <PriceTag price={product.price} mrp={product.mrp} discount={product.discount} />
        <button
          onClick={() => onAdd(product)}
          className="btn-press"
          style={{ marginTop: 4, background: C.ink, color: "#fff", border: "none", borderRadius: 8, padding: "10px 12px", fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}
          onMouseEnter={(e) => (e.currentTarget.style.background = C.red500)}
          onMouseLeave={(e) => (e.currentTarget.style.background = C.ink)}
        >
          <ShoppingCart size={15} /> Add to cart
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   HEADER
--------------------------------------------------------------- */
function Header({ page, setPage, cartCount, wishCount, onCartOpen, onSearch, user, onAuthOpen, setSelectedCategory }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showSug, setShowSug] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const h = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setShowSug(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)) || catName(p.category).toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const runSearch = (val) => {
    setShowSug(false);
    onSearch(val);
  };

  const navItem = (label, target) => (
    <button
      onClick={() => { setPage(target); setMobileOpen(false); window.scrollTo(0, 0); }}
      style={{
        background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600,
        color: page === target ? C.red600 : C.ink, padding: "6px 2px", position: "relative",
      }}
    >
      {label}
      {page === target && <span style={{ position: "absolute", left: 0, right: 0, bottom: -4, height: 2, background: C.red500, borderRadius: 2 }} />}
    </button>
  );

  return (
    <>
      <div style={{ background: C.ink, color: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "7px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
          <div style={{ display: "flex", gap: 18 }} className="f-body">
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Phone size={12} /> Fast Support: +91 98300 00000</span>
            <span style={{ display: "none" }} className="hide-sm">Order Queries: orders@chemtex.shop</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><ShieldCheck size={12} /> Secure Payment</span>
            <button onClick={onAuthOpen} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontWeight: 600 }}>
              {user ? user.name.split(" ")[0] : "Login / Register"}
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "sticky", top: 0, zIndex: 40, background: "rgba(255,255,255,0.97)", backdropFilter: "blur(8px)",
          borderBottom: `1px solid ${C.line}`, transition: "box-shadow .2s ease",
          boxShadow: scrolled ? "0 6px 18px -12px rgba(27,21,18,0.25)" : "none",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: scrolled ? "10px 20px" : "16px 20px", display: "flex", alignItems: "center", gap: 24, transition: "padding .2s ease" }}>
          <button onClick={() => setMobileOpen(true)} style={{ display: "flex", background: "none", border: "none", cursor: "pointer" }} className="show-mobile">
            <Menu size={22} color={C.ink} />
          </button>

          <div onClick={() => { setPage("home"); window.scrollTo(0, 0); }} style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: C.red500, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FlaskConical size={18} color="#fff" />
            </div>
            <div>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 19, letterSpacing: -0.3, lineHeight: 1 }}>CHEMTEX</div>
              <div className="f-mono" style={{ fontSize: 9, letterSpacing: 1.5, color: C.ink3 }}>.SHOP</div>
            </div>
          </div>

          <nav style={{ display: "flex", gap: 26, marginLeft: 8 }} className="hide-mobile">
            {navItem("Home", "home")}
            {navItem("Shop", "shop")}
            {navItem("Bestsellers", "bestsellers")}
            {navItem("About", "about")}
            {navItem("Contact", "contact")}
          </nav>

          <div ref={boxRef} style={{ marginLeft: "auto", flex: "0 1 380px", position: "relative" }} className="hide-mobile">
            <div style={{ display: "flex", alignItems: "center", background: C.cream, border: `1px solid ${C.line}`, borderRadius: 8, padding: "8px 12px", gap: 8 }}>
              <Search size={15} color={C.ink3} />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setShowSug(true); }}
                onFocus={() => setShowSug(true)}
                onKeyDown={(e) => e.key === "Enter" && runSearch(query)}
                placeholder="Search products, SKU, category…"
                style={{ border: "none", outline: "none", background: "none", fontSize: 13.5, width: "100%", fontFamily: "Inter" }}
              />
            </div>
            {showSug && suggestions.length > 0 && (
              <div style={{ position: "absolute", top: "110%", left: 0, right: 0, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, boxShadow: "0 18px 40px -20px rgba(27,21,18,0.35)", overflow: "hidden", zIndex: 50 }}>
                {suggestions.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => runSearch(p.name)}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", cursor: "pointer", borderBottom: `1px solid ${C.line}` }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = C.red50)}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                  >
                    <ProductArt product={p} size={30} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                      <div className="f-mono" style={{ fontSize: 10.5, color: C.ink3 }}>{p.sku} · {catName(p.category)}</div>
                    </div>
                    <span style={{ fontSize: 12.5, fontWeight: 700 }}>₹{p.price}</span>
                  </div>
                ))}
                <div onClick={() => runSearch(query)} style={{ padding: "9px 12px", fontSize: 12.5, color: C.red600, fontWeight: 600, cursor: "pointer" }}>
                  See all results for "{query}" →
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }} className="show-mobile">
            <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", cursor: "pointer" }}><Search size={20} /></button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <button onClick={onAuthOpen} style={{ background: "none", border: "none", cursor: "pointer", padding: 8, borderRadius: 8 }} className="hide-mobile"><User size={19} color={C.ink} /></button>
            <button onClick={() => setPage("wishlist")} style={{ background: "none", border: "none", cursor: "pointer", padding: 8, borderRadius: 8, position: "relative" }}>
              <Heart size={19} color={C.ink} />
              {wishCount > 0 && <CountDot n={wishCount} />}
            </button>
            <button onClick={onCartOpen} style={{ background: "none", border: "none", cursor: "pointer", padding: 8, borderRadius: 8, position: "relative" }}>
              <ShoppingCart size={19} color={C.ink} />
              {cartCount > 0 && <CountDot n={cartCount} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 70, display: "flex" }}>
          <div onClick={() => setMobileOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(27,21,18,0.5)" }} />
          <div className="anim-slideIn" style={{ marginLeft: "auto", width: 300, background: "#fff", height: "100%", padding: 20, display: "flex", flexDirection: "column", gap: 4, position: "relative" }}>
            <button onClick={() => setMobileOpen(false)} style={{ alignSelf: "flex-end", background: "none", border: "none", cursor: "pointer" }}><X size={22} /></button>
            {["home", "shop", "bestsellers", "about", "contact"].map((t) => (
              <button key={t} onClick={() => { setPage(t); setMobileOpen(false); window.scrollTo(0, 0); }} style={{ textAlign: "left", background: "none", border: "none", padding: "12px 4px", borderBottom: `1px solid ${C.line}`, fontSize: 15, fontWeight: 600, textTransform: "capitalize", cursor: "pointer", color: page === t ? C.red600 : C.ink }}>
                {t}
              </button>
            ))}
            <div style={{ marginTop: 14, fontSize: 12, fontWeight: 700, color: C.ink3, letterSpacing: 0.5 }}>CATEGORIES</div>
            <div style={{ maxHeight: 260, overflowY: "auto" }}>
              {CATEGORIES.map((c) => (
                <button key={c.id} onClick={() => { setSelectedCategory(c.id); setPage("shop"); setMobileOpen(false); }} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", padding: "8px 4px", fontSize: 13.5, cursor: "pointer", color: C.ink2 }}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CountDot({ n }) {
  return (
    <span style={{ position: "absolute", top: 2, right: 2, background: C.red500, color: "#fff", fontSize: 9.5, fontWeight: 700, width: 16, height: 16, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {n > 9 ? "9+" : n}
    </span>
  );
}

/* ---------------------------------------------------------------
   HERO
--------------------------------------------------------------- */
function Hero({ setPage }) {
  return (
    <section style={{ position: "relative", overflow: "hidden", background: `linear-gradient(180deg, ${C.cream} 0%, #fff 100%)` }}>
      <div style={{ position: "absolute", top: -60, right: -60, width: 340, height: 340, borderRadius: "50%", background: C.red50, opacity: 0.9 }} />
      <div style={{ position: "absolute", bottom: -100, right: 120, width: 220, height: 220, borderRadius: "50%", border: `2px solid ${C.red100}` }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "68px 20px 60px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40, alignItems: "center", position: "relative" }} className="hero-grid">
        <div className="anim-fadeUp">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: C.red50, color: C.red600, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 20 }}>
            <Beaker size={13} /> Speciality Chemicals Since 1971
          </div>
          <h1 className="f-display" style={{ fontSize: "clamp(32px, 4.4vw, 54px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: -1, margin: "0 0 20px" }}>
            Speciality chemicals.<br />
            Professional solutions.<br />
            <span style={{ color: C.red500 }}>Delivered.</span>
          </h1>
          <p style={{ fontSize: 16.5, color: C.ink2, lineHeight: 1.6, maxWidth: 480, marginBottom: 28 }}>
            Explore CHEMTEX products for cleaning, hygiene, home care, agriculture, pool care, RO systems and more — formulated with 54+ years of chemical expertise.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <PrimaryButton onClick={() => setPage("shop")} style={{ padding: "14px 26px" }}>
              Shop Products <ArrowRight size={16} />
            </PrimaryButton>
            <GhostButton onClick={() => setPage("categories")} style={{ padding: "13.5px 26px" }}>
              Explore Categories
            </GhostButton>
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", width: "min(100%, 360px)", aspectRatio: "1/1", borderRadius: 24, background: "#fff", border: `1px solid ${C.line}`, boxShadow: "0 30px 70px -30px rgba(61,10,15,0.28)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 18, borderRadius: 16, border: `1.5px dashed ${C.red200 || C.line2}` }} />
            <svg viewBox="0 0 200 200" width="72%" height="72%" aria-hidden="true">
              <rect x="70" y="70" width="60" height="90" rx="10" fill={C.red50} stroke={C.red300} strokeWidth="2" />
              <rect x="80" y="90" width="40" height="50" rx="3" fill="#fff" stroke={C.line2} />
              <rect x="84" y="98" width="32" height="4" rx="2" fill={C.red500} />
              <rect x="84" y="106" width="22" height="3" rx="1.5" fill={C.ink3} opacity="0.5" />
              <rect x="82" y="48" width="36" height="26" rx="6" fill={C.red500} />
              <rect x="90" y="34" width="20" height="18" rx="4" fill={C.red600} />
              <circle cx="150" cy="60" r="20" fill="none" stroke={C.red300} strokeWidth="2" className="anim-drift" />
              <circle cx="45" cy="130" r="14" fill={C.red100} className="anim-drift" style={{ animationDelay: "1s" }} />
              <circle cx="155" cy="150" r="7" fill={C.red500} opacity="0.85" className="anim-drift" style={{ animationDelay: "2s" }} />
              <path d="M30 40 L38 40 M34 36 L34 44" stroke={C.red400} strokeWidth="2" strokeLinecap="round" />
              <path d="M160 100 L168 100 M164 96 L164 104" stroke={C.red400} strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   TRUST STRIP
--------------------------------------------------------------- */
function TrustStrip() {
  const stats = [
    { n: "54+", l: "Years of experience" },
    { n: "600+", l: "Speciality chemicals" },
    { n: "28,000+", l: "Clients worldwide" },
    { n: "14", l: "Product categories" },
  ];
  return (
    <section style={{ background: C.ink, color: "#fff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "34px 20px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }} className="stats-grid">
        {stats.map((s) => (
          <div key={s.l} style={{ textAlign: "center" }}>
            <div className="f-display" style={{ fontSize: 28, fontWeight: 700, color: C.red300 }}>{s.n}</div>
            <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   CATEGORY GRID
--------------------------------------------------------------- */
function CategorySection({ setPage, setSelectedCategory, title = "Shop by category", limit }) {
  const list = limit ? CATEGORIES.slice(0, limit) : CATEGORIES;
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "58px 20px" }}>
      <SectionHead eyebrow="Categories" title={title} sub="Fourteen product families covering hygiene, home care, industrial and speciality applications." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="cat-grid">
        {list.map((c) => {
          const count = PRODUCTS.filter((p) => p.category === c.id).length;
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              onClick={() => { setSelectedCategory(c.id); setPage("shop"); window.scrollTo(0, 0); }}
              className="card-hover"
              style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: "22px 18px", cursor: "pointer", background: "#fff", display: "flex", flexDirection: "column", gap: 10 }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 10, background: C.red50, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} color={C.red600} />
              </div>
              <div className="f-display" style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: C.ink3, lineHeight: 1.4, flex: 1 }}>{c.desc}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <span className="f-mono" style={{ fontSize: 11, color: C.ink3 }}>{count} products</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.red600, display: "flex", alignItems: "center", gap: 3 }}>Explore <ChevronRight size={13} /></span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, sub, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 30, gap: 20, flexWrap: "wrap" }}>
      <div>
        <div className="f-mono" style={{ fontSize: 11.5, fontWeight: 500, color: C.red600, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>{eyebrow}</div>
        <h2 className="f-display" style={{ fontSize: "clamp(22px,3vw,32px)", fontWeight: 700, margin: 0, letterSpacing: -0.5 }}>{title}</h2>
        {sub && <p style={{ fontSize: 14.5, color: C.ink3, marginTop: 8, maxWidth: 560 }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------------------------------------------------------------
   WHY CHEMTEX
--------------------------------------------------------------- */
function WhyChemtex() {
  const items = [
    { icon: Award, t: "Industry expertise", d: "Over five decades of speciality chemical manufacturing experience across sectors." },
    { icon: ShieldCheck, t: "Quality & certifications", d: "Formulated and tested to consistent quality standards batch after batch." },
    { icon: FlaskConical, t: "Innovation", d: "600+ active formulations spanning hygiene, agri, industrial and home care." },
    { icon: Users, t: "Customer support", d: "Dedicated order and technical support for institutional and retail buyers." },
  ];
  return (
    <section style={{ background: C.cream }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "58px 20px" }}>
        <SectionHead eyebrow="Why Chemtex" title="Chemical expertise you can trust" sub="CHEMTEX Speciality Limited has supplied professional-grade chemical solutions to institutions and households for over 54 years." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }} className="why-grid">
          {items.map((it) => (
            <div key={it.t} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 14, padding: 22 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: C.red500, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <it.icon size={19} color="#fff" />
              </div>
              <div className="f-display" style={{ fontWeight: 600, fontSize: 15.5, marginBottom: 6 }}>{it.t}</div>
              <div style={{ fontSize: 13, color: C.ink3, lineHeight: 1.5 }}>{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   SUPPORT STRIP
--------------------------------------------------------------- */
function SupportStrip() {
  const items = [
    { icon: MessageCircle, t: "Fast support", d: "WhatsApp or call our team" },
    { icon: Package, t: "Order queries", d: "Dedicated order support desk" },
    { icon: LockKeyhole, t: "Secure payment", d: "Encrypted, PCI-aware checkout" },
  ];
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px 58px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="why-grid">
        {items.map((it) => (
          <div key={it.t} style={{ display: "flex", gap: 14, alignItems: "center", border: `1px solid ${C.line}`, borderRadius: 14, padding: "18px 20px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: C.red50, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <it.icon size={20} color={C.red600} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{it.t}</div>
              <div style={{ fontSize: 12.5, color: C.ink3 }}>{it.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   FOOTER
--------------------------------------------------------------- */
function Footer({ setPage, setSelectedCategory }) {
  const shop = ["Cleaning & Hygiene", "General Chemicals", "Garden Care", "Pool Care", "Utility Chemicals", "Infection Control", "Kitchen Care", "Bathroom Care", "Room Care"];
  return (
    <footer style={{ background: C.ink, color: "rgba(255,255,255,0.85)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 20px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr", gap: 32 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: C.red500, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FlaskConical size={16} color="#fff" />
              </div>
              <span className="f-display" style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>CHEMTEX</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 280, color: "rgba(255,255,255,0.6)" }}>
              Speciality chemicals and professional cleaning solutions from CHEMTEX Speciality Limited — 54+ years of chemical expertise.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <div key={i} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Icon size={14} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13, marginBottom: 14, letterSpacing: 0.4 }}>SHOP</div>
            {shop.map((s) => (
              <div key={s} onClick={() => { const c = CATEGORIES.find((x) => x.name === s); if (c) setSelectedCategory(c.id); setPage("shop"); window.scrollTo(0, 0); }} style={{ fontSize: 13, padding: "5px 0", cursor: "pointer", color: "rgba(255,255,255,0.65)" }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13, marginBottom: 14, letterSpacing: 0.4 }}>COMPANY</div>
            {["About Us", "Sustainability", "Health & Safety", "Partner With Us", "Contact"].map((s) => (
              <div key={s} style={{ fontSize: 13, padding: "5px 0", cursor: "pointer", color: "rgba(255,255,255,0.65)" }}>{s}</div>
            ))}
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13, margin: "18px 0 10px", letterSpacing: 0.4 }}>SUPPORT</div>
            {["FAQs", "Shipping & Returns", "Terms & Conditions", "Privacy Policy"].map((s) => (
              <div key={s} style={{ fontSize: 13, padding: "5px 0", cursor: "pointer", color: "rgba(255,255,255,0.65)" }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 13, marginBottom: 14, letterSpacing: 0.4 }}>STAY UPDATED</div>
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>Get product updates and offers in your inbox.</p>
            <div style={{ display: "flex", gap: 8 }}>
              <input placeholder="Email address" style={{ flex: 1, minWidth: 0, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, padding: "9px 10px", color: "#fff", fontSize: 12.5, outline: "none" }} />
              <button style={{ background: C.red500, border: "none", borderRadius: 7, padding: "0 12px", cursor: "pointer" }}><ArrowRight size={15} color="#fff" /></button>
            </div>
            <div style={{ marginTop: 20, fontSize: 12.5, color: "rgba(255,255,255,0.65)", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ display: "flex", gap: 7, alignItems: "flex-start" }}><MapPin size={14} style={{ marginTop: 2, flexShrink: 0 }} /> Kolkata, West Bengal, India</span>
              <span style={{ display: "flex", gap: 7, alignItems: "center" }}><Mail size={14} /> support@chemtex.shop</span>
              <span style={{ display: "flex", gap: 7, alignItems: "center" }}><Phone size={14} /> +91 98300 00000</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: 40, paddingTop: 18, display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,0.5)", flexWrap: "wrap", gap: 8 }}>
          <span>© 2026 Chemtex Speciality Limited. All rights reserved.</span>
          <span>Built for CHEMTEX.SHOP — Phase 1 UI/UX demo</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------
   SHOP PAGE
--------------------------------------------------------------- */
function ShopPage({ selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, onOpen, onAdd, onWish, wishlist, onQuick }) {
  const [sort, setSort] = useState("popularity");
  const [priceMax, setPriceMax] = useState(6000);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [onlyStock, setOnlyStock] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [page, setPageNum] = useState(1);
  const PER_PAGE = 9;

  useEffect(() => setPageNum(1), [selectedCategory, searchQuery, sort, priceMax, onlyOffers, onlyStock]);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCategory) list = list.filter((p) => p.category === selectedCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)) || catName(p.category).toLowerCase().includes(q));
    }
    list = list.filter((p) => p.price <= priceMax);
    if (onlyOffers) list = list.filter((p) => p.discount >= 15);
    if (onlyStock) list = list.filter((p) => p.stock > 0);

    switch (sort) {
      case "newest": list.sort((a, b) => b.id - a.id); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "priceAsc": list.sort((a, b) => a.price - b.price); break;
      case "priceDesc": list.sort((a, b) => b.price - a.price); break;
      default: list.sort((a, b) => (b.bestseller === a.bestseller ? b.reviews - a.reviews : b.bestseller ? 1 : -1));
    }
    return list;
  }, [selectedCategory, searchQuery, sort, priceMax, onlyOffers, onlyStock]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const FilterPanel = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}><SlidersHorizontal size={14} /> CATEGORY</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, maxHeight: 320, overflowY: "auto" }}>
          <button onClick={() => setSelectedCategory(null)} style={{ textAlign: "left", background: "none", border: "none", padding: "6px 0", fontSize: 13, cursor: "pointer", color: !selectedCategory ? C.red600 : C.ink2, fontWeight: !selectedCategory ? 700 : 400 }}>All products ({PRODUCTS.length})</button>
          {CATEGORIES.map((c) => {
            const n = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <button key={c.id} onClick={() => setSelectedCategory(c.id)} style={{ textAlign: "left", background: "none", border: "none", padding: "6px 0", fontSize: 13, cursor: "pointer", color: selectedCategory === c.id ? C.red600 : C.ink2, fontWeight: selectedCategory === c.id ? 700 : 400, display: "flex", justifyContent: "space-between" }}>
                <span>{c.name}</span><span style={{ color: C.ink3 }}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>MAX PRICE — ₹{priceMax.toLocaleString("en-IN")}</div>
        <input type="range" min={150} max={6000} step={50} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} style={{ width: "100%" }} />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>AVAILABILITY & OFFERS</div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>
          <input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)} /> In stock only
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
          <input type="checkbox" checked={onlyOffers} onChange={(e) => setOnlyOffers(e.target.checked)} /> Special offers (15%+ off)
        </label>
      </div>
      <button onClick={() => { setSelectedCategory(null); setSearchQuery(""); setPriceMax(6000); setOnlyOffers(false); setOnlyStock(false); }} style={{ background: "none", border: `1px solid ${C.line2}`, borderRadius: 8, padding: "9px", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>
        Clear all filters
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 20px 70px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: selectedCategory ? catName(selectedCategory) : "Shop" }]} setPage={() => {}} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 22, gap: 16, flexWrap: "wrap" }}>
        <div>
          <h1 className="f-display" style={{ fontSize: 28, fontWeight: 700, margin: "6px 0 4px" }}>{selectedCategory ? catName(selectedCategory) : "All products"}</h1>
          <span style={{ fontSize: 13, color: C.ink3 }}>{filtered.length} product{filtered.length !== 1 ? "s" : ""} found{searchQuery ? ` for "${searchQuery}"` : ""}</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setMobileFilters(true)} className="show-mobile" style={{ display: "none", alignItems: "center", gap: 6, border: `1px solid ${C.line2}`, borderRadius: 8, padding: "9px 12px", background: "#fff", fontSize: 13, cursor: "pointer" }}>
            <SlidersHorizontal size={14} /> Filters
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: `1px solid ${C.line2}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, background: "#fff", cursor: "pointer" }}>
            <option value="popularity">Sort: Popularity</option>
            <option value="newest">Sort: Newest</option>
            <option value="rating">Sort: Rating</option>
            <option value="priceAsc">Sort: Price — Low to High</option>
            <option value="priceDesc">Sort: Price — High to Low</option>
          </select>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 32 }} className="shop-grid">
        <aside className="hide-mobile">
          <FilterPanel />
        </aside>

        <div>
          {paged.length === 0 ? (
            <EmptyState title="No products match these filters" sub="Try widening your price range or clearing a filter." action={() => { setSelectedCategory(null); setSearchQuery(""); setPriceMax(6000); setOnlyOffers(false); setOnlyStock(false); }} />
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="prod-grid">
                {paged.map((p) => (
                  <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} onWish={onWish} wished={wishlist.includes(p.id)} onQuick={onQuick} />
                ))}
              </div>
              {totalPages > 1 && (
                <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 34 }}>
                  <PageBtn onClick={() => setPageNum((n) => Math.max(1, n - 1))} disabled={page === 1}><ChevronLeft size={15} /></PageBtn>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <PageBtn key={i} onClick={() => setPageNum(i + 1)} active={page === i + 1}>{i + 1}</PageBtn>
                  ))}
                  <PageBtn onClick={() => setPageNum((n) => Math.min(totalPages, n + 1))} disabled={page === totalPages}><ChevronRight size={15} /></PageBtn>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {mobileFilters && (
        <div style={{ position: "fixed", inset: 0, zIndex: 80, display: "flex" }}>
          <div onClick={() => setMobileFilters(false)} style={{ position: "absolute", inset: 0, background: "rgba(27,21,18,0.5)" }} />
          <div className="anim-slideIn" style={{ marginLeft: "auto", width: "82%", maxWidth: 320, background: "#fff", height: "100%", padding: 20, overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <span style={{ fontWeight: 700 }}>Filters</span>
              <button onClick={() => setMobileFilters(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}

function PageBtn({ children, onClick, active, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${active ? C.red500 : C.line2}`, background: active ? C.red500 : "#fff", color: active ? "#fff" : disabled ? C.line2 : C.ink, fontWeight: 600, fontSize: 13, cursor: disabled ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {children}
    </button>
  );
}

function Breadcrumb({ items, setPage }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.ink3, marginBottom: 10, flexWrap: "wrap" }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={12} />}
          {it.p ? <span onClick={() => setPage(it.p)} style={{ cursor: "pointer" }}>{it.l}</span> : <span style={{ color: C.ink }}>{it.l}</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function EmptyState({ title, sub, action, actionLabel = "Clear filters" }) {
  return (
    <div style={{ textAlign: "center", padding: "70px 20px", border: `1px dashed ${C.line2}`, borderRadius: 16 }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.red50, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <Search size={24} color={C.red500} />
      </div>
      <div className="f-display" style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13.5, color: C.ink3, marginBottom: 20 }}>{sub}</div>
      {action && <GhostButton onClick={action}>{actionLabel}</GhostButton>}
    </div>
  );
}

/* ---------------------------------------------------------------
   PRODUCT DETAIL PAGE
--------------------------------------------------------------- */
function ProductDetail({ product, setPage, onAdd, onBuyNow, onWish, wished, onOpen, recentlyViewed }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("Description");
  const tabs = ["Description", "Specifications", "Applications", "Usage Information", "Safety Information", "Shipping Information", "Reviews"];
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const together = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);

  useEffect(() => window.scrollTo(0, 0), [product.id]);

  const tabContent = {
    Description: <p style={{ fontSize: 14, lineHeight: 1.7, color: C.ink2 }}>{product.desc}</p>,
    Specifications: (
      <table style={{ width: "100%", fontSize: 13.5, borderCollapse: "collapse" }}>
        <tbody>
          {[["SKU", product.sku], ["Pack size", product.pack], ["Type", product.type], ["Key specification", product.spec], ["Category", catName(product.category)], ["Stock", `${product.stock} units available`]].map(([k, v]) => (
            <tr key={k} style={{ borderBottom: `1px solid ${C.line}` }}>
              <td style={{ padding: "10px 0", color: C.ink3, width: "40%" }}>{k}</td>
              <td style={{ padding: "10px 0", fontWeight: 600 }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
    Applications: <p style={{ fontSize: 14, lineHeight: 1.7, color: C.ink2 }}>Suited for {catName(product.category).toLowerCase()} applications in institutional, commercial and household settings. Dilution and dosage should follow the on-pack instructions for the specific surface or use-case.</p>,
    "Usage Information": (
      <ul style={{ fontSize: 14, lineHeight: 1.9, color: C.ink2, paddingLeft: 18, margin: 0 }}>
        <li>Shake or stir gently before use if the product has settled.</li>
        <li>Follow the dilution ratio on the product label for your application.</li>
        <li>Test on a small inconspicuous area before first full use.</li>
        <li>Store in a cool, dry place away from direct sunlight.</li>
      </ul>
    ),
    "Safety Information": (
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: C.red50, border: `1px solid ${C.red100}`, borderRadius: 10, padding: 14 }}>
        <ShieldAlert size={18} color={C.red600} style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 13.5, lineHeight: 1.7, color: C.ink2, margin: 0 }}>
          Keep out of reach of children. Avoid contact with eyes and prolonged skin contact — use gloves where recommended. Do not mix with other chemicals unless directed. Refer to the product Safety Data Sheet (SDS) for full handling and first-aid guidance.
        </p>
      </div>
    ),
    "Shipping Information": (
      <ul style={{ fontSize: 14, lineHeight: 1.9, color: C.ink2, paddingLeft: 18, margin: 0 }}>
        <li>Dispatched within 24–48 hours of order confirmation.</li>
        <li>Standard delivery in 3–6 business days depending on location.</li>
        <li>Chemical packaging is leak-tested and secured for transit.</li>
        <li>Free shipping on orders above ₹1,999.</li>
      </ul>
    ),
    Reviews: (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="f-display" style={{ fontSize: 34, fontWeight: 700 }}>{product.rating}</span>
          <div>
            <Stars rating={product.rating} size={15} />
            <div style={{ fontSize: 12.5, color: C.ink3, marginTop: 3 }}>Based on {product.reviews} verified reviews</div>
          </div>
        </div>
        {[{ n: "Rajesh M.", t: "Works exactly as described. Reordering for our facility.", r: 5 }, { n: "Priya S.", t: "Good value for the pack size, fast delivery.", r: 4 }].map((rv) => (
          <div key={rv.n} style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 600, fontSize: 13.5 }}>{rv.n}</span>
              <Stars rating={rv.r} size={12} />
            </div>
            <p style={{ fontSize: 13, color: C.ink2, marginTop: 4 }}>{rv.t}</p>
          </div>
        ))}
      </div>
    ),
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px 70px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: catName(product.category), p: "shop" }, { l: product.name }]} setPage={setPage} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 46, marginTop: 14 }} className="pdp-grid">
        <div>
          <div style={{ background: C.cream, borderRadius: 18, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 0", position: "relative" }}>
            {product.bestseller && <span style={{ position: "absolute", top: 16, left: 16 }}><Badge>Bestseller</Badge></span>}
            <ProductArt product={product} size={220} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 64, height: 64, borderRadius: 10, background: C.cream, border: `1px solid ${i === 0 ? C.red400 : C.line}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ProductArt product={product} size={40} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="f-mono" style={{ fontSize: 11.5, color: C.red600, fontWeight: 600, letterSpacing: 0.5 }}>{catName(product.category)}</span>
          <h1 className="f-display" style={{ fontSize: 27, fontWeight: 700, margin: "8px 0 10px", lineHeight: 1.2 }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Stars rating={product.rating} /> <span style={{ fontSize: 13, color: C.ink3 }}>{product.rating} ({product.reviews} reviews)</span></div>
            <span className="f-mono" style={{ fontSize: 12, color: C.ink3 }}>SKU: {product.sku}</span>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: product.stock > 0 ? C.red700 : C.ink3, display: "flex", alignItems: "center", gap: 4 }}>
              <CircleCheck size={13} /> {product.stock > 0 ? `In stock (${product.stock} units)` : "Out of stock"}
            </span>
          </div>

          <div style={{ padding: "16px 0", borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, marginBottom: 16 }}>
            <PriceTag price={product.price} mrp={product.mrp} discount={product.discount} size="lg" />
            <div style={{ fontSize: 12.5, color: C.ink3, marginTop: 6 }}>Inclusive of all taxes · Pack: {product.pack}</div>
          </div>

          <p style={{ fontSize: 14, color: C.ink2, lineHeight: 1.7, marginBottom: 20 }}>{product.short}</p>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.line2}`, borderRadius: 8 }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 38, height: 40, background: "none", border: "none", cursor: "pointer" }}><Minus size={14} /></button>
              <span style={{ width: 34, textAlign: "center", fontWeight: 600, fontSize: 14 }}>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} style={{ width: 38, height: 40, background: "none", border: "none", cursor: "pointer" }}><Plus size={14} /></button>
            </div>
            <button onClick={() => onWish(product.id)} style={{ display: "flex", alignItems: "center", gap: 7, background: "none", border: `1.5px solid ${C.line2}`, borderRadius: 8, padding: "10px 16px", cursor: "pointer", fontSize: 13.5, fontWeight: 600 }}>
              <Heart size={16} fill={wished ? C.red500 : "none"} color={wished ? C.red500 : C.ink} /> {wished ? "Wishlisted" : "Wishlist"}
            </button>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <PrimaryButton onClick={() => onAdd(product, qty)} style={{ flex: 1, minWidth: 160 }}><ShoppingCart size={16} /> Add to cart</PrimaryButton>
            <GhostButton onClick={() => onBuyNow(product, qty)} style={{ flex: 1, minWidth: 160 }}>Buy now</GhostButton>
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 22, flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.ink3 }}><Truck size={15} color={C.red500} /> Free shipping over ₹1,999</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.ink3 }}><RotateCcw size={15} color={C.red500} /> Easy 7-day returns</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.ink3 }}><ShieldCheck size={15} color={C.red500} /> Quality assured</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 54 }}>
        <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${C.line}`, overflowX: "auto" }}>
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "12px 16px", background: "none", border: "none", borderBottom: `2px solid ${tab === t ? C.red500 : "transparent"}`, color: tab === t ? C.red600 : C.ink2, fontWeight: 600, fontSize: 13.5, cursor: "pointer", whiteSpace: "nowrap" }}>
              {t}
            </button>
          ))}
        </div>
        <div style={{ padding: "24px 4px", maxWidth: 720 }}>{tabContent[tab]}</div>
      </div>

      {together.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <SectionHead eyebrow="Bundle & save" title="Frequently bought together" />
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            {[product, ...together].map((p, i) => (
              <React.Fragment key={p.id}>
                <div onClick={() => onOpen(p)} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 12, width: 150, cursor: "pointer", textAlign: "center" }}>
                  <ProductArt product={p} size={54} />
                  <div style={{ fontSize: 12, fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 4 }}>₹{p.price}</div>
                </div>
                {i < together.length && <Plus size={16} color={C.ink3} />}
              </React.Fragment>
            ))}
            <PrimaryButton onClick={() => { onAdd(product, 1); together.forEach((t) => onAdd(t, 1)); }} style={{ marginLeft: 8 }}>
              Add all to cart — ₹{[product, ...together].reduce((s, p) => s + p.price, 0).toLocaleString("en-IN")}
            </PrimaryButton>
          </div>
        </div>
      )}

      {related.length > 0 && (
        <div style={{ marginTop: 48 }}>
          <SectionHead eyebrow="You may also like" title="Related products" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="cat-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={(pr) => onAdd(pr, 1)} onWish={onWish} wished={wished === p.id} onQuick={() => onOpen(p)} />
            ))}
          </div>
        </div>
      )}

      {recentlyViewed.filter((r) => r.id !== product.id).length > 0 && (
        <div style={{ marginTop: 48 }}>
          <SectionHead eyebrow="History" title="Recently viewed" />
          <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 6 }}>
            {recentlyViewed.filter((r) => r.id !== product.id).map((p) => (
              <div key={p.id} onClick={() => onOpen(p)} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 12, width: 140, flexShrink: 0, cursor: "pointer", textAlign: "center" }}>
                <ProductArt product={p} size={48} />
                <div style={{ fontSize: 11.5, fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>₹{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   QUICK VIEW MODAL
--------------------------------------------------------------- */
function QuickView({ product, onClose, onAdd, onOpenFull, onWish, wished }) {
  const [qty, setQty] = useState(1);
  if (!product) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 90, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(27,21,18,0.55)" }} />
      <div className="anim-fadeUp" style={{ position: "relative", background: "#fff", borderRadius: 18, maxWidth: 680, width: "100%", padding: 26, display: "grid", gridTemplateColumns: "220px 1fr", gap: 24, maxHeight: "88vh", overflowY: "auto" }} >
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: C.cream, border: "none", borderRadius: 999, width: 30, height: 30, cursor: "pointer" }}><X size={16} /></button>
        <div style={{ background: C.cream, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ProductArt product={product} size={140} />
        </div>
        <div>
          <span className="f-mono" style={{ fontSize: 11, color: C.red600, fontWeight: 600 }}>{catName(product.category)}</span>
          <h3 className="f-display" style={{ fontSize: 20, fontWeight: 700, margin: "6px 0 8px" }}>{product.name}</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}><Stars rating={product.rating} /> <span style={{ fontSize: 12.5, color: C.ink3 }}>({product.reviews})</span></div>
          <PriceTag price={product.price} mrp={product.mrp} discount={product.discount} size="lg" />
          <p style={{ fontSize: 13.5, color: C.ink2, lineHeight: 1.6, margin: "12px 0" }}>{product.short}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.line2}`, borderRadius: 8 }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 34, height: 36, background: "none", border: "none", cursor: "pointer" }}><Minus size={13} /></button>
              <span style={{ width: 30, textAlign: "center", fontWeight: 600, fontSize: 13 }}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} style={{ width: 34, height: 36, background: "none", border: "none", cursor: "pointer" }}><Plus size={13} /></button>
            </div>
            <button onClick={() => onWish(product.id)} style={{ background: "none", border: `1.5px solid ${C.line2}`, borderRadius: 8, padding: "8px 12px", cursor: "pointer" }}>
              <Heart size={15} fill={wished ? C.red500 : "none"} color={wished ? C.red500 : C.ink} />
            </button>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <PrimaryButton onClick={() => { onAdd(product, qty); onClose(); }} style={{ flex: 1 }}>Add to cart</PrimaryButton>
            <GhostButton onClick={() => { onOpenFull(product); onClose(); }} style={{ flex: 1 }}>Full details</GhostButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CART DRAWER
--------------------------------------------------------------- */
function CartDrawer({ open, onClose, cart, updateQty, removeItem, subtotal, setPage }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 95, display: "flex" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(27,21,18,0.5)" }} />
      <div className="anim-slideIn" style={{ marginLeft: "auto", width: 400, maxWidth: "92vw", background: "#fff", height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "18px 20px", borderBottom: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="f-display" style={{ fontWeight: 700, fontSize: 17 }}>Your cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 20px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 10px" }}>
              <ShoppingCart size={34} color={C.line2} />
              <p style={{ fontSize: 13.5, color: C.ink3, marginTop: 10 }}>Your cart is empty.</p>
              <GhostButton onClick={() => { onClose(); setPage("shop"); }} style={{ marginTop: 14 }}>Browse products</GhostButton>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: `1px solid ${C.line}` }}>
                <div style={{ background: C.cream, borderRadius: 10, width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ProductArt product={item} size={36} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{item.name}</div>
                  <div style={{ fontSize: 11.5, color: C.ink3, margin: "3px 0 6px" }}>{item.pack}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.line2}`, borderRadius: 7 }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 24, height: 26, background: "none", border: "none", cursor: "pointer" }}><Minus size={11} /></button>
                      <span style={{ width: 22, textAlign: "center", fontSize: 12, fontWeight: 600 }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 24, height: 26, background: "none", border: "none", cursor: "pointer" }}><Plus size={11} /></button>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 13.5 }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", alignSelf: "flex-start" }}><Trash2 size={15} color={C.ink3} /></button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: 20, borderTop: `1px solid ${C.line}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 6, color: C.ink3 }}>
              <span>Subtotal</span><span style={{ color: C.ink, fontWeight: 700 }}>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div style={{ fontSize: 11.5, color: C.ink3, marginBottom: 14 }}>Shipping and taxes calculated at checkout.</div>
            <PrimaryButton full onClick={() => { onClose(); setPage("cart"); }}>View cart & checkout <ArrowRight size={15} /></PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CART PAGE
--------------------------------------------------------------- */
function CartPage({ cart, updateQty, removeItem, subtotal, setPage }) {
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 20px 80px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: "Cart" }]} setPage={setPage} />
      <h1 className="f-display" style={{ fontSize: 27, fontWeight: 700, margin: "8px 0 24px" }}>Your cart</h1>
      {cart.length === 0 ? (
        <EmptyState title="Your cart is empty" sub="Add some products to get started." action={() => setPage("shop")} actionLabel="Browse products" />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 30 }} className="cart-grid">
          <div>
            {cart.map((item) => (
              <div key={item.id} style={{ display: "flex", gap: 16, padding: "18px 0", borderBottom: `1px solid ${C.line}`, alignItems: "center" }}>
                <div style={{ background: C.cream, borderRadius: 12, width: 76, height: 76, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ProductArt product={item} size={48} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="f-display" style={{ fontWeight: 600, fontSize: 14.5 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: C.ink3, margin: "3px 0" }}>{item.pack} · SKU {item.sku}</div>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>₹{item.price.toLocaleString("en-IN")}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.line2}`, borderRadius: 8 }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 30, height: 32, background: "none", border: "none", cursor: "pointer" }}><Minus size={12} /></button>
                  <span style={{ width: 28, textAlign: "center", fontSize: 13, fontWeight: 600 }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 30, height: 32, background: "none", border: "none", cursor: "pointer" }}><Plus size={12} /></button>
                </div>
                <span style={{ fontWeight: 700, fontSize: 14.5, width: 80, textAlign: "right" }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer" }}><Trash2 size={16} color={C.ink3} /></button>
              </div>
            ))}
          </div>
          <div style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: 22, height: "fit-content", position: "sticky", top: 100 }}>
            <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Order summary</div>
            <Row l="Subtotal" v={`₹${subtotal.toLocaleString("en-IN")}`} />
            <Row l="Shipping" v={shipping === 0 ? "Free" : `₹${shipping}`} />
            <Row l="Estimated tax (18%)" v={`₹${tax.toLocaleString("en-IN")}`} />
            <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 10, paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontWeight: 700 }}>Grand total</span>
              <span className="f-display" style={{ fontWeight: 700, fontSize: 20 }}>₹{total.toLocaleString("en-IN")}</span>
            </div>
            <PrimaryButton full onClick={() => setPage("checkout")} style={{ marginTop: 18 }}>Proceed to checkout <ArrowRight size={15} /></PrimaryButton>
            <div style={{ fontSize: 11.5, color: C.ink3, marginTop: 12, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}><LockKeyhole size={12} /> Secure encrypted checkout</div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ l, v }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "5px 0", color: C.ink2 }}>
      <span>{l}</span><span style={{ fontWeight: 600, color: C.ink }}>{v}</span>
    </div>
  );
}

/* ---------------------------------------------------------------
   CHECKOUT
--------------------------------------------------------------- */
function CheckoutPage({ cart, subtotal, setPage, onPlaceOrder }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", state: "", pin: "", payment: "card" });
  const [errors, setErrors] = useState({});
  const shipping = subtotal >= 1999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validateStep = (s) => {
    const e = {};
    if (s === 1) {
      if (!form.name.trim()) e.name = "Enter your full name";
      if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
      if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a 10-digit phone number";
    }
    if (s === 2) {
      if (!form.address.trim()) e.address = "Enter your delivery address";
      if (!form.city.trim()) e.city = "Enter your city";
      if (!form.state.trim()) e.state = "Enter your state";
      if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a 6-digit PIN code";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep(step)) setStep((s) => s + 1); };

  const steps = ["Customer info", "Delivery address", "Payment", "Review"];

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "60px 20px" }}>
        <EmptyState title="Nothing to check out" sub="Your cart is empty — add products before checking out." action={() => setPage("shop")} actionLabel="Browse products" />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 20px 80px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: "Cart", p: "cart" }, { l: "Checkout" }]} setPage={setPage} />
      <h1 className="f-display" style={{ fontSize: 26, fontWeight: 700, margin: "8px 0 24px" }}>Checkout</h1>

      <div style={{ display: "flex", gap: 6, marginBottom: 30, flexWrap: "wrap" }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 600, color: step === i + 1 ? C.red600 : step > i + 1 ? C.ink : C.ink3 }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: step > i + 1 ? C.red500 : step === i + 1 ? C.red50 : C.cream, color: step > i + 1 ? "#fff" : step === i + 1 ? C.red600 : C.ink3, border: step === i + 1 ? `1.5px solid ${C.red500}` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>
              {step > i + 1 ? <Check size={12} /> : i + 1}
            </span>
            {s}
            {i < steps.length - 1 && <ChevronRight size={13} color={C.line2} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 30 }} className="cart-grid">
        <div style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: 26 }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>Customer information</div>
              <Field label="Full name" value={form.name} onChange={(v) => update("name", v)} error={errors.name} placeholder="Ananya Sharma" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }} className="two-col">
                <Field label="Email" value={form.email} onChange={(v) => update("email", v)} error={errors.email} placeholder="you@company.com" />
                <Field label="Phone" value={form.phone} onChange={(v) => update("phone", v)} error={errors.phone} placeholder="9830000000" />
              </div>
              <PrimaryButton onClick={next} style={{ alignSelf: "flex-start", marginTop: 6 }}>Continue to address <ArrowRight size={14} /></PrimaryButton>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>Delivery address</div>
              <Field label="Address" value={form.address} onChange={(v) => update("address", v)} error={errors.address} placeholder="House no., street, area" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }} className="three-col">
                <Field label="City" value={form.city} onChange={(v) => update("city", v)} error={errors.city} placeholder="Kolkata" />
                <Field label="State" value={form.state} onChange={(v) => update("state", v)} error={errors.state} placeholder="West Bengal" />
                <Field label="PIN code" value={form.pin} onChange={(v) => update("pin", v)} error={errors.pin} placeholder="700001" />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <GhostButton onClick={() => setStep(1)}><ChevronLeft size={14} /> Back</GhostButton>
                <PrimaryButton onClick={next}>Continue to payment <ArrowRight size={14} /></PrimaryButton>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>Payment method</div>
              {[{ id: "card", l: "Credit / Debit card" }, { id: "upi", l: "UPI" }, { id: "cod", l: "Cash on delivery" }].map((opt) => (
                <label key={opt.id} style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${form.payment === opt.id ? C.red500 : C.line2}`, borderRadius: 10, padding: "12px 14px", cursor: "pointer", background: form.payment === opt.id ? C.red50 : "#fff" }}>
                  <input type="radio" checked={form.payment === opt.id} onChange={() => update("payment", opt.id)} />
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{opt.l}</span>
                </label>
              ))}
              <div style={{ fontSize: 12, color: C.ink3, display: "flex", alignItems: "center", gap: 6 }}><LockKeyhole size={13} /> Payment gateway is client-configurable — abstracted via PaymentService.</div>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <GhostButton onClick={() => setStep(2)}><ChevronLeft size={14} /> Back</GhostButton>
                <PrimaryButton onClick={() => setStep(4)}>Review order <ArrowRight size={14} /></PrimaryButton>
              </div>
            </div>
          )}
          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>Review your order</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.ink3, marginBottom: 4 }}>SHIP TO</div>
                <div style={{ fontSize: 13.5 }}>{form.name} · {form.phone}<br />{form.address}, {form.city}, {form.state} {form.pin}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.ink3, marginBottom: 4 }}>PAYMENT</div>
                <div style={{ fontSize: 13.5, textTransform: "capitalize" }}>{form.payment === "cod" ? "Cash on delivery" : form.payment === "upi" ? "UPI" : "Credit / Debit card"}</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <GhostButton onClick={() => setStep(3)}><ChevronLeft size={14} /> Back</GhostButton>
                <PrimaryButton onClick={() => onPlaceOrder(form, total)}>Place order — ₹{total.toLocaleString("en-IN")}</PrimaryButton>
              </div>
            </div>
          )}
        </div>

        <div style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: 20, height: "fit-content" }}>
          <div className="f-display" style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Order summary</div>
          {cart.map((it) => (
            <div key={it.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "5px 0", color: C.ink2 }}>
              <span>{it.name} × {it.qty}</span><span style={{ fontWeight: 600 }}>₹{(it.price * it.qty).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 10, paddingTop: 10 }}>
            <Row l="Subtotal" v={`₹${subtotal.toLocaleString("en-IN")}`} />
            <Row l="Shipping" v={shipping === 0 ? "Free" : `₹${shipping}`} />
            <Row l="Tax (18%)" v={`₹${tax.toLocaleString("en-IN")}`} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontWeight: 700 }}>
              <span>Total</span><span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder }) {
  return (
    <div>
      <label style={{ fontSize: 12, fontWeight: 600, color: C.ink2, display: "block", marginBottom: 5 }}>{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", border: `1.5px solid ${error ? C.red500 : C.line2}`, borderRadius: 8, padding: "10px 12px", fontSize: 13.5, outline: "none", fontFamily: "Inter" }}
      />
      {error && <div style={{ fontSize: 11.5, color: C.red600, marginTop: 4 }}>{error}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------
   ORDER CONFIRMATION
--------------------------------------------------------------- */
function OrderConfirmation({ order, setPage }) {
  if (!order) return null;
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.red50, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <Check size={30} color={C.red500} />
      </div>
      <h1 className="f-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Order confirmed</h1>
      <p style={{ fontSize: 14, color: C.ink3, marginBottom: 22 }}>Thanks {order.form.name.split(" ")[0]} — your order has been placed successfully.</p>
      <div style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: 22, textAlign: "left" }}>
        <Row l="Order number" v={order.id} />
        <Row l="Order status" v="Confirmed" />
        <Row l="Payment method" v={order.form.payment === "cod" ? "Cash on delivery" : order.form.payment === "upi" ? "UPI" : "Card"} />
        <Row l="Total paid" v={`₹${order.total.toLocaleString("en-IN")}`} />
        <Row l="Delivering to" v={`${order.form.city}, ${order.form.state} ${order.form.pin}`} />
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 26 }}>
        <GhostButton onClick={() => setPage("shop")}>Continue shopping</GhostButton>
        <PrimaryButton onClick={() => setPage("account")}>View order status</PrimaryButton>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ACCOUNT / ORDERS (stub dashboard)
--------------------------------------------------------------- */
function AccountPage({ user, orders, setPage }) {
  const statusColor = { Confirmed: C.red600, Processing: C.red600, Shipped: C.ink, Delivered: C.ink };
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 20px 80px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: "My account" }]} setPage={setPage} />
      <h1 className="f-display" style={{ fontSize: 26, fontWeight: 700, margin: "8px 0 24px" }}>{user ? `Welcome back, ${user.name.split(" ")[0]}` : "My account"}</h1>
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 28 }} className="shop-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {["Dashboard", "Orders", "Addresses", "Wishlist", "Account settings"].map((t, i) => (
            <div key={t} style={{ padding: "10px 12px", borderRadius: 8, fontSize: 13.5, fontWeight: 600, background: i === 1 ? C.red50 : "transparent", color: i === 1 ? C.red600 : C.ink2, cursor: "pointer" }}>{t}</div>
          ))}
        </div>
        <div>
          <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Order history</div>
          {orders.length === 0 ? (
            <EmptyState title="No orders yet" sub="Orders you place will show up here with live status." action={() => setPage("shop")} actionLabel="Start shopping" />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {orders.map((o) => (
                <div key={o.id} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <div className="f-mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{o.id}</div>
                      <div style={{ fontSize: 11.5, color: C.ink3 }}>{o.items.length} item(s) · ₹{o.total.toLocaleString("en-IN")}</div>
                    </div>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: statusColor[o.status] || C.ink, background: C.red50, padding: "4px 10px", borderRadius: 999 }}>{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   WISHLIST PAGE
--------------------------------------------------------------- */
function WishlistPage({ wishlist, onOpen, onAdd, onWish, onQuick, setPage }) {
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 20px 80px" }}>
      <Breadcrumb items={[{ l: "Home", p: "home" }, { l: "Wishlist" }]} setPage={setPage} />
      <h1 className="f-display" style={{ fontSize: 26, fontWeight: 700, margin: "8px 0 24px" }}>Your wishlist</h1>
      {items.length === 0 ? (
        <EmptyState title="Your wishlist is empty" sub="Tap the heart on any product to save it here." action={() => setPage("shop")} actionLabel="Browse products" />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="prod-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} onWish={onWish} wished={true} onQuick={onQuick} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   ABOUT / CONTACT (light content pages)
--------------------------------------------------------------- */
function AboutPage() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px 80px" }}>
      <span className="f-mono" style={{ fontSize: 11.5, color: C.red600, fontWeight: 600, letterSpacing: 1 }}>ABOUT CHEMTEX</span>
      <h1 className="f-display" style={{ fontSize: 30, fontWeight: 700, margin: "8px 0 18px" }}>54+ years of chemical expertise</h1>
      <p style={{ fontSize: 15, color: C.ink2, lineHeight: 1.8, maxWidth: 680 }}>
        CHEMTEX Speciality Limited has been formulating and supplying speciality chemicals across hygiene, agriculture, industrial and home-care segments for over five decades. Our portfolio spans 600+ active formulations, serving more than 28,000 clients — from institutional facilities to individual households — with consistent quality and technical support.
      </p>
      <p style={{ fontSize: 15, color: C.ink2, lineHeight: 1.8, maxWidth: 680, marginTop: 14 }}>
        CHEMTEX.SHOP brings that same manufacturing expertise directly to customers online — combining a trusted product catalogue with a modern, faster shopping experience.
      </p>
    </div>
  );
}

function ContactPage() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px 80px" }}>
      <span className="f-mono" style={{ fontSize: 11.5, color: C.red600, fontWeight: 600, letterSpacing: 1 }}>GET IN TOUCH</span>
      <h1 className="f-display" style={{ fontSize: 30, fontWeight: 700, margin: "8px 0 22px" }}>Contact CHEMTEX</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="why-grid">
        {[{ icon: Phone, t: "Call us", d: "+91 98300 00000" }, { icon: Mail, t: "Email", d: "support@chemtex.shop" }, { icon: MapPin, t: "Visit", d: "Kolkata, West Bengal, India" }].map((c) => (
          <div key={c.t} style={{ border: `1px solid ${C.line}`, borderRadius: 14, padding: 20 }}>
            <c.icon size={20} color={C.red600} />
            <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 10 }}>{c.t}</div>
            <div style={{ fontSize: 13, color: C.ink3, marginTop: 4 }}>{c.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   AUTH MODAL
--------------------------------------------------------------- */
function AuthModal({ onClose, onLogin, user, onLogout }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  const submit = () => {
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return setErr("Enter a valid email address");
    if (mode === "register" && !name.trim()) return setErr("Enter your full name");
    onLogin({ name: mode === "register" ? name : email.split("@")[0], email });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(27,21,18,0.55)" }} />
      <div className="anim-fadeUp" style={{ position: "relative", background: "#fff", borderRadius: 16, width: "100%", maxWidth: 380, padding: 28 }}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", cursor: "pointer" }}><X size={18} /></button>
        {user ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.red50, color: C.red600, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 18 }}>
              {user.name[0].toUpperCase()}
            </div>
            <div className="f-display" style={{ fontWeight: 700, fontSize: 17 }}>{user.name}</div>
            <div style={{ fontSize: 12.5, color: C.ink3, marginBottom: 20 }}>{user.email}</div>
            <PrimaryButton full onClick={() => { onLogout(); onClose(); }}>Log out</PrimaryButton>
          </div>
        ) : (
          <>
            <div className="f-display" style={{ fontWeight: 700, fontSize: 19, marginBottom: 4 }}>{mode === "login" ? "Log in" : "Create account"}</div>
            <p style={{ fontSize: 12.5, color: C.ink3, marginBottom: 18 }}>{mode === "login" ? "Welcome back to CHEMTEX.SHOP." : "Join to track orders and save your wishlist."}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {mode === "register" && <Field label="Full name" value={name} onChange={setName} placeholder="Ananya Sharma" />}
              <Field label="Email" value={email} onChange={setEmail} placeholder="you@company.com" />
              {err && <div style={{ fontSize: 12, color: C.red600 }}>{err}</div>}
              <PrimaryButton full onClick={submit} style={{ marginTop: 4 }}>{mode === "login" ? "Log in" : "Create account"}</PrimaryButton>
            </div>
            <div style={{ textAlign: "center", fontSize: 12.5, color: C.ink3, marginTop: 16 }}>
              {mode === "login" ? "New here?" : "Already have an account?"}{" "}
              <span onClick={() => setMode(mode === "login" ? "register" : "login")} style={{ color: C.red600, fontWeight: 600, cursor: "pointer" }}>
                {mode === "login" ? "Create account" : "Log in"}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   TOAST
--------------------------------------------------------------- */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 200 }}>
      <div style={{ background: C.ink, color: "#fff", padding: "11px 18px", borderRadius: 10, fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 14px 30px -12px rgba(0,0,0,0.4)" }}>
        <CircleCheck size={16} color={C.red300} /> {toast}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   RESPONSIVE CSS
--------------------------------------------------------------- */
const RESPONSIVE = (
  <style>{`
    .show-mobile{display:none;}
    @media (max-width: 900px){
      .hide-mobile{display:none !important;}
      .show-mobile{display:flex !important;}
      .hero-grid{grid-template-columns:1fr !important;}
      .cat-grid{grid-template-columns:repeat(2,1fr) !important;}
      .stats-grid{grid-template-columns:repeat(2,1fr) !important; row-gap:20px !important;}
      .why-grid{grid-template-columns:repeat(2,1fr) !important;}
      .footer-grid{grid-template-columns:repeat(2,1fr) !important; row-gap:30px !important;}
      .shop-grid{grid-template-columns:1fr !important;}
      .prod-grid{grid-template-columns:repeat(2,1fr) !important;}
      .pdp-grid{grid-template-columns:1fr !important;}
      .cart-grid{grid-template-columns:1fr !important;}
      .two-col, .three-col{grid-template-columns:1fr !important;}
    }
    @media (max-width: 560px){
      .cat-grid{grid-template-columns:1fr 1fr !important;}
      .why-grid{grid-template-columns:1fr !important;}
      .footer-grid{grid-template-columns:1fr !important;}
      .prod-grid{grid-template-columns:1fr 1fr !important;}
    }
  `}</style>
);

/* ---------------------------------------------------------------
   ROOT APP
--------------------------------------------------------------- */
export default function ChemtexShop() {
  const [page, setPageRaw] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickProduct, setQuickProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };
  const setPage = (p) => { setPageRaw(p); };

  const openProduct = (p) => {
    setSelectedProduct(p);
    setRecentlyViewed((rv) => [p, ...rv.filter((r) => r.id !== p.id)].slice(0, 6));
    setPage("product");
    window.scrollTo(0, 0);
  };

  const addToCart = (product, qty = 1) => {
    setCart((c) => {
      const existing = c.find((i) => i.id === product.id);
      if (existing) return c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { ...product, qty }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const buyNow = (product, qty) => {
    addToCart(product, qty);
    setPage("checkout");
    window.scrollTo(0, 0);
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)));
  };
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const toggleWish = (id) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
    showToast(wishlist.includes(id) ? "Removed from wishlist" : "Added to wishlist");
  };

  const runSearch = (q) => {
    setSearchQuery(q);
    setSelectedCategory(null);
    setPage("shop");
    window.scrollTo(0, 0);
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const placeOrder = (form, total) => {
    const id = "CTX" + Math.floor(100000 + Math.random() * 900000);
    const newOrder = { id, form, total, items: cart, status: "Confirmed", date: new Date().toISOString() };
    setOrders((o) => [newOrder, ...o]);
    setLastOrder(newOrder);
    setCart([]);
    setPage("confirmation");
    window.scrollTo(0, 0);
  };

  return (
    <div className="chemtex-root">
      {FONTS}
      {RESPONSIVE}

      <Header
        page={page}
        setPage={(p) => { if (p === "shop") { setSelectedCategory(null); setSearchQuery(""); } setPage(p); }}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        wishCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
        onSearch={runSearch}
        user={user}
        onAuthOpen={() => setAuthOpen(true)}
        setSelectedCategory={setSelectedCategory}
      />

      {page === "home" && (
        <>
          <Hero setPage={setPage} />
          <TrustStrip />
          <CategorySection setPage={setPage} setSelectedCategory={setSelectedCategory} />
          <section style={{ maxWidth: 1280, margin: "0 auto", padding: "10px 20px 58px" }}>
            <SectionHead
              eyebrow="Bestsellers"
              title="Most-loved by our customers"
              sub="The formulations institutions and households reorder most."
              action={<GhostButton onClick={() => setPage("bestsellers")}>View all bestsellers <ArrowRight size={14} /></GhostButton>}
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="prod-grid">
              {PRODUCTS.filter((p) => p.bestseller).map((p) => (
                <ProductCard key={p.id} product={p} onOpen={openProduct} onAdd={addToCart} onWish={toggleWish} wished={wishlist.includes(p.id)} onQuick={setQuickProduct} />
              ))}
            </div>
          </section>
          <WhyChemtex />
          <SupportStrip />
        </>
      )}

      {page === "categories" && <CategorySection setPage={setPage} setSelectedCategory={setSelectedCategory} title="All categories" />}

      {page === "bestsellers" && (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 20px 80px" }}>
          <Breadcrumb items={[{ l: "Home", p: "home" }, { l: "Bestsellers" }]} setPage={setPage} />
          <h1 className="f-display" style={{ fontSize: 27, fontWeight: 700, margin: "8px 0 24px" }}>Bestsellers</h1>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="prod-grid">
            {PRODUCTS.filter((p) => p.bestseller).map((p) => (
              <ProductCard key={p.id} product={p} onOpen={openProduct} onAdd={addToCart} onWish={toggleWish} wished={wishlist.includes(p.id)} onQuick={setQuickProduct} />
            ))}
          </div>
        </div>
      )}

      {page === "shop" && (
        <ShopPage
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpen={openProduct}
          onAdd={addToCart}
          onWish={toggleWish}
          wishlist={wishlist}
          onQuick={setQuickProduct}
        />
      )}

      {page === "product" && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          setPage={setPage}
          onAdd={addToCart}
          onBuyNow={buyNow}
          onWish={toggleWish}
          wished={wishlist.includes(selectedProduct.id)}
          onOpen={openProduct}
          recentlyViewed={recentlyViewed}
        />
      )}

      {page === "cart" && <CartPage cart={cart} updateQty={updateQty} removeItem={removeItem} subtotal={subtotal} setPage={setPage} />}
      {page === "checkout" && <CheckoutPage cart={cart} subtotal={subtotal} setPage={setPage} onPlaceOrder={placeOrder} />}
      {page === "confirmation" && <OrderConfirmation order={lastOrder} setPage={setPage} />}
      {page === "wishlist" && <WishlistPage wishlist={wishlist} onOpen={openProduct} onAdd={addToCart} onWish={toggleWish} onQuick={setQuickProduct} setPage={setPage} />}
      {page === "account" && <AccountPage user={user} orders={orders} setPage={setPage} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}

      <Footer setPage={setPage} setSelectedCategory={setSelectedCategory} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} updateQty={updateQty} removeItem={removeItem} subtotal={subtotal} setPage={setPage} />
      <QuickView product={quickProduct} onClose={() => setQuickProduct(null)} onAdd={addToCart} onOpenFull={openProduct} onWish={toggleWish} wished={quickProduct && wishlist.includes(quickProduct.id)} />
      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onLogin={(u) => { setUser(u); showToast(`Welcome, ${u.name}`); }} user={user} onLogout={() => setUser(null)} />}
      <Toast toast={toast} />
    </div>
  );
}

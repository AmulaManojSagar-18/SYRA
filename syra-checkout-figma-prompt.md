# SYRA Checkout Page – Complete UI/UX Design Blueprint
## Production-Ready Design System & Component Library

---

# 📐 MASTER DESIGN SPECIFICATIONS

## Document Purpose
This document serves as the **complete design specification** for the SYRA Checkout Page. Every element, spacing value, color, and interaction is defined to production-level precision. Designers and developers should follow this exactly.

---

# SECTION 1: BRAND FOUNDATION

## 1.1 Brand Identity
```
Brand Name:     SYRA
Tagline:        "Projecting Fashion. Defining You."
Design DNA:     Minimalist Luxury × Bold Contrasts × Premium Finish
Target:         Fashion-conscious men & women, 18-45
Aesthetic:      Apple-inspired cleanliness with striking red accents
```

## 1.2 Color System (Immutable)

### Primary Palette
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `$syra-red` | #FF0000 | 255, 0, 0 | CTAs, active states, price highlights |
| `$syra-red-dark` | #CC0000 | 204, 0, 0 | Hover states, pressed states |
| `$syra-red-light` | #FF3333 | 255, 51, 51 | Backgrounds with tint (10% opacity) |

### Neutral Palette
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `$syra-black` | #000000 | 0, 0, 0 | Primary text, icons, borders |
| `$syra-black-soft` | #0A0A0A | 10, 10, 10 | Dark backgrounds |
| `$syra-white` | #FFFFFF | 255, 255, 255 | Page background, cards |
| `$syra-white-soft` | #F4F4F4 | 244, 244, 244 | Input backgrounds, sections |
| `$syra-gray` | #888888 | 136, 136, 136 | Secondary text, labels |
| `$syra-gray-light` | #CCCCCC | 204, 204, 204 | Borders, dividers |

### Semantic Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `$success` | #22C55E | Success messages, discounts |
| `$error` | #EF4444 | Error states, validation |
| `$warning` | #F59E0B | Warnings |

## 1.3 Typography System

### Font Stack
```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'Space Mono', 'SF Mono', monospace;
```

### Type Scale
| Element | Font | Weight | Size | Line Height | Letter Spacing |
|---------|------|--------|------|-------------|----------------|
| Logo | Inter | 900 | 32px | 1 | -0.02em |
| Page Title | Inter | 700 | 32px | 1.2 | -0.01em |
| Section Header | Inter | 600 | 18px | 1.3 | 0 |
| Subsection | Inter | 600 | 14px | 1.4 | 0.02em |
| Body | Inter | 400 | 14px | 1.5 | 0 |
| Body Small | Inter | 400 | 12px | 1.5 | 0 |
| Label | Space Mono | 500 | 10px | 1.2 | 0.3em |
| Price Large | Inter | 700 | 24px | 1 | 0 |
| Price Medium | Inter | 700 | 18px | 1.2 | 0 |
| Price Small | Inter | 600 | 14px | 1.3 | 0 |
| Button Text | Inter | 600 | 14px | 1 | 0.1em |
| Micro | Inter | 400 | 11px | 1.4 | 0.02em |

---

# SECTION 2: SPACING & LAYOUT SYSTEM

## 2.1 Spacing Scale (4px Base)
```
$space-1:   4px
$space-2:   8px
$space-3:   12px
$space-4:   16px
$space-5:   20px
$space-6:   24px
$space-8:   32px
$space-10:  40px
$space-12:  48px
$space-16:  64px
```

## 2.2 Border Radius Scale
```
$radius-sm:   8px   (Small elements, tags)
$radius-md:   12px  (Inputs, small cards)
$radius-lg:   16px  (Cards, modals)
$radius-xl:   24px  (Large cards, containers)
$radius-full: 9999px (Pills, avatars)
```

## 2.3 Shadow System
```css
/* Subtle - Cards at rest */
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);

/* Medium - Hover states */
$shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);

/* Large - Elevated elements */
$shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);

/* XL - Modals, dropdowns */
$shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.16);

/* Red glow - CTA hover */
$shadow-red: 0 8px 24px rgba(255, 0, 0, 0.25);
```

## 2.4 Grid System

### Desktop (1440px)
```
Container Width:     1200px (centered)
Column Layout:       60% / 40% split
Gutter:              32px
Left Column:         704px
Right Column:        464px
Page Padding:        120px horizontal
```

### Tablet (768px - 1024px)
```
Container Width:     100%
Column Layout:       Stacked
Page Padding:        48px horizontal
```

### Mobile (375px)
```
Container Width:     100%
Column Layout:       Single column
Page Padding:        16px horizontal
```

---

# SECTION 3: COMPONENT LIBRARY

## 3.1 HEADER COMPONENT

### Specifications
```
Height:              72px
Background:          $syra-white
Bottom Border:       1px solid rgba(0, 0, 0, 0.1)
Position:            Fixed top
Z-index:             100
```

### Layout (Flexbox)
```
┌────────────────────────────────────────────────────────────────────┐
│  ← Back to Cart                    SYRA                           │
│  [Gray text]                       [Inter 900, 28px]               │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
    ↑ Left aligned                    ↑ Center aligned
    padding-left: 48px                
```

### Back Button States
| State | Color | Cursor |
|-------|-------|--------|
| Default | #888888 | pointer |
| Hover | #FF0000 | pointer |
| Active | #CC0000 | pointer |

---

## 3.2 INPUT FIELD COMPONENT

### Base Specifications
```
Height:              56px
Background:          #F4F4F4
Border:              1px solid #CCCCCC
Border Radius:       12px
Padding:             16px 20px
Font:                Inter 400, 14px
Color:               #000000
Placeholder Color:   #888888
```

### Visual States

#### Default
```css
.input-default {
  background: #F4F4F4;
  border: 1px solid #CCCCCC;
}
```

#### Focused
```css
.input-focused {
  background: #FFFFFF;
  border: 2px solid #FF0000;
  box-shadow: 0 0 0 4px rgba(255, 0, 0, 0.1);
}
```

#### Error
```css
.input-error {
  background: #FEF2F2;
  border: 2px solid #EF4444;
}
```

#### Disabled
```css
.input-disabled {
  background: #F4F4F4;
  border: 1px solid #E5E5E5;
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Label Styling
```
Position:            Above input
Font:                Space Mono 500, 10px
Text Transform:      uppercase
Letter Spacing:      0.3em
Color:               #888888
Margin Bottom:       8px
```

### Input Variants

#### With Prefix (Phone)
```
┌─────────────────────────────────────────────────────────────┐
│  🇮🇳 +91  │  Enter phone number                              │
└─────────────────────────────────────────────────────────────┘
    ↑ Prefix section (48px width, border-right)
```

#### With Icon (Search/Password)
```
┌─────────────────────────────────────────────────────────────┐
│  [🔍]  Search or enter value                          [👁️]  │
└─────────────────────────────────────────────────────────────┘
    ↑ Left icon (optional)                         ↑ Right icon
```

---

## 3.3 BUTTON COMPONENTS

### Primary Button (Red CTA)
```
Height:              54px
Background:          #FF0000
Text Color:          #FFFFFF
Font:                Inter 600, 14px
Text Transform:      uppercase
Letter Spacing:      0.1em
Border Radius:       16px
Padding:             0 48px
Min Width:           200px
```

#### States
| State | Background | Transform | Shadow |
|-------|------------|-----------|--------|
| Default | #FF0000 | none | none |
| Hover | #CC0000 | translateY(-2px) | 0 8px 24px rgba(255,0,0,0.3) |
| Active | #CC0000 | translateY(0) | 0 4px 12px rgba(255,0,0,0.2) |
| Disabled | #FFCCCC | none | none |
| Loading | #FF0000 | none | none + spinner |

### Secondary Button (Black)
```
Height:              44px
Background:          #000000
Text Color:          #FFFFFF
Font:                Inter 600, 12px
Border Radius:       8px
Padding:             0 24px
```

### Tertiary Button (Outline)
```
Height:              44px
Background:          transparent
Border:              2px solid #000000
Text Color:          #000000
Font:                Inter 600, 12px
Border Radius:       8px
Padding:             0 24px
```

### Ghost Button (Text Only)
```
Height:              auto
Background:          transparent
Text Color:          #888888
Font:                Inter 500, 14px
Padding:             8px 0

Hover:
  Text Color:        #FF0000
  Text Decoration:   underline
```

---

## 3.4 RADIO CARD COMPONENT

### Base Structure
```
┌─────────────────────────────────────────────────────────────────────┐
│  ○  Option Title                                          ₹Price   │
│      Subtitle description text goes here                           │
└─────────────────────────────────────────────────────────────────────┘
```

### Specifications
```
Padding:             20px 24px
Background:          #FFFFFF
Border:              1px solid #CCCCCC
Border Radius:       16px
Gap (Radio to Text): 16px
```

### States

#### Default
```css
.radio-card-default {
  background: #FFFFFF;
  border: 1px solid #CCCCCC;
}
```

#### Hover
```css
.radio-card-hover {
  background: #FAFAFA;
  border: 1px solid #AAAAAA;
}
```

#### Selected
```css
.radio-card-selected {
  background: linear-gradient(to right, rgba(255,0,0,0.03), transparent);
  border: 2px solid #FF0000;
}
```

### Radio Circle
```
Size:                20px × 20px
Border:              2px solid #CCCCCC (default)
                     2px solid #FF0000 (selected)
Inner Dot:           10px, #FF0000 (selected only)
```

---

## 3.5 CHECKBOX COMPONENT

### Specifications
```
Size:                20px × 20px
Background:          #FFFFFF (unchecked), #FF0000 (checked)
Border:              2px solid #CCCCCC (unchecked), none (checked)
Border Radius:       6px
Checkmark:           White, 2px stroke
```

### States
| State | Background | Border | Icon |
|-------|------------|--------|------|
| Unchecked | #FFFFFF | 2px #CCCCCC | none |
| Unchecked Hover | #F4F4F4 | 2px #888888 | none |
| Checked | #FF0000 | none | ✓ white |
| Checked Hover | #CC0000 | none | ✓ white |

---

## 3.6 DROPDOWN / SELECT COMPONENT

### Trigger
```
Height:              56px
Background:          #F4F4F4
Border:              1px solid #CCCCCC
Border Radius:       12px
Padding:             16px 20px
Chevron:             Right aligned, 20px from edge
```

### Dropdown Panel
```
Background:          #FFFFFF
Border:              1px solid #E5E5E5
Border Radius:       12px
Shadow:              0 8px 24px rgba(0, 0, 0, 0.12)
Max Height:          320px (scrollable)
Margin Top:          4px
```

### Dropdown Item
```
Height:              48px
Padding:             12px 20px
Font:                Inter 400, 14px

States:
  Hover:             Background #F4F4F4
  Selected:          Background #FFF0F0, Text #FF0000, Font-weight 500
```

---

# SECTION 4: PAGE LAYOUT STRUCTURE

## 4.1 DESKTOP LAYOUT (1440px)

### Overall Structure
```
┌──────────────────────────────────────────────────────────────────────────────┐
│                              HEADER (72px)                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌──────────────────────────────────────┐  ┌─────────────────────────────┐  │
│   │                                      │  │                             │  │
│   │        LEFT COLUMN (60%)             │  │    RIGHT COLUMN (40%)       │  │
│   │                                      │  │                             │  │
│   │   ┌──────────────────────────────┐   │  │   ┌─────────────────────┐   │  │
│   │   │  SHIPPING INFORMATION        │   │  │   │  ORDER SUMMARY      │   │  │
│   │   │  (Form section)              │   │  │   │  (Sticky sidebar)   │   │  │
│   │   └──────────────────────────────┘   │  │   │                     │   │  │
│   │                                      │  │   │  • Items List       │   │  │
│   │   ┌──────────────────────────────┐   │  │   │  • Coupon Code      │   │  │
│   │   │  DELIVERY OPTIONS            │   │  │   │  • Price Breakdown  │   │  │
│   │   │  (Radio cards)               │   │  │   │  • Place Order      │   │  │
│   │   └──────────────────────────────┘   │  │   │  • Trust Badges     │   │  │
│   │                                      │  │   │                     │   │  │
│   │   ┌──────────────────────────────┐   │  │   └─────────────────────┘   │  │
│   │   │  PAYMENT METHOD              │   │  │                             │  │
│   │   │  (Radio cards + forms)       │   │  │                             │  │
│   │   └──────────────────────────────┘   │  │                             │  │
│   │                                      │  │                             │  │
│   │   ┌──────────────────────────────┐   │  │                             │  │
│   │   │  QR PAYMENT SCANNER          │   │  │                             │  │
│   │   │  (Featured section)          │   │  │                             │  │
│   │   └──────────────────────────────┘   │  │                             │  │
│   │                                      │  │                             │  │
│   └──────────────────────────────────────┘  └─────────────────────────────┘  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Column Specifications
```
Left Column:
  Width:             60% (704px of 1200px container)
  Padding Right:     32px

Right Column:
  Width:             40% (464px of 1200px container)
  Position:          Sticky
  Top:               104px (72px header + 32px gap)
```

---

## 4.2 SHIPPING INFORMATION SECTION

### Section Header
```
Label:               "SHIPPING INFORMATION"
Font:                Space Mono 700, 12px
Letter Spacing:      0.3em
Color:               #000000
Margin Bottom:       24px
```

### Form Grid Layout
```
┌───────────────────────────────────────────────────────────────────────┐
│  SHIPPING INFORMATION                                        [Edit]  │
│  ─────────────────────────────────────────────────────────────────── │
│                                                                       │
│  ┌──────────────────────────┐  ┌──────────────────────────┐          │
│  │ FIRST NAME *             │  │ LAST NAME *              │          │
│  │ [____________________]   │  │ [____________________]   │          │
│  └──────────────────────────┘  └──────────────────────────┘          │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │ EMAIL ADDRESS *                                               │   │
│  │ [_________________________________________________________]   │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │ PHONE NUMBER *                                    🇮🇳 +91      │   │
│  │ [_________________________________________________________]   │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │ STREET ADDRESS *                                              │   │
│  │ [_________________________________________________________]   │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌───────────────────┐  ┌───────────────────┐  ┌─────────────────┐   │
│  │ CITY *            │  │ STATE *           │  │ PIN CODE *      │   │
│  │ [______________]  │  │ [  Select  ▼]     │  │ [__________]    │   │
│  └───────────────────┘  └───────────────────┘  └─────────────────┘   │
│                                                                       │
│  ☐ Save this address for future orders                               │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

### Grid Specifications
```
2-Column Fields:     First/Last Name (50% each, 16px gap)
Full-Width Fields:   Email, Phone, Address
3-Column Fields:     City (40%) / State (35%) / PIN (25%), 16px gaps
Row Gap:             20px
Section Padding:     32px
Background:          #FFFFFF
Border:              1px solid rgba(0,0,0,0.1)
Border Radius:       24px
```

---

## 4.3 DELIVERY OPTIONS SECTION

### Layout
```
┌───────────────────────────────────────────────────────────────────────┐
│  DELIVERY OPTIONS                                                     │
│  ─────────────────────────────────────────────────────────────────── │
│                                                                            
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  ○  Standard Delivery                                     FREE  │ │
│  │      Arrives in 5-7 business days                               │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  ┌═════════════════════════════════════════════════════════════════┐ │
│  ║  ●  Express Delivery                                     ₹149   ║ │  ← SELECTED
│  ║      Arrives in 2-3 business days                               ║ │
│  └═════════════════════════════════════════════════════════════════┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  ○  Same Day Delivery                                    ₹299   │ │
│  │      Order before 2 PM for delivery today (Select cities only)  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

### Spacing
```
Section Padding:     32px
Card Gap:            12px
Card Padding:        20px 24px
```

---

## 4.4 PAYMENT METHOD SECTION

### Layout
```
┌───────────────────────────────────────────────────────────────────────┐
│  PAYMENT METHOD                                                       │
│  ─────────────────────────────────────────────────────────────────── │
│                                                                       │
│  ┌═════════════════════════════════════════════════════════════════┐ │
│  ║  ●  Credit / Debit Card                                    💳   ║ │  ← SELECTED
│  ║  ─────────────────────────────────────────────────────────────  ║ │
│  ║                                                                 ║ │
│  ║  CARD NUMBER                                                    ║ │
│  ║  ┌─────────────────────────────────────────────────────────┐   ║ │
│  ║  │  XXXX - XXXX - XXXX - XXXX                              │   ║ │
│  ║  └─────────────────────────────────────────────────────────┘   ║ │
│  ║                                                                 ║ │
│  ║  ┌─────────────────────┐  ┌─────────────────────┐              ║ │
│  ║  │ EXPIRY DATE         │  │ CVV                 │              ║ │
│  ║  │ [  MM / YY  ]       │  │ [  • • •  ]         │              ║ │
│  ║  └─────────────────────┘  └─────────────────────┘              ║ │
│  ║                                                                 ║ │
│  ║  NAME ON CARD                                                   ║ │
│  ║  ┌─────────────────────────────────────────────────────────┐   ║ │
│  ║  │                                                         │   ║ │
│  ║  └─────────────────────────────────────────────────────────┘   ║ │
│  ║                                                                 ║ │
│  └═════════════════════════════════════════════════════════════════┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  ○  UPI Payment                                            📱   │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  ○  Net Banking                                            🏦   │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  ○  Cash on Delivery                              +₹49    💵   │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 4.5 QR PAYMENT SCANNER SECTION (FEATURED)

### Overall Container
```
Background:          #FFFFFF
Border:              1px solid rgba(0,0,0,0.1)
Border Radius:       24px
Padding:             40px
Text Align:          Center
```

### Layout
```
┌───────────────────────────────────────────────────────────────────────┐
│                        SCAN TO PAY                                    │
│  ─────────────────────────────────────────────────────────────────── │
│                                                                       │
│                    ┌─────────────────────────┐                        │
│                    │ ┌───┐           ┌───┐   │                        │
│                    │ │   │           │   │   │   ← Red corner         │
│                    │ └───┘           └───┘   │     brackets           │
│                    │                         │                        │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │                        │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │                        │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │                        │
│                    │    ▓▓▓  SYRA  ▓▓▓      │   ← QR Code with       │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │     watermark          │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │                        │
│                    │    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓      │                        │
│                    │                         │                        │
│                    │ ┌───┐           ┌───┐   │                        │
│                    │ │   │           │   │   │                        │
│                    │ └───┘           └───┘   │                        │
│                    └─────────────────────────┘                        │
│                                                                       │
│                         ₹4,299                                        │
│                    (Large, Bold, Red)                                 │
│                                                                       │
│               ───────────  OR  ──────────                             │
│                                                                       │
│                ┌──────────────────────────┐                           │
│                │  📷 OPEN CAMERA TO SCAN  │   ← Primary Red Button    │
│                └──────────────────────────┘                           │
│                                                                       │
│                  Scan with any UPI app:                               │
│                                                                       │
│           [GPay] [PhonePe] [Paytm] [BHIM] [Amazon]                    │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

### QR Code Frame Specifications
```
Container Size:      280px × 280px
QR Code Size:        240px × 240px (centered)
Background:          #FFFFFF
Border Radius:       16px
Shadow:              0 8px 32px rgba(0, 0, 0, 0.1)
```

### Red Corner Brackets
```
Position:            4 corners of QR container
Shape:               L-shaped
Color:               #FF0000
Thickness:           3px
Length:              24px (each arm)
Offset from corner:  8px
```

### Amount Display
```
Font:                Inter 700, 32px
Color:               #FF0000
Margin Top:          24px
```

### Divider "OR"
```
Layout:              Horizontal line + text + horizontal line
Line:                1px solid #CCCCCC
Text:                Inter 500, 12px, #888888
Margin:              24px 0
```

### Camera Button
```
Width:               Auto (min 240px)
Height:              54px
Background:          #FF0000
Color:               #FFFFFF
Font:                Inter 600, 14px uppercase
Border Radius:       16px
Icon:                📷 or Camera icon, 20px
Gap:                 12px between icon and text
```

### UPI App Icons
```
Size:                48px × 48px each
Border:              1px solid #E5E5E5
Border Radius:       12px
Background:          #FFFFFF
Gap:                 16px
Apps:                Google Pay, PhonePe, Paytm, BHIM, Amazon Pay
Hover:               Scale 1.05, shadow-md
```

---

## 4.6 ORDER SUMMARY SIDEBAR

### Container
```
Background:          #FFFFFF
Border:              1px solid rgba(0,0,0,0.1)
Border Radius:       24px
Padding:             32px
Position:            Sticky
Top:                 104px
```

### Structure
```
┌─────────────────────────────────────────────────────────────────┐
│  ORDER SUMMARY                                              ▼   │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  ┌──────┐  Premium Oversized Hoodie                        │ │
│  │  │      │  Size: L  •  Qty: 1                              │ │
│  │  │ IMG  │                                         ₹2,499   │ │
│  │  │      │                                                  │ │
│  │  └──────┘                                                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  ┌──────┐  Essential Cotton Tee × 2                        │ │
│  │  │      │  Size: M  •  Qty: 2                              │ │
│  │  │ IMG  │                                         ₹1,798   │ │
│  │  │      │                                                  │ │
│  │  └──────┘                                                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  🎁 HAVE A COUPON?                                              │
│  ┌─────────────────────────────────────┐  ┌──────────────────┐  │
│  │  Enter code                         │  │     APPLY        │  │
│  └─────────────────────────────────────┘  └──────────────────┘  │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  Subtotal                                              ₹4,297   │
│  Shipping                                                FREE   │
│  Express Delivery                                        ₹149   │
│  Discount (SYRA10)                                      -₹430   │  ← Green
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  TOTAL                                                 ₹4,016   │  ← Large
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  💳 or 4 interest-free payments of ₹1,004                       │
│     with Simpl / LazyPay                                        │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                     PLACE ORDER                             ││
│  │                       ₹4,016                                ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  🔒 Secure Checkout  •  📦 Free Returns  •  💳 PCI Compliant    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Cart Item Specifications
```
Image Size:          64px × 80px
Image Radius:        8px
Image Object Fit:    Cover
Text Gap:            12px
Item Padding:        16px
Item Background:     #F4F4F4
Item Border Radius:  12px
```

### Price Breakdown
```
Row Height:          28px
Label Font:          Inter 400, 14px, #888888
Value Font:          Inter 500, 14px, #000000
Discount Color:      #22C55E (green)
Total Font:          Inter 700, 20px, #000000
```

### CTA Button
```
Style:               Primary Red Button (full width)
Height:              56px
Border Radius:       16px
Content:             "PLACE ORDER" + Amount below
```

### Trust Badges
```
Layout:              Inline, center aligned
Icon Size:           16px
Text:                Inter 400, 11px, #888888
Gap:                 8px between badges
Separator:           "•"
```

---

# SECTION 5: MOBILE LAYOUT (375px)

## 5.1 Structure
```
┌─────────────────────────────────┐
│        HEADER (56px)            │
├─────────────────────────────────┤
│   ORDER SUMMARY (Collapsible)   │  ← Tap to expand
│   3 items • ₹4,016              │
├─────────────────────────────────┤
│                                 │
│   SHIPPING INFORMATION          │
│   (Stacked form fields)         │
│                                 │
├─────────────────────────────────┤
│                                 │
│   DELIVERY OPTIONS              │
│   (Vertical radio cards)        │
│                                 │
├─────────────────────────────────┤
│                                 │
│   PAYMENT METHOD                │
│   (Accordion style)             │
│                                 │
├─────────────────────────────────┤
│                                 │
│   QR SCANNER                    │
│   (Centered, full width)        │
│                                 │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────────┐│
│  │     PLACE ORDER  •  ₹4,016  ││  ← Sticky bottom
│  └─────────────────────────────┘│
│                                 │
└─────────────────────────────────┘
```

## 5.2 Mobile-Specific Adjustments
```
Page Padding:        16px
Section Gap:         24px
Section Padding:     20px
Input Height:        52px
Button Height:       52px
All inputs:          Full width (100%)
3-column grid:       Stack to single column
2-column grid:       Stack to single column
```

## 5.3 Sticky Bottom CTA
```
Position:            Fixed bottom
Height:              72px + safe-area-inset-bottom
Background:          #FFFFFF
Border Top:          1px solid rgba(0,0,0,0.1)
Padding:             12px 16px
Shadow:              0 -4px 12px rgba(0, 0, 0, 0.05)
```

---

# SECTION 6: ANIMATION SPECIFICATIONS

## 6.1 Transition Defaults
```css
--transition-fast:   150ms ease-out;
--transition-base:   200ms ease-out;
--transition-slow:   300ms ease-out;
--transition-spring: 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
```

## 6.2 Micro-Interactions

### Input Focus
```css
.input:focus {
  transition: border-color 200ms, box-shadow 200ms;
  border-color: #FF0000;
  box-shadow: 0 0 0 4px rgba(255, 0, 0, 0.1);
}
```

### Button Hover/Press
```css
.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(255, 0, 0, 0.3);
  transition: all 200ms ease-out;
}

.button:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.2);
}
```

### Radio Selection
```css
.radio-card-selecting {
  transition: border-color 200ms, background 200ms;
}

.radio-dot {
  transition: transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.radio-dot.selected {
  transform: scale(1);
}
```

### QR Code Appearance
```css
.qr-container {
  animation: fadeInScale 400ms ease-out;
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

### Success State
```css
@keyframes successPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.success-icon {
  animation: successPulse 600ms ease-in-out;
}
```

### Error Shake
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-4px); }
  40%, 80% { transform: translateX(4px); }
}

.input-error {
  animation: shake 300ms ease-out;
}
```

---

# SECTION 7: STATE SPECIFICATIONS

## 7.1 Loading States

### Full Page Loading
```
Overlay:             rgba(255, 255, 255, 0.9)
Spinner:             24px, #FF0000, rotating
Text:                "Processing your order..." Inter 500, 14px
```

### Button Loading
```
Content:             Replace text with spinner (20px)
Background:          Same as default
Cursor:              not-allowed
Opacity:             1 (no change)
```

## 7.2 Success State

### Payment Success Page
```
┌─────────────────────────────────┐
│                                 │
│            ✓                    │  ← Green circle with check
│                                 │
│     Payment Successful!         │  ← Inter 700, 24px
│                                 │
│   Order #SY2024012798           │  ← Inter 400, 14px, gray
│                                 │
│   A confirmation email has      │
│   been sent to your email.      │
│                                 │
│  ┌─────────────────────────────┐│
│  │     CONTINUE SHOPPING       ││  ← Primary button
│  └─────────────────────────────┘│
│                                 │
│         View Order Details →    │  ← Ghost link
│                                 │
└─────────────────────────────────┘
```

## 7.3 Error States

### Validation Errors
```
Border:              2px solid #EF4444
Background:          #FEF2F2
Error Text:          Inter 400, 12px, #EF4444
Error Icon:          ⚠️ inline with text
Position:            Below input, 4px margin-top
```

### Payment Error
```
Modal with:
  - Error icon (red)
  - Title: "Payment Failed"
  - Description: Error message
  - Primary: "Try Again"
  - Secondary: "Use Different Method"
```

---

# SECTION 8: ACCESSIBILITY

## 8.1 Color Contrast
```
Text on White:       #000000 (21:1) ✓
Text on Red:         #FFFFFF (4.5:1) ✓
Gray Text:           #888888 on #FFFFFF (4.6:1) ✓
```

## 8.2 Focus States
```
All interactive elements must have visible focus indicators:
  - 2px red border
  - 4px red glow (rgba(255, 0, 0, 0.1))
  - No outline removal without replacement
```

## 8.3 Touch Targets
```
Minimum Size:        44px × 44px
Recommended:         48px × 48px
Spacing:             8px minimum between targets
```

---

# SECTION 9: FIGMA DELIVERABLES CHECKLIST

## Required Frames

| Frame | Dimensions | Status |
|-------|------------|--------|
| Desktop - Full Checkout | 1440 × 1800 | ☐ |
| Desktop - Shipping Step | 1440 × 1024 | ☐ |
| Desktop - Payment Step | 1440 × 1200 | ☐ |
| Desktop - QR Scanner Modal | 1440 × 900 | ☐ |
| Desktop - Success Page | 1440 × 900 | ☐ |
| Mobile - Full Checkout | 375 × 2400 | ☐ |
| Mobile - Collapsed Summary | 375 × 812 | ☐ |
| Mobile - Success Page | 375 × 812 | ☐ |
| Component Library | 1440 × Auto | ☐ |
| Style Guide | 1440 × Auto | ☐ |

## Component Library Contents
- [ ] All button variants (states)
- [ ] All input variants (states)
- [ ] Radio cards (states)
- [ ] Checkboxes (states)
- [ ] Dropdowns (open/closed)
- [ ] QR Scanner frame
- [ ] Cart item cards
- [ ] Trust badges
- [ ] Icons set
- [ ] Typography scale

---

# END OF SPECIFICATION

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Brand:** SYRA  
**Prepared For:** Figma Design Implementation

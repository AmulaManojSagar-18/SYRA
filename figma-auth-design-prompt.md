# SYRA Authentication Pages Design Brief for Figma Make

## Project Overview
Design premium, modern sign-in and login pages for SYRA - a luxury menswear e-commerce brand. The authentication pages must seamlessly integrate with the existing website aesthetic while maintaining a sophisticated, high-end feel.

---

## Brand Identity & Design Language

### Core Aesthetic
- **Brand Name**: SYRA
- **Tagline**: "Projecting Fashion. Defining You"
- **Market Position**: Premium menswear for the modern gentleman
- **Design Philosophy**: Fire & Ice theme - Bold red accents on clean white/black backgrounds

### Color Palette

#### Primary Colors
- **Background White**: `#FFFFFF` (Clean, pure white)
- **Background Red**: `hsl(0, 100%, 50%)` - Vibrant red gradient
- **Deep Red Accent**: `hsl(348, 83%, 47%)` - Rich crimson
- **Pure Black**: `#000000` - For text and sharp contrasts
- **Soft Black**: Dark gray/charcoal for backgrounds

#### Accent Colors
- **SYRA Red**: Primary brand color - vibrant, bold red
- **White/Red Gradient**: `linear-gradient(135deg, hsl(0, 100%, 50%) 0%, hsl(348, 83%, 47%) 50%, hsl(0, 100%, 45%) 100%)`
- **Text Gray**: `rgba(0, 0, 0, 0.6)` for secondary text
- **Border**: `rgba(255, 255, 255, 0.25)` for glassmorphism

### Typography

#### Font Families
- **Primary Font**: Inter (Google Fonts)
  - Weights: 300, 400, 500, 600, 700, 800, 900
  - Use for body text, buttons, and general UI
- **Display Font**: Inter Black (900 weight)
  - Letter spacing: -0.02em
  - Use for headings and brand elements
- **Accent Font**: Space Mono (Google Fonts)
  - Weights: 400, 700
  - Use for labels, small uppercase text with wide tracking

#### Typography Scale
- **Hero Heading**: 64-72px, Inter Black, letter-spacing: -0.02em
- **H1**: 48-56px, Inter Bold (700)
- **H2**: 32-40px, Inter Bold (700)
- **H3**: 24-28px, Inter Semibold (600)
- **Body Large**: 16-18px, Inter Regular (400)
- **Body**: 14-16px, Inter Regular (400)
- **Small/Labels**: 12-14px, Space Mono, uppercase, tracking: 0.3em
- **Buttons**: 14px, Inter Bold (700), uppercase, tracking: 0.1em

---

## Design System Elements

### Glassmorphism Style
The SYRA brand heavily uses glassmorphism effects:

- **Glass Background**: `rgba(255, 255, 255, 0.12)`
- **Glass Background Hover**: `rgba(255, 255, 255, 0.18)`
- **Glass Border**: `rgba(255, 255, 255, 0.25)`
- **Glass Border Hover**: `rgba(255, 255, 255, 0.4)`
- **Backdrop Blur**: 20px
- **Glass Shadow**: `0 8px 32px rgba(0, 0, 0, 0.15)`
- **Elevated Shadow**: `0 16px 48px rgba(0, 0, 0, 0.2)`
- **Inner Glow**: `inset 0 0 20px rgba(255, 255, 255, 0.1)`

### Button Styles

#### Primary Button (Glass)
- Background: Glass effect with backdrop blur
- Padding: 24px horizontal, 12px vertical
- Border: 1px solid glass border
- Font: Inter Bold, 14px, uppercase, tracking: 0.1em
- Hover: Lift effect (translateY -2px), enhanced glow
- Border radius: 9999px (fully rounded)

#### Secondary Button (Solid)
- Background: Pure white or SYRA red
- Text: Black (on white) or White (on red)
- Padding: 24px horizontal, 12px vertical
- Font: Inter Bold, 14px, uppercase, tracking: 0.1em
- Hover: Slight opacity change (90%)
- Border radius: 0px (sharp corners) OR 9999px (rounded)

### Input Fields
- Background: `rgba(255, 255, 255, 0.05)` with glass effect
- Border: 1px solid `rgba(255, 255, 255, 0.2)`
- Border radius: 9999px (fully rounded)
- Padding: 24px horizontal, 12px vertical
- Font: Inter Regular, 14-16px
- Placeholder color: `rgba(0, 0, 0, 0.5)` or `rgba(255, 255, 255, 0.5)`
- Focus state: Enhanced border glow, border color to white/red

### Decorative Elements
- **Gradient Orbs**: Large blurred circles with primary/accent colors at 5% opacity
- **Vignette Effects**: Radial gradients from transparent to background color
- **Subtle Animations**: Smooth transitions (300-800ms), scale effects on hover
- **Floating Elements**: Gentle up/down animations (6s ease-in-out)

---

## Page Requirements

### 1. Sign In Page

#### Layout Structure
- **Split Screen Design** (Desktop):
  - Left side (50%): Authentication form
  - Right side (50%): Brand imagery or video background with gradient overlay
  
- **Single Column** (Mobile):
  - Full-width form with background image/gradient

#### Left Side - Form Section

**Background**:
- Clean white background OR
- Subtle red gradient: `linear-gradient(135deg, hsl(0, 100%, 50%) 0%, hsl(348, 83%, 47%) 100%)`
- Decorative gradient orbs in corners (blurred, 5% opacity)

**Content Elements**:

1. **Logo** (Top Left or Center)
   - SYRA wordmark in Inter Black
   - Size: 32-40px
   - Color: Black (on white) or White (on red)

2. **Welcome Text**
   - Heading: "Welcome Back" or "Sign In"
   - Font: Inter Bold, 40-48px
   - Subtext: "Continue to your SYRA account"
   - Font: Inter Regular, 14-16px, color: gray

3. **Form Fields**:
   - Email input:
     - Label: "EMAIL" (Space Mono, 12px, uppercase, tracking: 0.3em)
     - Placeholder: "Enter your email"
     - Glass input style with rounded corners
   
   - Password input:
     - Label: "PASSWORD" (Space Mono, 12px, uppercase, tracking: 0.3em)
     - Placeholder: "Enter your password"
     - Show/hide password toggle icon
     - Glass input style with rounded corners

4. **Additional Elements**:
   - "Remember me" checkbox (custom styled, rounded)
   - "Forgot password?" link (right-aligned, red color on hover)

5. **Sign In Button**:
   - Full-width or centered
   - Style: Solid black or SYRA red background
   - Text: "SIGN IN" (white, bold, uppercase)
   - Rounded corners (9999px)
   - Hover: Scale 1.05, subtle shadow

6. **Divider**:
   - "OR" text with horizontal lines
   - Color: `rgba(0, 0, 0, 0.2)` or `rgba(255, 255, 255, 0.2)`

7. **Social Sign In Buttons**:
   - Google, Facebook, Apple
   - Glass style buttons with icons
   - Horizontal layout or stacked
   - Border: 1px solid glass border

8. **Sign Up Link**:
   - Text: "Don't have an account? Sign Up"
   - "Sign Up" in SYRA red, bold
   - Bottom of form

#### Right Side - Brand Section

**Background Options**:
- Option A: High-quality fashion photography (model in SYRA clothing)
- Option B: Video background with subtle motion
- Option C: Abstract red gradient with geometric patterns

**Overlay**:
- Gradient overlay: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))`
- Vignette effect: `radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.15) 100%)`

**Content**:
- SYRA logo (large, white)
- Tagline: "Projecting Fashion. Defining You" (Space Mono, uppercase, tracking: 0.3em)
- Optional: Rotating testimonials or featured products

---

### 2. Sign Up / Register Page

#### Layout Structure
Same split-screen approach as Sign In page

#### Left Side - Form Section

**Content Elements**:

1. **Logo** (Top Left or Center)

2. **Welcome Text**
   - Heading: "Join SYRA" or "Create Account"
   - Font: Inter Bold, 40-48px
   - Subtext: "Start your premium fashion journey"
   - Font: Inter Regular, 14-16px

3. **Form Fields**:
   - Full Name input
   - Email input
   - Password input (with strength indicator)
   - Confirm Password input
   - Phone Number (optional)

4. **Terms & Conditions**:
   - Checkbox: "I agree to SYRA's Terms of Service and Privacy Policy"
   - Links in SYRA red

5. **Sign Up Button**:
   - Full-width
   - Style: Solid SYRA red background
   - Text: "CREATE ACCOUNT" (white, bold, uppercase)
   - Rounded corners

6. **Divider**: "OR"

7. **Social Sign Up Buttons**:
   - Google, Facebook, Apple
   - Glass style

8. **Sign In Link**:
   - Text: "Already have an account? Sign In"
   - "Sign In" in SYRA red

#### Right Side - Brand Section
Same as Sign In page, but with different imagery/messaging focused on joining the community

---

## Responsive Design Guidelines

### Desktop (1440px+)
- Split screen layout (50/50)
- Form max-width: 480px, centered in left panel
- Generous spacing and padding

### Tablet (768px - 1439px)
- Split screen maintained or single column
- Form max-width: 400px
- Reduced spacing

### Mobile (< 768px)
- Single column layout
- Full-width form
- Background image as header section
- Reduced font sizes:
  - H1: 32-36px
  - Body: 14px
  - Buttons: Full width

---

## Animation & Interaction Guidelines

### Page Load Animations
- Fade in: Opacity 0 to 1 (800ms ease-out)
- Slide up: translateY(30px) to 0 (800ms ease-out)
- Stagger form elements: 100ms delay between each

### Hover States
- Buttons: Scale 1.05, enhanced shadow (300ms)
- Inputs: Border glow, enhanced border color (300ms)
- Links: Color change to SYRA red (200ms)

### Focus States
- Inputs: Glowing border, scale 1.02
- Buttons: Outline with SYRA red

### Click/Tap States
- Buttons: Scale 0.95 (150ms)
- Checkboxes: Bounce animation

---

## Accessibility Requirements

- High contrast ratios (WCAG AA minimum)
- Keyboard navigation support
- Clear focus indicators
- Proper label associations
- Error states with clear messaging
- Screen reader friendly

---

## Additional Features to Include

### Error States
- Red border on invalid inputs
- Error message below field in red
- Shake animation on failed submission

### Success States
- Green checkmark icon
- Success message
- Smooth transition to dashboard

### Loading States
- Spinner or progress indicator on button
- Disabled state during submission

### Password Strength Indicator
- Visual bar below password field
- Colors: Red (weak), Yellow (medium), Green (strong)

---

## Design Deliverables

Please create the following in Figma:

1. **Desktop Sign In Page** (1440px width)
2. **Desktop Sign Up Page** (1440px width)
3. **Mobile Sign In Page** (375px width)
4. **Mobile Sign Up Page** (375px width)
5. **Component Library**:
   - Input fields (normal, focus, error states)
   - Buttons (primary, secondary, social)
   - Checkboxes
   - Error messages
   - Success messages

---

## Inspiration & References

### Visual Style
- Premium fashion e-commerce (NET-A-PORTER, MR PORTER)
- Modern glassmorphism UI (Apple, iOS design)
- Bold color blocking with red accents
- Clean, minimal forms with maximum impact

### Key Differentiators
- **Sharp vs. Rounded**: Mix of sharp corners (product cards) and fully rounded elements (buttons, inputs)
- **Fire & Ice**: Bold red gradients contrasted with pure white/black
- **Glassmorphism**: Frosted glass effects throughout
- **Premium Feel**: Generous spacing, elegant typography, subtle animations

---

## Technical Notes

- Export assets at 1x, 2x, 3x for responsive images
- Use vector graphics where possible
- Ensure all colors are defined in HSL for easy theming
- Create reusable components for consistency
- Include hover, focus, and active states for all interactive elements

---

## Final Checklist

- [ ] Brand colors accurately represented
- [ ] Typography hierarchy clear and consistent
- [ ] Glassmorphism effects properly applied
- [ ] Responsive layouts for desktop, tablet, mobile
- [ ] All interactive states designed (hover, focus, active, disabled)
- [ ] Error and success states included
- [ ] Accessibility considerations met
- [ ] Animations and transitions specified
- [ ] Component library created
- [ ] Design system documentation included

---

**Design Goal**: Create authentication pages that feel like a natural extension of the SYRA brand - premium, modern, bold, and unforgettable. Users should feel they're entering an exclusive fashion destination from the moment they see the sign-in page.

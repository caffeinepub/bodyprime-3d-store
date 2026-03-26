# BodyPrime 3D Store

## Current State
New project. Scaffolded Motoko actor and React frontend exist but contain no app logic.

## Requested Changes (Diff)

### Add
- 3D animated hero section using React Three Fiber: rotating abstract supplement/fitness 3D model (capsule/torus/custom geometry), green glowing particle field, animated camera
- Navigation bar: Home, Products, Login, Admin links
- Product grid with supplement cards (default: Whey Protein ₹1999, Pre Workout ₹1499); dynamically managed via backend
- Admin panel (password-protected via local state) to add new products (name + price)
- Slide-in shopping cart panel from right side
- Cart: add/remove items, quantity management
- Checkout options in cart: Pay Online (placeholder), Cash on Delivery (placeholder), WhatsApp Order (builds wa.me link with cart items)
- Login/Signup panel using local React state (no real auth)
- Floating cart button bottom-right (green circle, item count badge)
- Green (#00ff88) and black (#000000 / #0a0a0a) strict color palette
- Glowing green CSS effects, neon borders, dark card backgrounds
- Fully responsive layout

### Modify
- Backend actor: add product management (list products, add product)

### Remove
- Nothing (new project)

## Implementation Plan
1. Backend: Products actor with stable storage — listProducts, addProduct
2. Frontend: Install/configure React Three Fiber + Three.js
3. Hero3D component: particle system + rotating geometry (capsule/torus knot)
4. Navbar component with section routing
5. ProductGrid component fetching from backend
6. ProductCard component with Add to Cart
7. CartPanel slide-in component with checkout options + WhatsApp builder
8. LoginPanel local state component
9. AdminPanel local state (admin password check) + add product form wired to backend
10. FloatingCartButton
11. App.tsx orchestrating state and panels
12. index.css: green/black theme, glow effects, responsive

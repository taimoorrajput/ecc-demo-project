# SneakerForge — CLAUDE.md

## Project Overview
SneakerForge is a browser-based 3D sneaker customizer built with React and Three.js. Users can customize every part of a sneaker — sole, upper, toe box, heel, laces, tongue — by picking colors and patterns in real time. The sneaker is built entirely from Three.js geometries, no external 3D model needed.

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite
- **3D:** Three.js, @react-three/fiber, @react-three/drei
- **Styling:** Tailwind CSS
- **State:** React Context API + useReducer
- **No backend — fully client side**

## Sneaker Parts (All Built in Three.js)
```
Sneaker
├── Sole          → flat BoxGeometry at bottom
├── Midsole       → slightly curved BoxGeometry above sole
├── Upper         → main body — CylinderGeometry shaped
├── Toe Box       → SphereGeometry flattened at front
├── Heel          → BoxGeometry rounded at back
├── Tongue        → flat BoxGeometry inside upper
├── Laces         → multiple thin CylinderGeometry tubes
├── Lace Eyelets  → small TorusGeometry rings
└── Logo Area     → flat PlaneGeometry on upper side
```

## Project Structure
```
sneakerforge/
├── src/
│   ├── App.tsx
│   ├── components/
│   │   ├── SneakerCanvas.tsx      # Three.js canvas wrapper
│   │   ├── SneakerModel.tsx       # Full sneaker built in Three.js
│   │   ├── parts/
│   │   │   ├── Sole.tsx           # Sole geometry + material
│   │   │   ├── Upper.tsx          # Upper geometry + material
│   │   │   ├── ToeBox.tsx         # Toe box geometry
│   │   │   ├── Heel.tsx           # Heel geometry
│   │   │   ├── Tongue.tsx         # Tongue geometry
│   │   │   └── Laces.tsx          # Laces geometry
│   │   ├── ui/
│   │   │   ├── PartSelector.tsx   # Click to select part
│   │   │   ├── ColorPicker.tsx    # Color swatches
│   │   │   ├── PatternPicker.tsx  # Pattern options
│   │   │   └── Toolbar.tsx        # Reset, screenshot buttons
│   ├── context/
│   │   └── SneakerContext.tsx     # Context + useReducer — all sneaker state
│   ├── types/
│   │   └── sneaker.ts             # SneakerPart, Color, Pattern types
│   └── constants/
│       ├── colors.ts              # Predefined colorways
│       └── patterns.ts            # Pattern definitions
├── public/
├── index.html
└── vite.config.ts
```

## State Management — Context API + useReducer
```typescript
// context/SneakerContext.tsx

interface SneakerState {
  selectedPart: SneakerPart | null;
  parts: {
    sole:    { color: string; pattern: string };
    midsole: { color: string; pattern: string };
    upper:   { color: string; pattern: string };
    toeBox:  { color: string; pattern: string };
    heel:    { color: string; pattern: string };
    tongue:  { color: string; pattern: string };
    laces:   { color: string; pattern: string };
  };
}

type SneakerAction =
  | { type: 'SELECT_PART'; payload: SneakerPart }
  | { type: 'SET_COLOR'; payload: { part: SneakerPart; color: string } }
  | { type: 'SET_PATTERN'; payload: { part: SneakerPart; pattern: string } }
  | { type: 'APPLY_COLORWAY'; payload: Colorway }
  | { type: 'RESET' };

function sneakerReducer(state: SneakerState, action: SneakerAction): SneakerState {
  switch (action.type) {
    case 'SELECT_PART':
      return { ...state, selectedPart: action.payload };
    case 'SET_COLOR':
      return {
        ...state,
        parts: {
          ...state.parts,
          [action.payload.part]: {
            ...state.parts[action.payload.part],
            color: action.payload.color
          }
        }
      };
    case 'SET_PATTERN':
      return {
        ...state,
        parts: {
          ...state.parts,
          [action.payload.part]: {
            ...state.parts[action.payload.part],
            pattern: action.payload.pattern
          }
        }
      };
    case 'APPLY_COLORWAY':
      return { ...state, parts: { ...state.parts, ...action.payload.parts } };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

// Usage in any component
const { state, dispatch } = useSneaker();
dispatch({ type: 'SET_COLOR', payload: { part: 'sole', color: '#FF0000' } });
```

## Colorways (Predefined)
```typescript
// Classic colorways ready to apply in one click
const COLORWAYS = [
  { name: 'All White',    sole: '#F5F5F5', upper: '#FFFFFF', laces: '#FFFFFF' },
  { name: 'Bred',         sole: '#111111', upper: '#CC0000', laces: '#FFFFFF' },
  { name: 'Royal Blue',   sole: '#FFFFFF', upper: '#1A44C2', laces: '#FFFFFF' },
  { name: 'Volt',         sole: '#111111', upper: '#CAFF00', laces: '#111111' },
  { name: 'Chicago',      sole: '#111111', upper: '#FFFFFF', laces: '#CC0000' },
];
```

## Patterns
```typescript
const PATTERNS = [
  'solid',       // plain color
  'gradient',    // two color gradient
  'camo',        // camouflage texture
  'snakeskin',   // reptile texture via shader
  'denim',       // denim weave texture
  'carbon',      // carbon fiber texture
];
```

## Camera & Controls
- OrbitControls — rotate, zoom, pan
- Default camera position: slightly above, slightly side
- Auto rotate slowly when no interaction
- Reset camera button in toolbar

## User Interaction Flow
1. User sees sneaker rotating in 3D
2. Click any part of the sneaker → that part gets highlighted
3. Color picker appears on left panel
4. Pattern picker appears below colors
5. Changes apply in real time — no confirm button
6. One click colorway presets at top
7. Screenshot button — downloads PNG of current view
8. Reset button — back to all white

## Coding Standards
- React Three Fiber for all Three.js — no vanilla Three.js
- Every part is its own component with its own geometry
- Context API + useReducer for all state — no prop drilling, no external library
- TypeScript strict mode — no any types
- Tailwind for all UI — no inline styles
- Each part component accepts color + pattern as props
- useMemo for all geometries — no recreation on every render

## Key Constraints
- No external 3D model files — everything built from Three.js primitives
- All geometries built with useMemo to avoid performance issues
- OrbitControls must not interfere with part click selection
- Color changes must be instant — no loading
- Must work on mobile — touch controls
- Screenshot must capture canvas not entire page

## What Done Looks Like
- [ ] Sneaker visible in 3D — all parts recognizable
- [ ] OrbitControls working — rotate zoom pan
- [ ] Click any part → it highlights
- [ ] Color picker changes that part color in real time
- [ ] Pattern picker changes that part pattern
- [ ] 5 colorway presets work in one click
- [ ] Auto rotate when idle
- [ ] Screenshot downloads correctly
- [ ] Reset returns to default
- [ ] Works on mobile touch
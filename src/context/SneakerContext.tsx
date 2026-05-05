import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { SneakerPart, SneakerParts, Colorway } from '../types/sneaker';

interface SneakerState {
  selectedPart: SneakerPart | null;
  parts: SneakerParts;
}

type SneakerAction =
  | { type: 'SELECT_PART'; payload: SneakerPart }
  | { type: 'SET_COLOR'; payload: { part: SneakerPart; color: string } }
  | { type: 'SET_PATTERN'; payload: { part: SneakerPart; pattern: string } }
  | { type: 'APPLY_COLORWAY'; payload: Colorway }
  | { type: 'RESET' };

const initialState: SneakerState = {
  selectedPart: null,
  parts: {
    sole:    { color: '#111111', pattern: 'solid' },
    midsole: { color: '#FFFFFF', pattern: 'solid' },
    upper:   { color: '#111111', pattern: 'solid' },
    toeBox:  { color: '#FFFFFF', pattern: 'solid' },
    heel:    { color: '#111111', pattern: 'solid' },
    tongue:  { color: '#FFFFFF', pattern: 'solid' },
    laces:   { color: '#FFFFFF', pattern: 'solid' },
  },
};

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
            color: action.payload.color,
          },
        },
      };
    case 'SET_PATTERN':
      return {
        ...state,
        parts: {
          ...state.parts,
          [action.payload.part]: {
            ...state.parts[action.payload.part],
            pattern: action.payload.pattern,
          },
        },
      };
    case 'APPLY_COLORWAY':
      return {
        ...state,
        parts: { ...state.parts, ...action.payload.parts },
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface SneakerContextValue {
  state: SneakerState;
  dispatch: React.Dispatch<SneakerAction>;
}

const SneakerContext = createContext<SneakerContextValue | null>(null);

export function SneakerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sneakerReducer, initialState);
  return (
    <SneakerContext.Provider value={{ state, dispatch }}>
      {children}
    </SneakerContext.Provider>
  );
}

export function useSneaker() {
  const ctx = useContext(SneakerContext);
  if (!ctx) throw new Error('useSneaker must be used within SneakerProvider');
  return ctx;
}

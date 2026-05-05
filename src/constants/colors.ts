import type { Colorway } from '../types/sneaker';

export const PRESET_COLORS = [
  '#FFFFFF', '#F5F5F5', '#111111', '#333333',
  '#CC0000', '#FF6B6B', '#FF9500', '#FFD60A',
  '#1A44C2', '#0096FF', '#30D158', '#00C7BE',
  '#BF5AF2', '#FF375F', '#CAFF00', '#8E8E93',
];

export const COLORWAYS: Colorway[] = [
  {
    name: 'All White',
    parts: {
      sole:    { color: '#F5F5F5', pattern: 'solid' },
      midsole: { color: '#FFFFFF', pattern: 'solid' },
      upper:   { color: '#FFFFFF', pattern: 'solid' },
      toeBox:  { color: '#FFFFFF', pattern: 'solid' },
      heel:    { color: '#FFFFFF', pattern: 'solid' },
      tongue:  { color: '#FFFFFF', pattern: 'solid' },
      laces:   { color: '#FFFFFF', pattern: 'solid' },
    },
  },
  {
    name: 'Bred',
    parts: {
      sole:    { color: '#111111', pattern: 'solid' },
      midsole: { color: '#222222', pattern: 'solid' },
      upper:   { color: '#CC0000', pattern: 'solid' },
      toeBox:  { color: '#CC0000', pattern: 'solid' },
      heel:    { color: '#111111', pattern: 'solid' },
      tongue:  { color: '#CC0000', pattern: 'solid' },
      laces:   { color: '#FFFFFF', pattern: 'solid' },
    },
  },
  {
    name: 'Royal Blue',
    parts: {
      sole:    { color: '#FFFFFF', pattern: 'solid' },
      midsole: { color: '#F0F0F0', pattern: 'solid' },
      upper:   { color: '#1A44C2', pattern: 'solid' },
      toeBox:  { color: '#1A44C2', pattern: 'solid' },
      heel:    { color: '#1A44C2', pattern: 'solid' },
      tongue:  { color: '#1A44C2', pattern: 'solid' },
      laces:   { color: '#FFFFFF', pattern: 'solid' },
    },
  },
  {
    name: 'Volt',
    parts: {
      sole:    { color: '#111111', pattern: 'solid' },
      midsole: { color: '#222222', pattern: 'solid' },
      upper:   { color: '#CAFF00', pattern: 'solid' },
      toeBox:  { color: '#CAFF00', pattern: 'solid' },
      heel:    { color: '#111111', pattern: 'solid' },
      tongue:  { color: '#CAFF00', pattern: 'solid' },
      laces:   { color: '#111111', pattern: 'solid' },
    },
  },
  {
    name: 'Chicago',
    parts: {
      sole:    { color: '#111111', pattern: 'solid' },
      midsole: { color: '#FFFFFF', pattern: 'solid' },
      upper:   { color: '#FFFFFF', pattern: 'solid' },
      toeBox:  { color: '#FFFFFF', pattern: 'solid' },
      heel:    { color: '#CC0000', pattern: 'solid' },
      tongue:  { color: '#FFFFFF', pattern: 'solid' },
      laces:   { color: '#CC0000', pattern: 'solid' },
    },
  },
];

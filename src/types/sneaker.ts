export type SneakerPart =
  | 'sole'
  | 'midsole'
  | 'upper'
  | 'toeBox'
  | 'heel'
  | 'tongue'
  | 'laces';

export type PatternType =
  | 'solid'
  | 'gradient'
  | 'camo'
  | 'snakeskin'
  | 'denim'
  | 'carbon';

export interface PartState {
  color: string;
  pattern: PatternType;
}

export interface SneakerParts {
  sole: PartState;
  midsole: PartState;
  upper: PartState;
  toeBox: PartState;
  heel: PartState;
  tongue: PartState;
  laces: PartState;
}

export interface Colorway {
  name: string;
  parts: Partial<SneakerParts>;
}

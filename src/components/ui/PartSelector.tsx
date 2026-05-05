import { useSneaker } from '../../context/SneakerContext';
import type { SneakerPart } from '../../types/sneaker';

const PARTS: { id: SneakerPart; label: string }[] = [
  { id: 'sole',    label: 'Sole' },
  { id: 'midsole', label: 'Midsole' },
  { id: 'upper',   label: 'Upper' },
  { id: 'toeBox',  label: 'Toe Box' },
  { id: 'heel',    label: 'Heel' },
  { id: 'tongue',  label: 'Tongue' },
  { id: 'laces',   label: 'Laces' },
];

export function PartSelector() {
  const { state, dispatch } = useSneaker();

  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Select Part</p>
      {PARTS.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => dispatch({ type: 'SELECT_PART', payload: id })}
          className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            state.selectedPart === id
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          {label}
          {state.selectedPart === id && (
            <span className="ml-2 text-xs opacity-70">
              {state.parts[id].color}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

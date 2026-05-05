import { useSneaker } from '../../context/SneakerContext';
import { PATTERNS } from '../../constants/patterns';

export function PatternPicker() {
  const { state, dispatch } = useSneaker();

  if (!state.selectedPart) return null;

  const part = state.selectedPart;
  const currentPattern = state.parts[part].pattern;

  return (
    <div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Pattern</p>
      <div className="grid grid-cols-3 gap-1.5">
        {PATTERNS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => dispatch({ type: 'SET_PATTERN', payload: { part, pattern: id } })}
            className={`px-2 py-1.5 rounded text-xs font-medium transition-colors ${
              currentPattern === id
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

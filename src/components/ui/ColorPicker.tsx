import { useRef } from 'react';
import { useSneaker } from '../../context/SneakerContext';
import { PRESET_COLORS } from '../../constants/colors';

export function ColorPicker() {
  const { state, dispatch } = useSneaker();
  const inputRef = useRef<HTMLInputElement>(null);

  if (!state.selectedPart) {
    return (
      <div className="text-gray-500 text-sm italic">
        Click a part on the sneaker to select it
      </div>
    );
  }

  const part = state.selectedPart;
  const currentColor = state.parts[part].color;

  const setColor = (color: string) =>
    dispatch({ type: 'SET_COLOR', payload: { part, color } });

  return (
    <div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Color</p>
      <div className="grid grid-cols-8 gap-1.5 mb-3">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            title={c}
            className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
              currentColor === c ? 'border-white scale-110' : 'border-transparent'
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="color"
          value={currentColor}
          onChange={(e) => setColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
          title="Custom color"
        />
        <span className="text-xs text-gray-400 font-mono">{currentColor.toUpperCase()}</span>
      </div>
    </div>
  );
}

import { useSneaker } from '../../context/SneakerContext';
import { COLORWAYS } from '../../constants/colors';

interface Props {
  onScreenshot: () => void;
}

export function Toolbar({ onScreenshot }: Props) {
  const { dispatch } = useSneaker();

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Colorways</p>
        <div className="flex flex-wrap gap-1.5">
          {COLORWAYS.map((cw) => (
            <button
              key={cw.name}
              onClick={() => dispatch({ type: 'APPLY_COLORWAY', payload: cw })}
              className="px-2.5 py-1 rounded bg-gray-800 text-gray-300 text-xs font-medium hover:bg-gray-700 transition-colors"
            >
              {cw.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          onClick={onScreenshot}
          className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors"
        >
          Screenshot
        </button>
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className="flex-1 py-2 rounded-lg bg-gray-700 text-gray-200 text-sm font-semibold hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

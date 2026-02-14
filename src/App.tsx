import { Play, Pause, RotateCcw, Coffee, Moon, Sun } from 'lucide-react';
import { useTimer } from './hooks/useTimer';
import { soundManager } from './utils/sound';
import './index.css';

function App() {
  const onComplete = () => {
    soundManager.playGentleChime();
  };

  const { isRunning, start, pause, reset, setTime, formattedTime } = useTimer(5, onComplete);

  const handleStart = async () => {
    await soundManager.resumeContext();
    start();
  };

  return (
    <div className="container">
      <h1>Relax Timer</h1>

      <div className="preset-buttons">
        <button className="preset-btn" onClick={() => setTime(5)}>
          <Coffee size={16} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} />
          5 min
        </button>
        <button className="preset-btn" onClick={() => setTime(25)}>
          <Sun size={16} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} />
          25 min
        </button>
        <button className="preset-btn" onClick={() => setTime(60)}>
          <Moon size={16} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} />
          60 min
        </button>
      </div>

      <div className="timer-display">
        {formattedTime}
      </div>

      <div className="controls">
        <button className="btn" onClick={reset} aria-label="Reset">
          <RotateCcw size={24} />
        </button>

        {!isRunning ? (
          <button className="btn btn-large" onClick={handleStart} aria-label="Start">
            <Play size={32} fill="white" />
          </button>
        ) : (
          <button className="btn btn-large" onClick={pause} aria-label="Pause">
            <Pause size={32} fill="white" />
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

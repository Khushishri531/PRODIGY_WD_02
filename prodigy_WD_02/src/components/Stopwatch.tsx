import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Flag } from 'lucide-react';

interface LapTime {
  id: number;
  time: string;
  totalTime: number;
}

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [lapTimes, setLapTimes] = useState<LapTime[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const lapCounter = useRef(1);

  const formatTime = useCallback((milliseconds: number): string => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const centiseconds = Math.floor((milliseconds % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  }, []);

  const startStopwatch = useCallback(() => {
    if (!isRunning) {
      startTimeRef.current = Date.now() - time;
      setIsRunning(true);
    } else {
      setIsRunning(false);
    }
  }, [isRunning, time]);

  const resetStopwatch = useCallback(() => {
    setIsRunning(false);
    setTime(0);
    setLapTimes([]);
    lapCounter.current = 1;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const recordLap = useCallback(() => {
    if (isRunning && time > 0) {
      const newLap: LapTime = {
        id: lapCounter.current,
        time: formatTime(time),
        totalTime: time,
      };
      setLapTimes(prev => [newLap, ...prev]);
      lapCounter.current += 1;
    }
  }, [isRunning, time, formatTime]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Split the formatted time for digit transition effects
  const timeDisplay = formatTime(time);
  const timeDigits = timeDisplay.split('');

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      {/* Timer Display */}
      <div className="timer-card text-center animate-scale-in">
        <div className="timer-display">
          {timeDigits.map((digit, index) => (
            <span
              key={`${index}-${digit}`}
              className="digit-transition inline-block"
              style={{
                animationDelay: `${index * 20}ms`,
              }}
            >
              {digit}
            </span>
          ))}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center gap-4 animate-fade-in">
        <button
          onClick={startStopwatch}
          className="btn-primary flex items-center gap-2 min-w-[120px] justify-center"
          aria-label={isRunning ? 'Pause stopwatch' : 'Start stopwatch'}
        >
          {isRunning ? (
            <>
              <Pause size={20} />
              Pause
            </>
          ) : (
            <>
              <Play size={20} />
              Start
            </>
          )}
        </button>

        <button
          onClick={resetStopwatch}
          className="btn-secondary flex items-center gap-2"
          disabled={time === 0}
          aria-label="Reset stopwatch"
        >
          <RotateCcw size={18} />
          Reset
        </button>

        <button
          onClick={recordLap}
          className="btn-secondary flex items-center gap-2"
          disabled={!isRunning || time === 0}
          aria-label="Record lap time"
        >
          <Flag size={18} />
          Lap
        </button>
      </div>

      {/* Lap Times */}
      {lapTimes.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="text-lg font-semibold text-timer-text text-center">
            Lap Times
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {lapTimes.map((lap) => (
              <div key={lap.id} className="lap-item">
                <span className="font-medium text-secondary-foreground">
                  Lap {lap.id}
                </span>
                <span className="font-mono text-timer-text">
                  {lap.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Stopwatch;
import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (initialMinutes: number = 5, onComplete?: () => void) => {
    const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [initialTime, setInitialTime] = useState(initialMinutes * 60);
    const intervalRef = useRef<number | null>(null);

    const start = useCallback(() => {
        if (timeLeft > 0) {
            setIsRunning(true);
        }
    }, [timeLeft]);

    const pause = useCallback(() => {
        setIsRunning(false);
    }, []);

    const reset = useCallback(() => {
        setIsRunning(false);
        setTimeLeft(initialTime);
    }, [initialTime]);

    const setTime = useCallback((minutes: number) => {
        const seconds = minutes * 60;
        setInitialTime(seconds);
        setTimeLeft(seconds);
        setIsRunning(false);
    }, []);

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = window.setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        window.clearInterval(intervalRef.current!);
                        setIsRunning(false);
                        if (onComplete) onComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, onComplete]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return {
        timeLeft,
        isRunning,
        start,
        pause,
        reset,
        setTime,
        formattedTime: formatTime(timeLeft),
        progress: 1 - (timeLeft / initialTime)
    };
};

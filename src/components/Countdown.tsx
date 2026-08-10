import { useState, useEffect } from "react";
import { COUNTDOWN_TARGET } from "../config/project";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(target: string): TimeLeft | null {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calcTimeLeft(COUNTDOWN_TARGET));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(calcTimeLeft(COUNTDOWN_TARGET));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="countdown" id="countdown">
      <div className="container">
        <p className="countdown__label">Próxima fase começa em:</p>

        {timeLeft ? (
          <div className="countdown__grid">
            <div className="countdown__unit">
              <div className="countdown__number">{pad(timeLeft.days)}</div>
              <div className="countdown__text">Dias</div>
            </div>
            <div className="countdown__unit">
              <div className="countdown__number">{pad(timeLeft.hours)}</div>
              <div className="countdown__text">Horas</div>
            </div>
            <div className="countdown__unit">
              <div className="countdown__number">{pad(timeLeft.minutes)}</div>
              <div className="countdown__text">Min</div>
            </div>
            <div className="countdown__unit">
              <div className="countdown__number">{pad(timeLeft.seconds)}</div>
              <div className="countdown__text">Seg</div>
            </div>
          </div>
        ) : (
          <p className="countdown__finished">A próxima fase já começou.</p>
        )}
      </div>
    </section>
  );
}

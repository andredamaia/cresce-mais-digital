"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Count up from 0 to 100 smoothly over 1.8 seconds
    const duration = 1800;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Fade out after completion
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      const closeTimer = setTimeout(() => {
        setIsLoading(false);
      }, 600); // matches the transition duration in CSS
      return () => clearTimeout(closeTimer);
    }, duration + 200);

    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className={`${styles.overlay} ${isFadingOut ? styles.fadeOut : ""}`}>
      <div className={styles.content}>
        {/* Large premium loading percentage number */}
        <div className={styles.percentageNumber}>
          {Math.round(progress)}
        </div>
      </div>
    </div>
  );
}

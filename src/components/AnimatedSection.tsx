"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import styles from "./AnimatedSection.module.css";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number; // delay in ms
  direction?: "up" | "down" | "left" | "right" | "fade";
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up"
}: AnimatedSectionProps) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          // Once it animates in, we can stop observing it
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      {
        threshold: 0.1, // trigger when 10% is visible
        rootMargin: "0px 0px -50px 0px" // triggers slightly before entering fully
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Determine direction class
  let directionClass = styles.fadeUp;
  if (direction === "down") directionClass = styles.fadeDown;
  if (direction === "left") directionClass = styles.fadeLeft;
  if (direction === "right") directionClass = styles.fadeRight;
  if (direction === "fade") directionClass = styles.fadeInOnly;

  return (
    <div
      ref={sectionRef}
      className={`${styles.animatedSection} ${directionClass} ${
        isIntersecting ? styles.visible : ""
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

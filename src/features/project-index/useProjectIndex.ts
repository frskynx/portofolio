import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';
import { INERTIA_DECAY, projectedInertiaPosition, relativePosition, wrapIndex } from './navigation';

const STORAGE_KEY = 'fariski-portfolio-project-index';
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

type DragState = {
  x: number;
  y: number;
  lastTime: number;
  axis: 'x' | 'y' | null;
  moved: boolean;
  velocity: number;
};

function readSavedIndex(count: number) {
  try {
    const saved = Number(window.sessionStorage.getItem(STORAGE_KEY));
    return Number.isInteger(saved) ? wrapIndex(saved, count) : 0;
  } catch {
    return 0;
  }
}

export function useProjectIndex(count: number) {
  const [activeIndex, setActiveIndex] = useState(() => readSavedIndex(count));
  const [isInteracting, setIsInteracting] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const progress = useMotionValue(activeIndex);
  const reducedMotion = useReducedMotion();
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef(activeIndex);
  const inertiaVelocityRef = useRef(0);
  const suppressClickUntil = useRef(0);
  const pointerRef = useRef<DragState | null>(null);

  const commit = useCallback((position: number) => {
    const next = wrapIndex(Math.round(position), count);

    setActiveIndex(next);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Session storage is optional; in-memory navigation still works.
    }
  }, [count]);

  const goTo = useCallback((target: number) => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    animationRef.current?.stop();
    targetRef.current = target;
    setIsInteracting(true);
    setIsBraking(true);
    inertiaVelocityRef.current = 0;
    if (reducedMotion) {
      progress.set(target);
      commit(target);
      setIsInteracting(false);
      setIsBraking(false);
      return;
    }
    commit(target);
    animationRef.current = animate(progress, target, {
      type: 'spring',
      stiffness: 150,
      damping: 26,
      mass: 0.8,
      onComplete: () => {
        animationRef.current = null;
        setIsInteracting(false);
        setIsBraking(false);
      },
    });
  }, [commit, progress, reducedMotion]);

  const step = useCallback((direction: number) => {
    goTo(Math.round(targetRef.current) + direction);
  }, [goTo]);

  const startInertia = useCallback((initialVelocity: number, showBraking = true) => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    animationRef.current?.stop();
    animationRef.current = null;
    let velocity = clamp(initialVelocity, -0.14, 0.14);
    if (reducedMotion || Math.abs(velocity) < 0.0018) {
      inertiaVelocityRef.current = 0;
      if (showBraking) goTo(Math.round(progress.get()));
      return;
    }

    if (showBraking) {
      setIsInteracting(true);
      setIsBraking(true);
      const brakingTarget = projectedInertiaPosition(progress.get(), velocity);
      targetRef.current = brakingTarget;
      commit(brakingTarget);
    }
    inertiaVelocityRef.current = velocity;

    let previousTime = 0;
    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 32) : 16.67;
      previousTime = time;
      velocity *= Math.pow(INERTIA_DECAY, elapsed / 16.67);
      inertiaVelocityRef.current = velocity;
      progress.set(progress.get() + velocity * (elapsed / 16.67));
      if (Math.abs(velocity) < 0.0015) {
        frameRef.current = null;
        inertiaVelocityRef.current = 0;
        goTo(Math.round(progress.get()));
        return;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [commit, goTo, progress, reducedMotion]);

  useEffect(() => {
    let wheelTotal = 0;
    let discreteTarget = targetRef.current;
    let resetWheelTimer = 0;
    let inertiaTimer = 0;
    let wheelVelocity = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const delta = event.deltaMode === 1 ? rawDelta * 32
        : event.deltaMode === 2 ? rawDelta * window.innerHeight : rawDelta;
      if (!delta) return;
      event.preventDefault();
      setIsInteracting(true);
      window.clearTimeout(resetWheelTimer);
      window.clearTimeout(inertiaTimer);
      setIsBraking(false);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      animationRef.current?.stop();
      animationRef.current = null;

      const discrete = event.deltaMode !== 0;
      if (discrete) {
        wheelVelocity = 0;
        if (wheelTotal === 0) discreteTarget = Math.round(targetRef.current);
        wheelTotal += delta;
        const steps = Math.trunc(wheelTotal / 90);
        if (steps !== 0) {
          wheelTotal -= steps * 90;
          discreteTarget += steps;
          goTo(discreteTarget);
        }
        window.clearTimeout(resetWheelTimer);
        resetWheelTimer = window.setTimeout(() => {
          wheelTotal = 0;
          if (!animationRef.current && frameRef.current === null) {
            setIsInteracting(false);
            setIsBraking(false);
          }
        }, 180);
        return;
      }

      wheelTotal = 0;
      const movement = clamp(delta, -80, 80);
      progress.set(progress.get() + movement * 0.0024);
      targetRef.current = progress.get();
      wheelVelocity = clamp(wheelVelocity * 0.55 + inertiaVelocityRef.current * 0.5 + movement * 0.0005, -0.12, 0.12);
      inertiaVelocityRef.current = wheelVelocity;
      startInertia(wheelVelocity, false);
      inertiaTimer = window.setTimeout(() => {
        wheelVelocity = 0;
        startInertia(inertiaVelocityRef.current);
      }, 90);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.matches('input, textarea, select, button, a')) return;
      const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 0;
      if (!direction) return;
      event.preventDefault();
      step(direction);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(resetWheelTimer);
      window.clearTimeout(inertiaTimer);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      animationRef.current?.stop();
    };
  }, [goTo, progress, startInertia, step]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest('.index-arrow')) return;
    pointerRef.current = {
      x: event.clientX,
      y: event.clientY,
      lastTime: event.timeStamp,
      axis: null,
      moved: false,
      velocity: 0,
    };
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    const drag = pointerRef.current;
    if (!drag) return;
    const deltaX = event.clientX - drag.x;
    const deltaY = event.clientY - drag.y;
    if (!drag.axis && Math.hypot(deltaX, deltaY) >= 6) {
      drag.axis = Math.abs(deltaX) > Math.abs(deltaY) ? 'x' : 'y';
      drag.moved = true;
      setIsInteracting(true);
      setIsBraking(false);
      setIsDragging(true);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      animationRef.current?.stop();
      animationRef.current = null;
      inertiaVelocityRef.current = 0;
    }
    if (!drag.axis) return;

    const movement = drag.axis === 'x' ? deltaX : deltaY;
    const elapsed = Math.max(1, event.timeStamp - drag.lastTime);
    const spacing = window.innerWidth < 700
      ? window.innerWidth * 0.48
      : clamp(window.innerWidth * 0.4, 140, 420);
    progress.set(progress.get() - movement / spacing);
    drag.velocity = clamp(-movement / spacing * (16.67 / elapsed), -0.14, 0.14);
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.lastTime = event.timeStamp;
  }, [progress]);

  const onPointerUp = useCallback(() => {
    const drag = pointerRef.current;
    pointerRef.current = null;
    setIsDragging(false);
    if (!drag?.moved) return;
    suppressClickUntil.current = Date.now() + 320;
    targetRef.current = progress.get();
    startInertia(drag.velocity);
  }, [progress, startInertia]);

  const onPointerCancel = useCallback(() => {
    const drag = pointerRef.current;
    pointerRef.current = null;
    setIsDragging(false);
    if (drag?.moved) startInertia(drag.velocity);
  }, [startInertia]);

  const suppressDraggedClick = useCallback(() => {
    if (Date.now() >= suppressClickUntil.current) return false;
    suppressClickUntil.current = 0;
    return true;
  }, []);

  return {
    activeIndex,
    progress,
    step,
    isInteracting,
    isBraking,
    isDragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    suppressDraggedClick,
  };
}

export { relativePosition };

export const INERTIA_DECAY = 0.92;

export function projectedInertiaPosition(position: number, velocity: number): number {
  const coast = velocity * INERTIA_DECAY / (1 - INERTIA_DECAY);
  return Math.round(position + coast);
}

export function wrapIndex(index: number, count: number): number {
  return ((index % count) + count) % count;
}

export function relativePosition(projectIndex: number, position: number, count: number): number {
  let distance = ((projectIndex - position) % count + count) % count;
  if (distance > count / 2) distance -= count;
  return distance;
}

export interface MechanicalScrollState {
  scrollProgress: number; // 0 to 1 across entire document
  stage: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  stageLabel: string;
  gearAngle: number; // Radians driven by scroll + optional idle drive
  explosionFactor: number; // 0 (assembled) to 1 (exploded view in Skills section)
  inventionFocusFactor: number; // 0 to 1 in Projects section
  activeSubsystemIndex: number; // -1 or 0..5 for highlighted skill category
  cameraZ: number;
  cameraY: number;
  cameraX: number;
  isDrivePaused: boolean;
  isPowerOnComplete: boolean;
}

export const mechanicalState: MechanicalScrollState = {
  scrollProgress: 0,
  stage: 1,
  stageLabel: '01 / Beranda',
  gearAngle: 0,
  explosionFactor: 0,
  inventionFocusFactor: 0,
  activeSubsystemIndex: -1,
  cameraZ: 7.2,
  cameraY: 0.2,
  cameraX: 0,
  isDrivePaused: false,
  isPowerOnComplete: true,
};

type Listener = (state: MechanicalScrollState) => void;
const listeners = new Set<Listener>();

export function subscribeMechanicalState(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateMechanicalState(partial: Partial<MechanicalScrollState>): void {
  Object.assign(mechanicalState, partial);
  listeners.forEach((fn) => fn(mechanicalState));
}

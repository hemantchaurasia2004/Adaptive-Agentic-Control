"use client";

import { create } from "zustand";
import type { Scenario, TelemetryFrame } from "@/types/telemetry";

const MAX_POINTS = 240;

interface TelemetryState {
  connected: boolean;
  latest?: TelemetryFrame;
  frames: TelemetryFrame[];
  replayMode: boolean;
  speedMultiplier: number;
  scenario: Scenario;
  setConnected: (v: boolean) => void;
  pushFrame: (frame: TelemetryFrame) => void;
  setScenario: (v: Scenario) => void;
  setReplayMode: (v: boolean) => void;
  setSpeedMultiplier: (v: number) => void;
}

export const useTelemetryStore = create<TelemetryState>((set) => ({
  connected: false,
  latest: undefined,
  frames: [],
  replayMode: false,
  speedMultiplier: 1,
  scenario: "normal_operation",
  setConnected: (v) => set({ connected: v }),
  pushFrame: (frame) =>
    set((state) => ({
      latest: frame,
      frames: [...state.frames.slice(-(MAX_POINTS - 1)), frame],
    })),
  setScenario: (scenario) => set({ scenario }),
  setReplayMode: (replayMode) => set({ replayMode }),
  setSpeedMultiplier: (speedMultiplier) => set({ speedMultiplier }),
}));

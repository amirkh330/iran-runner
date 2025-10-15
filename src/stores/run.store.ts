import create from 'zustand'

interface RunState {
  currentTrack: Array<{ lat: number; lon: number; ts: number }>
  setTrack: (t: Array<{ lat: number; lon: number; ts: number }>) => void
}

export const useRunStore = create<RunState>((set) => ({
  currentTrack: [],
  setTrack: (t) => set(() => ({ currentTrack: t }))
}))

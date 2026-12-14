export const sectionReplayEvent = "qubegrid:section-replay";

export function replaySection(id: string) {
  window.dispatchEvent(new CustomEvent(sectionReplayEvent, { detail: id }));
}


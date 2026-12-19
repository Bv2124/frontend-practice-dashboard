// Event names live in one place so typos are impossible.
export const EVENTS = {
  PROFILE_VIEWED: "profile_viewed",
};

// In production this would send data to an analytics service.
export function track(eventName, properties = {}) {
  // A real side effect we do not want in tests.
  navigator.sendBeacon?.("/analytics", JSON.stringify({ eventName, properties }));
}

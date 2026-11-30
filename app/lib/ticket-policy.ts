export const ticketEventDays = [1, 2] as const;
export type EventDay = (typeof ticketEventDays)[number];
export const ticketAdmissionNote =
  "Use this same ticket on Day 1 and Day 2. One check-in per person on each day.";

export type RsvpAttendance = "yes" | "no";
export type RsvpMeal = "vegetarian" | "jain" | "non-vegetarian" | "vegan";

export type RsvpRecord = {
  id: string;
  code: string;
  name: string;
  phone: string;
  attending: RsvpAttendance;
  guests: number;
  events: string[];
  meal: RsvpMeal;
  message: string;
  createdAt: string;
  updatedAt: string;
};

export type RsvpInput = Omit<RsvpRecord, "id" | "createdAt" | "updatedAt">;

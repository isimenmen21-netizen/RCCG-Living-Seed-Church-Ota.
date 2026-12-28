export type ServiceDay = "Sunday" | "Wednesday";

export type WeeklyService = {
  id: string;
  day: ServiceDay;
  name: string;
  startTime: string;
  /** Leave undefined when no closing time has been confirmed. */
  endTime?: string;
};

/**
 * Confirmed weekly services.
 * Only add or change times that the church has officially confirmed.
 */
export const weeklyServices: WeeklyService[] = [
  {
    id: "workers-meeting",
    day: "Sunday",
    name: "Workers Meeting",
    startTime: "7:00 AM",
    endTime: "8:00 AM",
  },
  {
    id: "sunday-school",
    day: "Sunday",
    name: "Sunday School",
    startTime: "8:00 AM",
    endTime: "9:00 AM",
  },
  {
    id: "main-service",
    day: "Sunday",
    name: "Main Service",
    startTime: "9:00 AM",
    endTime: "11:00 AM",
  },
  {
    id: "bible-study",
    day: "Wednesday",
    name: "Bible Study",
    startTime: "6:00 PM",
  },
];

export type ServiceDayGroup = {
  day: ServiceDay;
  eyebrow: string;
  services: WeeklyService[];
};

export const serviceDays: ServiceDayGroup[] = [
  {
    day: "Sunday",
    eyebrow: "Every Sunday",
    services: weeklyServices.filter((service) => service.day === "Sunday"),
  },
  {
    day: "Wednesday",
    eyebrow: "Every Wednesday",
    services: weeklyServices.filter((service) => service.day === "Wednesday"),
  },
];

export function formatServiceTime(service: WeeklyService): string {
  return service.endTime
    ? `${service.startTime} – ${service.endTime}`
    : `From ${service.startTime}`;
}

/** Compact schedule used in the footer and hero card. */
export function getServiceSummary(day: ServiceDay): string {
  return weeklyServices
    .filter((service) => service.day === day)
    .map((service) =>
      service.endTime
        ? `${service.name} ${service.startTime}–${service.endTime}`
        : `${service.name} from ${service.startTime}`,
    )
    .join(" · ");
}

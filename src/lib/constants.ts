export const APP_NAME = "TaskHarbor";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const PROJECT_STATUSES = {
  PLANNING: { label: "Planning", color: "bg-purple-100 text-purple-800" },
  ACTIVE: { label: "Active", color: "bg-green-100 text-green-800" },
  ON_HOLD: { label: "On Hold", color: "bg-yellow-100 text-yellow-800" },
  COMPLETED: { label: "Completed", color: "bg-blue-100 text-blue-800" },
  CANCELLED: { label: "Cancelled", color: "bg-red-100 text-red-800" },
} as const;

export const TASK_STATUSES = {
  TODO: { label: "To Do", color: "bg-gray-100 text-gray-800" },
  IN_PROGRESS: { label: "In Progress", color: "bg-blue-100 text-blue-800" },
  IN_REVIEW: { label: "In Review", color: "bg-yellow-100 text-yellow-800" },
  DONE: { label: "Done", color: "bg-green-100 text-green-800" },
} as const;

export const PRIORITIES = {
  HIGH: { label: "High", color: "bg-red-100 text-red-800" },
  MEDIUM: { label: "Medium", color: "bg-yellow-100 text-yellow-800" },
  LOW: { label: "Low", color: "bg-gray-100 text-gray-800" },
} as const;

export const RISK_LEVELS = {
  LOW: { label: "Low", color: "bg-green-100 text-green-800" },
  MEDIUM: { label: "Medium", color: "bg-yellow-100 text-yellow-800" },
  HIGH: { label: "High", color: "bg-red-100 text-red-800" },
} as const;

export const ISSUE_PRIORITIES = {
  CRITICAL: { label: "Critical", color: "bg-red-100 text-red-800" },
  HIGH: { label: "High", color: "bg-orange-100 text-orange-800" },
  MEDIUM: { label: "Medium", color: "bg-yellow-100 text-yellow-800" },
  LOW: { label: "Low", color: "bg-gray-100 text-gray-800" },
} as const;

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 20,
};

export const DATE_FORMATS = {
  SHORT: "MMM d, yyyy",
  LONG: "MMMM d, yyyy",
  TIME: "h:mm a",
  DATETIME: "MMM d, yyyy h:mm a",
};

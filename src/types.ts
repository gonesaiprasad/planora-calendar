export type EventCategory =
  | "meeting"
  | "task"
  | "deadline"
  | "personal";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  category: EventCategory;
  description: string;
  location?: string;
}

export interface CalendarProps {
  events: CalendarEvent[];
  loading?: boolean;
  error?: string | null;
  initialDate?: Date;
  onRetry?: () => void;
}
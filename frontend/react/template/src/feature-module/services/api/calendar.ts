import { calendarService } from "../../../core/services/calendar.service";

type CalendarRange = {
  start: string;
  end: string;
};

export interface CalendarEventPayload {
  title: string;
  start: string;
  end?: string | null;
  allDay?: boolean;
  description?: string;
  location?: string;
  category_id?: number;
  status?: string;
  color?: string;
  attendees?: number[];
}

export const listEvents = (range: CalendarRange, employeeId?: number) =>
  calendarService.getEvents(range.start, range.end, employeeId);

export const getEvent = (eventId: number | string) =>
  calendarService.getEvent(eventId);

export const createEvent = (payload: CalendarEventPayload) =>
  calendarService.createEvent(payload);

export const updateEvent = (eventId: number | string, payload: Partial<CalendarEventPayload>) =>
  calendarService.updateEvent(eventId, payload);

export const deleteEvent = (eventId: number | string) =>
  calendarService.deleteEvent(eventId);

export const calendarApi = {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
};

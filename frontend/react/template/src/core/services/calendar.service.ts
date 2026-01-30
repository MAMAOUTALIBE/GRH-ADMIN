import axios from "axios";

const API_ROOT = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const CALENDAR_ROOT = `${API_ROOT}/api/v1/calendar`;
const CALENDAR_EVENTS_BASE = `${CALENDAR_ROOT}/events`;
const CALENDAR_CATEGORIES_BASE = `${CALENDAR_ROOT}/categories`;

const mapEvent = (event: any) => ({
  id: event.id,
  title: event.title,
  start: event.start,
  end: event.end,
  allDay: event.allDay,
  backgroundColor: event.category?.color,
  borderColor: event.category?.color,
  colorKey: event.color,
  extendedProps: {
    description: event.description,
    location: event.location,
    status: event.status,
    category: event.category,
    owner: event.owner,
    ownerName: event.owner_name,
    attendees: event.attendees,
    palette: event.color,
    raw: event,
  },
  raw: event,
});

export const calendarService = {
  getCategories: async () => {
    const response = await axios.get(`${CALENDAR_CATEGORIES_BASE}/`);
    return response.data;
  },
  getEvents: async (start: string, end: string, employeeId?: number) => {
    const params: Record<string, any> = { start, end };
    if (employeeId) {
      params.employee_id = employeeId;
    }
    const response = await axios.get(`${CALENDAR_EVENTS_BASE}/`, { params });
    return response.data.map(mapEvent);
  },
  getEvent: async (id: number | string) => {
    const response = await axios.get(`${CALENDAR_EVENTS_BASE}/${id}/`);
    return mapEvent(response.data);
  },
  createEvent: async (payload: any) => {
    const response = await axios.post(`${CALENDAR_EVENTS_BASE}/`, payload);
    return mapEvent(response.data);
  },
  updateEvent: async (id: number | string, payload: any) => {
    const response = await axios.patch(`${CALENDAR_EVENTS_BASE}/${id}/`, payload);
    return mapEvent(response.data);
  },
  deleteEvent: async (id: number | string) => {
    await axios.delete(`${CALENDAR_EVENTS_BASE}/${id}/`);
  },
};

const getDefaultYearBounds = () => {
  const currentYear = new Date().getFullYear();
  return {
    start: `${currentYear}-01-01`,
    end: `${currentYear}-12-31`,
  };
};

export const getCalendarEvents = async (
  start?: string,
  end?: string,
  employeeId?: number
) => {
  const { start: defaultStart, end: defaultEnd } = getDefaultYearBounds();
  return calendarService.getEvents(start ?? defaultStart, end ?? defaultEnd, employeeId);
};

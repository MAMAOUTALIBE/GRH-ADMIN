import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { EventResizeDoneArg } from "@fullcalendar/interaction";
import type {
  DatesSetArg,
  EventApi,
  EventClickArg,
  EventDropArg,
} from "@fullcalendar/core";
import { all_routes } from "../../../../routes/all_routes";
import { calendarService } from "../../../../../core/services/calendar.service";
import CommonSelect from "../../../../../core/common/common-select/commonSelect";
import type { Option as SelectOption } from "../../../../../core/common/common-select/commonSelect";
import Footer from "../../../../../core/common/footer/footer";
import {
  listEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../../../../services/api/calendar";

interface CategoryData {
  id: number;
  name: string;
  color: string;
}

interface CalendarRange {
  start: string;
  end: string;
}

interface CalendarEventRaw {
  id: number | string;
  title: string;
  description?: string;
  location?: string;
  start: string;
  end?: string | null;
  all_day: boolean;
  category?: CategoryData;
  status?: string;
  owner?: number;
  owner_name?: string;
  attendees?: number[];
  color?: string;
}

const Category_Color = [
  { value: "danger", label: "Danger" },
  { value: "success", label: "Success" },
  { value: "purple", label: "Purple" },
  { value: "primary", label: "Primary" },
  { value: "pink", label: "Pink" },
  { value: "info", label: "Info" },
  { value: "inverse", label: "Inverse" },
  { value: "orange", label: "Orange" },
  { value: "brown", label: "Brown" },
  { value: "teal", label: "Teal" },
  { value: "warning", label: "Warning" },
  { value: "secondary", label: "Secondary" },
];

const getModalInstance = (modalId: string) => {
  const element = document.getElementById(modalId);
  if (!element) {
    return null;
  }
  const bootstrap = (window as any).bootstrap;
  if (!bootstrap) {
    return null;
  }
  return bootstrap.Modal.getOrCreateInstance(element);
};

const showModal = (modalId: string) => {
  getModalInstance(modalId)?.show();
};

const hideModal = (modalId: string) => {
  const element = document.getElementById(modalId);
  if (!element) {
    return;
  }
  const bootstrap = (window as any).bootstrap;
  const instance = bootstrap?.Modal.getInstance(element);
  instance?.hide();
};

const formatDateLine = (start?: string, end?: string | null) => {
  if (!start) {
    return "—";
  }
  const startDate = dayjs(start);
  if (!end) {
    return startDate.format("DD MMM, YYYY");
  }
  const endDate = dayjs(end);
  if (startDate.isSame(endDate, "day")) {
    return startDate.format("DD MMM, YYYY");
  }
  return `${startDate.format("DD MMM, YYYY")} – ${endDate.format("DD MMM, YYYY")}`;
};

const formatTimeLine = (start?: string, end?: string | null) => {
  if (!start) {
    return "—";
  }
  const startTime = dayjs(start);
  if (!end) {
    return startTime.format("HH:mm");
  }
  const endTime = dayjs(end);
  return `${startTime.format("HH:mm")} – ${endTime.format("HH:mm")}`;
};

const Calendars = () => {
  const calendarRef = useRef<FullCalendar | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [eventsError, setEventsError] = useState<string | null>(null);
  const [currentRange, setCurrentRange] = useState<CalendarRange | null>(null);

  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<SelectOption[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [selectedEventCategory, setSelectedEventCategory] = useState<SelectOption | null>(null);

  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState<Dayjs | null>(null);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingEventId, setEditingEventId] = useState<number | string | null>(null);

  const [selectedEvent, setSelectedEvent] = useState<EventApi | null>(null);

  const resetEventForm = () => {
    setEventName("");
    setEventDate(null);
    setFormError("");
    setEditingEventId(null);
    if (categoryOptions.length > 0) {
      setSelectedEventCategory(categoryOptions[0]);
    } else {
      setSelectedEventCategory(null);
    }
  };

  const fetchCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    try {
      const cats = await calendarService.getCategories();
      setCategories(cats);
      const options = cats.map((cat: CategoryData) => ({ value: cat.id, label: cat.name }));
      setCategoryOptions(options);
      if (options.length > 0) {
        setSelectedEventCategory((prev) => prev ?? options[0]);
      }
    } catch (err) {
      console.error(err);
      setCategoriesError("Impossible de charger les catégories.");
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  const fetchEvents = useCallback(async (range: CalendarRange) => {
    setEventsLoading(true);
    setEventsError(null);
    try {
      const payload = await listEvents(range);
      setEvents(payload);
    } catch (err) {
      console.error(err);
      setEventsError("Impossible de charger les événements.");
    } finally {
      setEventsLoading(false);
    }
  }, []);

  const refreshEvents = useCallback(() => {
    if (currentRange) {
      fetchEvents(currentRange);
    }
  }, [currentRange, fetchEvents]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    if (currentRange) {
      fetchEvents(currentRange);
    }
  }, [currentRange, fetchEvents]);

  const handleDatesSet = useCallback((rangeInfo: DatesSetArg) => {
    setCurrentRange({ start: rangeInfo.startStr, end: rangeInfo.endStr });
  }, []);

  const handleRetry = () => {
    if (currentRange) {
      fetchEvents(currentRange);
    }
  };

  const handleEventFormSubmit = async (formEvent: FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();
    if (!eventName.trim() || !eventDate || !selectedEventCategory) {
      setFormError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    const payload = {
      title: eventName.trim(),
      start: eventDate.startOf("day").toISOString(),
      end: eventDate.endOf("day").toISOString(),
      allDay: true,
      category_id: Number(selectedEventCategory.value),
      status: "confirmed",
    };

    try {
      if (editingEventId) {
        await updateEvent(editingEventId, payload);
      } else {
        await createEvent(payload);
      }
      hideModal("add_event");
      resetEventForm();
      refreshEvents();
    } catch (err) {
      console.error(err);
      setFormError("Impossible d'enregistrer l'événement. Vérifiez votre connexion.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewEventClick = () => {
    resetEventForm();
    showModal("add_event");
  };

  const closeEventDetail = () => {
    setSelectedEvent(null);
    hideModal("event_modal");
  };

  const handleEventClick = useCallback((info: EventClickArg) => {
    setSelectedEvent(info.event);
    showModal("event_modal");
  }, []);

  const handleEditFromDetail = () => {
    if (!selectedEvent) {
      return;
    }
    const raw = selectedEvent.extendedProps.raw as CalendarEventRaw | undefined;
    if (!raw) {
      return;
    }
    resetEventForm();
    setEditingEventId(raw.id);
    setEventName(raw.title || "");
    setEventDate(raw.start ? dayjs(raw.start) : dayjs());
    const matchedOption = categoryOptions.find((opt) => Number(opt.value) === raw.category?.id);
    if (matchedOption) {
      setSelectedEventCategory(matchedOption);
    } else if (categoryOptions.length > 0) {
      setSelectedEventCategory(categoryOptions[0]);
    }
    hideModal("event_modal");
    showModal("add_event");
  };

  const handleDeleteEvent = async () => {
    if (!selectedEvent) {
      return;
    }
    try {
      await deleteEvent(selectedEvent.id);
      closeEventDetail();
      refreshEvents();
    } catch (err) {
      console.error(err);
      setEventsError("Impossible de supprimer l'événement.");
    }
  };

  const handleEventDrop = useCallback(async (info: EventDropArg) => {
    try {
      await updateEvent(info.event.id, {
        start: info.event.start?.toISOString() ?? info.event.startStr,
        end: info.event.end?.toISOString() ?? undefined,
        allDay: Boolean(info.event.allDay),
      });
      refreshEvents();
    } catch (err) {
      console.error(err);
      info.revert();
      setEventsError("Impossible de déplacer l'événement.");
    }
  }, [refreshEvents]);

  const handleEventResize = useCallback(async (info: EventResizeDoneArg) => {
    try {
      await updateEvent(info.event.id, {
        start: info.event.start?.toISOString() ?? info.event.startStr,
        end: info.event.end?.toISOString() ?? undefined,
        allDay: Boolean(info.event.allDay),
      });
      refreshEvents();
    } catch (err) {
      console.error(err);
      info.revert();
      setEventsError("Impossible de redimensionner l'événement.");
    }
  }, [refreshEvents]);

  const selectedEventRaw = selectedEvent?.extendedProps.raw as CalendarEventRaw | undefined;

  return (
    <>
      <div className="page-wrapper">
        <div className="content content-two">
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-4">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Calendrier</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Calendrier
                  </li>
                </ol>
              </nav>
            </div>
            <div className="d-flex align-items-center flex-wrap row-gap-2">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNewEventClick}
              >
                <i className="ti ti-circle-plus me-1" />
                Nouveau
              </button>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3">
              <div className="card">
                <div className="card-body">
                  <h6 className="mb-3 fw-bold">Drag &amp; Drop Event</h6>
                  {categoriesLoading ? (
                    <div className="text-muted" style={{ minHeight: 120 }}>
                      Chargement des catégories...
                    </div>
                  ) : categoriesError ? (
                    <div className="text-danger small">{categoriesError}</div>
                  ) : categories.length === 0 ? (
                    <div className="text-muted small">Aucune catégorie enregistrée.</div>
                  ) : (
                    categories.map((category) => (
                      <div className="border rounded px-3 py-2 mb-3" key={category.id}>
                        <p className="text-dark d-inline-flex align-items-center mb-0">
                          <i
                            className="ti ti-point-filled me-1"
                            style={{ color: category.color }}
                          />
                          {category.name}
                        </p>
                      </div>
                    ))
                  )}
                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck1"
                    />
                    <label className="form-check-label fw-medium fs-14" htmlFor="customCheck1">
                      Remove after drop
                    </label>
                  </div>
                  <Link
                    to="#"
                    className="btn btn-primary w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#add_category"
                  >
                    <i className="ti ti-circle-plus me-1" />
                    New Category
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="card mb-0">
                <div className="card-body position-relative">
                  {eventsLoading && (
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                      style={{ background: "rgba(255,255,255,0.8)", zIndex: 10 }}
                    >
                      <div className="spinner-border text-primary me-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      Chargement des événements...
                    </div>
                  )}
                  {eventsError && (
                    <div className="alert alert-danger d-flex align-items-center justify-content-between">
                      <span>{eventsError}</span>
                      <button className="btn btn-sm btn-light" onClick={handleRetry}>
                        Réessayer
                      </button>
                    </div>
                  )}
                  {!eventsLoading && !eventsError && events.length === 0 && (
                    <div className="text-center text-muted mb-3">
                      Aucun événement sur cette période.
                    </div>
                  )}
                  <div id="calendar">
                    <FullCalendar
                      ref={calendarRef}
                      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                      initialView="dayGridMonth"
                      headerToolbar={{ start: "today,prev,next", center: "title", end: "dayGridMonth,dayGridWeek,dayGridDay" }}
                      events={events}
                      eventClick={handleEventClick}
                      datesSet={handleDatesSet}
                      editable
                      selectable
                      eventDrop={handleEventDrop}
                      eventResize={handleEventResize}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>

      <>
        <div className="modal fade" id="add_event">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="mb-0">
                  {editingEventId ? "Modifier l'événement" : "Ajouter un événement"}
                </h6>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={resetEventForm}
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <form onSubmit={handleEventFormSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label">
                          Event Name <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={eventName}
                          onChange={(event) => setEventName(event.target.value)}
                          placeholder="Ajouter un nom d'événement"
                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label">
                          Event Date <span className="text-danger">*</span>
                        </label>
                        <div className="input-group w-auto input-group-flat">
                          <DatePicker
                            className="form-control"
                            suffixIcon={null}
                            placeholder="Sélectionner une date"
                            value={eventDate}
                            onChange={(value) => setEventDate(value)}
                          />
                          <span className="input-group-text">
                            <i className="ti ti-calendar" />
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div>
                        <label className="form-label">
                          Event Category <span className="text-danger">*</span>
                        </label>
                        <CommonSelect
                          options={categoryOptions}
                          className="select"
                          value={selectedEventCategory}
                          onChange={(value: SelectOption | null) => setSelectedEventCategory(value)}
                          placeholder="Sélectionner un type"
                          isDisabled={categoryOptions.length === 0}
                        />
                      </div>
                    </div>
                  </div>
                  {formError && <div className="text-danger mb-3">{formError}</div>}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-md btn-light me-2"
                    data-bs-dismiss="modal"
                    onClick={resetEventForm}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-md btn-primary" disabled={isSubmitting}>
                    {editingEventId ? "Mettre à jour" : "Add Event"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="modal fade" id="add_category">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="mb-0">Add New Category</h6>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <form>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label">
                          Category Name <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-12">
                      <div>
                        <label className="form-label">
                          Category Color <span className="text-danger">*</span>
                        </label>
                        <CommonSelect
                          options={Category_Color}
                          className="select"
                          defaultValue={Category_Color[0]}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-md btn-light me-2"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-md btn-primary">
                    Add Category
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="modal fade" id="event_modal">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-dark modal-bg">
                <div className="modal-title text-white">
                  <span id="eventTitle">{selectedEventRaw?.title || "Détails de l'événement"}</span>
                </div>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={closeEventDetail}
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <div className="modal-body">
                <p className="d-flex align-items-center fw-medium text-white mb-3">
                  <i className="ti ti-calendar-check text-default me-2" />
                  {formatDateLine(selectedEventRaw?.start, selectedEventRaw?.end)}
                </p>
                <p className="d-flex align-items-center fw-medium text-white mb-3">
                  <i className="ti ti-calendar-check text-default me-2" />
                  {formatTimeLine(selectedEventRaw?.start, selectedEventRaw?.end)}
                </p>
                <p className="d-flex align-items-center fw-medium text-white mb-3">
                  <i className="ti ti-map-pin-bolt text-default me-2" />
                  {selectedEventRaw?.location || "—"}
                </p>
                <p className="d-flex align-items-center fw-medium text-white mb-1">
                  <i className="ti ti-user text-default me-2" />
                  {selectedEventRaw?.owner_name || "Non renseigné"}
                </p>
                <p className="d-flex align-items-center fw-medium text-white mb-0">
                  <i className="ti ti-calendar-check text-default me-2" />
                  {selectedEventRaw?.description || "—"}
                </p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={handleEditFromDetail}
                >
                  Modifier
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDeleteEvent}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
};

export default Calendars;

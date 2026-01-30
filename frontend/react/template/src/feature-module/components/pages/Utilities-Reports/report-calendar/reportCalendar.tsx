import { Link } from "react-router-dom";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import { useCallback, useEffect, useRef, useState } from "react";
import { Dayjs } from "dayjs";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import Modal from "./modal/modal";
import { calendarService } from "../../../../../core/services/calendar.service";

const ReportCalendar = () => {
  const calendarRef = useRef<any>(null);
  const [categories, setCategories] = useState<Array<{ id: number; name: string; color: string }>>(
    []
  );
  const [events, setEvents] = useState<Array<any>>([]);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState<Dayjs | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [currentRange, setCurrentRange] = useState<{ start: string; end: string } | null>(null);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    calendarService
      .getCategories()
      .then((data) => setCategories(data))
      .catch(() => setErrorMessage("Impossible de charger les catégories."));
  }, []);

  useEffect(() => {
    if (!currentRange) {
      return;
    }
    setLoadingEvents(true);
    setErrorMessage(null);
    calendarService
      .getEvents(currentRange.start, currentRange.end)
      .then((payload) => setEvents(payload))
      .catch(() => setErrorMessage("Impossible de récupérer les événements."))
      .finally(() => setLoadingEvents(false));
  }, [currentRange]);

  const handleDatesSet = useCallback((rangeInfo: any) => {
    setCurrentRange({ start: rangeInfo.startStr, end: rangeInfo.endStr });
  }, []);

  const handleEventDrop = useCallback(async (info: any) => {
    const eventId = info.event.id;
    const payload = {
      start: info.event.start?.toISOString(),
      end: info.event.end?.toISOString() ?? null,
      all_day: !!info.event.allDay,
    };
    try {
      await calendarService.updateEvent(eventId, payload);
      setEvents((prev) =>
        prev.map((evt) =>
          evt.id === eventId
            ? {
                ...evt,
                start: payload.start,
                end: payload.end,
              }
            : evt
        )
      );
    } catch (error) {
      info.revert();
      setErrorMessage("Impossible de déplacer l'événement.");
    }
  }, []);

  const handleEventResize = useCallback(async (info: any) => {
    const eventId = info.event.id;
    const payload = {
      start: info.event.start?.toISOString(),
      end: info.event.end?.toISOString(),
      all_day: !!info.event.allDay,
    };
    try {
      await calendarService.updateEvent(eventId, payload);
      setEvents((prev) =>
        prev.map((evt) =>
          evt.id === eventId ? { ...evt, start: payload.start, end: payload.end } : evt
        )
      );
    } catch (error) {
      info.revert();
      setErrorMessage("Impossible de redimensionner l'événement.");
    }
  }, []);

  const handleEventClick = useCallback(async (info: any) => {
    const confirmDelete = window.confirm("Souhaitez-vous supprimer cet événement ?");
    if (!confirmDelete) {
      return;
    }
    try {
      await calendarService.deleteEvent(info.event.id);
      setEvents((prev) => prev.filter((evt) => evt.id !== info.event.id));
    } catch (error) {
      setErrorMessage("Impossible de supprimer l'événement.");
    }
  }, []);

  const handleNewEventSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!eventTitle || !eventDate || !selectedCategoryId) {
        setErrorMessage("Veuillez renseigner le titre, la date et la catégorie.");
        return;
      }
      setIsSubmitting(true);
      setErrorMessage(null);
      try {
        const payload = {
          title: eventTitle,
          start: eventDate.startOf("day").toISOString(),
          end: eventDate.endOf("day").toISOString(),
          all_day: true,
          category_id: selectedCategoryId,
          status: "confirmed",
        };
        const createdEvent = await calendarService.createEvent(payload);
        setEvents((prev) => [...prev, createdEvent]);
        setEventTitle("");
        setEventDate(null);
        setSelectedCategoryId(null);
        const modal = document.getElementById("add_event");
        const bootstrapModal = (window as any).bootstrap?.Modal.getInstance(modal);
        bootstrapModal?.hide();
      } catch (error) {
        setErrorMessage("Impossible de créer l'événement.");
      } finally {
        setIsSubmitting(false);
      }
    },
    [eventTitle, eventDate, selectedCategoryId]
  );

  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Calendar</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Calendar
                  </li>
                </ol>
              </nav>
            </div>
            <Link
              to="#"
              data-bs-toggle="modal"
              data-bs-target="#add_event"
              className="btn btn-primary"
            >
              <i className="ti ti-circle-plus me-1" />
              New Event
            </Link>
          </div>
          {/* End Page Header */}
          <div className="row">
            <div className="col-lg-3">
              <div className="card">
                <div className="card-body">
                  <h6 className="mb-3 fw-bold">Drag & Drop Event</h6>
                  {categories.map((category) => (
                    <div className="border rounded px-3 py-2 mb-3" key={category.id}>
                      <p className="text-dark d-inline-flex align-items-center mb-0">
                        <i
                          className="ti ti-point-filled me-1"
                          style={{ color: category.color }}
                        />
                        {category.name}
                      </p>
                    </div>
                  ))}
                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck1"
                    />
                    <label
                      className="form-check-label fw-medium fs-14"
                      htmlFor="customCheck1"
                    >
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
                <div className="card-body">
                  {errorMessage && (
                    <div className="alert alert-warning mb-3">{errorMessage}</div>
                  )}
                  <div id="calendar">
                    <FullCalendar
                      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                      initialView="dayGridMonth"
                      headerToolbar={{
                        start: "today,prev,next",
                        center: "title",
                        end: "dayGridMonth,dayGridWeek,dayGridDay",
                      }}
                      editable
                      eventResizableFromStart
                      events={events}
                      ref={calendarRef}
                      eventClick={handleEventClick}
                      eventDrop={handleEventDrop}
                      eventResize={handleEventResize}
                      datesSet={handleDatesSet}
                    />
                  </div>
                  {loadingEvents && (
                    <p className="text-center text-muted mt-2">Chargement...</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Content */}
        {/* Footer Start */}
        <Footer />
        {/* Footer End */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
      <Modal
        eventTitle={eventTitle}
        eventDate={eventDate}
        selectedCategoryId={selectedCategoryId}
        categories={categories}
        isSubmitting={isSubmitting}
        onTitleChange={(nextTitle) => setEventTitle(nextTitle)}
        onDateChange={(nextDate) => setEventDate(nextDate)}
        onCategoryChange={(nextCategory) => setSelectedCategoryId(nextCategory)}
        onSubmit={handleNewEventSubmit}
      />
    </>
  );
};

export default ReportCalendar;

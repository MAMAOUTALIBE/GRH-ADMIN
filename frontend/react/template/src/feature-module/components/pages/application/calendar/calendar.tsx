import { DatePicker } from "antd";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Dayjs } from "dayjs";
import { all_routes } from "../../../../routes/all_routes";
import { calendarService, getCalendarEvents } from "../../../../../core/services/calendar.service";
import CommonSelect from "../../../../../core/common/common-select/commonSelect";
import type { Option as SelectOption } from "../../../../../core/common/common-select/commonSelect";
import Footer from "../../../../../core/common/footer/footer";

// Interface définissant la structure d'une catégorie récupérée depuis le backend
interface CategoryData {
  id: number;
  name: string;
  color: string;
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

const Calendars = () => {
  const calendarRef = useRef(null);
  const [events, setEvents] = useState<any[]>([]);
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState<Dayjs | null>(null);
  const [, setShowEventDetailsModal] = useState(false);
  const [, setEventDetails] = useState<string>("");
  const [formError, setFormError] = useState("");

  // Gestion dynamique des catégories
  const [categoryOptions, setCategoryOptions] = useState<SelectOption[]>([]);
  const [categoriesMap, setCategoriesMap] = useState<Record<number, CategoryData>>({});
  const [selectedEventCategory, setSelectedEventCategory] = useState<SelectOption | null>(null);

  useEffect(() => {
    // 1. Charger les événements
    getCalendarEvents().then(setEvents);

    // 2. Charger les catégories depuis le backend
    calendarService.getCategories().then((cats: CategoryData[]) => {
      const options = cats.map((c) => ({
        value: c.id, // L'ID est un nombre
        label: c.name,
      }));
      setCategoryOptions(options);

      const map: Record<number, CategoryData> = {};
      cats.forEach((c) => {
        map[c.id] = c;
      });
      setCategoriesMap(map);

      // Présélectionner la première catégorie si disponible
      if (options.length > 0) {
        setSelectedEventCategory(options[0]);
      }
    });
  }, []);

  const handleAddEvent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!eventName.trim() || !eventDate || !selectedEventCategory) {
      setFormError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setFormError("");

    const formattedDate = eventDate.startOf("day").toISOString();

    // Récupérer les infos de la catégorie sélectionnée (ID, couleur)
    const categoryId = selectedEventCategory.value as number;
    const currentCategory = categoriesMap[categoryId];

    // Couleur par défaut si la catégorie n'est pas trouvée (ne devrait pas arriver)
    const categoryColor = currentCategory?.color ?? "#3e007c";
    const eventTitle = eventName.trim();

    const newEvent = {
      id: `local-${Date.now()}`,
      title: eventTitle,
      start: formattedDate,
      end: formattedDate,
      allDay: true,
      backgroundColor: categoryColor,
      borderColor: categoryColor,
    };

    setEvents((prev) => [...prev, newEvent]);

    const oldEventName = eventName;
    const oldEventDate = eventDate;
    const oldCategory = selectedEventCategory;

    // Reset du formulaire
    setEventName("");
    setEventDate(null);
    if (categoryOptions.length > 0) {
      setSelectedEventCategory(categoryOptions[0]);
    }

    try {
      await calendarService.createEvent({
        title: eventTitle,
        start: formattedDate,
        end: formattedDate,
        category_id: categoryId, // Envoi de l'ID correct au backend
      });
    } catch (error) {
      console.error("Unable to create event", error);
      setFormError("Impossible de créer l'événement. Vérifiez votre connexion.");
    }
  };

  const handleEventClick = (info: any) => {
    setEventDetails(info.event.title);
    setShowEventDetailsModal(true);
  };

  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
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
              <Link
                to="#"
                data-bs-toggle="modal"
                data-bs-target="#add_event"
                className="btn btn-primary"
              >
                <i className="ti ti-circle-plus me-1" />
                Nouveau
              </Link>
            </div>
          </div>
          {/* End Page Header */}
          <div className="row">
            <div className="col-lg-3">
              <div className="card">
                <div className="card-body">
                  <h6 className="mb-3 fw-bold">Drag &amp; Drop Event</h6>
                  <div className="border rounded px-3 py-2 mb-3">
                    <p className="text-dark d-inline-flex align-items-center mb-0">
                      <i className="ti ti-point-filled text-success me-1" />
                      Holiday
                    </p>
                  </div>
                  <div className="border rounded px-3 py-2 mb-3">
                    <p className="text-dark d-inline-flex align-items-center mb-0">
                      <i className="ti ti-point-filled text-secondary me-1" />
                      Interview
                    </p>
                  </div>
                  <div className="border rounded px-3 py-2 mb-3">
                    <p className="text-dark d-inline-flex align-items-center mb-0">
                      <i className="ti ti-point-filled text-danger me-1" />
                      Meeting
                    </p>
                  </div>
                  <div className="border rounded px-3 py-2 mb-3">
                    <p className="text-dark d-inline-flex align-items-center mb-0">
                      <i className="ti ti-point-filled text-info me-1" />
                      Training
                    </p>
                  </div>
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
                  <div id="calendar">
                    <FullCalendar
                      plugins={[
                        dayGridPlugin,
                        timeGridPlugin,
                        interactionPlugin,
                      ]}
                      initialView="dayGridMonth"
                      headerToolbar={{
                        start: "today,prev,next",
                        center: "title",
                        end: "dayGridMonth,dayGridWeek,dayGridDay",
                      }}
                      events={events}
                      eventClick={handleEventClick}
                      ref={calendarRef}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Content */}
        <Footer />
      </div>
      {/* ========================
			End Page Content
		========================= */}

      <>
        {/* Add New Event Start */}
        <div className="modal fade" id="add_event">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="mb-0">Add New Event</h6>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <form onSubmit={handleAddEvent}>
                <div className="modal-body">
                  {/* start row */}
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
                          onChange={(value: SelectOption | null) =>
                            setSelectedEventCategory(value)
                          }
                          placeholder="Sélectionner un type"
                        />
                      </div>
                    </div>
                  </div>
                  {formError && (
                    <div className="text-danger mb-3">{formError}</div>
                  )}
                  {/* end row */}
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
                    Add Event
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* Add New Event End */}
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
                  {/* start row */}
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
                  {/* end row */}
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
        {/* Start Event */}
        <div className="modal fade" id="event_modal">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-dark modal-bg">
                <div className="modal-title text-white">
                  <span id="eventTitle" />
                </div>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <div className="modal-body">
                <p className="d-flex align-items-center fw-medium text-black mb-3">
                  <i className="ti ti-calendar-check text-default me-2" />
                  26 Jul,2024 to 31 Jul,2024
                </p>
                <p className="d-flex align-items-center fw-medium text-black mb-3">
                  <i className="ti ti-calendar-check text-default me-2" />
                  11:00 AM to 12:15 PM
                </p>
                <p className="d-flex align-items-center fw-medium text-black mb-3">
                  <i className="ti ti-map-pin-bolt text-default me-2" />
                  Las Vegas, US
                </p>
                <p className="d-flex align-items-center fw-medium text-black mb-0">
                  <i className="ti ti-calendar-check text-default me-2" />A
                  recurring or repeating event is simply any event that you will
                  occur more than once on your calendar.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* End Event */}
      </>
    </>
  );
};

export default Calendars;

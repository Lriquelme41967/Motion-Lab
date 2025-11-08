import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";
import {
  Loader2,
  Trash2,
  Edit,
  Save,
  MoreVertical,
  Search,
  XCircle,
  LogOut,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  Filter,
  Plus,
  Shield,
  Check,
  ChevronDown,
} from "lucide-react";
import styles from "../styles/AdminPanel.module.css";

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

type Appointment = {
  id: string;
  created_at: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string | null;
  appointment_datetime: string;
  service: string;
  patient_notes: string | null;
  status: "pending" | "confirmed" | "cancelled";
};

type EditModalProps = {
  appointment: Appointment;
  onClose: () => void;
  onSave: (updatedAppointment: Appointment) => Promise<void>;
  isSaving: boolean;
};

type NewAppointmentModalProps = {
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  isSaving: boolean;
};

// -----------------------------------------------------------------------------
// NEW APPOINTMENT MODAL (SIMPLE)
// -----------------------------------------------------------------------------
function NewAppointmentModal({ onClose, onSave, isSaving }: NewAppointmentModalProps) {
  const [formData, setFormData] = useState({
    patient_name: "",
    patient_email: "",
    patient_phone: "",
    appointment_datetime: "",
    service: "",
    patient_notes: "",
  });

  const services = [
    "Rehabilitation Programs",
    "Performance Training",
    "Chronic Pain Management",
    "Ergonomic Assessments"
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalPanel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>New Appointment</h2>
          <button onClick={onClose} className={styles.modalCloseButton}>
            <XCircle size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.modalForm}>
          <div className={styles.modalGrid}>
            <div>
              <label className={styles.formLabel}>Patient Name</label>
              <input
                type="text"
                name="patient_name"
                value={formData.patient_name}
                onChange={handleChange}
                className={styles.formInput}
                required
                placeholder="Full name"
              />
            </div>
            <div>
              <label className={styles.formLabel}>Service</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={styles.formInput}
                required
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={styles.formLabel}>Email</label>
            <input
              type="email"
              name="patient_email"
              value={formData.patient_email}
              onChange={handleChange}
              className={styles.formInput}
              required
              placeholder="email@example.com"
            />
          </div>
          <div className={styles.modalGrid}>
            <div>
              <label className={styles.formLabel}>Phone</label>
              <input
                type="tel"
                name="patient_phone"
                value={formData.patient_phone}
                onChange={handleChange}
                className={styles.formInput}
                placeholder="+1 234 567 890"
              />
            </div>
            <div>
              <label className={styles.formLabel}>Date and Time</label>
              <input
                type="datetime-local"
                name="appointment_datetime"
                value={formData.appointment_datetime}
                onChange={handleChange}
                className={styles.formInput}
                required
              />
            </div>
          </div>
          <div>
            <label className={styles.formLabel}>Patient Notes</label>
            <textarea
              name="patient_notes"
              rows={3}
              value={formData.patient_notes}
              onChange={handleChange}
              className={styles.formTextarea}
              placeholder="Additional information..."
            />
          </div>
          <div className={styles.modalActions}>
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className={styles.buttonSecondary}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className={styles.buttonPrimary}
            >
              {isSaving ? (
                <>
                  <Loader2 className={styles.loader} size={18} />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Create Appointment
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// EDIT APPOINTMENT MODAL (WITH CALENDAR)
// -----------------------------------------------------------------------------
function EditAppointmentModal({
  appointment,
  onClose,
  onSave,
  isSaving,
}: EditModalProps) {
  const [formData, setFormData] = useState<Appointment>(appointment);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0); // ← Nuevo estado

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const timeSlots = ["09:00", "14:00", "16:00", "18:20"];
  const services = [
    "Rehabilitation Programs",
    "Performance Training",
    "Chronic Pain Management",
    "Ergonomic Assessments"
  ];

  useEffect(() => {
    const appointmentDate = new Date(formData.appointment_datetime);
    setSelectedDate(appointmentDate.getDate());
    setSelectedTime(
      `${String(appointmentDate.getHours()).padStart(2, "0")}:${String(
        appointmentDate.getMinutes()
      ).padStart(2, "0")}`
    );
  }, []);

  const generateCalendarDays = () => {
    const baseDate = new Date();
    baseDate.setMonth(baseDate.getMonth() + currentMonthOffset); // ← Mueve entre meses
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return { days, month, year };
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (selectedDate) {
      const { month, year } = generateCalendarDays();
      const newDatetime = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        selectedDate
      ).padStart(2, "0")}T${selectedTime}:00`;
      const localDate = new Date(`${newDatetime}`);
      formData.appointment_datetime = new Date(localDate.getTime() - localDate.getTimezoneOffset() * 60000).toISOString();

    }

    onSave(formData);
  };

  const { days, month, year } = generateCalendarDays();

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.newAppointmentModal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Edit Appointment</h2>
          <button onClick={onClose} className={styles.modalCloseButton}>
            <XCircle size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.newAppointmentForm}>
          <div className={styles.newAppointmentGrid}>
            {/* Left Column */}
            <div className={styles.formColumn}>
              <div>
                <label className={styles.formLabel}>Patient Name</label>
                <input
                  type="text"
                  name="patient_name"
                  value={formData.patient_name}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>

              <div>
                <label className={styles.formLabel}>Email</label>
                <input
                  type="email"
                  name="patient_email"
                  value={formData.patient_email}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                />
              </div>

              <div>
                <label className={styles.formLabel}>Phone</label>
                <input
                  type="tel"
                  name="patient_phone"
                  value={formData.patient_phone || ""}
                  onChange={handleChange}
                  className={styles.formInput}
                />
              </div>

              <div>
                <label className={styles.formLabel}>Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={styles.formInput}
                  required
                >
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={styles.formLabel}>Patient Notes</label>
                <textarea
                  name="patient_notes"
                  rows={3}
                  value={formData.patient_notes || ""}
                  onChange={handleChange}
                  className={styles.formTextarea}
                  placeholder="Additional notes..."
                />
              </div>
            </div>

            {/* Right Column - Calendar */}
            <div className={styles.calendarColumn}>
              <div className={styles.calendar}>
                <div className={styles.calendarHeader}>
                  <button
                    type="button"
                    onClick={() => setCurrentMonthOffset(Math.max(0, currentMonthOffset - 1))}
                    disabled={currentMonthOffset === 0}
                    className={styles.calendarNavButton}
                  >
                    ‹
                  </button>
                  <span>
                    {monthNames[month]} {year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentMonthOffset(Math.min(1, currentMonthOffset + 1))}
                    disabled={currentMonthOffset === 1}
                    className={styles.calendarNavButton}
                  >
                    ›
                  </button>
                </div>

                <div className={styles.calendarGrid}>
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                    <div key={d} className={styles.calendarDayLabel}>{d}</div>
                  ))}
                  {days.map((day, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => day && setSelectedDate(day)}
                      disabled={!day}
                      className={`${styles.calendarDay} ${!day ? styles.calendarDayEmpty : ""
                        } ${day === selectedDate ? styles.calendarDaySelected : ""
                        }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selector */}
              <div className={styles.timeSelector}>
                <label className={styles.formLabel}>Selected Date and Time</label>
                <div className={styles.selectedDateTime}>
                  {selectedDate
                    ? `${monthNames[month]} ${selectedDate}, ${year}`
                    : "Select a date"}
                </div>
                <div className={styles.timeSelectorWrapper}>
                  <button
                    type="button"
                    onClick={() => setShowTimePicker(!showTimePicker)}
                    className={styles.timeButton}
                  >
                    <Clock size={18} />
                    {selectedTime}
                  </button>
                  {showTimePicker && (
                    <div className={styles.timeDropdown}>
                      <div className={styles.timeDropdownHeader}>
                        Available Times
                      </div>
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => {
                            setSelectedTime(time);
                            setShowTimePicker(false);
                          }}
                          className={`${styles.timeOption} ${selectedTime === time ? styles.timeOptionActive : ""
                            }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={isSaving}
                className={styles.submitButton}
              >
                {isSaving ? (
                  <>
                    <Loader2 className={styles.loader} size={18} />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}


// -----------------------------------------------------------------------------
// AVATAR COMPONENT
// -----------------------------------------------------------------------------
function Avatar({ name }: { name: string }) {
  const initials =
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase() || "NN";

  const colors = [
    styles.colorBlue,
    styles.colorOrange,
    styles.colorPurple,
    styles.colorTeal,
    styles.colorRed,
    styles.colorGreen,
  ];
  const colorClass = colors[initials.charCodeAt(0) % colors.length];

  return (
    <div className={`${styles.avatar} ${colorClass}`}>
      <span className={styles.avatarText}>{initials}</span>
    </div>
  );
}

// -----------------------------------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------------------------------
export default function AdminPanel() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingAppointment, setEditingAppointment] =
    useState<Appointment | null>(null);
  const [isModalSaving, setIsModalSaving] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Auth states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [authLoading, setAuthLoading] = useState(true);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "week" | "month">("today");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "confirmed" | "cancelled">("all");

  // New appointment modal states
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  const [newAppointmentLoading, setNewAppointmentLoading] = useState(false);

  // Check authentication
  useEffect(() => {
    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        setIsAuthenticated(false);
        setUserEmail("");
      } else if (session) {
        setIsAuthenticated(true);
        setUserEmail(session.user.email || "");
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAppointments();
    }
  }, [isAuthenticated]);

  async function checkAuth() {
    setAuthLoading(true);
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error) {
      console.error("Error checking auth:", error);
      setIsAuthenticated(false);
      setAuthLoading(false);
      return;
    }

    if (session) {
      setIsAuthenticated(true);
      setUserEmail(session.user.email || "");
    } else {
      setIsAuthenticated(false);
    }

    setAuthLoading(false);
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert("Error signing out: " + error.message);
    } else {
      window.location.href = "/login";
    }
  }

  async function fetchAppointments() {
    setLoading(true);
    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .order("appointment_datetime", { ascending: true });

    if (error) setError(error.message);
    else setAppointments(data || []);

    setLoading(false);
  }

  async function updateStatus(id: string, status: Appointment["status"]) {
    setUpdating(id);
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);

    if (error) alert("Error updating status: " + error.message);

    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
    setUpdating(null);
  }

  async function deleteAppointment(id: string) {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    setUpdating(id);
    const { error } = await supabase.from("appointments").delete().eq("id", id);
    if (error) alert("Error deleting: " + error.message);
    await fetchAppointments();
    setUpdating(null);
  }

  async function handleSaveAppointment(updatedData: Appointment) {
    setIsModalSaving(true);
    const { id, created_at, ...updatePayload } = updatedData;
    const { error } = await supabase
      .from("appointments")
      .update(updatePayload)
      .eq("id", id);

    if (error) {
      alert("Error saving changes: " + error.message);
    } else {
      setEditingAppointment(null);
      await fetchAppointments();
    }
    setIsModalSaving(false);
  }

  async function handleNewAppointmentSave(formData: any) {
    setNewAppointmentLoading(true);

    try {
      const { error: insertError } = await supabase
        .from("appointments")
        .insert({
          patient_name: formData.patient_name,
          patient_email: formData.patient_email,
          patient_phone: formData.patient_phone || null,
          appointment_datetime: formData.appointment_datetime,
          service: formData.service,
          patient_notes: formData.patient_notes || null,
          status: "pending",
        });

      if (insertError) throw insertError;

      await fetchAppointments();
      setIsNewAppointmentOpen(false);
    } catch (err: any) {
      alert("Error creating appointment: " + err.message);
    } finally {
      setNewAppointmentLoading(false);
    }
  }

  const getStatusStyles = (status: Appointment["status"]) => {
    switch (status) {
      case "confirmed":
        return styles.statusConfirmed;
      case "pending":
        return styles.statusPending;
      case "cancelled":
        return styles.statusCancelled;
      default:
        return styles.statusDefault;
    }
  };

  const getStatusLabel = (status: Appointment["status"]) => {
    switch (status) {
      case "confirmed":
        return "Confirmed";
      case "pending":
        return "Pending";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  // Filter function
  const filteredAppointments = appointments.filter((appointment) => {
    // Search filter
    const matchesSearch =
      appointment.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.patient_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.patient_phone?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.service.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Status filter
    if (statusFilter !== "all" && appointment.status !== statusFilter) {
      return false;
    }

    // Date filter
    if (dateFilter !== "all") {
      const appointmentDate = new Date(appointment.appointment_datetime);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      switch (dateFilter) {
        case "today":
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);
          return appointmentDate >= today && appointmentDate < tomorrow;

        case "week":
          const nextWeek = new Date(today);
          nextWeek.setDate(nextWeek.getDate() + 7);
          return appointmentDate >= today && appointmentDate < nextWeek;

        case "month":
          const nextMonth = new Date(today);
          nextMonth.setMonth(nextMonth.getMonth() + 1);
          return appointmentDate >= today && appointmentDate < nextMonth;

        default:
          return true;
      }
    }

    return true;
  });

  const getDateFilterLabel = () => {
    switch (dateFilter) {
      case "all": return "Filter: All dates";
      case "today": return "Filter: Today";
      case "week": return "Filter: This week";
      case "month": return "Filter: This month";
      default: return "Date filter";
    }
  };

  const getStatusFilterLabel = () => {
    switch (statusFilter) {
      case "all": return "Filter: All statuses";
      case "pending": return "Filter: Pending";
      case "confirmed": return "Filter: Confirmed";
      case "cancelled": return "Filter: Cancelled";
      default: return "Status filter";
    }
  };

  // Auth loading screen
  if (authLoading) {
    return (
      <div className={styles.authLoadingScreen}>
        <Loader2 className={styles.loader} size={48} />
      </div>
    );
  }

  // Redirect if not authenticated
  if (!isAuthenticated) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Appointment Management</h1>

          <div className={styles.headerActions}>
            <div className={styles.searchContainer}>
              <Search size={18} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search patient..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              className={styles.newButton}
              onClick={() => setIsNewAppointmentOpen(true)}
            >
              <Plus size={20} />
              New Appointment
            </button>
            <button
              onClick={handleLogout}
              className={styles.logoutButton}
              title="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className={styles.filters}>
          <div className={styles.filterDropdown}>
            <button className={styles.filterButton}>
              {getDateFilterLabel()}
              <ChevronDown size={16} />
            </button>
            <div className={styles.filterMenu}>
              <button
                onClick={() => setDateFilter("all")}
                className={dateFilter === "all" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                All dates
              </button>
              <button
                onClick={() => setDateFilter("today")}
                className={dateFilter === "today" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                Today
              </button>
              <button
                onClick={() => setDateFilter("week")}
                className={dateFilter === "week" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                This week
              </button>
              <button
                onClick={() => setDateFilter("month")}
                className={dateFilter === "month" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                This month
              </button>
            </div>
          </div>

          <div className={styles.filterDropdown}>
            <button className={styles.filterButton}>
              {getStatusFilterLabel()}
              <ChevronDown size={16} />
            </button>
            <div className={styles.filterMenu}>
              <button
                onClick={() => setStatusFilter("all")}
                className={statusFilter === "all" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                All statuses
              </button>
              <button
                onClick={() => setStatusFilter("pending")}
                className={statusFilter === "pending" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                Pending
              </button>
              <button
                onClick={() => setStatusFilter("confirmed")}
                className={statusFilter === "confirmed" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                Confirmed
              </button>
              <button
                onClick={() => setStatusFilter("cancelled")}
                className={statusFilter === "cancelled" ? styles.filterMenuItemActive : styles.filterMenuItem}
              >
                Cancelled
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className={styles.loadingState}>
            <Loader2 className={styles.loader} size={40} />
          </div>
        ) : error ? (
          <div className={styles.errorState}>
            <p>{error}</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className={styles.emptyState}>
            <p>
              {appointments.length === 0
                ? "No appointments registered"
                : "No appointments found with the applied filters"}
            </p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>PATIENT</th>
                  <th>SERVICE</th>
                  <th>DATE AND TIME</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <div className={styles.patientInfo}>
                        <Avatar name={a.patient_name} />
                        <div className={styles.patientDetails}>
                          <div className={styles.patientName}>
                            {a.patient_name}
                          </div>
                          <div className={styles.patientContact}>
                            {a.patient_email}
                          </div>
                          {a.patient_phone && (
                            <div className={styles.patientContact}>
                              {a.patient_phone}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={styles.service}>{a.service}</span>
                    </td>
                    <td>
                      <div className={styles.datetime}>
                        {new Date(a.appointment_datetime).toLocaleDateString("es-CL", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                        {", "}
                        {new Date(a.appointment_datetime).toLocaleTimeString("es-CL", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        })}

                      </div>
                    </td>
                    <td>
                      {updating === a.id ? (
                        <div className={styles.statusBadge}>
                          <Loader2 className={styles.loader} size={16} />
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            const nextStatus =
                              a.status === "pending" ? "confirmed" :
                                a.status === "confirmed" ? "cancelled" : "pending";
                            updateStatus(a.id, nextStatus);
                          }}
                          className={`${styles.statusBadge} ${getStatusStyles(a.status)}`}
                        >
                          {a.status === "confirmed" && <Check size={16} />}
                          {getStatusLabel(a.status)}
                        </button>
                      )}
                    </td>
                    <td>
                      <div className={styles.actionsCell}>
                        <button
                          onClick={() =>
                            setOpenMenuId(openMenuId === a.id ? null : a.id)
                          }
                          className={styles.menuButton}
                        >
                          <MoreVertical size={20} />
                        </button>
                        {openMenuId === a.id && (
                          <div
                            className={styles.dropdown}
                            onMouseLeave={() => setOpenMenuId(null)}
                          >
                            <button
                              onClick={() => {
                                setEditingAppointment(a);
                                setOpenMenuId(null);
                              }}
                              className={styles.dropdownItem}
                            >
                              <Edit size={16} />
                              Edit Appointment
                            </button>
                            <button
                              onClick={() => {
                                deleteAppointment(a.id);
                                setOpenMenuId(null);
                              }}
                              className={`${styles.dropdownItem} ${styles.dropdownItemDanger}`}
                            >
                              <Trash2 size={16} />
                              Delete Appointment
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editingAppointment && (
        <EditAppointmentModal
          appointment={editingAppointment}
          onClose={() => setEditingAppointment(null)}
          onSave={handleSaveAppointment}
          isSaving={isModalSaving}
        />
      )}

      {isNewAppointmentOpen && (
        <NewAppointmentModal
          onClose={() => setIsNewAppointmentOpen(false)}
          onSave={handleNewAppointmentSave}
          isSaving={newAppointmentLoading}
        />
      )}
    </div>
  );
}
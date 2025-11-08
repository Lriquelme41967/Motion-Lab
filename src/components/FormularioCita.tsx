import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { isCitaModalOpen, closeCitaModal } from '../stores/citaModalStore';
import { supabase } from '../lib/supabase';
import { X, ChevronLeft, ChevronRight, User, Mail, Phone, FileText, Calendar } from 'lucide-react';

const servicios = [
  "Rehabilitation Programs",
  "Performance Training",
  "Chronic Pain Management",
  "Ergonomic Assessments"
];

function generateCalendarDays(month: number, year: number) {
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
  
  return days;
}

const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

export default function CitaModal() {
  const isOpen = useStore(isCitaModalOpen);
  
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_email: '',
    patient_phone: '',
    service: '',
    patient_notes: ''
  });

  const days = generateCalendarDays(currentMonth, currentYear);
  const timeSlots = ['09:00', '14:00', '16:00', '18:20'];

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleDateSelect(day: number | null) {
    if (day && !isDayDisabled(day)) {
      setSelectedDate(day);
      setSelectedMonth(currentMonth);
      setSelectedYear(currentYear);
    }
  }

  function goToPreviousMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  }

  function goToNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  }

  function isDayDisabled(day: number | null): boolean {
    if (!day) return true;
    
    const selectedDateObj = new Date(currentYear, currentMonth, day);
    const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    return selectedDateObj < todayDate;
  }

  function isPreviousMonthDisabled(): boolean {
    if (currentYear < today.getFullYear()) return true;
    if (currentYear === today.getFullYear() && currentMonth <= today.getMonth()) return true;
    return false;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!selectedDate || selectedMonth === null || selectedYear === null) {
      setError("Por favor selecciona una fecha");
      setLoading(false);
      return;
    }

    if (!selectedTime) {
      setError("Por favor selecciona una hora");
      setLoading(false);
      return;
    }

    const appointmentDatetime = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}T${selectedTime}:00`;

    try {
      const { error: insertError } = await supabase
        .from('appointments')
        .insert({
          patient_name: formData.patient_name,
          patient_email: formData.patient_email,
          patient_phone: formData.patient_phone || null,
          appointment_datetime: appointmentDatetime,
          service: formData.service,
          patient_notes: formData.patient_notes || null,
          status: 'pending'
        });

      if (insertError) {
        throw insertError;
      }
      
      setSuccess(true);
      setFormData({
        patient_name: '',
        patient_email: '',
        patient_phone: '',
        service: '',
        patient_notes: ''
      });
      setSelectedDate(null);
      setSelectedMonth(null);
      setSelectedYear(null);
      setSelectedTime('');
      setCurrentMonth(today.getMonth());
      setCurrentYear(today.getFullYear());
      
      setTimeout(() => {
        closeCitaModal();
        setSuccess(false);
      }, 2000);

    } catch (err: any) {
      console.error('Error:', err);
      setError(err.message || "Error al enviar la cita. Por favor intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  const formatDate = () => {
    if (!selectedDate || selectedMonth === null || selectedYear === null) return '';
    return `${monthNames[selectedMonth]} ${selectedDate}, ${selectedYear}`;
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/50"
      onClick={closeCitaModal}
    >
      <div
        className="bg-gray-50 rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-8 pb-6 bg-white rounded-t-3xl">
          <button 
            onClick={closeCitaModal}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={28} />
          </button>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Agenda tu cita
          </h2>
          <p className="text-gray-600 text-lg">
            Completa el siguiente formulare para programa/our visita
          </p>
        </div>

        <div className="p-8 pt-6">
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-2xl text-sm mb-6">
              ✓ ¡Cita enviada! Te contactaremos pronto.
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm mb-6">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form Fields */}
            <div className="space-y-5">
              <div className="relative">
                <input
                  type="text"
                  name="patient_name"
                  value={formData.patient_name}
                  onChange={handleInputChange}
                  placeholder="Nombre Completo"
                  required
                  className="w-full px-5 py-4 pr-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 transition-all text-base text-gray-800 placeholder-gray-500"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-100 p-2 rounded-full">
                  <User size={20} className="text-blue-500" />
                </div>
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="patient_email"
                  value={formData.patient_email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  required
                  className="w-full px-5 py-4 pr-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 transition-all text-base text-gray-800 placeholder-gray-500"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-100 p-2 rounded-full">
                  <Mail size={20} className="text-blue-500" />
                </div>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  name="patient_phone"
                  value={formData.patient_phone}
                  onChange={handleInputChange}
                  placeholder="Teléfono (Opcional)"
                  className="w-full px-5 py-4 pr-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 transition-all text-base text-gray-800 placeholder-gray-500"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-100 p-2 rounded-full">
                  <Phone size={20} className="text-blue-500" />
                </div>
              </div>

              <div className="relative">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 transition-all appearance-none cursor-pointer text-base text-gray-800"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%236B7280' d='M8 11L3 6h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1.25rem center'
                  }}
                >
                  <option value="">Servicio Requerido</option>
                  {servicios.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <textarea
                  name="patient_notes"
                  value={formData.patient_notes}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Notas (Opcional)"
                  className="w-full px-5 py-4 pr-12 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 transition-all resize-none text-base text-gray-800 placeholder-gray-500"
                />
                <div className="absolute right-4 top-4 bg-gray-100 p-2 rounded-full">
                  <FileText size={20} className="text-gray-500" />
                </div>
              </div>
            </div>

            {/* Right Column - Calendar and Time */}
            <div className="space-y-5">
              {/* Calendar */}
              <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <button
                    type="button"
                    onClick={goToPreviousMonth}
                    disabled={isPreviousMonthDisabled()}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  >
                    <ChevronLeft size={24} className="text-gray-600" />
                  </button>
                  
                  <div className="text-center font-bold text-gray-900 text-2xl">
                    {monthNames[currentMonth]} {currentYear}
                  </div>
                  
                  <button
                    type="button"
                    onClick={goToNextMonth}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <ChevronRight size={24} className="text-gray-600" />
                  </button>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                    <div key={i} className="font-semibold text-gray-600 py-2 text-sm">
                      {day}
                    </div>
                  ))}
                  {days.map((day, index) => {
                    const isSelected = day === selectedDate && currentMonth === selectedMonth && currentYear === selectedYear;
                    const isDisabled = isDayDisabled(day);
                    
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDateSelect(day)}
                        disabled={isDisabled}
                        className={`
                          py-3 rounded-full transition-all font-semibold text-base
                          ${!day ? 'invisible' : ''}
                          ${isSelected ? 'bg-orange-400 text-white scale-110 shadow-lg' : ''}
                          ${day && !isSelected && !isDisabled ? 'bg-blue-100 text-gray-700 hover:bg-blue-200' : ''}
                          ${isDisabled ? 'bg-gray-100 text-gray-300 cursor-not-allowed' : ''}
                        `}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date and Time Section */}
              <div className="bg-white border-2 border-gray-200 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Fecha y Hora Solicitada
                </h3>
                
                <div className="relative mb-4">
                  <input
                    type="text"
                    value={formatDate() || 'Selecciona una fecha'}
                    readOnly
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-700 font-medium text-base cursor-default"
                  />
                  <Calendar size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((time, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`
                        py-3 px-4 rounded-xl font-semibold text-base transition-all
                        ${selectedTime === time ? 'bg-cyan-500 text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
                      `}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading || !formData.patient_name || !formData.patient_email || !formData.service || !selectedDate || !selectedTime}
                className="w-full py-5 rounded-2xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl text-white flex items-center justify-center gap-3"
                style={{
                  background: loading || !formData.patient_name || !formData.patient_email || !formData.service || !selectedDate || !selectedTime 
                    ? '#9CA3AF' 
                    : 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)'
                }}
              >
                <Calendar size={24} />
                {loading ? 'Enviando...' : 'Solicitar Cita'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
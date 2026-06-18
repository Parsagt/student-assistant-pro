import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { useCourses } from '../hooks/useCourses';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  getDaysInMonth, getFirstDayOfMonth, isSameDay, getWeekDates, formatDate,
} from '../utils/date';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const Calendar = () => {
  const { tasks, exams } = useContext(DataContext);
  const { courses } = useCourses();
  const [view, setView] = useState('month');
  const [current, setCurrent] = useState(new Date());
  const [selected, setSelected] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();

  const events = useMemo(() => {
    const items = [];
    tasks.forEach((t) => {
      if (t.deadline) items.push({ ...t, type: 'task', date: t.deadline });
    });
    exams.forEach((e) => {
      items.push({ ...e, type: 'exam', date: e.date });
    });
    return items;
  }, [tasks, exams]);

  const selectedEvents = useMemo(
    () => events.filter((e) => isSameDay(e.date, selected)).sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events, selected]
  );

  const getEventsForDay = (date) => events.filter((e) => isSameDay(e.date, date));

  const prev = () => {
    if (view === 'month') setCurrent(new Date(year, month - 1, 1));
    else setCurrent(new Date(current.getTime() - 7 * 86400000));
  };

  const next = () => {
    if (view === 'month') setCurrent(new Date(year, month + 1, 1));
    else setCurrent(new Date(current.getTime() + 7 * 86400000));
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const weekDates = getWeekDates(current);

  return (
    <div className="pb-4">
      <PageHeader title="Calendar" subtitle={formatDate(selected, { weekday: 'long', month: 'long', day: 'numeric' })} />

      <div className="px-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button onClick={() => setView('month')} className={`px-3 py-1.5 rounded-full text-xs font-semibold ${view === 'month' ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>Month</button>
            <button onClick={() => setView('week')} className={`px-3 py-1.5 rounded-full text-xs font-semibold ${view === 'week' ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>Week</button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={prev} className="w-8 h-8 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center text-[var(--text-primary)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <span className="text-sm font-bold text-[var(--text-primary)] min-w-[120px] text-center">
              {view === 'month' ? `${MONTHS[month]} ${year}` : `Week of ${formatDate(weekDates[0], { month: 'short', day: 'numeric' })}`}
            </span>
            <button onClick={next} className="w-8 h-8 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center text-[var(--text-primary)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        </div>

        <Card className="!p-3">
          {view === 'month' ? (
            <>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-[10px] font-semibold text-[var(--text-tertiary)] py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const date = new Date(year, month, day);
                  const dayEvents = getEventsForDay(date);
                  const isSelected = isSameDay(date, selected);
                  const isToday = isSameDay(date, new Date());
                  return (
                    <motion.button
                      key={day}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelected(date)}
                      className={`aspect-square rounded-[10px] flex flex-col items-center justify-center relative text-xs font-semibold transition-colors ${
                        isSelected ? 'gradient-bg text-white' : isToday ? 'bg-primary-500/15 text-primary-500' : 'text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
                      }`}
                    >
                      {day}
                      {dayEvents.length > 0 && (
                        <div className="flex gap-0.5 absolute bottom-1">
                          {dayEvents.slice(0, 3).map((e, j) => (
                            <div key={j} className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : e.type === 'exam' ? 'bg-[var(--danger)]' : 'bg-primary-500'}`} />
                          ))}
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-7 gap-1">
              {weekDates.map((date) => {
                const dayEvents = getEventsForDay(date);
                const isSelected = isSameDay(date, selected);
                const isToday = isSameDay(date, new Date());
                return (
                  <button
                    key={date.toISOString()}
                    onClick={() => setSelected(date)}
                    className={`rounded-[12px] p-2 text-center transition-colors ${
                      isSelected ? 'gradient-bg text-white' : isToday ? 'bg-primary-500/15' : 'bg-[var(--bg-tertiary)]'
                    }`}
                  >
                    <p className="text-[10px] font-semibold opacity-70">{DAYS[date.getDay()]}</p>
                    <p className="text-lg font-bold">{date.getDate()}</p>
                    <p className="text-[9px] mt-1">{dayEvents.length} events</p>
                  </button>
                );
              })}
            </div>
          )}
        </Card>

        <div>
          <h3 className="font-bold text-[var(--text-primary)] mb-2">
            {formatDate(selected, { weekday: 'long', month: 'long', day: 'numeric' })}
          </h3>
          {selectedEvents.length === 0 ? (
            <Card className="!p-6 text-center">
              <p className="text-sm text-[var(--text-tertiary)]">No events on this day</p>
            </Card>
          ) : (
            <div className="space-y-2">
              {selectedEvents.map((event) => {
                const course = courses.find((c) => c.id === event.courseId);
                return (
                  <motion.div key={`${event.type}-${event.id}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                    <Card className="!p-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-10 rounded-full ${event.type === 'exam' ? 'bg-[var(--danger)]' : 'bg-primary-500'}`} />
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-[var(--text-primary)]">{event.title}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{course?.code} · {formatDate(event.date, { hour: 'numeric', minute: '2-digit' })}</p>
                        </div>
                        <Badge variant={event.type === 'exam' ? 'danger' : 'primary'}>{event.type}</Badge>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calendar;

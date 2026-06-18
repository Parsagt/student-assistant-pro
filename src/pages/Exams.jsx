import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { useCourses } from '../hooks/useCourses';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Textarea, Select } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import { getCountdown, formatDate, formatRelative } from '../utils/date';

const emptyExam = { title: '', courseId: '', date: '', duration: 60, location: '', notes: '', color: '#6366f1' };

const CountdownTimer = ({ date }) => {
  const [countdown, setCountdown] = useState(getCountdown(date));

  useEffect(() => {
    const interval = setInterval(() => setCountdown(getCountdown(date)), 1000);
    return () => clearInterval(interval);
  }, [date]);

  if (countdown.total <= 0) return <span className="text-xs text-[var(--danger)] font-semibold">Past due</span>;

  return (
    <div className="flex gap-2 text-center">
      {[
        { v: countdown.days, l: 'D' },
        { v: countdown.hours, l: 'H' },
        { v: countdown.minutes, l: 'M' },
        { v: countdown.seconds, l: 'S' },
      ].map(({ v, l }) => (
        <div key={l} className="bg-[var(--bg-tertiary)] rounded-lg px-2 py-1 min-w-[36px]">
          <p className="text-sm font-bold text-[var(--text-primary)]">{String(v).padStart(2, '0')}</p>
          <p className="text-[8px] text-[var(--text-tertiary)]">{l}</p>
        </div>
      ))}
    </div>
  );
};

export const Exams = () => {
  const { exams, addExam, updateExam, deleteExam } = useContext(DataContext);
  const { courses } = useCourses();
  const { showToast } = useContext(AppContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyExam);
  const [selected, setSelected] = useState(null);

  const sorted = useMemo(
    () => [...exams].sort((a, b) => new Date(a.date) - new Date(b.date)),
    [exams]
  );

  const upcoming = sorted.filter((e) => getCountdown(e.date).total > 0);
  const past = sorted.filter((e) => getCountdown(e.date).total <= 0);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyExam, courseId: courses[0]?.id || '', date: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16) });
    setModalOpen(true);
  };

  const openEdit = (exam) => {
    setEditing(exam);
    setForm({ ...exam, date: exam.date ? new Date(exam.date).toISOString().slice(0, 16) : '' });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title || !form.date) { showToast('Title and date required', 'error'); return; }
    const data = { ...form, date: new Date(form.date).toISOString() };
    if (editing) { updateExam(editing.id, data); showToast('Exam updated'); }
    else { addExam(data); showToast('Exam added'); }
    setModalOpen(false);
  };

  return (
    <div className="pb-4">
      <PageHeader title="Exams" subtitle={`${upcoming.length} upcoming`} action={<Button size="sm" onClick={openAdd}>+ Add</Button>} />

      <div className="px-4 space-y-4">
        {selected && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="!p-4">
              <h3 className="font-bold text-lg text-[var(--text-primary)] mb-1">{selected.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-3">{formatDate(selected.date)} · {selected.location}</p>
              <CountdownTimer date={selected.date} />
              {selected.notes && <p className="text-xs text-[var(--text-secondary)] mt-3">{selected.notes}</p>}
              <button onClick={() => setSelected(null)} className="text-xs text-primary-500 font-semibold mt-3">Close</button>
            </Card>
          </motion.div>
        )}

        {sorted.length === 0 ? (
          <EmptyState title="No exams scheduled" description="Add your upcoming exams to track countdowns" actionLabel="Add Exam" onAction={openAdd} />
        ) : (
          <>
            <Section title="Upcoming" exams={upcoming} courses={courses} onSelect={setSelected} onEdit={openEdit} onDelete={(id) => { deleteExam(id); showToast('Exam deleted'); }} />
            {past.length > 0 && <Section title="Past" exams={past} courses={courses} onSelect={setSelected} onEdit={openEdit} onDelete={(id) => { deleteExam(id); showToast('Exam deleted'); }} past />}
          </>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Exam' : 'Add Exam'} size="lg">
        <div className="space-y-3">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Select label="Course" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} options={courses.map((c) => ({ value: c.id, label: c.name }))} />
          <Input label="Date & Time" type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Duration (min)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: +e.target.value })} />
            <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <Textarea label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button fullWidth onClick={handleSave}>{editing ? 'Update' : 'Add'} Exam</Button>
        </div>
      </Modal>
    </div>
  );
};

const Section = ({ title, exams, courses, onSelect, onEdit, onDelete, past }) => (
  <div>
    <h3 className="font-bold text-[var(--text-primary)] mb-2">{title}</h3>
    <div className="space-y-2">
      {exams.map((exam, i) => {
        const course = courses.find((c) => c.id === exam.courseId);
        const countdown = getCountdown(exam.date);
        return (
          <motion.div key={exam.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card hover onClick={() => onSelect(exam)} className="!p-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-[14px] flex flex-col items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: exam.color || course?.color }}>
                  {!past ? (
                    <>
                      <span className="text-lg leading-none">{countdown.days}</span>
                      <span className="text-[8px]">days</span>
                    </>
                  ) : (
                    <span className="text-lg">✓</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{exam.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{formatRelative(exam.date)} · {course?.code}</p>
                  <p className="text-[10px] text-[var(--text-tertiary)]">{exam.location} · {exam.duration}min</p>
                </div>
                {!past && <Badge variant="warning">{countdown.days}d left</Badge>}
              </div>
              <div className="flex gap-3 mt-2 border-t border-[var(--border-color)] pt-2">
                <button onClick={(e) => { e.stopPropagation(); onEdit(exam); }} className="text-xs text-primary-500 font-semibold">Edit</button>
                <button onClick={(e) => { e.stopPropagation(); onDelete(exam.id); }} className="text-xs text-[var(--danger)] font-semibold">Delete</button>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export default Exams;

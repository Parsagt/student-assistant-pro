import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCourses } from '../hooks/useCourses';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Input, Select } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Badge } from '../components/ui/Badge';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];

const emptyCourse = {
  name: '', code: '', instructor: '', credits: 3, color: COLORS[0], progress: 0, grade: 'B', semester: 'Fall 2025', description: '', schedule: '',
};

export const Courses = () => {
  const { courses, searchCourses, addCourse, updateCourse, deleteCourse } = useCourses();
  const { showToast } = useContext(AppContext);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCourse);

  const filtered = searchCourses(query, filter);

  const openAdd = () => { setEditing(null); setForm(emptyCourse); setModalOpen(true); };
  const openEdit = (course) => { setEditing(course); setForm({ ...course }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name || !form.code) { showToast('Name and code are required', 'error'); return; }
    if (editing) {
      updateCourse(editing.id, form);
      showToast('Course updated');
    } else {
      addCourse(form);
      showToast('Course added');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    deleteCourse(id);
    showToast('Course deleted');
    setModalOpen(false);
  };

  return (
    <div className="pb-4">
      <PageHeader
        title="Courses"
        subtitle={`${courses.length} enrolled`}
        action={
          <Button size="sm" onClick={openAdd} icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
          }>Add</Button>
        }
      />

      <div className="px-4 space-y-3">
        <Input placeholder="Search courses..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex gap-2">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
                filter === f ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No courses found" description="Add your first course to get started" actionLabel="Add Course" onAction={openAdd} />
        ) : (
          <div className="space-y-3">
            {filtered.map((course, i) => (
              <motion.div key={course.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card hover className="!p-0 overflow-hidden">
                  <Link to={`/courses/${course.id}`} className="block p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: course.color }}>
                        {course.code.slice(0, 3)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-[var(--text-primary)] truncate">{course.name}</h3>
                          <Badge variant="primary">{course.grade}</Badge>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{course.instructor} · {course.credits} credits</p>
                        <div className="mt-2 h-1.5 rounded-full bg-[var(--bg-tertiary)]">
                          <div className="h-full rounded-full" style={{ width: `${course.progress}%`, background: course.color }} />
                        </div>
                        <p className="text-[10px] text-[var(--text-tertiary)] mt-1">{course.progress}% · {course.schedule}</p>
                      </div>
                    </div>
                  </Link>
                  <div className="flex border-t border-[var(--border-color)]">
                    <button onClick={() => openEdit(course)} className="flex-1 py-2.5 text-xs font-semibold text-primary-500">Edit</button>
                    <button onClick={() => handleDelete(course.id)} className="flex-1 py-2.5 text-xs font-semibold text-[var(--danger)] border-l border-[var(--border-color)]">Delete</button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Course' : 'Add Course'} size="lg">
        <div className="space-y-3">
          <Input label="Course Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            <Input label="Credits" type="number" value={form.credits} onChange={(e) => setForm({ ...form, credits: +e.target.value })} />
          </div>
          <Input label="Instructor" value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} />
          <Input label="Schedule" value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Progress %" type="number" min="0" max="100" value={form.progress} onChange={(e) => setForm({ ...form, progress: +e.target.value })} />
            <Select label="Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} options={['A+','A','A-','B+','B','B-','C+','C','C-','D','F'].map(g => ({ value: g, label: g }))} />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Color</label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setForm({ ...form, color: c })} className={`w-8 h-8 rounded-full ${form.color === c ? 'ring-2 ring-offset-2 ring-primary-500' : ''}`} style={{ background: c }} />
              ))}
            </div>
          </div>
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button fullWidth onClick={handleSave}>{editing ? 'Update Course' : 'Add Course'}</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Courses;

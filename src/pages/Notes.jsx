import { useState, useMemo } from 'react';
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
import { formatDate } from '../utils/date';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
const emptyNote = { title: '', content: '', tags: '', courseId: '', color: COLORS[0] };

export const Notes = () => {
  const { notes, addNote, updateNote, deleteNote } = useContext(DataContext);
  const { courses } = useCourses();
  const { showToast } = useContext(AppContext);
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyNote);
  const [expanded, setExpanded] = useState(null);

  const allTags = useMemo(() => {
    const tags = new Set();
    notes.forEach((n) => n.tags?.forEach((t) => tags.add(t)));
    return [...tags];
  }, [notes]);

  const filtered = useMemo(() => {
    let result = notes;
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (tagFilter) result = result.filter((n) => n.tags?.includes(tagFilter));
    return [...result].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [notes, query, tagFilter]);

  const openAdd = () => { setEditing(null); setForm({ ...emptyNote, courseId: courses[0]?.id || '' }); setModalOpen(true); };
  const openEdit = (note) => { setEditing(note); setForm({ ...note, tags: note.tags?.join(', ') || '' }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.title || !form.content) { showToast('Title and content required', 'error'); return; }
    const data = { ...form, tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [] };
    if (editing) { updateNote(editing.id, data); showToast('Note updated'); }
    else { addNote(data); showToast('Note created'); }
    setModalOpen(false);
  };

  return (
    <div className="pb-4">
      <PageHeader title="Notes" subtitle={`${notes.length} notes`} action={<Button size="sm" onClick={openAdd}>+ New</Button>} />

      <div className="px-4 space-y-3">
        <Input placeholder="Search notes..." value={query} onChange={(e) => setQuery(e.target.value)} />
        {allTags.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button onClick={() => setTagFilter('')} className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${!tagFilter ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>All</button>
            {allTags.map((tag) => (
              <button key={tag} onClick={() => setTagFilter(tag)} className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${tagFilter === tag ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>#{tag}</button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState title="No notes yet" description="Capture your study notes and ideas" actionLabel="Create Note" onAction={openAdd} />
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filtered.map((note, i) => {
              const course = courses.find((c) => c.id === note.courseId);
              const isExpanded = expanded === note.id;
              return (
                <motion.div key={note.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Card hover className="!p-0 overflow-hidden" onClick={() => setExpanded(isExpanded ? null : note.id)}>
                    <div className="h-1" style={{ background: note.color || course?.color }} />
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <h3 className="font-bold text-[var(--text-primary)]">{note.title}</h3>
                        <span className="text-[10px] text-[var(--text-tertiary)]">{formatDate(note.updatedAt, { month: 'short', day: 'numeric' })}</span>
                      </div>
                      <p className={`text-sm text-[var(--text-secondary)] mt-2 ${isExpanded ? '' : 'line-clamp-3'}`}>{note.content}</p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {note.tags?.map((tag) => <Badge key={tag} variant="primary">#{tag}</Badge>)}
                        {course && <Badge>{course.code}</Badge>}
                      </div>
                      {isExpanded && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 mt-3 pt-3 border-t border-[var(--border-color)]">
                          <button onClick={(e) => { e.stopPropagation(); openEdit(note); }} className="text-xs text-primary-500 font-semibold">Edit</button>
                          <button onClick={(e) => { e.stopPropagation(); deleteNote(note.id); showToast('Note deleted'); }} className="text-xs text-[var(--danger)] font-semibold">Delete</button>
                        </motion.div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Note' : 'New Note'} size="lg">
        <div className="space-y-3">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} />
          <Select label="Course" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} options={[{ value: '', label: 'None' }, ...courses.map((c) => ({ value: c.id, label: c.name }))]} />
          <Input label="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Color</label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setForm({ ...form, color: c })} className={`w-8 h-8 rounded-full ${form.color === c ? 'ring-2 ring-offset-2 ring-primary-500' : ''}`} style={{ background: c }} />
              ))}
            </div>
          </div>
          <Button fullWidth onClick={handleSave}>{editing ? 'Update' : 'Create'} Note</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Notes;

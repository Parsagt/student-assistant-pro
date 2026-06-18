import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { useTasks } from '../hooks/useTasks';
import { useCourses } from '../hooks/useCourses';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Textarea, Select } from '../components/ui/Input';
import { PriorityBadge } from '../components/ui/Badge';
import { ProgressRing } from '../components/ui/ProgressRing';
import { formatRelative, isOverdue, isDueSoon, toDateInputValue } from '../utils/date';

const COLUMNS = [
  { id: 'todo', title: 'To Do', color: '#94a3b8' },
  { id: 'in-progress', title: 'In Progress', color: '#6366f1' },
  { id: 'done', title: 'Done', color: '#10b981' },
];

const emptyTask = { title: '', description: '', status: 'todo', priority: 'medium', courseId: '', deadline: '', tags: '' };

export const Tasks = () => {
  const { tasksByStatus, completionRate, overdueTasks, addTask, updateTask, deleteTask, moveTask } = useTasks();
  const { courses } = useCourses();
  const { showToast } = useContext(AppContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyTask);
  const [view, setView] = useState('board');

  const openAdd = (status = 'todo') => {
    setEditing(null);
    setForm({ ...emptyTask, status, courseId: courses[0]?.id || '' });
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    setForm({
      ...task,
      deadline: toDateInputValue(task.deadline),
      tags: task.tags?.join(', ') || '',
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title) { showToast('Title is required', 'error'); return; }
    const data = {
      ...form,
      deadline: form.deadline ? new Date(form.deadline).toISOString() : null,
      tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
    };
    if (editing) {
      updateTask(editing.id, data);
      showToast('Task updated');
    } else {
      addTask(data);
      showToast('Task created');
    }
    setModalOpen(false);
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    moveTask(draggableId, destination.droppableId, destination.index);
  };

  return (
    <div className="pb-4">
      <PageHeader
        title="Tasks"
        subtitle={`${completionRate}% completed`}
        action={<Button size="sm" onClick={() => openAdd()}>+ Add</Button>}
      />

      <div className="px-4 mb-4 flex items-center gap-4">
        <ProgressRing progress={completionRate} size={64} strokeWidth={6} label="Done" />
        <div className="flex-1">
          {overdueTasks.length > 0 && (
            <p className="text-xs text-[var(--danger)] font-semibold">{overdueTasks.length} overdue task(s)</p>
          )}
          <div className="flex gap-2 mt-2">
            <button onClick={() => setView('board')} className={`px-3 py-1 rounded-full text-xs font-semibold ${view === 'board' ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>Board</button>
            <button onClick={() => setView('list')} className={`px-3 py-1 rounded-full text-xs font-semibold ${view === 'list' ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'}`}>List</button>
          </div>
        </div>
      </div>

      {view === 'board' ? (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="px-4 space-y-4">
            {COLUMNS.map((col) => (
              <div key={col.id}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                  <h3 className="font-bold text-sm text-[var(--text-primary)]">{col.title}</h3>
                  <span className="text-xs text-[var(--text-tertiary)]">({tasksByStatus[col.id]?.length || 0})</span>
                </div>
                <Droppable droppableId={col.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-h-[60px] rounded-[var(--radius-card)] p-2 space-y-2 transition-colors ${
                        snapshot.isDraggingOver ? 'bg-primary-500/5' : 'bg-[var(--bg-tertiary)]/50'
                      }`}
                    >
                      {tasksByStatus[col.id]?.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={provided.draggableProps.style}
                            >
                              <TaskCard task={task} courses={courses} onEdit={openEdit} onDelete={(id) => { deleteTask(id); showToast('Task deleted'); }} isDragging={snapshot.isDragging} />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      ) : (
        <div className="px-4 space-y-2">
          {Object.values(tasksByStatus).flat().map((task) => (
            <TaskCard key={task.id} task={task} courses={courses} onEdit={openEdit} onDelete={(id) => { deleteTask(id); showToast('Task deleted'); }} />
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Task' : 'New Task'} size="lg">
        <div className="space-y-3">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Select label="Course" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} options={courses.map((c) => ({ value: c.id, label: c.name }))} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={COLUMNS.map((c) => ({ value: c.id, label: c.title }))} />
            <Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} options={[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]} />
          </div>
          <Input label="Deadline" type="datetime-local" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <Input label="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <Button fullWidth onClick={handleSave}>{editing ? 'Update' : 'Create'} Task</Button>
        </div>
      </Modal>
    </div>
  );
};

const TaskCard = ({ task, courses, onEdit, onDelete, isDragging }) => {
  const course = courses.find((c) => c.id === task.courseId);
  const overdue = isOverdue(task.deadline) && task.status !== 'done';
  const dueSoon = isDueSoon(task.deadline);

  return (
    <motion.div layout whileTap={{ scale: 0.98 }}>
      <Card className={`!p-3 ${isDragging ? 'shadow-elevated rotate-1' : ''}`} onClick={() => onEdit(task)}>
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-sm text-[var(--text-primary)] flex-1">{task.title}</p>
          <PriorityBadge priority={task.priority} />
        </div>
        {task.description && <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{task.description}</p>}
        <div className="flex items-center justify-between mt-2">
          {course && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${course.color}20`, color: course.color }}>
              {course.code}
            </span>
          )}
          {task.deadline && (
            <span className={`text-[10px] font-semibold ${overdue ? 'text-[var(--danger)]' : dueSoon ? 'text-[var(--warning)]' : 'text-[var(--text-tertiary)]'}`}>
              {formatRelative(task.deadline)}
            </span>
          )}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
          className="text-[10px] text-[var(--danger)] mt-2 font-semibold"
        >
          Delete
        </button>
      </Card>
    </motion.div>
  );
};

export default Tasks;

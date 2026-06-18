import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCourses } from '../hooks/useCourses';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge, PriorityBadge } from '../components/ui/Badge';
import { formatRelative } from '../utils/date';

export const CourseDetail = () => {
  const { id } = useParams();
  const { getCourseById, getCourseTaskStats } = useCourses();
  const { tasks, exams, notes } = useContext(DataContext);

  const course = getCourseById(id);
  if (!course) {
    return (
      <div className="px-4 pt-8 text-center">
        <p className="text-[var(--text-secondary)]">Course not found</p>
        <Link to="/courses" className="text-primary-500 font-semibold text-sm mt-2 inline-block">Back to Courses</Link>
      </div>
    );
  }

  const stats = getCourseTaskStats(id);
  const courseTasks = tasks.filter((t) => t.courseId === id);
  const courseExams = exams.filter((e) => e.courseId === id);
  const courseNotes = notes.filter((n) => n.courseId === id);

  return (
    <div className="pb-4">
      <PageHeader back title={course.name} subtitle={course.code} />

      <div className="px-4 space-y-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="!p-0 overflow-hidden">
            <div className="h-2" style={{ background: course.color }} />
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-[16px] flex items-center justify-center text-white font-bold" style={{ background: course.color }}>
                  {course.code}
                </div>
                <div>
                  <h2 className="font-bold text-lg text-[var(--text-primary)]">{course.name}</h2>
                  <p className="text-sm text-[var(--text-secondary)]">{course.instructor}</p>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{course.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="primary">{course.grade}</Badge>
                <Badge>{course.credits} credits</Badge>
                <Badge>{course.semester}</Badge>
                <Badge>{course.schedule}</Badge>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Progress', value: `${course.progress}%` },
            { label: 'Tasks Done', value: `${stats.done}/${stats.total}` },
            { label: 'Completion', value: `${stats.completionRate}%` },
          ].map((s) => (
            <Card key={s.label} className="!p-3 text-center">
              <p className="text-lg font-bold text-[var(--text-primary)]">{s.value}</p>
              <p className="text-[10px] text-[var(--text-tertiary)]">{s.label}</p>
            </Card>
          ))}
        </div>

        <div className="h-2 rounded-full bg-[var(--bg-tertiary)]">
          <motion.div
            className="h-full rounded-full"
            style={{ background: course.color }}
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1 }}
          />
        </div>

        <Section title="Tasks" count={courseTasks.length}>
          {courseTasks.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No tasks for this course</p>
          ) : (
            courseTasks.map((task) => (
              <Card key={task.id} className="!p-3 mb-2">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm text-[var(--text-primary)]">{task.title}</p>
                  <PriorityBadge priority={task.priority} />
                </div>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">{formatRelative(task.deadline)} · {task.status}</p>
              </Card>
            ))
          )}
        </Section>

        <Section title="Exams" count={courseExams.length}>
          {courseExams.map((exam) => (
            <Card key={exam.id} className="!p-3 mb-2">
              <p className="font-semibold text-sm">{exam.title}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{formatRelative(exam.date)} · {exam.location}</p>
            </Card>
          ))}
        </Section>

        <Section title="Notes" count={courseNotes.length}>
          {courseNotes.map((note) => (
            <Card key={note.id} className="!p-3 mb-2">
              <p className="font-semibold text-sm">{note.title}</p>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-1">{note.content}</p>
            </Card>
          ))}
        </Section>
      </div>
    </div>
  );
};

const Section = ({ title, count, children }) => (
  <div>
    <div className="flex items-center justify-between mb-2">
      <h3 className="font-bold text-[var(--text-primary)]">{title}</h3>
      <span className="text-xs text-[var(--text-tertiary)]">{count}</span>
    </div>
    {children}
  </div>
);

export default CourseDetail;

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { useTasks } from '../hooks/useTasks';
import { useCourses } from '../hooks/useCourses';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { ProgressRing } from '../components/ui/ProgressRing';
import { Badge } from '../components/ui/Badge';
import { calculateGPA, getGpaColor } from '../utils/gpa';
import { getCountdown, formatRelative } from '../utils/date';
import { formatNumber } from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export const Dashboard = () => {
  const { user } = useAuth();
  const { completionRate } = useTasks();
  const { courses, averageProgress } = useCourses();
  const { exams, gpaGrades, weeklyActivity } = useContext(DataContext);

  const gpa = useMemo(() => calculateGPA(gpaGrades), [gpaGrades]);
  const upcomingExams = useMemo(
    () => [...exams].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3),
    [exams]
  );

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const firstName = user?.name?.split(' ')[0] || 'Student';

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="pb-4">
      <motion.div variants={item} className="gradient-bg px-4 pt-6 pb-8 rounded-b-[28px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/70 text-sm font-medium">{greeting},</p>
            <h1 className="text-2xl font-extrabold text-white mt-0.5">{firstName} 👋</h1>
          </div>
          <Link to="/profile" className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold text-sm">
            {firstName[0]}
          </Link>
        </div>
        <p className="text-white/60 text-xs mt-2">
          {courses.length} courses · {completionRate}% tasks done
        </p>
      </motion.div>

      <div className="px-4 -mt-4 space-y-4">
        <motion.div variants={item} className="grid grid-cols-2 gap-3">
          <Card className="!p-4">
            <p className="text-xs text-[var(--text-tertiary)] font-medium mb-1">Current GPA</p>
            <p className="text-3xl font-extrabold" style={{ color: getGpaColor(gpa) }}>
              {formatNumber(gpa, 2)}
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Weighted average</p>
          </Card>
          <Card className="!p-4 flex flex-col items-center">
            <ProgressRing progress={completionRate} size={90} strokeWidth={8} label="Tasks" />
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[var(--text-primary)]">Weekly Performance</h3>
              <Link to="/analytics" className="text-xs text-primary-500 font-semibold">View All</Link>
            </div>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivity}>
                  <defs>
                    <linearGradient id="colorStudy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="studyHours" stroke="#6366f1" fill="url(#colorStudy)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-[var(--text-primary)]">Upcoming Exams</h3>
            <Link to="/exams" className="text-xs text-primary-500 font-semibold">See All</Link>
          </div>
          <div className="space-y-2">
            {upcomingExams.map((exam, i) => {
              const countdown = getCountdown(exam.date);
              const course = courses.find((c) => c.id === exam.courseId);
              return (
                <motion.div key={exam.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card onClick hover className="!p-3">
                    <Link to="/exams" className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-[14px] flex flex-col items-center justify-center text-white text-xs font-bold" style={{ background: exam.color || course?.color || '#6366f1' }}>
                        <span className="text-lg leading-none">{countdown.days}</span>
                        <span className="text-[9px] opacity-80">days</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{exam.title}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{formatRelative(exam.date)} · {course?.code}</p>
                      </div>
                      <Badge variant="primary">{countdown.days}d</Badge>
                    </Link>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-[var(--text-primary)]">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { to: '/tasks', label: 'Tasks', color: '#6366f1', icon: '✓' },
              { to: '/notes', label: 'Notes', color: '#8b5cf6', icon: '📝' },
              { to: '/gpa', label: 'GPA', color: '#10b981', icon: '📊' },
              { to: '/calendar', label: 'Calendar', color: '#f59e0b', icon: '📅' },
            ].map((action) => (
              <Link key={action.to} to={action.to}>
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="glass-card p-3 flex flex-col items-center gap-1.5"
                >
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center text-lg" style={{ background: `${action.color}20` }}>
                    {action.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-[var(--text-secondary)]">{action.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-[var(--text-primary)]">My Courses</h3>
            <Link to="/courses" className="text-xs text-primary-500 font-semibold">View All</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scroll-container">
            {courses.slice(0, 5).map((course) => (
              <Link key={course.id} to={`/courses/${course.id}`} className="flex-shrink-0 w-40">
                <Card hover className="!p-3 h-full">
                  <div className="w-8 h-8 rounded-[10px] mb-2 flex items-center justify-center text-white text-xs font-bold" style={{ background: course.color }}>
                    {course.code.slice(0, 2)}
                  </div>
                  <p className="font-semibold text-sm text-[var(--text-primary)] line-clamp-2">{course.name}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${course.progress}%`, background: course.color }} />
                  </div>
                  <p className="text-[10px] text-[var(--text-tertiary)] mt-1">{course.progress}% complete</p>
                </Card>
              </Link>
            ))}
          </div>
          <p className="text-xs text-[var(--text-tertiary)] text-center mt-2">
            Avg. progress: {averageProgress}%
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;

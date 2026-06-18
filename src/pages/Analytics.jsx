import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { useTasks } from '../hooks/useTasks';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { calculateGPA } from '../utils/gpa';
import { formatNumber } from '../utils/helpers';

const PIE_COLORS = ['#6366f1', '#8b5cf6', '#10b981'];

export const Analytics = () => {
  const { gpaGrades, gpaHistory, weeklyActivity } = useContext(DataContext);
  const { tasks, completionRate, tasksByStatus } = useTasks();

  const gpa = useMemo(() => calculateGPA(gpaGrades), [gpaGrades]);

  const taskStatusData = useMemo(() => [
    { name: 'To Do', value: tasksByStatus.todo?.length || 0 },
    { name: 'In Progress', value: tasksByStatus['in-progress']?.length || 0 },
    { name: 'Done', value: tasksByStatus.done?.length || 0 },
  ], [tasksByStatus]);

  const priorityData = useMemo(() => {
    const counts = { high: 0, medium: 0, low: 0 };
    tasks.forEach((t) => { if (counts[t.priority] !== undefined) counts[t.priority]++; });
    return [
      { name: 'High', value: counts.high, color: '#ef4444' },
      { name: 'Medium', value: counts.medium, color: '#f59e0b' },
      { name: 'Low', value: counts.low, color: '#10b981' },
    ];
  }, [tasks]);

  const totalStudyHours = useMemo(
    () => weeklyActivity.reduce((s, d) => s + d.studyHours, 0),
    [weeklyActivity]
  );

  const tooltipStyle = {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    fontSize: '12px',
  };

  return (
    <div className="pb-4">
      <PageHeader title="Analytics" subtitle="Your academic insights" />

      <div className="px-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'GPA', value: formatNumber(gpa, 2), color: '#6366f1' },
            { label: 'Task Rate', value: `${completionRate}%`, color: '#10b981' },
            { label: 'Total Tasks', value: tasks.length, color: '#8b5cf6' },
            { label: 'Study Hours', value: `${formatNumber(totalStudyHours, 1)}h`, color: '#f59e0b' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="!p-3 text-center">
                <p className="text-2xl font-extrabold" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-[10px] text-[var(--text-tertiary)] font-medium mt-1">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Task Completion Rate</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={taskStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                  {taskStatusData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {taskStatusData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="text-[10px] text-[var(--text-secondary)]">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">GPA Trend</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gpaHistory}>
                <XAxis dataKey="semester" axisLine={false} tickLine={false} fontSize={9} />
                <YAxis domain={[0, 4]} axisLine={false} tickLine={false} fontSize={10} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="gpa" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Weekly Activity</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="tasks" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Tasks" />
                <Bar dataKey="studyHours" fill="#6366f1" radius={[4, 4, 0, 0]} name="Study Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Study Performance</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="studyHours" stroke="#10b981" fill="url(#perfGrad)" strokeWidth={2} name="Study Hours" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Tasks by Priority</h3>
          <div className="space-y-3">
            {priorityData.map((p) => (
              <div key={p.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-[var(--text-secondary)]">{p.name}</span>
                  <span className="text-[var(--text-tertiary)]">{p.value}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-tertiary)]">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: p.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${tasks.length ? (p.value / tasks.length) * 100 : 0}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;

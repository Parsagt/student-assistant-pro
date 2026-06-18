import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';
import { calculateGPA, getGpaLabel, getGpaColor, getGradePoints } from '../utils/gpa';
import { formatNumber } from '../utils/helpers';
import { gradeScale } from '../data/mockData';

const emptyGrade = { courseName: '', credits: 3, grade: 'B' };

export const GPACalculator = () => {
  const { gpaGrades, gpaHistory, addGpaGrade, updateGpaGrade, deleteGpaGrade } = useContext(DataContext);
  const { showToast } = useContext(AppContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyGrade);

  const gpa = useMemo(() => calculateGPA(gpaGrades), [gpaGrades]);
  const totalCredits = useMemo(() => gpaGrades.reduce((s, g) => s + g.credits, 0), [gpaGrades]);

  const chartData = useMemo(
    () => gpaGrades.map((g) => ({ name: g.courseName.slice(0, 12), gpa: g.gradePoints || getGradePoints(g.grade), credits: g.credits })),
    [gpaGrades]
  );

  const openAdd = () => { setEditing(null); setForm(emptyGrade); setModalOpen(true); };
  const openEdit = (grade) => { setEditing(grade); setForm({ ...grade }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.courseName) { showToast('Course name required', 'error'); return; }
    const data = { ...form, gradePoints: getGradePoints(form.grade) };
    if (editing) { updateGpaGrade(editing.id, data); showToast('Grade updated'); }
    else { addGpaGrade(data); showToast('Grade added'); }
    setModalOpen(false);
  };

  return (
    <div className="pb-4">
      <PageHeader title="GPA Calculator" subtitle="Weighted grade system" action={<Button size="sm" onClick={openAdd}>+ Add</Button>} />

      <div className="px-4 space-y-4">
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Card className="!p-6 text-center">
            <p className="text-sm text-[var(--text-secondary)] font-medium">Current GPA</p>
            <motion.p
              className="text-5xl font-extrabold mt-2"
              style={{ color: getGpaColor(gpa) }}
              key={gpa}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              {formatNumber(gpa, 2)}
            </motion.p>
            <p className="text-sm font-semibold mt-1" style={{ color: getGpaColor(gpa) }}>{getGpaLabel(gpa)}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-2">{totalCredits} total credits · {gpaGrades.length} courses</p>
          </Card>
        </motion.div>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Grade Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                <YAxis domain={[0, 4]} axisLine={false} tickLine={false} fontSize={10} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="gpa" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, i) => (
                    <Cell key={i} fill={getGpaColor(entry.gpa)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">GPA Trend</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gpaHistory}>
                <XAxis dataKey="semester" axisLine={false} tickLine={false} fontSize={9} />
                <YAxis domain={[0, 4]} axisLine={false} tickLine={false} fontSize={10} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="gpa" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div>
          <h3 className="font-bold text-[var(--text-primary)] mb-2">Course Grades</h3>
          <div className="space-y-2">
            {gpaGrades.map((grade) => (
              <Card key={grade.id} className="!p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-[var(--text-primary)]">{grade.courseName}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{grade.credits} credits</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg" style={{ color: getGpaColor(grade.gradePoints) }}>{grade.grade}</p>
                    <p className="text-[10px] text-[var(--text-tertiary)]">{grade.gradePoints} pts</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-2">
                  <button onClick={() => openEdit(grade)} className="text-xs text-primary-500 font-semibold">Edit</button>
                  <button onClick={() => { deleteGpaGrade(grade.id); showToast('Grade removed'); }} className="text-xs text-[var(--danger)] font-semibold">Delete</button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Grade' : 'Add Grade'}>
        <div className="space-y-3">
          <Input label="Course Name" value={form.courseName} onChange={(e) => setForm({ ...form, courseName: e.target.value })} />
          <Input label="Credits" type="number" min="1" max="6" value={form.credits} onChange={(e) => setForm({ ...form, credits: +e.target.value })} />
          <Select label="Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} options={gradeScale.map((g) => ({ value: g.grade, label: `${g.grade} (${g.points})` }))} />
          <div className="p-3 rounded-[var(--radius-button)] bg-[var(--bg-tertiary)] text-center">
            <p className="text-xs text-[var(--text-tertiary)]">Grade Points</p>
            <p className="text-xl font-bold text-[var(--text-primary)]">{getGradePoints(form.grade)}</p>
          </div>
          <Button fullWidth onClick={handleSave}>{editing ? 'Update' : 'Add'} Grade</Button>
        </div>
      </Modal>
    </div>
  );
};

export default GPACalculator;

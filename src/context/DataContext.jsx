import { createContext, useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storageService';
import { generateId } from '../data/mockData';
import { getGradePoints } from '../utils/gpa';

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => storageService.getData());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData(storageService.getData());
    setLoading(false);
  }, []);

  const persist = useCallback((updater) => {
    const updated = storageService.updateData(updater);
    setData(updated);
    return updated;
  }, []);

  // Courses CRUD
  const addCourse = useCallback(
    (course) => {
      const newCourse = { ...course, id: generateId(), progress: course.progress || 0 };
      persist((d) => ({ ...d, courses: [...d.courses, newCourse] }));
      return newCourse;
    },
    [persist]
  );

  const updateCourse = useCallback(
    (id, updates) => {
      persist((d) => ({
        ...d,
        courses: d.courses.map((c) => (c.id === id ? { ...c, ...updates } : c)),
      }));
    },
    [persist]
  );

  const deleteCourse = useCallback(
    (id) => {
      persist((d) => ({
        ...d,
        courses: d.courses.filter((c) => c.id !== id),
        tasks: d.tasks.filter((t) => t.courseId !== id),
        exams: d.exams.filter((e) => e.courseId !== id),
        notes: d.notes.filter((n) => n.courseId !== id),
      }));
    },
    [persist]
  );

  // Tasks CRUD
  const addTask = useCallback(
    (task) => {
      const newTask = {
        ...task,
        id: generateId(),
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        createdAt: new Date().toISOString(),
      };
      persist((d) => ({ ...d, tasks: [...d.tasks, newTask] }));
      return newTask;
    },
    [persist]
  );

  const updateTask = useCallback(
    (id, updates) => {
      persist((d) => ({
        ...d,
        tasks: d.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }));
    },
    [persist]
  );

  const deleteTask = useCallback(
    (id) => {
      persist((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }));
    },
    [persist]
  );

  const moveTask = useCallback(
    (id, status, index) => {
      persist((d) => {
        const tasks = [...d.tasks];
        const taskIndex = tasks.findIndex((t) => t.id === id);
        if (taskIndex === -1) return d;
        const [task] = tasks.splice(taskIndex, 1);
        task.status = status;
        const statusTasks = tasks.filter((t) => t.status === status);
        statusTasks.splice(index, 0, task);
        const otherTasks = tasks.filter((t) => t.status !== status);
        return { ...d, tasks: [...otherTasks, ...statusTasks] };
      });
    },
    [persist]
  );

  // Exams CRUD
  const addExam = useCallback(
    (exam) => {
      const newExam = { ...exam, id: generateId() };
      persist((d) => ({ ...d, exams: [...d.exams, newExam] }));
      return newExam;
    },
    [persist]
  );

  const updateExam = useCallback(
    (id, updates) => {
      persist((d) => ({
        ...d,
        exams: d.exams.map((e) => (e.id === id ? { ...e, ...updates } : e)),
      }));
    },
    [persist]
  );

  const deleteExam = useCallback(
    (id) => {
      persist((d) => ({ ...d, exams: d.exams.filter((e) => e.id !== id) }));
    },
    [persist]
  );

  // Notes CRUD
  const addNote = useCallback(
    (note) => {
      const newNote = {
        ...note,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      persist((d) => ({ ...d, notes: [...d.notes, newNote] }));
      return newNote;
    },
    [persist]
  );

  const updateNote = useCallback(
    (id, updates) => {
      persist((d) => ({
        ...d,
        notes: d.notes.map((n) =>
          n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
        ),
      }));
    },
    [persist]
  );

  const deleteNote = useCallback(
    (id) => {
      persist((d) => ({ ...d, notes: d.notes.filter((n) => n.id !== id) }));
    },
    [persist]
  );

  // GPA CRUD
  const addGpaGrade = useCallback(
    (grade) => {
      const newGrade = {
        ...grade,
        id: generateId(),
        gradePoints: grade.gradePoints || getGradePoints(grade.grade),
      };
      persist((d) => ({ ...d, gpaGrades: [...d.gpaGrades, newGrade] }));
      return newGrade;
    },
    [persist]
  );

  const updateGpaGrade = useCallback(
    (id, updates) => {
      persist((d) => ({
        ...d,
        gpaGrades: d.gpaGrades.map((g) =>
          g.id === id
            ? { ...g, ...updates, gradePoints: updates.grade ? getGradePoints(updates.grade) : g.gradePoints }
            : g
        ),
      }));
    },
    [persist]
  );

  const deleteGpaGrade = useCallback(
    (id) => {
      persist((d) => ({ ...d, gpaGrades: d.gpaGrades.filter((g) => g.id !== id) }));
    },
    [persist]
  );

  // Profile
  const updateProfile = useCallback(
    (updates) => {
      persist((d) => ({ ...d, profile: { ...d.profile, ...updates } }));
    },
    [persist]
  );

  const resetData = useCallback(() => {
    const initial = storageService.resetData();
    setData(initial);
    return initial;
  }, []);

  const exportData = useCallback(() => storageService.exportAll(), []);

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        courses: data.courses,
        tasks: data.tasks,
        exams: data.exams,
        notes: data.notes,
        gpaGrades: data.gpaGrades,
        gpaHistory: data.gpaHistory,
        weeklyActivity: data.weeklyActivity,
        profile: data.profile,
        addCourse,
        updateCourse,
        deleteCourse,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        addExam,
        updateExam,
        deleteExam,
        addNote,
        updateNote,
        deleteNote,
        addGpaGrade,
        updateGpaGrade,
        deleteGpaGrade,
        updateProfile,
        resetData,
        exportData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

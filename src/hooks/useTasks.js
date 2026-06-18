import { useMemo, useCallback } from 'react';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { isOverdue, isDueSoon } from '../utils/date';

export const useTasks = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useTasks must be used within DataProvider');
  }

  const { tasks, addTask, updateTask, deleteTask, moveTask, courses } = context;

  const tasksByStatus = useMemo(() => {
    const grouped = { todo: [], 'in-progress': [], done: [] };
    tasks.forEach((task) => {
      const status = task.status || 'todo';
      if (grouped[status]) grouped[status].push(task);
    });
    return grouped;
  }, [tasks]);

  const completionRate = useMemo(() => {
    if (tasks.length === 0) return 0;
    const done = tasks.filter((t) => t.status === 'done').length;
    return Math.round((done / tasks.length) * 100);
  }, [tasks]);

  const overdueTasks = useMemo(
    () => tasks.filter((t) => t.status !== 'done' && isOverdue(t.deadline)),
    [tasks]
  );

  const dueSoonTasks = useMemo(
    () => tasks.filter((t) => t.status !== 'done' && isDueSoon(t.deadline)),
    [tasks]
  );

  const getTaskCourse = useCallback(
    (courseId) => courses.find((c) => c.id === courseId),
    [courses]
  );

  const searchTasks = useCallback(
    (query) => {
      if (!query) return tasks;
      const q = query.toLowerCase();
      return tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(q))
      );
    },
    [tasks]
  );

  return {
    tasks,
    tasksByStatus,
    completionRate,
    overdueTasks,
    dueSoonTasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTaskCourse,
    searchTasks,
  };
};

export default useTasks;

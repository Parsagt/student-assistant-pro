import { useMemo, useCallback, useContext } from 'react';
import { DataContext } from '../context/DataContext';

export const useCourses = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useCourses must be used within DataProvider');
  }

  const { courses, tasks, addCourse, updateCourse, deleteCourse } = context;

  const averageProgress = useMemo(() => {
    if (courses.length === 0) return 0;
    const total = courses.reduce((sum, c) => sum + (c.progress || 0), 0);
    return Math.round(total / courses.length);
  }, [courses]);

  const getCourseById = useCallback(
    (id) => courses.find((c) => c.id === id),
    [courses]
  );

  const getCourseTasks = useCallback(
    (courseId) => tasks.filter((t) => t.courseId === courseId),
    [tasks]
  );

  const getCourseTaskStats = useCallback(
    (courseId) => {
      const courseTasks = getCourseTasks(courseId);
      const done = courseTasks.filter((t) => t.status === 'done').length;
      return {
        total: courseTasks.length,
        done,
        pending: courseTasks.length - done,
        completionRate: courseTasks.length ? Math.round((done / courseTasks.length) * 100) : 0,
      };
    },
    [getCourseTasks]
  );

  const searchCourses = useCallback(
    (query, filter = 'all') => {
      let result = courses;
      if (query) {
        const q = query.toLowerCase();
        result = result.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q) ||
            c.instructor?.toLowerCase().includes(q)
        );
      }
      if (filter === 'active') {
        result = result.filter((c) => (c.progress || 0) < 100);
      } else if (filter === 'completed') {
        result = result.filter((c) => (c.progress || 0) >= 100);
      }
      return result;
    },
    [courses]
  );

  return {
    courses,
    averageProgress,
    addCourse,
    updateCourse,
    deleteCourse,
    getCourseById,
    getCourseTasks,
    getCourseTaskStats,
    searchCourses,
  };
};

export default useCourses;

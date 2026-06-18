import { gradeScale } from '../data/mockData';

export const getGradePoints = (grade) => {
  const found = gradeScale.find((g) => g.grade === grade);
  return found ? found.points : 0;
};

export const calculateGPA = (grades) => {
  if (!grades || grades.length === 0) return 0;
  const totalCredits = grades.reduce((sum, g) => sum + (g.credits || 0), 0);
  if (totalCredits === 0) return 0;
  const weightedSum = grades.reduce(
    (sum, g) => sum + (g.gradePoints || getGradePoints(g.grade)) * (g.credits || 0),
    0
  );
  return weightedSum / totalCredits;
};

export const getGpaLabel = (gpa) => {
  if (gpa >= 3.7) return 'Excellent';
  if (gpa >= 3.3) return 'Very Good';
  if (gpa >= 3.0) return 'Good';
  if (gpa >= 2.5) return 'Average';
  return 'Needs Improvement';
};

export const getGpaColor = (gpa) => {
  if (gpa >= 3.7) return '#10b981';
  if (gpa >= 3.3) return '#6366f1';
  if (gpa >= 3.0) return '#3b82f6';
  if (gpa >= 2.5) return '#f59e0b';
  return '#ef4444';
};

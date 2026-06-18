import { getInitialAppData } from '../data/mockData';

const KEYS = {
  AUTH: 'sap_auth',
  THEME: 'sap_theme',
  SETTINGS: 'sap_settings',
  DATA: 'sap_data',
  USERS: 'sap_users',
};

const safeParse = (value, fallback = null) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const storage = {
  get(key, fallback = null) {
    try {
      const item = localStorage.getItem(key);
      return safeParse(item, fallback);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch {
      return false;
    }
  },
};

export const storageService = {
  // Auth
  getAuth() {
    return storage.get(KEYS.AUTH);
  },
  setAuth(authData) {
    return storage.set(KEYS.AUTH, authData);
  },
  clearAuth() {
    return storage.remove(KEYS.AUTH);
  },

  // Users (mock registration)
  getUsers() {
    return storage.get(KEYS.USERS, []);
  },
  saveUser(user) {
    const users = this.getUsers();
    const existing = users.findIndex((u) => u.email === user.email);
    if (existing >= 0) {
      users[existing] = { ...users[existing], ...user };
    } else {
      users.push(user);
    }
    return storage.set(KEYS.USERS, users);
  },
  findUser(email) {
    return this.getUsers().find((u) => u.email === email) || null;
  },

  // Theme
  getTheme() {
    return storage.get(KEYS.THEME, 'light');
  },
  setTheme(theme) {
    return storage.set(KEYS.THEME, theme);
  },

  // Settings
  getSettings() {
    return storage.get(KEYS.SETTINGS, {
      animations: true,
      notifications: true,
      language: 'en',
    });
  },
  setSettings(settings) {
    return storage.set(KEYS.SETTINGS, settings);
  },

  // App Data
  getData() {
    const data = storage.get(KEYS.DATA);
    if (!data) {
      const initial = getInitialAppData();
      this.setData(initial);
      return initial;
    }
    return data;
  },
  setData(data) {
    return storage.set(KEYS.DATA, data);
  },
  updateData(updater) {
    const current = this.getData();
    const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
    this.setData(updated);
    return updated;
  },

  // CRUD helpers
  getCourses() {
    return this.getData().courses || [];
  },
  setCourses(courses) {
    return this.updateData((d) => ({ ...d, courses }));
  },

  getTasks() {
    return this.getData().tasks || [];
  },
  setTasks(tasks) {
    return this.updateData((d) => ({ ...d, tasks }));
  },

  getExams() {
    return this.getData().exams || [];
  },
  setExams(exams) {
    return this.updateData((d) => ({ ...d, exams }));
  },

  getNotes() {
    return this.getData().notes || [];
  },
  setNotes(notes) {
    return this.updateData((d) => ({ ...d, notes }));
  },

  getGpaGrades() {
    return this.getData().gpaGrades || [];
  },
  setGpaGrades(gpaGrades) {
    return this.updateData((d) => ({ ...d, gpaGrades }));
  },

  getGpaHistory() {
    return this.getData().gpaHistory || [];
  },

  getWeeklyActivity() {
    return this.getData().weeklyActivity || [];
  },

  getProfile() {
    return this.getData().profile || {};
  },
  setProfile(profile) {
    return this.updateData((d) => ({ ...d, profile }));
  },

  // Export / Reset
  exportAll() {
    return {
      auth: this.getAuth(),
      theme: this.getTheme(),
      settings: this.getSettings(),
      data: this.getData(),
      exportedAt: new Date().toISOString(),
    };
  },
  resetData() {
    const initial = getInitialAppData();
    this.setData(initial);
    return initial;
  },
  resetAll() {
    storage.clear();
    return getInitialAppData();
  },
};

export default storageService;

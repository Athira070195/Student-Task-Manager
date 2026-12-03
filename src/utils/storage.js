const TASKS_STORAGE_KEY = 'student_task_manager_tasks';
const THEME_STORAGE_KEY = 'student_task_manager_theme';

/**
 * Loads saved tasks from localStorage, returning an empty array on missing or invalid data.
 */
export function loadTasksFromStorage() {
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persists the tasks array to localStorage.
 */
export function saveTasksToStorage(tasks) {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-mode errors so the UI remains responsive.
  }
}

/**
 * Loads saved theme ('dark' | 'light') from localStorage, defaulting to 'dark'.
 */
export function loadThemeFromStorage() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

/**
 * Persists the active theme preference to localStorage.
 */
export function saveThemeToStorage(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

/**
 * Converts an image File into a persistent base64 Data URL so it survives page reloads.
 */
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      reject(new Error('Failed to read image file'));
    };
    reader.readAsDataURL(file);
  });
}

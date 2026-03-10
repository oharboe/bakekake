// Simple localStorage wrapper for Run Cake Run

const Storage = {
  get(key) {
    try {
      const val = localStorage.getItem('runcakerun_' + key);
      return val ? JSON.parse(val) : null;
    } catch (e) {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem('runcakerun_' + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage full or unavailable');
    }
  },

  remove(key) {
    localStorage.removeItem('runcakerun_' + key);
  },

  getCurrentUser() {
    const userId = this.get('currentUser');
    if (!userId) return null;
    return USERS.find(u => u.id === userId) || null;
  },

  setCurrentUser(userId) {
    this.set('currentUser', userId);
  },

  logout() {
    this.remove('currentUser');
  },

  getOptions() {
    return this.get('options') || { sound: true, music: true };
  },

  setOptions(options) {
    this.set('options', options);
  }
};

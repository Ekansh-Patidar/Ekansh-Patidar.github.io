/**
 * user-tracker.js
 * Generates and persists an anonymous session ID per visitor.
 * Tracks which projects were clicked/viewed per session.
 * No personal data is collected. No network requests are made.
 */

const UserTracker = (() => {
  // 1. GENERATE OR RETRIEVE USER SESSION ID
  function getSessionId() {
    let id = localStorage.getItem('ep_session_id');
    if (!id) {
      // Generate a UUID-like string
      id = 'usr_' + Date.now().toString(36) + '_' + 
           Math.random().toString(36).substring(2, 9);
      localStorage.setItem('ep_session_id', id);
    }
    return id;
  }

  // 2. GET ALL VIEWED PROJECTS FOR THIS SESSION
  function getViewedProjects() {
    try {
      return JSON.parse(localStorage.getItem('ep_viewed_projects') || '{}');
    } catch { 
      return {}; 
    }
  }

  // 3. RECORD THAT A PROJECT WAS VIEWED/CLICKED
  // projectId: string (e.g. "proj_001")
  // Returns the new view count for that project
  function recordProjectView(projectId) {
    const views = getViewedProjects();
    views[projectId] = (views[projectId] || 0) + 1;
    localStorage.setItem('ep_viewed_projects', JSON.stringify(views));
    return views[projectId];
  }

  // 4. GET VIEW COUNT FOR A SPECIFIC PROJECT
  function getProjectViewCount(projectId) {
    return getViewedProjects()[projectId] || 0;
  }

  // 5. CHECK IF A PROJECT HAS BEEN IGNORED (seen but not clicked, 2+ times)
  // "ignored" means the project card was shown to the user 2+ times but never clicked
  function getIgnoredProjects() {
    try {
      return JSON.parse(localStorage.getItem('ep_ignored_projects') || '[]');
    } catch { 
      return []; 
    }
  }

  function markProjectIgnored(projectId) {
    const ignored = getIgnoredProjects();
    if (!ignored.includes(projectId)) {
      ignored.push(projectId);
      localStorage.setItem('ep_ignored_projects', JSON.stringify(ignored));
    }
  }

  function isProjectIgnored(projectId) {
    return getIgnoredProjects().includes(projectId);
  }

  // 6. TRACK HOW MANY TIMES A CATEGORY WAS OPENED WITHOUT CLICKING ANY PROJECT
  function getCategoryOpenCount(categoryId) {
    try {
      const counts = JSON.parse(localStorage.getItem('ep_category_opens') || '{}');
      return counts[categoryId] || 0;
    } catch { 
      return 0; 
    }
  }

  function recordCategoryOpen(categoryId) {
    try {
      const counts = JSON.parse(localStorage.getItem('ep_category_opens') || '{}');
      counts[categoryId] = (counts[categoryId] || 0) + 1;
      localStorage.setItem('ep_category_opens', JSON.stringify(counts));
      return counts[categoryId];
    } catch { 
      return 0; 
    }
  }

  // 7. RESET (for testing — call UserTracker.reset() in console)
  function reset() {
    [
      'ep_session_id',
      'ep_viewed_projects',
      'ep_ignored_projects',
      'ep_category_opens'
    ].forEach(k => localStorage.removeItem(k));
    console.log('[UserTracker] Reset complete.');
  }

  // Initialize on load
  const sessionId = getSessionId();
  console.log('[UserTracker] Session:', sessionId);

  return {
    sessionId,
    recordProjectView,
    getProjectViewCount,
    markProjectIgnored,
    isProjectIgnored,
    recordCategoryOpen,
    getCategoryOpenCount,
    reset
  };
})();

window.UserTracker = UserTracker;

const KEY = 'social_support_draft_v1';
export const saveDraft = (data) => localStorage.setItem(KEY, JSON.stringify(data));
export const loadDraft = () => {
    try { 
        return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {};
    }
};
export const clearDraft = () => localStorage.removeItem(KEY);
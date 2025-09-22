export const loadState = () => {
  try {
    const serialized = localStorage.getItem('creative_upaay_state_v1');
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem('creative_upaay_state_v1', serialized);
  } catch {}
};

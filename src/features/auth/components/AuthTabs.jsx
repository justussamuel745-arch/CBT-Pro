import { useRef } from 'react';
import './AuthTabs.css';

/* Segmented tab control.
   tabs: [{ id, label }]   value: active id   onChange(id)
   Panels should use id={`${idPrefix}-panel-${id}`} and
   aria-labelledby={`${idPrefix}-tab-${id}`} (see getTabIds). */
export const getTabIds = (idPrefix, id) => ({
  tab: `${idPrefix}-tab-${id}`,
  panel: `${idPrefix}-panel-${id}`,
});

export function AuthTabs({ tabs, value, onChange, idPrefix = 'auth', label }) {
  const refs = useRef({});

  function handleKeyDown(event, index) {
    const last = tabs.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    const next = tabs[target];
    onChange(next.id);
    refs.current[next.id]?.focus();
  }

  return (
    <div
      className="auth-tabs"
      role="tablist"
      aria-label={label}
      style={{ '--auth-tab-count': tabs.length, '--auth-tab-index': tabs.findIndex((t) => t.id === value) }}
    >
      <span className="auth-tabs-indicator" aria-hidden="true" />
      {tabs.map((tab, index) => {
        const active = tab.id === value;
        const ids = getTabIds(idPrefix, tab.id);
        return (
          <button
            key={tab.id}
            ref={(el) => { refs.current[tab.id] = el; }}
            id={ids.tab}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={ids.panel}
            tabIndex={active ? 0 : -1}
            className={`auth-tab${active ? ' is-active' : ''}`}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

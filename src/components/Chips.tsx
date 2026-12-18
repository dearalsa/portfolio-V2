import { useState } from 'react';
import { CloseIcon } from './Icons';
import './Chips.css';
export function Chips({ items }: { items: readonly string[] }) {
  const [removed, setRemoved] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<string | null>(null);

  const remove = (name: string) => {
    setLeaving(name);
    window.setTimeout(() => {
      setRemoved((r) => [...r, name]);
      setLeaving(null);
    }, 260);
  };

  const visible = items.filter((n) => !removed.includes(n));

  return (
    <ul className="chips" aria-label="Nicknames">
      {visible.map((name, i) => (
        <li key={name} className={`chip ${leaving === name ? 'is-leaving' : ''}`} style={{ '--i': i } as React.CSSProperties}>
          <span className="chip__label">{name}</span>
          <button type="button" className="chip__x" aria-label={`Remove ${name}`} onClick={() => remove(name)}>
            <CloseIcon />
          </button>
        </li>
      ))}
      {visible.length === 0 && (
        <li className="chip chip--restore">
          <button type="button" className="chip__restore" onClick={() => setRemoved([])}>
            where'd my names go :)
          </button>
        </li>
      )}
    </ul>
  );
}

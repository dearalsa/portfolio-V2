import { toolsRow1, toolsRow2, type ToolItem } from '../data/profile';
import { ScrollReveal } from './ScrollReveal';
import { FolderHeaderIcon, ToolIcon } from './ToolIcons';
import './Tools.css';

function MarqueeRow({
  items,
  direction,
  label,
}: {
  items: readonly ToolItem[];
  direction: 'left' | 'right';
  label: string;
}) {
  const extendedItems = [...items, ...items];

  const renderSet = (duplicate: boolean) => (
    <ul className="tools__set" aria-hidden={duplicate || undefined}>
      {extendedItems.map((item, idx) => (
        <li
          key={duplicate ? `${item.id}-dup-${idx}` : `${item.id}-${idx}`}
          className="tools__tile"
          title={item.name}
          aria-label={item.name}
        >
          <ToolIcon id={item.id} className="tools__tile-icon" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="tools__row" aria-label={label}>
      <div className="tools__viewport">
        <div className={`tools__track tools__track--${direction}`}>
          {renderSet(false)}
          {renderSet(true)}
        </div>
      </div>
    </div>
  );
}

export function Tools() {
  return (
    <section id="tools" className="tools" aria-label="Skills and Tools">
      <ScrollReveal variant="zoom">
        <div className="tools__card">
          <header className="tools__header">
            <div className="tools__title-wrap">
              <span className="tools__folder-icon" aria-hidden="true">
                <FolderHeaderIcon />
              </span>
              <h2 className="tools__title">
                SKILLS <span className="tools__title-amp">&amp;</span> TOOLS
              </h2>
            </div>

            <div className="tools__dots" aria-hidden="true">
              <span className="tools__dot" />
              <span className="tools__dot" />
              <span className="tools__dot" />
            </div>
          </header>

          <div className="tools__body">
            <MarqueeRow
              items={toolsRow1}
              direction="right"
              label="Creative and Productivity Tools"
            />
            <MarqueeRow
              items={toolsRow2}
              direction="left"
              label="Development Technologies"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
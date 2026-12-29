import { useState } from 'react';
import { useDesignSystem, type AppView } from '../design-system/motion/MotionContext';
import usageData from './component-usage.json';
import './ComponentIndexBar.css';

interface UsageLocation {
  label: string;
  file: string;
  line: number;
  count: number;
  view: AppView;
  caseId: string | null;
}

interface ComponentUsageEntry {
  name: string;
  group: string;
  studioSection: string;
  totalCount: number;
  locations: UsageLocation[];
}

const GROUPS = ['Primitives', 'Containers', 'Bento Widgets', 'Case Carriers'] as const;

export function ComponentIndexBar({
  onScrollToSection,
}: {
  onScrollToSection: (sectionId: string) => void;
}) {
  const { jumpToUsage } = useDesignSystem();
  const [hovered, setHovered] = useState<string | null>(null);
  const entries = usageData as ComponentUsageEntry[];

  const activeCount = entries.filter((e) => e.totalCount > 0).length;

  return (
    <section className="studio-index-bar" aria-label="Component Quick Index and Usage Inspector">
      <div className="studio-index-head">
        <strong>Component Quick Index · Live Usage Inspector</strong>
        <span className="ds-type-mono">
          {activeCount}/{entries.length} used in app · hover to inspect &amp; jump
        </span>
      </div>

      <div className="studio-index-groups">
        {GROUPS.map((group) => {
          const items = entries.filter((e) => e.group === group);
          return (
            <div key={group} className="studio-index-group-row">
              <span className="studio-index-group-label">{group}</span>
              {items.map((item) => {
                const isUnused = item.totalCount === 0;
                const isOpen = hovered === item.name;
                return (
                  <div
                    key={item.name}
                    className="studio-index-item"
                    onMouseEnter={() => setHovered(item.name)}
                    onMouseLeave={() => setHovered((cur) => (cur === item.name ? null : cur))}
                  >
                    <button
                      type="button"
                      className="studio-index-pill"
                      data-unused={String(isUnused)}
                      onClick={() => onScrollToSection(item.studioSection)}
                      onFocus={() => setHovered(item.name)}
                    >
                      <span>{item.name}</span>
                      <span className="studio-index-count">{item.totalCount}</span>
                    </button>

                    {isOpen && (
                      <div className="studio-usage-popover" role="dialog" aria-label={`${item.name} usage`}>
                        <div className="studio-popover-head">
                          <strong>{item.name}</strong>
                          <span>
                            {isUnused ? 'Unused (0)' : `${item.totalCount} refs`}
                          </span>
                        </div>

                        {item.locations.length === 0 ? (
                          <p className="studio-popover-empty">
                            0 production references found outside Studio. Review whether this
                            component is still needed.
                          </p>
                        ) : (
                          <div className="studio-popover-list">
                            {item.locations.map((loc) => (
                              <button
                                key={`${loc.label}-${loc.file}`}
                                type="button"
                                className="studio-popover-jump"
                                onClick={() => jumpToUsage(loc.view, loc.caseId)}
                              >
                                <span>
                                  <strong>{loc.label}</strong>
                                  <span className="studio-popover-file">
                                    {loc.file}:{loc.line} ({loc.count}x)
                                  </span>
                                </span>
                                <span className="studio-popover-arrow" aria-hidden="true">
                                  ↗
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

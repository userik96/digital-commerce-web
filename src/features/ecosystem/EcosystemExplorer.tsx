'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { ecosystemCopy as copy, ecosystemNodes, getEcosystemNode, type EcosystemNode, type EcosystemNodeId } from '@/content/catalog/ecosystem';
import { AddToProjectButton } from '@/features/builder/AddToProjectButton';
import { edgePaths, nodePositions, toPercent, VIEW } from './layout';
import styles from './EcosystemExplorer.module.css';

/**
 * Ecosystem explorer (spec §8.2): decorative SVG connectors + real HTML buttons with
 * aria-pressed in a labelled group. Desktop: diagram + persistent details panel. Mobile:
 * disclosure list from the same data. Selection persists until changed; hover only previews.
 */
export function EcosystemExplorer() {
  const [selected, setSelected] = useState<EcosystemNodeId>('shopify');
  const node = getEcosystemNode(selected);
  const isLinked = (id: EcosystemNodeId) => id === selected || node.related.includes(id) || getEcosystemNode(id).related.includes(selected);

  return (
    <div className={styles.explorer}>
      <div className={styles.desktop}>
        <div className={styles.diagram}>
          <svg className={styles.svg} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="eco-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--dc-teal)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--dc-teal)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={nodePositions.shopify.x} cy={nodePositions.shopify.y} r={190} fill="url(#eco-core)" />
            {edgePaths.map((e) => {
              const active = e.source === selected || e.target === selected;
              return (
                <g key={e.key} className={active ? styles.edgeActive : styles.edge}>
                  <path d={e.d} className={styles.edgeBase} />
                  {active ? <path key={`${e.key}-${selected}`} d={e.d} pathLength={1} className={styles.edgeDraw} /> : null}
                </g>
              );
            })}
          </svg>
          <div role="group" aria-label={copy.groupLabel} className={styles.nodes}>
            {ecosystemNodes.map((n) => (
              <button
                key={n.id}
                type="button"
                aria-pressed={selected === n.id}
                className={`${styles.node} ${n.id === 'shopify' ? styles.core : ''}`}
                data-linked={isLinked(n.id) || undefined}
                style={toPercent(nodePositions[n.id])}
                onClick={() => setSelected(n.id)}
              >
                <span className={styles.nodeDot} aria-hidden="true" />
                {n.label}
              </button>
            ))}
          </div>
        </div>
        <Details node={node} onSelect={setSelected} />
      </div>

      <ul role="list" className={styles.mobile}>
        {ecosystemNodes.map((n) => (
          <li key={n.id}>
            <details className={styles.disclosure} open={n.id === 'shopify'}>
              <summary className={styles.summary}>
                <span className={styles.nodeDot} aria-hidden="true" />
                <span>{n.label}</span>
                <Icon name="plus" size={18} className={styles.summaryIcon} />
              </summary>
              <NodeBody node={n} />
            </details>
          </li>
        ))}
      </ul>

      <p className={styles.caption}>{copy.caption}</p>
      <p className="visually-hidden" aria-live="polite">{`${copy.detailsHeading}: ${node.label}`}</p>
    </div>
  );
}

function Details({ node, onSelect }: { node: EcosystemNode; onSelect: (id: EcosystemNodeId) => void }) {
  return (
    <section className={styles.panel} aria-labelledby="eco-details-title">
      <p className="t-label eyebrow">{copy.detailsHeading}</p>
      <h3 id="eco-details-title" className="t-h3">{node.label}</h3>
      <NodeBody node={node} onSelect={onSelect} />
    </section>
  );
}

function NodeBody({ node, onSelect }: { node: EcosystemNode; onSelect?: (id: EcosystemNodeId) => void }) {
  return (
    <div className={styles.body}>
      <p className={styles.description}>{node.description}</p>
      <div>
        <p className={`t-label ${styles.subhead}`}>{copy.informationHeading}</p>
        <ul role="list" className={styles.entities}>
          {node.entities.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </div>
      <div>
        <p className={`t-label ${styles.subhead}`}>{copy.relatedHeading}</p>
        <ul role="list" className={styles.related}>
          {node.related.map((id) => {
            const r = getEcosystemNode(id);
            return (
              <li key={id}>
                {onSelect ? (
                  <button type="button" className={styles.relatedBtn} onClick={() => onSelect(id)}>{r.label}</button>
                ) : (
                  <span>{r.label}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.actions}>
        <Link href={node.href} className={styles.explore}>
          {copy.explore}
          <Icon name="arrow-right" size={18} />
        </Link>
        {node.capability ? <AddToProjectButton capability={node.capability} labels={{ add: copy.add, added: copy.added }} /> : null}
      </div>
    </div>
  );
}

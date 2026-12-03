import React from 'react';
import { CheckCircleIcon, ClockIcon, LayersIcon } from './Icons';

/**
 * Displays the three dashboard summary cards for total, completed, and pending tasks.
 */
function StatsSection({ totalCount, completedCount, pendingCount }) {
  const statCards = [
    {
      id: 'stat-total',
      label: 'Total Tasks',
      value: totalCount,
      valueClassName: 'stat-value--total',
      iconWrapClassName: 'stat-icon--total',
      Icon: LayersIcon,
    },
    {
      id: 'stat-completed',
      label: 'Completed Tasks',
      value: completedCount,
      valueClassName: 'stat-value--completed',
      iconWrapClassName: 'stat-icon--completed',
      Icon: CheckCircleIcon,
    },
    {
      id: 'stat-pending',
      label: 'Pending Tasks',
      value: pendingCount,
      valueClassName: 'stat-value--pending',
      iconWrapClassName: 'stat-icon--pending',
      Icon: ClockIcon,
    },
  ];

  return (
    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Dashboard Statistics
      </h2>
      <div className="stats-grid">
        {statCards.map(({ id, label, value, valueClassName, iconWrapClassName, Icon }) => (
          <article key={id} className="stat-card">
            <div className="stat-card-content">
              <span className="stat-label">{label}</span>
              <p id={id} className={`stat-value ${valueClassName}`}>
                {value}
              </p>
            </div>
            <div className={`stat-icon ${iconWrapClassName}`}>
              <Icon className="icon-lg" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;

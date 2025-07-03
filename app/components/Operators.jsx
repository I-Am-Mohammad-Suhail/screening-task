'use client';

import React from 'react';
import { operators, size } from '../data/operators.jsx';

const Operators = ({ setDroppingItem }) => {
  const onDragStart = (e, gateId, isCustomGate) => {
    setDroppingItem(gateId);
    e.dataTransfer.setData('gateId', gateId);
    e.dataTransfer.setData('isCustomGate', isCustomGate);
  };

  return (
    <div className="flex flex-col p-2">
      <h1 className="font-semibold text-lg">Operators</h1>
      <div className="flex gap-2 flex-row p-2">
        {operators.length > 0 ? (
          operators.map((op) => (
            <div
              key={op.id} // Use a unique identifier
              title={op.title}
              draggable
              onDragStart={(e) =>
                onDragStart(e, op.id, op.title === 'Custom Gate')
              }
              className="flex flex-col items-center cursor-pointer"
              aria-label={`Drag ${op.title}`} // Accessibility improvement
            >
              <svg height={size} width={size} xmlns="http://www.w3.org/2000/svg">
                <rect
                  fill={op.fill}
                  height={size}
                  width={size}
                  rx="4"
                  x="0"
                  y="0"
                />
                <text x="10" y="22" fill="black" fontSize="14">
                  {op.icon}
                </text>
              </svg>
            </div>
          ))
        ) : (
          <div>No operators available</div> // Handle empty state
        )}
      </div>
    </div>
  );
};

export default Operators;

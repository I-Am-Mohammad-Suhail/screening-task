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
              key={op.id}
              title={op.title}
              draggable
              onDragStart={(e) =>
                onDragStart(e, op.id, op.isCustom)
              }
              className="flex flex-col items-center cursor-pointer"
              aria-label={`Drag ${op.title}`}
            >
              <svg
                height={op.height * size + (op.height - 1) * 10}
                width={op.width * (size + 10) - 10}
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  fill={op.fill}
                  height={op.height * size + (op.height - 1) * 10}
                  width={op.width * (size + 10) - 10}
                  rx="4"
                  x="0"
                  y="0"
                />
                <text x="10" y="22" fill="black" fontSize="14">
                  {op.icon?.props?.children || '?'}
                </text>
              </svg>
            </div>
          ))
        ) : (
          <div>No operators available</div>
        )}
      </div>
    </div>
  );
};

export default Operators;

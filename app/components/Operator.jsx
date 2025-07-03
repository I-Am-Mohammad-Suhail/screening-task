import React, { useState } from 'react';
import { margin, size } from '../data/operators';
import { Eye } from 'lucide-react';

export default function Operator({
  title,
  itemId,
  fill,
  height,
  width,
  components,
  isCustom,
  symbol,
  style = {},
}) {
  const [isXRayMode, setIsXRayMode] = useState(false);
  const minX = components?.length ? Math.min(...components.map(c => c.x)) : 0;
  const maxX = components?.length ? Math.max(...components.map(c => c.x)) : 0;

  return (
    <div style={{ ...style }} className="group relative">
      {isCustom && isXRayMode && components?.length > 0 ? (
        <svg
          className="z-40 absolute top-0 left-0 scale-95"
          height={height * size + margin.y * (height - 1)}
          width={(maxX - minX + 1) * (size + margin.x) - margin.x}
          overflow="visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {components.map((c, i) => (
            <g
              key={i}
              transform={`translate(${(c.x - minX) * (size + margin.x)}, ${
                c.y * (size + margin.y)
              })`}
            >
              <rect
                fill={c.fill || fill}
                height={size}
                width={size}
                rx="4"
                x="0"
                y="0"
              />
              <text x="10" y="22" fill="black" fontSize="14">
                {c.icon || symbol}
              </text>
            </g>
          ))}
        </svg>
      ) : (
        <svg
          className="z-40 absolute top-0 left-0"
          height={height * size + (height - 1) * margin.y}
          width={width * (size + margin.x) - margin.x} // Adjust width for varying widths
          overflow="visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            fill={fill}
            height={height * size + (height - 1) * margin.y}
            rx="4"
            width={width * (size + margin.x) - margin.x} // Adjust width for varying widths
            x="0"
            y="0"
          />
          <text x="10" y="22" fill="black" fontSize="14">
            {symbol}
          </text>
        </svg>
      )}

      {isCustom && (
        <button
          aria-label="Toggle X-Ray Mode"
          className={`${
            !isXRayMode && 'group-hover:block hidden'
          } absolute top-1 left-1 bg-white cursor-pointer border border-gray-300 z-50 rounded-full shadow`}
          onClick={e => {
            e.stopPropagation();
            setIsXRayMode(!isXRayMode);
          }}
          style={{
            width: 18,
            height: 18,
            minWidth: 0,
            padding: 0,
            zIndex: 100,
          }}
        >
          <Eye size={14} color={isXRayMode ? 'lightblue' : 'black'} />
        </button>
      )}
    </div>
  );
}

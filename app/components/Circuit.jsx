import ReactGridLayout from 'react-grid-layout';
import React, { useEffect } from 'react';
import Operator from './Operator';
import { margin, operators, size } from '../data/operators';

const circuitContainerPadding = { x: 0, y: 0 };
const containerPadding = { x: 10, y: 10 };
const circuitLineMarginL = 40;
const circuitLineMarginR = 50;
const gridDimenY = 3;
const gridDimenX = 10;

export default ({ droppingItem }) => {
    const [layout, setLayout] = React.useState([]);
    const [droppingItemHeight, setDroppingItemHeight] = React.useState(1);
    const [droppingItemWidth, setDroppingItemWidth] = React.useState(1);
    const [draggedItemId, setDraggedItemId] = React.useState(null);
    const [flashReject, setFlashReject] = React.useState(false);

    useEffect(() => {
        if (!droppingItem) return;
        const gate = operators.find(op => op.id === droppingItem);
        setDroppingItemHeight(gate?.height ?? 1);
        setDroppingItemWidth(gate?.width ?? 1);
    }, [droppingItem]);

    const operatorMap = React.useMemo(() => {
        const map = {};
        for (const op of operators) map[op.id] = op;
        return map;
    }, []);

    function isOverlap(layout, x, y, w, h) {
        for (const item of layout) {
            const existingXStart = item.x;
            const existingXEnd = item.x + item.w - 1;
            const existingYStart = item.y;
            const existingYEnd = item.y + item.h - 1;

            const newXStart = x;
            const newXEnd = x + w - 1;
            const newYStart = y;
            const newYEnd = y + h - 1;

            const xOverlap = !(newXEnd < existingXStart || newXStart > existingXEnd);
            const yOverlap = !(newYEnd < existingYStart || newYStart > existingYEnd);

            if (xOverlap && yOverlap) return true;
        }
        return false;
    }

    const handleCircuitChange = (newCircuit) => {
        setLayout(newCircuit.layout);
    };

    const onDrop = (newLayout, layoutItem, event) => {
        event.preventDefault();

        const gateId = event.dataTransfer.getData('gateId');
        const gate = operatorMap[gateId];
        const height = gate?.height || 1;
        const width = gate?.width || 1;

        if (layoutItem.y + height > gridDimenY) return;

        if (isOverlap(layout, layoutItem.x, layoutItem.y, width, height)) {
            setFlashReject(true);
            setTimeout(() => setFlashReject(false), 500);
            return;
        }

        const newItem = {
            i: new Date().getTime().toString(),
            gateId,
            x: layoutItem.x,
            y: layoutItem.y,
            w: width,
            h: height,
            isResizable: false,
        };

        const updatedLayout = newLayout
            .filter(item => item.i !== '__dropping-elem__' && item.y < gridDimenY)
            .map(item => ({
                ...item,
                gateId: layout.find(i => i.i === item.i)?.gateId,
            }));

        updatedLayout.push(newItem);
        handleCircuitChange({ layout: updatedLayout });
    };

    const handleDragStop = (newLayout) => {
        if (!draggedItemId) return;

        for (const item of newLayout) {
            if (isOverlap(newLayout.filter(i => i.i !== item.i), item.x, item.y, item.w, item.h)) {
                setFlashReject(true);
                setTimeout(() => setFlashReject(false), 500);
                return;
            }
        }

        const updatedLayout = newLayout
            .filter(item => item.i !== '__dropping-elem__' && item.y < gridDimenY)
            .map(item => ({
                ...item,
                gateId: layout.find(i => i.i === item.i)?.gateId,
            }));

        setLayout(updatedLayout);
        setDraggedItemId(null);
    };

    return (
        <div
            className={`relative bg-white m-2 shadow-lg rounded-lg border-2 ${
                flashReject ? 'border-red-500' : 'border-gray-200'
            }`}
            style={{
                boxSizing: 'content-box',
                padding: `${circuitContainerPadding.y}px ${circuitContainerPadding.x}px`,
                minWidth: `${2 * containerPadding.x + gridDimenX * (size + margin.x)}px`,
                width: `${2 * containerPadding.x + gridDimenX * (size + margin.x) + size / 2 + margin.x}px`,
                height: `${2 * containerPadding.y + gridDimenY * (size + margin.y) - margin.y}px`,
                overflow: 'hidden',
            }}
        >
            <ReactGridLayout
                allowOverlap={false}
                layout={layout}
                useCSSTransforms={false}
                className="relative z-20"
                cols={gridDimenX}
                compactType={null}
                containerPadding={[containerPadding.x, containerPadding.y]}
                droppingItem={{
                    i: '__dropping-elem__',
                    h: droppingItemHeight,
                    w: droppingItemWidth,
                }}
                isBounded={false}
                isDroppable={true}
                margin={[margin.x, margin.y]}
                onDrag={() => {
                    const placeholderEl = document.querySelector('.react-grid-placeholder');
                    if (placeholderEl) {
                        placeholderEl.style.backgroundColor = 'rgba(235, 53, 53, 0.2)';
                        placeholderEl.style.border = '2px dashed blue';
                    }
                }}
                onDragStart={(layout, oldItem) => {
                    setDraggedItemId(oldItem?.i);
                }}
                onDragStop={(layout) => handleDragStop(layout)}
                onDrop={onDrop}
                preventCollision={true}
                rowHeight={size}
                style={{
                    minHeight: `${2 * containerPadding.y + gridDimenY * (size + margin.y) - margin.y}px`,
                    maxHeight: `${2 * containerPadding.y + gridDimenY * (size + margin.y) - margin.y}px`,
                    overflowY: 'visible',
                    marginLeft: `${circuitLineMarginL}px`,
                    marginRight: `${circuitLineMarginR}px`,
                }}
                width={gridDimenX * (size + margin.x)}
            >
                {layout?.map((item) => {
                    const gate = operatorMap[item.gateId];
                    if (!gate) return null;
                    return (
                        <div
                            className="grid-item relative group"
                            data-grid={item}
                            key={`${item.i}`}
                        >
                            <Operator
                                itemId={item.i}
                                symbol={gate.icon}
                                height={gate.height}
                                width={gate.width}
                                fill={gate.fill}
                                isCustom={gate.isCustom}
                                components={gate.components ?? []}
                            />
                        </div>
                    );
                })}
            </ReactGridLayout>

            {/* ➔ Grid vertical guidelines */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {[...Array(gridDimenX)].map((_, x) => (
                    <div
                        key={x}
                        className="absolute top-0 bottom-0 border-r border-dashed border-gray-300"
                        style={{
                            left: `${containerPadding.x + x * (size + margin.x)}px`,
                            width: `${size + margin.x}px`,
                        }}
                    />
                ))}
            </div>

            {/* ➔ Horizontal lines for qubits */}
            <div className="absolute top-0 left-0 z-10"
                style={{
                    width: `${2 * containerPadding.x + (gridDimenX) * (size + margin.x) + size / 2}px`,
                }}>
                {[...new Array(gridDimenY)].map((_, index) => (
                    <div
                        className={'absolute flex group'}
                        key={index}
                        style={{
                            height: `${size}px`,
                            width: '100%',
                            top: `${circuitContainerPadding.y + containerPadding.y + index * size + size / 2 + index * margin.y}px`,
                            paddingLeft: `${circuitLineMarginL}px`,
                        }}
                    >
                        <div className="absolute top-0 -translate-y-1/2 left-2 font-mono">
                            Q<sub>{index}</sub>
                        </div>
                        <div className="h-[1px] bg-gray-400 grow"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

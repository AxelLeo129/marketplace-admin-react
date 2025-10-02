import React from 'react';
import { useDroppable } from '@dnd-kit/core';

const OrderBoardColumn = ({ id, title, count, children, className }: {
  id: string;
  title: string;
  count: number;
  children: React.ReactNode;
  className?: string;
}) => {
  const { setNodeRef } = useDroppable({ id, data: { status: id } });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-lg p-4 border ${className}`}
      style={{ zIndex: 10, position: 'relative' }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="bg-white rounded-full px-3 py-1 text-sm font-semibold">
          {count}
        </span>
      </div>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};

export default OrderBoardColumn;
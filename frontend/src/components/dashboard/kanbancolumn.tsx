import { Column, Task } from '../../types';
import KanbanCard from '@/components/dashboard/kanbancard';

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent, status: Column['status']) => void;
  onDrop: (e: React.DragEvent, status: Column['status']) => void;
}

const KanbanColumn = ({ column, tasks, onDragStart, onDragOver, onDrop }: KanbanColumnProps) => {
  return (
    <div className="bg-gray-50 rounded-lg shadow-sm kanban-column">
      <div className="p-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-gray-800">{column.title}</h3>
          <span className="bg-gray-200 text-gray-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>
      <div
        className="p-4 space-y-4 dropzone"
        id={column.id}
        onDragOver={(e) => onDragOver(e, column.status)}
        onDrop={(e) => onDrop(e, column.status)}
      >
        {tasks.map((task) => (
          <KanbanCard key={task.id} task={task} onDragStart={onDragStart} />
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;

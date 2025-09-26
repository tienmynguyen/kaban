import { Column, Task } from '@/types';
import KanbanColumn from '@/components/dashboard/kanbancolumn';

interface KanbanBoardProps {
  columns: Column[];
  tasks: Task[];
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent, status: Column['status']) => void;
  onDrop: (e: React.DragEvent, status: Column['status']) => void;
}

const KanbanBoard = ({ columns, tasks, onDragStart, onDragOver, onDrop }: KanbanBoardProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.status);
        return (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={columnTasks}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDrop={onDrop}
          />
        );
      })}
    </div>
  );
};

export default KanbanBoard;

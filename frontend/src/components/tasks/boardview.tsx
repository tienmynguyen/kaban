'use client';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import TaskCard from '@/components/tasks/taskcard';
import { Task } from '@/types/task';

interface BoardViewProps {
  tasks: Task[];
  onDragEnd: (result: DropResult) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, completed: boolean) => void;
  onAddTask: (status: string) => void;
}

const statusColumns = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

const BoardView: React.FC<BoardViewProps> = ({
  tasks,
  onDragEnd,
  onEdit,
  onDelete,
  onToggleComplete,
  onAddTask,
}) => {
  const tasksByStatus = {
    todo: tasks.filter((task) => task.status === 'todo'),
    'in-progress': tasks.filter((task) => task.status === 'in-progress'),
    done: tasks.filter((task) => task.status === 'done'),
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto ">
        {Object.entries(statusColumns).map(([status, title]) => (
          <Droppable droppableId={status} key={status}>
            {(provided) => (
              <div
                className="min-w-[400px] bg-gray-100 p-4 rounded shadow min-h-[500px] flex flex-col"
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <h2 className="text-lg font-semibold mb-2">{title}</h2>

                {tasksByStatus[status as keyof typeof tasksByStatus].map((task, index) => (
                  <Draggable draggableId={task.id} index={index} key={task.id}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="mb-2"
                      >
                        <TaskCard
                          task={task}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onToggleComplete={onToggleComplete}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}

                <button
                  onClick={() => onAddTask(status)} // ✅ Gọi hàm thêm task với status tương ứng
                  className="mt-2 py-2 px-3 w-full text-sm text-gray-600 bg-white border border-dashed border-gray-300 rounded hover:bg-gray-50 transition"
                >
                  + Add Task
                </button>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default BoardView;

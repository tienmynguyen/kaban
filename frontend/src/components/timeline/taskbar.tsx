import { Task } from '@/types/type';
import dayjs from 'dayjs';
import classNames from 'classnames';

interface Props {
  task: Task;
}

export default function TaskBar({ task }: Props) {
  const isMilestone = task.type === 'milestone';
  const isPhase = task.type === 'phase';

  return (
    <div className="flex flex-col gap-1">
      <div className="font-semibold">
        {task.title}
        <span className="ml-2 text-sm text-gray-500">
          {dayjs(task.start).format('MMM D')} - {dayjs(task.end).format('MMM D')}
        </span>
      </div>

      {isMilestone ? (
        <div className="border-l-4 border-purple-400 pl-4 text-purple-600 font-medium">
          Milestone
        </div>
      ) : isPhase ? (
        <div className="border-l-4 border-blue-100 pl-4 text-blue-600 font-medium">Phase</div>
      ) : (
        <div className="relative h-6 bg-blue-400 rounded-md w-[80%] max-w-md">
          <span className="absolute left-2 text-white text-sm">
            {task.assignee ? `Assigned to ${task.assignee}` : ''}
          </span>
        </div>
      )}
    </div>
  );
}

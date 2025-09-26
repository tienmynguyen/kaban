import React from 'react';

interface TimelineEvent {
  title: string;
  date: string;
  description: string;
}

interface ProjectTimelineProps {
  events: TimelineEvent[];
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ events }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Project Timeline</h2>

      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-lg font-semibold text-gray-700">{event.title}</h3>
            <p className="text-gray-600 font-medium">{event.date}</p>
            <p className="text-gray-600">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectTimeline;

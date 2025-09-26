import React from 'react';

interface ProjectDetailsProps {
  projectName: string;
  creator: string;
  creationDate: string;
  description: string;
  startDate: string;
  endDate: string;
  duration: string;
  progress: number;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  projectName,
  creator,
  creationDate,
  description,
  startDate,
  endDate,
  duration,
  progress,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Project Details</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">{projectName}</h2>
        <p className="text-gray-600 mb-1">
          Created by: {creator} • Created on: {creationDate}
        </p>
        <p className="text-gray-600">{description}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <p className="font-medium text-gray-700">Start Date</p>
          <p className="text-gray-600">{startDate}</p>
        </div>
        <div>
          <p className="font-medium text-gray-700">End Date</p>
          <p className="text-gray-600">{endDate}</p>
        </div>
        <div>
          <p className="font-medium text-gray-700">Duration</p>
          <p className="text-gray-600">{duration}</p>
        </div>
      </div>

      <div>
        <p className="font-medium text-gray-700 mb-2">Overall Progress</p>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-right text-gray-600 mt-1">{progress}%</p>
      </div>
    </div>
  );
};

export default ProjectDetails;

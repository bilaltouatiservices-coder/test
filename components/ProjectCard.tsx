
import React from 'react';
import { Project } from '../types';
import { MoreHorizontal, Clock, CheckCircle2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const completedTasks = project.tasks.filter(t => t.status === 'done').length;
  const progress = project.tasks.length > 0 ? (completedTasks / project.tasks.length) * 100 : 0;

  return (
    <div 
      onClick={() => onClick(project)}
      className="glass p-5 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-full uppercase tracking-wider">
          {project.category}
        </span>
        <button className="text-slate-500 hover:text-slate-100">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-blue-400 transition-colors">
        {project.name}
      </h3>
      <p className="text-slate-400 text-sm mb-6 line-clamp-2">
        {project.description}
      </p>

      <div className="space-y-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-500">Progress</span>
          <span className="text-slate-100 font-medium">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-4">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{project.tasks.length} tasks</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={14} />
            <span>{project.milestones.length} milestones</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

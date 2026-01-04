
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { ArrowLeft, Sparkles, Activity, Calendar, ListTodo } from 'lucide-react';
import { getProjectInsights } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ProjectViewProps {
  project: Project;
  onBack: () => void;
}

const ProjectView: React.FC<ProjectViewProps> = ({ project, onBack }) => {
  const [insights, setInsights] = useState<string>('Generating AI insights...');
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const text = await getProjectInsights(project);
        setInsights(text);
      } catch (e) {
        setInsights("Could not generate insights at this time.");
      } finally {
        setIsLoadingInsights(false);
      }
    };
    fetchInsights();
  }, [project]);

  const taskData = [
    { name: 'To Do', value: project.tasks.filter(t => t.status === 'todo').length, color: '#64748b' },
    { name: 'In Progress', value: project.tasks.filter(t => t.status === 'in-progress').length, color: '#3b82f6' },
    { name: 'Done', value: project.tasks.filter(t => t.status === 'done').length, color: '#22c55e' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="px-4 py-1.5 glass rounded-full text-sm font-semibold text-blue-400 flex items-center gap-2">
            <Activity size={16} />
            Health Score: {project.healthScore}%
          </span>
        </div>
      </div>

      <header>
        <h1 className="text-4xl font-extrabold text-slate-100 mb-4">{project.name}</h1>
        <p className="text-lg text-slate-400 max-w-3xl leading-relaxed">{project.description}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* AI Insights Card */}
          <div className="glass rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles size={80} className="text-blue-500" />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={20} className="text-blue-400" />
              <h2 className="text-xl font-bold text-slate-100">AI Project Architect Insights</h2>
            </div>
            <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed">
              {isLoadingInsights ? (
                <div className="flex flex-col gap-2">
                  <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-slate-800 rounded w-2/3 animate-pulse"></div>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{insights}</div>
              )}
            </div>
          </div>

          {/* Task Board */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <ListTodo size={20} className="text-slate-400" />
              <h2 className="text-xl font-bold text-slate-100">Priority Roadmap</h2>
            </div>
            <div className="space-y-3">
              {project.tasks.map((task) => (
                <div key={task.id} className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl hover:bg-slate-800/60 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-10 rounded-full ${
                      task.priority === 'high' ? 'bg-rose-500' : 
                      task.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <div>
                      <h4 className="font-semibold text-slate-100">{task.title}</h4>
                      <p className="text-sm text-slate-500">{task.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-md uppercase font-bold tracking-tight ${
                      task.status === 'done' ? 'bg-emerald-500/10 text-emerald-500' : 
                      task.status === 'in-progress' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-700 text-slate-400'
                    }`}>
                      {task.status}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">{task.estimatedHours}h est.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Progress Chart */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-100 mb-6">Task Distribution</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={taskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {taskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Milestones */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Calendar size={20} className="text-slate-400" />
              <h2 className="text-xl font-bold text-slate-100">Milestones</h2>
            </div>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-800">
              {project.milestones.map((milestone) => (
                <div key={milestone.id} className="relative pl-10">
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                    milestone.completed ? 'bg-blue-500' : 'bg-slate-700'
                  }`}>
                    {milestone.completed && <CheckCircle2 size={12} className="text-white" />}
                  </div>
                  <div>
                    <h4 className={`font-semibold ${milestone.completed ? 'text-slate-400 line-through' : 'text-slate-100'}`}>
                      {milestone.title}
                    </h4>
                    <p className="text-xs text-slate-500">{new Date(milestone.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal icon replacement for simplicity
const CheckCircle2 = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);

export default ProjectView;

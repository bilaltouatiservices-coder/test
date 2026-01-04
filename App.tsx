
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ProjectCard from './components/ProjectCard';
import ProjectView from './components/ProjectView';
import { Project } from './types';
import { generateProjectStructure } from './services/geminiService';
import { Search, Bell, User, Loader2, Sparkles, X } from 'lucide-react';

const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Neo-Genesis Cloud Platform',
    description: 'A revolutionary distributed computing network using edge-based processing and quantum-resistant encryption.',
    category: 'Infrastructure',
    healthScore: 92,
    createdAt: new Date().toISOString(),
    tasks: [
      { id: 't1', title: 'Edge Protocol Design', description: 'Design core low-latency protocols.', status: 'done', priority: 'high', estimatedHours: 40 },
      { id: 't2', title: 'OAuth Implementation', description: 'Setup security layer.', status: 'in-progress', priority: 'medium', estimatedHours: 20 },
      { id: 't3', title: 'Beta UI Scaffold', description: 'Build initial dashboard views.', status: 'todo', priority: 'low', estimatedHours: 15 },
    ],
    milestones: [
      { id: 'm1', title: 'Concept Approval', date: '2024-01-15', completed: true },
      { id: 'm2', title: 'Alpha Release', date: '2024-06-20', completed: false },
    ]
  },
  {
    id: '2',
    name: 'Smart Retail AI',
    description: 'Vision-based shelf tracking and automated restocking for large-scale logistics centers.',
    category: 'E-commerce',
    healthScore: 78,
    createdAt: new Date().toISOString(),
    tasks: [
      { id: 't1', title: 'Object Detection API', description: 'Model training for common SKUs.', status: 'in-progress', priority: 'high', estimatedHours: 60 },
      { id: 't2', title: 'Inventory Sync', description: 'Real-time db sync with Shopify.', status: 'todo', priority: 'medium', estimatedHours: 25 },
    ],
    milestones: [
      { id: 'm1', title: 'Proof of Concept', date: '2024-03-10', completed: true },
    ]
  }
];

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectPrompt, setNewProjectPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreateProject = async () => {
    if (!newProjectPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const newProject = await generateProjectStructure(newProjectPrompt);
      setProjects([newProject, ...projects]);
      setIsModalOpen(false);
      setNewProjectPrompt('');
      setSelectedProject(newProject);
    } catch (error) {
      console.error("Failed to generate project", error);
      alert("Something went wrong generating your project. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-100">Project Overview</h2>
          <p className="text-slate-400">Welcome back, Architect. You have {projects.length} active projects.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="bg-slate-800/50 border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64"
            />
          </div>
          <button className="p-2 glass rounded-xl text-slate-400 hover:text-slate-100 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>
          <button className="flex items-center gap-2 p-1 pr-3 glass rounded-xl text-slate-400 hover:text-slate-100 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs uppercase">
              JD
            </div>
            <span className="text-sm font-medium">Jane Doe</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
        ))}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="border-2 border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-500 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
        >
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
            <Sparkles size={24} />
          </div>
          <span className="font-bold text-lg">Ignite New Project</span>
          <p className="text-sm mt-1">Let Gemini build the roadmap</p>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar 
        activeView={activeView} 
        onViewChange={(v) => { setActiveView(v); setSelectedProject(null); }} 
        onNewProject={() => setIsModalOpen(true)} 
      />
      
      <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
        {selectedProject ? (
          <ProjectView 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        ) : (
          renderDashboard()
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => !isGenerating && setIsModalOpen(false)}></div>
          <div className="glass w-full max-w-lg rounded-3xl p-8 relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-slate-500 hover:text-slate-100"
              disabled={isGenerating}
            >
              <X size={24} />
            </button>
            <div className="mb-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6">
                <Sparkles size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Architect Your Vision</h3>
              <p className="text-slate-400">Describe your project idea in a sentence. Gemini will generate a full roadmap, task list, and milestones.</p>
            </div>
            
            <textarea
              value={newProjectPrompt}
              onChange={(e) => setNewProjectPrompt(e.target.value)}
              placeholder="e.g. A decentralised marketplace for high-performance GPU rentals..."
              className="w-full h-32 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none mb-6"
              disabled={isGenerating}
            />

            <button 
              onClick={handleCreateProject}
              disabled={isGenerating || !newProjectPrompt.trim()}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                isGenerating || !newProjectPrompt.trim() 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40 active:scale-[0.98]'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Architecting...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Project
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

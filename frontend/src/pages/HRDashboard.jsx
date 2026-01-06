import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { Plus, Users, Calendar, UserPlus } from 'lucide-react';

const HRDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedProjectForAssign, setSelectedProjectForAssign] = useState(null);

    // Form State
    const [newProject, setNewProject] = useState({
        name: '', description: '', startDate: '', endDate: '', pmId: ''
    });

    const [assignment, setAssignment] = useState({
        employeeId: '',
        assignedAt: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [pRes, uRes] = await Promise.all([
                api.get('/admin/projects'),
                api.get('/admin/users')
            ]);
            setProjects(pRes.data);
            setUsers(uRes.data);
            console.log('Projects:', pRes.data);
            console.log('Users:', uRes.data);
        } catch (e) { console.error('Error loading data:', e); }
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/projects', newProject);
            setShowModal(false);
            loadData();
        } catch (e) { alert('Failed to create project'); }
    };

    const [selectedPM, setSelectedPM] = useState('');

    const openAssignModal = (projectId) => {
        setSelectedProjectForAssign(projectId);
        setShowAssignModal(true);
        // If opening from specific project, set PM automatically? Ideally yes but PM ID not directly in project list simple object sometimes.
        // Let's Find PM for this project
        const proj = projects.find(p => p.id === projectId);
        if (proj && proj.projectManager) {
            setSelectedPM(proj.projectManager.id);
        }
    };

    const handleAssign = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/projects/assign', {
                projectId: selectedProjectForAssign,
                employeeId: assignment.employeeId,
                assignedAt: assignment.assignedAt
            });
            alert('Appraisal Process Initiated (Employee Assigned)');
            setShowAssignModal(false);
            setSelectedPM('');
        } catch (e) { alert('Failed to assign'); }
    };

    return (
        <Layout title="HR Administration">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-medium text-gray-700">Project Management</h2>
                    <p className="text-sm text-gray-500">Oversee active projects and assignments</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => { setSelectedProjectForAssign(null); setSelectedPM(''); setShowAssignModal(true); }} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow transition">
                        <UserPlus size={18} /> Initiate Appraisal
                    </button>
                    <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow transition">
                        <Plus size={18} /> New Project
                    </button>
                </div>
            </div>

            <div className="mb-4 flex justify-end">
                <button onClick={async () => {
                    try {
                        await api.post('/admin/seed');
                        alert('Data Seeded! Refreshing...');
                        loadData();
                    } catch (e) { alert('Seeding failed'); }
                }} className="text-xs text-gray-500 underline hover:text-indigo-600">
                    Trouble seeing projects? Click here to Seed Data
                </button>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(p => (
                    <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
                                <Calendar size={24} />
                            </div>
                            <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">{p.name}</h3>
                        <p className="text-sm text-gray-500 mb-4 h-10 line-clamp-2">{p.description}</p>

                        <div className="border-t pt-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                <Users size={16} />
                                <span>PM: <strong>{p.projectManager?.name}</strong></span>
                            </div>
                            <div className="text-xs text-gray-400 mb-3">
                                {p.startDate} — {p.endDate || 'Ongoing'}
                            </div>
                            <button
                                onClick={() => openAssignModal(p.id)}
                                className="w-full flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 py-2 rounded text-sm font-medium transition"
                            >
                                <UserPlus size={16} /> Initiate Appraisal
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Project Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-lg p-6">
                        <h3 className="text-xl font-bold mb-4">Create New Project</h3>
                        <form onSubmit={handleCreateProject} className="space-y-4">
                            <input
                                className="w-full border p-2 rounded"
                                placeholder="Project Name"
                                value={newProject.name}
                                onChange={e => setNewProject({ ...newProject, name: e.target.value })}
                                required
                            />
                            <textarea
                                className="w-full border p-2 rounded"
                                placeholder="Description"
                                value={newProject.description}
                                onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="date" className="border p-2 rounded" required
                                    value={newProject.startDate}
                                    onChange={e => setNewProject({ ...newProject, startDate: e.target.value })}
                                />
                                <input type="date" className="border p-2 rounded"
                                    value={newProject.endDate}
                                    onChange={e => setNewProject({ ...newProject, endDate: e.target.value })}
                                />
                            </div>
                            <select className="w-full border p-2 rounded" required
                                value={newProject.pmId}
                                onChange={e => setNewProject({ ...newProject, pmId: e.target.value })}
                            >
                                <option value="">Select Project Manager</option>
                                {users.filter(u => u.role === 'PROJECT_MANAGER').map(u => (
                                    <option key={u.id} value={u.id}>{u.name}</option>
                                ))}
                            </select>

                            <div className="flex justify-end gap-2 mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Create Project</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Initiate Appraisal (Assign) Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold mb-2">Initiate Appraisal</h3>
                        <p className="text-sm text-gray-500 mb-4">Assign an employee to a project to start the feedback process.</p>

                        <form onSubmit={handleAssign} className="space-y-4">
                            {/* If opening globally, Select PM First then Project */}
                            {/* Or if we have a selected project (from card), we just show info */}


                            <div>
                                <label className="block text-sm font-medium mb-1">Select Project Manager</label>
                                <select className="w-full border p-2 rounded" required
                                    value={selectedPM}
                                    onChange={e => {
                                        const pmId = e.target.value;
                                        setSelectedPM(pmId);
                                        if (pmId) {
                                            // Auto-select the first project owned by this PM
                                            const pmProjects = projects.filter(p => p.projectManager?.id == pmId);
                                            if (pmProjects.length > 0) {
                                                setSelectedProjectForAssign(pmProjects[0].id);
                                            } else {
                                                setSelectedProjectForAssign(null);
                                            }
                                        } else {
                                            setSelectedProjectForAssign(null);
                                        }
                                    }}
                                >
                                    <option value="">Choose Manager...</option>
                                    {users.filter(u => u.role === 'PROJECT_MANAGER').map(u => (
                                        <option key={u.id} value={u.id}>{u.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Auto-Selected Project Display (Hidden Input concept, but shown for clarity) */}
                            {selectedPM && (
                                <div className="bg-indigo-50 p-3 rounded text-sm text-indigo-800 border border-indigo-100">
                                    {selectedProjectForAssign ? (
                                        <>
                                            <span className='block text-xs text-indigo-500 uppercase font-bold'>Target Project</span>
                                            {projects.find(p => p.id == selectedProjectForAssign)?.name}
                                        </>
                                    ) : (
                                        <span className="text-red-500">This Manager has no active projects. Cannot assign.</span>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-1">Select Employee</label>
                                <select className="w-full border p-2 rounded" required
                                    value={assignment.employeeId}
                                    onChange={e => setAssignment({ ...assignment, employeeId: e.target.value })}
                                >
                                    <option value="">Choose Employee...</option>
                                    {users.filter(u => u.role === 'EMPLOYEE').map(u => (
                                        <option key={u.id} value={u.id}>{u.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Start Date</label>
                                <input type="date" className="w-full border p-2 rounded" required
                                    value={assignment.assignedAt}
                                    onChange={e => setAssignment({ ...assignment, assignedAt: e.target.value })}
                                />
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                <button type="button" onClick={() => { setShowAssignModal(false); setSelectedProjectForAssign(null); setSelectedPM(''); }} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Initiate</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default HRDashboard;

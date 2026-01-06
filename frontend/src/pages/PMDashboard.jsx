import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { Send, User } from 'lucide-react';

const PMDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [assignments, setAssignments] = useState([]); // Simplified for demo, just list employees
    const [selectedProject, setSelectedProject] = useState(null);
    const [users, setUsers] = useState([]); // All users to pick from (mock assignment)

    // Feedback Form
    const [feedback, setFeedback] = useState({
        employeeId: '',
        strengths: '',
        areasOfImprovement: '',
        collaborationNotes: '',
        deliveryNotes: ''
    });

    useEffect(() => {
        loadProjects();
        loadUsers();
    }, []);

    const loadProjects = async () => {
        try {
            const res = await api.get('/pm/projects');
            setProjects(res.data);
            if (res.data && res.data.length > 0) {
                setSelectedProject(res.data[0].id);
            }
        } catch (e) { }
    };

    const loadUsers = async () => {
        // In real app, fetch assignments for project. 
        // For demo, fetch all employees and filter in UI or simpler api
        try {
            // Ideally we need an endpoint /pm/project/{id}/employees
            // Re-using admin users endpoint if allowed or just assume filtering
            // Let's rely on a hypothetical endpoint or just open selection for demo
            const res = await api.get('/pm/employees');
            setUsers(res.data);
        } catch (e) { }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/pm/feedback', {
                ...feedback,
                projectId: selectedProject
            });
            alert('Feedback Submitted!');
            setFeedback({ employeeId: '', strengths: '', areasOfImprovement: '', collaborationNotes: '', deliveryNotes: '' });
        } catch (e) { alert('Error submitting feedback'); }
    };

    return (
        <Layout title="Project Manager Dashboard">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-bold text-gray-700">My Projects</h3>
                    {projects.map(p => (
                        <div key={p.id}
                            onClick={() => setSelectedProject(p.id)}
                            className={`p-4 rounded-lg cursor-pointer transition border ${selectedProject === p.id ? 'bg-indigo-50 border-indigo-500' : 'bg-white hover:bg-gray-50'}`}
                        >
                            <p className="font-semibold">{p.name}</p>
                            <p className="text-xs text-gray-500">{p.startDate} - {p.endDate}</p>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    {selectedProject ? (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <h3 className="text-xl font-bold mb-4 border-b pb-2">New Appraisal Feedback</h3>

                            <div>
                                <label className="block text-sm font-medium mb-1">Select Team Member</label>
                                <select className="w-full border p-2 rounded" required
                                    value={feedback.employeeId}
                                    onChange={e => setFeedback({ ...feedback, employeeId: e.target.value })}
                                >
                                    <option value="">Choose Employee...</option>
                                    {users.map(u => (
                                        <option key={u.id} value={u.id}>{u.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-green-700">Key Strengths</label>
                                    <textarea className="w-full border border-green-200 bg-green-50 p-3 rounded" rows="3" required
                                        value={feedback.strengths}
                                        onChange={e => setFeedback({ ...feedback, strengths: e.target.value })}
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1 text-amber-700">Areas for Improvement</label>
                                    <textarea className="w-full border border-amber-200 bg-amber-50 p-3 rounded" rows="3" required
                                        value={feedback.areasOfImprovement}
                                        onChange={e => setFeedback({ ...feedback, areasOfImprovement: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Collaboration Notes</label>
                                    <input className="w-full border p-2 rounded"
                                        value={feedback.collaborationNotes}
                                        onChange={e => setFeedback({ ...feedback, collaborationNotes: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Delivery Quality</label>
                                    <input className="w-full border p-2 rounded"
                                        value={feedback.deliveryNotes}
                                        onChange={e => setFeedback({ ...feedback, deliveryNotes: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition">
                                <Send size={18} /> Submit Feedback
                            </button>
                        </form>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <div className="bg-gray-50 p-6 rounded-full mb-4">
                                <Send size={48} className="text-gray-300" />
                            </div>
                            <p className="text-lg font-medium text-gray-500">Select a project to start</p>
                            <p className="text-sm">Click on a project from the left sidebar to provide feedback.</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default PMDashboard;

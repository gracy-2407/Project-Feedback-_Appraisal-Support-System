import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { MessageSquare, ThumbsUp, TrendingUp, CheckCircle } from 'lucide-react';

const EmployeeDashboard = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [reflectionText, setReflectionText] = useState('');
    const [learningOutcomes, setLearningOutcomes] = useState('');
    const [activeFeedback, setActiveFeedback] = useState(null);

    useEffect(() => {
        loadFeedback();
    }, []);

    const loadFeedback = async () => {
        try {
            const res = await api.get('/employee/feedback');
            setFeedbacks(res.data);
        } catch (e) { }
    };

    const handleReflection = async (e) => {
        e.preventDefault();
        if (!activeFeedback) return;
        try {
            await api.post('/employee/reflection', {
                feedbackId: activeFeedback.id,
                reflectionText,
                learningOutcomes
            });
            alert('Reflection Added!');
            setActiveFeedback(null);
            setReflectionText('');
            // Reload to show done state if we had that logic
        } catch (e) { alert('Error'); }
    };

    return (
        <Layout title="My Growth & Feedback">
            <div className="space-y-6">
                {feedbacks.length === 0 && <p className="text-gray-500">No feedback entries yet.</p>}

                {feedbacks.map(f => (
                    <div key={f.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-gray-800 text-lg">{f.project?.name}</h3>
                                <p className="text-xs text-gray-500">Reviewed by {f.reviewer?.name} on {new Date(f.createdAt).toLocaleDateString()}</p>
                            </div>
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
                                {f.period?.name || 'Period Review'}
                            </span>
                        </div>

                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                    <div className="flex items-center gap-2 mb-2 text-green-800 font-semibold">
                                        <ThumbsUp size={18} /> Strengths
                                    </div>
                                    <p className="text-gray-700 text-sm">{f.strengths}</p>
                                </div>

                                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                                    <div className="flex items-center gap-2 mb-2 text-amber-800 font-semibold">
                                        <TrendingUp size={18} /> Areas for Improvement
                                    </div>
                                    <p className="text-gray-700 text-sm">{f.areasOfImprovement}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <p className="text-xs uppercase text-gray-400 font-semibold">Collaboration</p>
                                        <p className="text-sm text-gray-600">{f.collaborationNotes}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase text-gray-400 font-semibold">Delivery</p>
                                        <p className="text-sm text-gray-600">{f.deliveryNotes}</p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t">
                                    <button
                                        onClick={() => setActiveFeedback(activeFeedback === f ? null : f)}
                                        className="w-full border-2 border-dashed border-indigo-200 text-indigo-500 hover:bg-indigo-50 py-2 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
                                    >
                                        <MessageSquare size={16} /> Add Reflection & Acknowledge
                                    </button>
                                </div>
                            </div>
                        </div>

                        {activeFeedback === f && (
                            <div className="bg-indigo-50 p-6 border-t border-indigo-100 animate-in fade-in slide-in-from-top-4">
                                <h4 className="font-bold text-gray-800 mb-3">Your Reflection</h4>
                                <form onSubmit={handleReflection} className="space-y-3">
                                    <textarea
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
                                        placeholder="What are your thoughts on this feedback?"
                                        rows="3"
                                        value={reflectionText}
                                        onChange={e => setReflectionText(e.target.value)}
                                        required
                                    ></textarea>
                                    <input
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
                                        placeholder="Key learning outcomes / Next steps"
                                        value={learningOutcomes}
                                        onChange={e => setLearningOutcomes(e.target.value)}
                                    />
                                    <div className="flex justify-end">
                                        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                                            Submit Reflection
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Layout>
    );
};

export default EmployeeDashboard;

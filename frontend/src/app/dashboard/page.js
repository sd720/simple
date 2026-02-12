'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import TaskForm from '../../components/TaskForm';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { Pencil, Trash2 } from 'lucide-react';

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
            toast.error('Failed to load tasks');
        }
    };

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    const handleCreateOrUpdateTask = async (taskData) => {
        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask._id}`, taskData);
                toast.success('Task updated');
                setEditingTask(null);
            } else {
                await api.post('/tasks', taskData);
                toast.success('Task created');
            }
            fetchTasks();
        } catch (error) {
            console.error('Failed to save task', error);
            toast.error('Failed to save task');
        }
    };

    const handleDeleteTask = async (id) => {
        if (confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${id}`);
                toast.success('Task deleted');
                fetchTasks();
            } catch (error) {
                console.error('Failed to delete task', error);
                toast.error('Failed to delete task');
            }
        }
    };

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Loading...</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1">
                            <h2 className="text-xl font-bold mb-4 text-gray-900">
                                {editingTask ? 'Edit Task' : 'Create New Task'}
                            </h2>
                            <TaskForm
                                onSubmit={handleCreateOrUpdateTask}
                                initialData={editingTask || {}}
                                key={editingTask ? editingTask._id : 'new'}
                            />
                            {editingTask && (
                                <button
                                    onClick={() => setEditingTask(null)}
                                    className="mt-2 w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>

                        <div className="md:col-span-2">
                            <h2 className="text-xl font-bold mb-4 text-gray-900">My Tasks</h2>
                            {tasks.length === 0 ? (
                                <p className="text-gray-500">No tasks found. Create one!</p>
                            ) : (
                                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                                    <ul className="divide-y divide-gray-200">
                                        {tasks.map((task) => (
                                            <li key={task._id}>
                                                <div className="px-4 py-4 flex items-center justify-between sm:px-6">
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-lg leading-6 font-medium text-indigo-600 truncate">
                                                            {task.title}
                                                        </h3>
                                                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                                            {task.description}
                                                        </p>
                                                        <div className="mt-2 flex items-center text-sm text-gray-500">
                                                            <span
                                                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task.status === 'completed'
                                                                        ? 'bg-green-100 text-green-800'
                                                                        : task.status === 'in-progress'
                                                                            ? 'bg-yellow-100 text-yellow-800'
                                                                            : 'bg-gray-100 text-gray-800'
                                                                    }`}
                                                            >
                                                                {task.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-shrink-0 ml-4 space-x-2">
                                                        <button
                                                            onClick={() => setEditingTask(task)}
                                                            className="text-indigo-600 hover:text-indigo-900"
                                                        >
                                                            <Pencil className="h-5 w-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteTask(task._id)}
                                                            className="text-red-600 hover:text-red-900"
                                                        >
                                                            <Trash2 className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

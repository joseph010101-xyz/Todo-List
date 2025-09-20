import React, { useState, useEffect } from 'react';
import { Trash2, Edit, Check, X, Plus, CheckCircle2 } from 'lucide-react';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState('');
    const [filter, setFilter] = useState('all');

    // Cargar tareas del localStorage al iniciar
    useEffect(() => {
        const savedTasks = localStorage.getItem('todo-tasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Guardar tareas en localStorage cada vez que cambie la lista
    useEffect(() => {
        localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (newTask.trim() !== '') {
            const task = {
                id: Date.now(),
                text: newTask.trim(),
                completed: false,
                createdAt: new Date().toLocaleString()
            };
            setTasks([task, ...tasks]);
            setNewTask('');
        }
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const startEditing = (id, text) => {
        setEditingId(id);
        setEditingText(text);
    };

    const saveEdit = () => {
        if (editingText.trim() !== '') {
            setTasks(tasks.map(task =>
                task.id === editingId ? { ...task, text: editingText.trim() } : task
            ));
        }
        setEditingId(null);
        setEditingText('');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditingText('');
    };

    const clearCompleted = () => {
        setTasks(tasks.filter(task => !task.completed));
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = tasks.filter(task => !task.completed).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 py-8 px-4 relative overflow-hidden">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>

            <div className="max-w-2xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-8 animate-fadeInDown">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full mb-4 shadow-lg animate-bounce">
                        <CheckCircle2 className="text-white" size={32} />
                    </div>
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                        Mi Lista de Tareas
                    </h1>
                    <p className="text-gray-600 text-lg">Organiza tu día de manera eficiente</p>
                </div>

                {/* Formulario para agregar tarea */}
                <div className="mb-8 animate-fadeInUp">
                    <div className="flex gap-3 p-1 bg-white rounded-2xl shadow-lg backdrop-blur-sm">
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="¿Qué necesitas hacer hoy?"
                            className="flex-1 px-6 py-4 border-none rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all text-lg placeholder-gray-400"
                            onKeyPress={(e) => e.key === 'Enter' && addTask(e)}
                        />
                        <button
                            onClick={addTask}
                            className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg transform hover:scale-105 active:scale-95"
                        >
                            <Plus size={24} />
                            Agregar
                        </button>
                    </div>
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-3 gap-4 mb-8 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                        <div className="text-3xl font-bold text-purple-600 mb-1">{tasks.length}</div>
                        <div className="text-sm text-gray-600 font-medium">Total</div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                        <div className="text-3xl font-bold text-green-600 mb-1">{completedCount}</div>
                        <div className="text-sm text-gray-600 font-medium">Completadas</div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                        <div className="text-3xl font-bold text-orange-600 mb-1">{pendingCount}</div>
                        <div className="text-sm text-gray-600 font-medium">Pendientes</div>
                    </div>
                </div>

                {/* Filtros */}
                <div className="flex flex-wrap gap-3 mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                            filter === 'all'
                                ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg'
                                : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white shadow-md hover:shadow-lg'
                        }`}
                    >
                        Todas
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                            filter === 'pending'
                                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                                : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white shadow-md hover:shadow-lg'
                        }`}
                    >
                        Pendientes
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                            filter === 'completed'
                                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                                : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white shadow-md hover:shadow-lg'
                        }`}
                    >
                        Completadas
                    </button>
                    {completedCount > 0 && (
                        <button
                            onClick={clearCompleted}
                            className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-xl transition-all duration-300 ml-auto font-medium shadow-lg transform hover:scale-105 active:scale-95"
                        >
                            Limpiar Completadas
                        </button>
                    )}
                </div>

                {/* Lista de tareas */}
                <div className="space-y-3">
                    {filteredTasks.length === 0 ? (
                        <div className="text-center py-16 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                            <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <CheckCircle2 className="text-white" size={48} />
                            </div>
                            <div className="text-gray-400 text-xl mb-2 font-medium">
                                {filter === 'all' ? 'No hay tareas' :
                                    filter === 'pending' ? 'No hay tareas pendientes' :
                                        'No hay tareas completadas'}
                            </div>
                            <div className="text-gray-500 text-base">
                                {filter === 'all' && '¡Agrega tu primera tarea para comenzar!'}
                            </div>
                        </div>
                    ) : (
                        filteredTasks.map((task, index) => (
                            <div
                                key={task.id}
                                className={`bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-l-4 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl animate-slideInLeft ${
                                    task.completed
                                        ? 'border-green-400 opacity-80'
                                        : 'border-purple-400'
                                }`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => toggleTask(task.id)}
                                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                                            task.completed
                                                ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-green-500 text-white shadow-lg'
                                                : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'
                                        }`}
                                    >
                                        {task.completed && <Check size={16} />}
                                    </button>

                                    <div className="flex-1">
                                        {editingId === task.id ? (
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={editingText}
                                                    onChange={(e) => setEditingText(e.target.value)}
                                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                                    autoFocus
                                                    onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                                                />
                                                <button
                                                    onClick={saveEdit}
                                                    className="text-green-600 hover:text-green-700 p-2 rounded-xl hover:bg-green-50 transition-all duration-200 transform hover:scale-110"
                                                >
                                                    <Check size={20} />
                                                </button>
                                                <button
                                                    onClick={cancelEdit}
                                                    className="text-red-600 hover:text-red-700 p-2 rounded-xl hover:bg-red-50 transition-all duration-200 transform hover:scale-110"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div>
                                                <div className={`${
                                                    task.completed
                                                        ? 'line-through text-gray-500'
                                                        : 'text-gray-800'
                                                } font-medium text-lg transition-all duration-300`}>
                                                    {task.text}
                                                </div>
                                                <div className="text-xs text-gray-500 mt-2 flex items-center">
                                                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                                                    {task.createdAt}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {editingId !== task.id && (
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => startEditing(task.id, task.text)}
                                                className="p-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => deleteTask(task.id)}
                                                className="p-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-gray-500 text-sm animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                    <p className="flex items-center justify-center gap-2">
                        Desarrollado con
                        <span className="text-purple-600 font-semibold">React</span>,
                        <span className="text-yellow-600 font-semibold">JavaScript</span> y
                        <span className="text-blue-600 font-semibold">TailwindCSS</span>
                        <span className="text-red-500">❤️</span>
                    </p>
                </div>
            </div>

            <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out;
        }
      `}</style>
        </div>
    );
}

export default App;


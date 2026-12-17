import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, Calendar, Target, Award, Star, MoreHorizontal, X, MessageSquare } from 'lucide-react';

type TaskType = 'deberes' | 'examen' | 'importante' | 'otro';

interface Task {
  id: string;
  title: string;
  type: TaskType;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

const TASK_TYPES: Record<TaskType, { label: string; color: string; icon: React.ReactNode }> = {
  deberes: { label: 'Deberes', color: '#12B886', icon: <Target size={14} /> },
  examen: { label: 'Examen', color: '#FF7A59', icon: <Award size={14} /> },
  importante: { label: 'Importante', color: '#FFB020', icon: <Star size={14} /> },
  otro: { label: 'Otro', color: '#7C8BFF', icon: <MessageSquare size={14} /> },
};

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function CalendarioView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', type: 'deberes' as TaskType, date: '' });
  const [tasks, setTasks] = useState<Record<string, Task[]>>({});

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const monthName = MONTHS[currentMonth];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Domingo
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Lunes = 0

  const prevMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const getTasksForDate = (dateStr: string) => tasks[dateStr] || [];

  const toggleTask = (dateStr: string, taskId: string) => {
    setTasks(prev => ({
      ...prev,
      [dateStr]: prev[dateStr]?.map(t => 
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ) || []
    }));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim() || !newTask.date) return;
    const newTaskObj: Task = {
      id: `t_${Date.now()}`,
      title: newTask.title.trim(),
      type: newTask.type,
      date: newTask.date,
      completed: false,
    };
    setTasks(prev => ({
      ...prev,
      [newTask.date]: [...(prev[newTask.date] || []), newTaskObj],
    }));
    setNewTask({ title: '', type: 'deberes', date: '' });
    setShowTaskForm(false);
  };

  const getTasksForSelectedDate = () => {
    if (!selectedDate) return [];
    return tasks[selectedDate] || [];
  };

  return (
    <div className="calendario-view">
      {/* Header del calendario */}
      <div className="calendario-header">
        <div className="calendario-nav">
          <button className="nav-btn" onClick={prevMonth} aria-label="Mes anterior">
            <ChevronLeft size={24} />
          </button>
          <div className="calendario-title">
            <h2>{monthName} {currentYear}</h2>
          </div>
          <button className="nav-btn" onClick={nextMonth} aria-label="Mes siguiente">
            <ChevronRight size={24} />
          </button>
        </div>
        
        <button className="btn-add-task" onClick={() => setShowTaskForm(true)}>
          <Plus size={20} />
          <span>Nueva tarea</span>
        </button>
      </div>

      {/* Grid del calendario */}
      <div className="calendario-grid" role="grid" aria-label={`Calendario de ${monthName} ${currentYear}`}>
        {/* Días de la semana */}
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
          <div key={day} className="calendario-weekday">{day}</div>
        ))}
        
        {/* Días vacíos al inicio */}
        {Array.from({ length: startOffset }, (_, i) => (
          <div key={`empty-${i}`} className="calendario-day empty" />
        ))}
        
        {/* Días del mes */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isToday = day === new Date().getDate() && 
                          currentMonth === new Date().getMonth() && 
                          currentYear === new Date().getFullYear();
          const dayTasks = tasks[dateStr] || [];
          const hasTasks = dayTasks.length > 0;
          const completedCount = dayTasks.filter(t => t.completed).length;
          
          return (
            <button
              key={day}
              className={`calendario-day ${isToday ? 'today' : ''} ${selectedDate === dateStr ? 'selected' : ''} ${hasTasks ? 'has-tasks' : ''}`}
              onClick={() => setSelectedDate(selectedDate === dateStr ? null : dateStr)}
              aria-label={`${day} de ${monthName}`}
              aria-selected={selectedDate === dateStr}
            >
              <span className="day-number">{day}</span>
              {isToday && <span className="today-badge">Hoy</span>}
              {hasTasks && (
                <div className="day-tasks-indicator">
                  <span className="task-count">{dayTasks.length}</span>
                  {completedCount > 0 && (
                    <span className="completed-count">{completedCount}/{dayTasks.length}</span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Tareas del día seleccionado */}
      {selectedDate && (
        <div className="day-tasks-panel">
          <div className="panel-header">
            <h3>
              <Calendar size={18} />
              Tareas del {new Date(selectedDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
            </h3>
            <button className="close-panel" onClick={() => setSelectedDate(null)}>
              <X size={20} />
            </button>
          </div>
          
          <div className="tasks-list">
            {getTasksForSelectedDate().length === 0 ? (
              <div className="empty-tasks">
                <p>Nada pendiente. ¡Disfruta!</p>
              </div>
            ) : (
              getTasksForSelectedDate().map(task => {
                const typeInfo = TASK_TYPES[task.type];
                return (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <label className="task-checkbox">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(selectedDate, task.id)}
                      />
                      <span className="checkmark"></span>
                    </label>
                    <div className="task-content">
                      <div className="task-header">
                        <span className="task-title">{task.title}</span>
                        <span className="task-type" style={{ backgroundColor: typeInfo.color, color: '#fff' }}>
                          {typeInfo.icon}
                          {typeInfo.label}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <button className="btn-add-task-bottom" onClick={() => {
            setNewTask({ title: '', type: 'deberes', date: selectedDate });
            setShowTaskForm(true);
          }}>
            <Plus size={18} />
            Añadir tarea
          </button>
        </div>
      )}

      {/* Formulario nueva tarea */}
      {showTaskForm && (
        <div className="modal-backdrop" onClick={() => setShowTaskForm(false)}>
          <div className="modal task-form" onClick={e => e.stopPropagation()}>
            <header className="modal-header">
              <h2>Nueva tarea</h2>
              <button className="close-btn" onClick={() => setShowTaskForm(false)}>
                <X size={24} />
              </button>
            </header>
            
            <form onSubmit={addTask} className="task-form">
              <div className="form-group">
                <label htmlFor="task-title">Título</label>
                <input
                  id="task-title"
                  type="text"
                  value={newTask.title}
                  onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="Ej: Entregar trabajo de historia"
                  required
                  autoFocus
                />
              </div>
              
              <div className="form-group">
                <label>Tipo</label>
                <div className="task-types">
                  {Object.entries(TASK_TYPES).map(([key, info]) => (
                    <label key={key} className={`task-type-option ${newTask.type === key ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="task-type"
                        value={key}
                        checked={newTask.type === key}
                        onChange={e => setNewTask({ ...newTask, type: e.target.value as TaskType })}
                      />
                      <span className="type-label">
                        <span className="type-icon" style={{ color: info.color }}>{info.icon}</span>
                        {info.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="task-date">Fecha</label>
                <input
                  id="task-date"
                  type="date"
                  value={newTask.date}
                  onChange={e => setNewTask({ ...newTask, date: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowTaskForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
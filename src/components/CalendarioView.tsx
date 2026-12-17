import { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, Calendar, Target, Award, Star, MoreHorizontal, X, MessageSquare, Grid, LayoutDashboard } from 'lucide-react';

type TaskType = 'deberes' | 'examen' | 'importante' | 'otro';

interface Task {
  id: string;
  title: string;
  type: TaskType;
  date: string; // YYYY-MM-DD
  completed: boolean;
  customColor?: string;
  customName?: string;
}

const TASK_TYPES: Record<TaskType, { label: string; color: string; icon: React.ReactNode }> = {
  deberes: { label: 'Deberes', color: '#12B886', icon: <Target size={14} /> },
  examen: { label: 'Examen', color: '#FF7A59', icon: <Award size={14} /> },
  importante: { label: 'Importante', color: '#FFB020', icon: <Star size={14} /> },
  otro: { label: 'Otro', color: '#7C8BFF', icon: <MessageSquare size={14} /> },
};

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const DAY_NAMES_FULL = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function CalendarioView() {
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + 1); // Monday
    return d;
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showMonthlyView, setShowMonthlyView] = useState(false);
  const [newTask, setNewTask] = useState({ 
    title: '', 
    type: 'deberes' as TaskType, 
    date: '',
    customColor: '',
    customName: ''
  });
  const [tasks, setTasks] = useState<Record<string, Task[]>>({});

  // Load tasks from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('brujula_tasks');
      if (stored) setTasks(JSON.parse(stored));
    } catch (e) {
      console.warn('Failed to load tasks', e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('brujula_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const weekStart = new Date(currentWeekStart);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const formatDateKey = (d: Date) => d.toISOString().split('T')[0];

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
    
    const taskColor = newTask.customColor || TASK_TYPES[newTask.type].color;
    const taskName = newTask.customName || TASK_TYPES[newTask.type].label;

    const newTaskObj: Task = {
      id: `t_${Date.now()}`,
      title: newTask.title.trim(),
      type: newTask.type,
      date: newTask.date,
      completed: false,
      customColor: taskColor,
      customName: taskName,
    };
    setTasks(prev => ({
      ...prev,
      [newTask.date]: [...(prev[newTask.date] || []), newTaskObj],
    }));
    setNewTask({ title: '', type: 'deberes', date: '', customColor: '', customName: '' });
    setShowTaskForm(false);
  };

  const getTasksForSelectedDate = () => {
    if (!selectedDate) return [];
    return tasks[selectedDate] || [];
  };

  const prevWeek = () => setCurrentWeekStart(d => {
    const nd = new Date(d);
    nd.setDate(d.getDate() - 7);
    return nd;
  });

  const nextWeek = () => setCurrentWeekStart(d => {
    const nd = new Date(d);
    nd.setDate(d.getDate() + 7);
    return nd;
  });

  const goToToday = () => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + 1);
    setCurrentWeekStart(d);
  };

  const isCurrentWeek = () => {
    const today = new Date();
    today.setDate(today.getDate() - today.getDay() + 1);
    return today.getTime() === currentWeekStart.getTime();
  };

  const getMonthName = (date: Date) => MONTHS[date.getMonth()];

  return (
    <div className="calendario-view">
      {/* Header - Week navigation */}
      <div className="calendario-header">
        <div className="calendario-nav">
          <button className="nav-btn" onClick={prevWeek} aria-label="Semana anterior">
            <ChevronLeft size={24} />
          </button>
          
          <div className="calendario-title">
            <h2>{getMonthName(weekStart)} {weekStart.getFullYear()}</h2>
            <span className="week-range">
              {weekStart.getDate()} - {weekEnd.getDate()} {MONTHS[weekEnd.getMonth()]}
            </span>
          </div>
          
          <button className="nav-btn" onClick={nextWeek} aria-label="Semana siguiente">
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="header-actions">
          {!isCurrentWeek() && (
            <button className="btn-today" onClick={goToToday}>
              Esta semana
            </button>
          )}
          <button className="btn-monthly" onClick={() => setShowMonthlyView(true)}>
            <Grid size={20} />
          </button>
          <button className="btn-add-task" onClick={() => {
            setNewTask({ title: '', type: 'deberes', date: formatDateKey(new Date()), customColor: '', customName: '' });
            setShowTaskForm(true);
          }}>
            <Plus size={20} />
            <span>Tarea</span>
          </button>
        </div>
      </div>

      {/* Weekly Grid */}
      <div className="weekly-grid" role="grid" aria-label={`Semana del ${weekStart.getDate()} de ${MONTHS[weekStart.getMonth()]}`}>
        {weekDays.map((day, dayIndex) => {
          const dateStr = formatDateKey(day);
          const isToday = dateStr === formatDateKey(new Date());
          const dayTasks = tasks[dateStr] || [];
          const hasTasks = dayTasks.length > 0;
          const completedCount = dayTasks.filter(t => t.completed).length;

          return (
            <div key={dateStr} className={`week-day ${isToday ? 'today' : ''} ${selectedDate === dateStr ? 'selected' : ''}`}>
              <button
                className="day-header"
                onClick={() => setSelectedDate(selectedDate === dateStr ? null : dateStr)}
                aria-label={DAY_NAMES_FULL[dayIndex]}
                aria-selected={selectedDate === dateStr}
              >
                <span className="day-name">{DAY_NAMES[dayIndex]}</span>
                <span className="day-number">{day.getDate()}</span>
                {isToday && <span className="today-dot" />}
              </button>
              
              <div className="day-tasks">
                {dayTasks.map(task => {
                  const taskColor = task.customColor || TASK_TYPES[task.type].color;
                  const taskTypeLabel = task.customName || TASK_TYPES[task.type].label;
                  return (
                    <div 
                      key={task.id} 
                      className={`task-item ${task.completed ? 'completed' : ''}`}
                      style={{ '--task-color': taskColor } as React.CSSProperties}
                      onClick={() => toggleTask(dateStr, task.id)}
                    >
                      <div className="task-content">
                        <span className="task-title">{task.title}</span>
                        <span className="task-type-badge">{taskTypeLabel}</span>
                      </div>
                      <div className="task-status">
                        {task.completed ? (
                          <CheckCircle2 size={18} className="completed-icon" />
                        ) : (
                          <div className="pending-dot" style={{ backgroundColor: taskColor }} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {hasTasks && (
                <div className="day-summary">
                  <span className="task-count">{dayTasks.length} tarea{dayTasks.length !== 1 ? 's' : ''}</span>
                  {completedCount > 0 && (
                    <span className="completed-count">{completedCount} hecha{completedCount !== 1 ? 's' : ''}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Monthly View Modal */}
      {showMonthlyView && (
        <div className="modal-backdrop" onClick={() => setShowMonthlyView(false)}>
          <div className="modal monthly-view" onClick={e => e.stopPropagation()}>
            <header className="modal-header">
              <h2>
                <LayoutDashboard size={20} />
                Vista mensual
              </h2>
              <button className="close-btn" onClick={() => setShowMonthlyView(false)}>
                <X size={24} />
              </button>
            </header>
            <MonthlyCalendarView 
              tasks={tasks} 
              currentMonth={currentWeekStart.getMonth()}
              currentYear={currentWeekStart.getFullYear()}
              onClose={() => setShowMonthlyView(false)}
            />
          </div>
        </div>
      )}

      {/* Task Form Modal */}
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
                <label>Tipo predefinido</label>
                <div className="task-types">
                  {Object.entries(TASK_TYPES).map(([key, info]) => (
                    <label key={key} className={`task-type-option ${newTask.type === key ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="task-type"
                        value={key}
                        checked={newTask.type === key}
                        onChange={e => setNewTask({ ...newTask, type: e.target.value as TaskType, customColor: '', customName: '' })}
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
                <label>Color personalizado (opcional)</label>
                <div className="color-picker">
                  <input
                    type="color"
                    value={newTask.customColor || TASK_TYPES[newTask.type].color}
                    onChange={e => setNewTask({ ...newTask, customColor: e.target.value })}
                  />
                  <span>Elige color</span>
                </div>
              </div>

              <div className="form-group">
                <label>Nombre tipo personalizado (opcional)</label>
                <input
                  type="text"
                  value={newTask.customName}
                  onChange={e => setNewTask({ ...newTask, customName: e.target.value })}
                  placeholder="Ej: Proyecto, Práctica, Repaso..."
                />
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

// Monthly Calendar Component
function MonthlyCalendarView({ tasks, currentMonth, currentYear, onClose }: {
  tasks: Record<string, Task[]>;
  currentMonth: number;
  currentYear: number;
  onClose: () => void;
}) {
  const [viewMonth, setViewMonth] = useState(currentMonth);
  const [viewYear, setViewYear] = useState(currentYear);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const prevMonth = () => setViewMonth(m => m === 0 ? (setViewYear(y => y - 1), 11) : m - 1);
  const nextMonth = () => setViewMonth(m => m === 11 ? (setViewYear(y => y + 1), 0) : m + 1);

  const getTasksForDate = (day: number) => {
    const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks[dateStr] || [];
  };

  const formatDateKey = (year: number, month: number, day: number) => 
    `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const todayStr = formatDateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

  return (
    <div className="monthly-calendar">
      <div className="monthly-header">
        <button className="nav-btn" onClick={prevMonth} aria-label="Mes anterior">
          <ChevronLeft size={24} />
        </button>
        <h3>{MONTHS[viewMonth]} {viewYear}</h3>
        <button className="nav-btn" onClick={nextMonth} aria-label="Mes siguiente">
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="monthly-grid">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
          <div key={day} className="monthly-weekday">{day}</div>
        ))}

        {Array.from({ length: startOffset }, (_, i) => (
          <div key={`empty-${i}`} className="monthly-day empty" />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateStr = formatDateKey(viewYear, viewMonth, day);
          const dayTasks = getTasksForDate(day);
          const hasTasks = dayTasks.length > 0;
          const completedCount = dayTasks.filter(t => t.completed).length;
          const isToday = dateStr === todayStr;

          return (
            <div key={day} className={`monthly-day ${isToday ? 'today' : ''} ${hasTasks ? 'has-tasks' : ''}`}>
              <span className="day-number">{day}</span>
              {hasTasks && (
                <div className="monthly-day-tasks">
                  {dayTasks.slice(0, 3).map(task => (
                    <div 
                      key={task.id} 
                      className={`monthly-task ${task.completed ? 'completed' : ''}`}
                      style={{ 
                        backgroundColor: task.customColor || TASK_TYPES[task.type].color,
                        borderColor: task.customColor || TASK_TYPES[task.type].color
                      } as React.CSSProperties}
                    >
                      <span className="monthly-task-title">{task.title}</span>
                      {task.completed && <CheckCircle2 size={10} />}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="monthly-more">+{dayTasks.length - 3}</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="monthly-legend">
        <div className="legend-item">
          <span className="legend-dot completed" />
          <span>Completadas</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot pending" />
          <span>Pendientes</span>
        </div>
      </div>
    </div>
  );
}
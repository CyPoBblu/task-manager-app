import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  getSprint, 
  getTasks, 
  getTeamMembers, 
  getStatistics,
  createTask,
  createMember,
  updateTask 
} from '../api/client';

const initialState = {
  sprint: null,
  tasks: [],
  teamMembers: [],
  statistics: null,
  selectedAssignee: 'all',
  searchQuery: '',
  activeTab: 'Product',
  loading: false,
  error: null
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_SPRINT':
      return { ...state, sprint: action.payload };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'SET_TEAM_MEMBERS':
      return { ...state, teamMembers: action.payload };
    case 'SET_STATISTICS':
      return { ...state, statistics: action.payload };
    case 'SET_ASSIGNEE':
      return { ...state, selectedAssignee: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };
    case 'UPDATE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status, updatedAt: new Date().toISOString() }
            : task
        )
      };
    case 'ADD_TASK':
      return { 
        ...state, 
        tasks: [...state.tasks, action.payload],
        statistics: state.statistics ? {
          ...state.statistics,
          totalIssues: (state.statistics.totalIssues || 0) + 1,
          openIssues: (state.statistics.openIssues || 0) + 1
        } : state.statistics
      };
    case 'ADD_MEMBER':
      return { ...state, teamMembers: [...state.teamMembers, action.payload] };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        statistics: state.statistics ? {
          ...state.statistics,
          totalIssues: (state.statistics.totalIssues || 0) - 1
        } : state.statistics
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const loadAllData = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const [sprintData, tasksData, membersData, statsData] = await Promise.all([
        getSprint(),
        getTasks(),
        getTeamMembers(),
        getStatistics()
      ]);

      dispatch({ type: 'SET_SPRINT', payload: sprintData });
      dispatch({ type: 'SET_TASKS', payload: tasksData.tasks || [] });
      dispatch({ type: 'SET_TEAM_MEMBERS', payload: membersData.users || [] });
      dispatch({ type: 'SET_STATISTICS', payload: statsData });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Ошибка загрузки данных' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const updateTaskStatus = async (taskId, newStatus) => {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    dispatch({
      type: 'UPDATE_TASK_STATUS',
      payload: { id: taskId, status: newStatus }
    });

    try {
      await updateTask({ ...task, status: newStatus });
    } catch (error) {
      dispatch({
        type: 'UPDATE_TASK_STATUS',
        payload: { id: taskId, status: task.status }
      });
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка обновления статуса задачи' });
    }
  };

  const addTask = async (task) => {
    try {
      const response = await createTask(task);
      if (response.success) {
        dispatch({ type: 'ADD_TASK', payload: response.task });
        await loadAllData();
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка создания задачи' });
    }
  };

  const addMember = async (member) => {
    try {
      const response = await createMember(member);
      if (response.success) {
        dispatch({ type: 'ADD_MEMBER', payload: response.user });
        await loadAllData();
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка добавления участника' });
    }
  };

  // Функция updateTask удалена — не использовалась

  const value = {
    ...state,
    loadAllData,
    updateTaskStatus,
    addTask,
    addMember,
    setAssignee: (assignee) => dispatch({ type: 'SET_ASSIGNEE', payload: assignee }),
    setSearch: (query) => dispatch({ type: 'SET_SEARCH', payload: query }),
    setActiveTab: (tab) => dispatch({ type: 'SET_ACTIVE_TAB', payload: tab }),
    clearError: () => dispatch({ type: 'CLEAR_ERROR' })
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
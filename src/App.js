import { useState, useEffect } from 'react';
import Header from './components/Header';
import SubHeader from './components/SubHeader';
import TaskList from './components/TaskList';
import CurrentTask from './components/CurrentTask';
import TaskFormModal from './components/TaskFormModal';
import TaskForm from './components/TaskForm';
import API from './api';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortOption, setSortOption] = useState('createdAt-desc');
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Fetch tasks from API
  const fetchTasks = () => {
    const [sortBy, order] = sortOption.split('-');

    API.get(`/tasks?sortBy=${sortBy}&order=${order}`)
      .then(res => {
        setTasks(res.data);

        // Auto-select first task if none selected
        if (!selectedTaskId && res.data.length > 0) {
          setSelectedTaskId(res.data[0].id);
        }
      })
      .catch(err => console.error('Error fetching tasks:', err));
  };

  useEffect(() => {
    fetchTasks();
  }, [sortOption]);

  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  return (
    <div className="App">
      <Header />

      <SubHeader
        onAddClick={() => setIsModalOpen(true)}
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      <div className='content'>
        <div className='content-left'>
          <TaskList
            tasks={tasks}
            fetchTasks={fetchTasks}
            selectedTaskId={selectedTaskId}
            setSelectedTaskId={setSelectedTaskId}
          />
        </div>

        <div className='content-right'>
          <CurrentTask
            task={selectedTask}
            fetchTasks={fetchTasks}
            onDeselect={() => setSelectedTaskId(null)}
          />
        </div>
      </div>

      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <TaskForm
          onTaskCreated={() => {
            setIsModalOpen(false);
            fetchTasks();
          }}
        />
      </TaskFormModal>
    </div>
  );
}

export default App;
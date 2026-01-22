// ListTask.jsx - COMPLETE CORRECTED VERSION
import { useSelector, useDispatch } from 'react-redux';  // ← ADD THIS LINE
import { setFilter } from './todoSlice';               // ← ADD THIS LINE  
import Task from './Task';

const ListTask = () => {
  const todos = useSelector(state => state.todos.todos);
  const filter = useSelector(state => state.todos.filter);
  const dispatch = useDispatch();  // ← FIXED: useDispatch() hook, NOT dispatch()

  const getFilteredTodos = () => {
    switch (filter) {
      case 'done': return todos.filter(t => t.isDone);
      case 'notDone': return todos.filter(t => !t.isDone);
      default: return todos;
    }
  };

  return (
    <div>
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button 
          className={filter === 'done' ? 'active' : ''}
          onClick={() => dispatch(setFilter('done'))}
        >
          Done
        </button>
        <button 
          className={filter === 'notDone' ? 'active' : ''}
          onClick={() => dispatch(setFilter('notDone'))}
        >
          Not Done
        </button>
      </div>
      <div className="task-list">
        {getFilteredTodos().map(task => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListTask;

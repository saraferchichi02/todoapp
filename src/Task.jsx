// Task.jsx - CREATE THIS FILE
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, editTodo } from './todoSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => dispatch(toggleTodo(task.id));
  
  const handleEdit = () => setIsEditing(true);
  
  const handleSave = () => {
    if (editText.trim()) {
      dispatch(editTodo({ id: task.id, description: editText }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.isDone ? 'done' : ''}`}>
      <input 
        type="checkbox" 
        checked={task.isDone} 
        onChange={handleToggle} 
      />
      
      {isEditing ? (
        <>
          <input 
            className="edit-input"
            value={editText} 
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <button className="save-btn" onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <span onDoubleClick={handleEdit}>{task.description}</span>
          <button onClick={handleToggle}>
            {task.isDone ? 'Undo' : 'Done'}
          </button>
        </>
      )}
    </div>
  );
};

export default Task;

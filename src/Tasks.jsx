// Task.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, editTodo } from './todoSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => dispatch(toggleTodo(task.id));
  const handleSave = () => {
    dispatch(editTodo({ id: task.id, description: editText }));
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.isDone ? 'done' : ''}`}>
      <input type="checkbox" checked={task.isDone} onChange={handleToggle} />
      {isEditing ? (
        <>
          <input value={editText} onChange={(e) => setEditText(e.target.value)} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span onDoubleClick={() => setIsEditing(true)}>{task.description}</span>
          <button onClick={handleToggle}>{task.isDone ? 'Undo' : 'Done'}</button>
        </>
      )}
    </div>
  );
};

export default Task;

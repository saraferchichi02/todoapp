import AddTask from './AddTask';
import ListTask from './ListTask';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Todo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;

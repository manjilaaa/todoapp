import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { formatTime } from "../utilis/formatTime";
const categoryIcons = {
  shopping: "🛒",
  work: "💼",
  personal: "🎯",
  health: "🏥",
  home: "🏠",
  other: "📌",
};

function Home() {
  const navigate = useNavigate();
  const [pendingTasks, setPendingTasks] = useState(() => 
    JSON.parse(localStorage.getItem("pendingTasks")) || []
  );
  const [completedTasks, setCompletedTasks] = useState(() => 
    JSON.parse(localStorage.getItem("completedTasks")) || []
  );
   const [showAllPending, setShowAllPending] = useState(false);
  


  useEffect(() => {
    localStorage.setItem("pendingTasks", JSON.stringify(pendingTasks));
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
  }, [pendingTasks, completedTasks]);

  const handleCompleteTask = (id) => {
    const task = pendingTasks.find((t) => t.id === id);
    setPendingTasks(pendingTasks.filter((t) => t.id !== id));
    setCompletedTasks([...completedTasks, task]);
  };

  const handleDeletePending = (id) => setPendingTasks(pendingTasks.filter((t) => t.id !== id));
  const handleDeleteCompleted = (id) => setCompletedTasks(completedTasks.filter((t) => t.id !== id));

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-pink-100 to-yellow-50">
      <div className="p-2 bg-white shadow-xl w-100 rounded-3xl ">

        
        <div className="flex flex-col items-center max-w-xs px-6 py-12 mx-auto bg-pink-300 sm:max-w-sm rounded-t-3xl">
          <h2 className="mb-4 text-xl font-bold text-center text-gray-700">My Todo List</h2>
        </div>

        
        {pendingTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8 empty-message">
            <div className="mb-4 text-5xl text-pink-500 animate-bounce">📝</div>
            <div className="mb-2 text-xl font-semibold text-pink-600 animate-fadeIn">
              No pending tasks yet!
            </div>
            <p className="m-5 mt-4 text-center text-gray-500">Start adding tasks</p>
          </div>
        )}

        
        

   
    
 {pendingTasks.length > 0 && (
  <div className="relative z-10 w-11/12 p-4 mx-auto -mt-10 bg-white shadow-lg sm:w-89 rounded-xl">
    <h3 className="text-sm font-bold text-gray-500">Pending</h3>

    <div className="pr-1 overflow-y-auto md:overflow-auto max-h-40"> 
      {pendingTasks
        
        .map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 mt-2 bg-gray-100 rounded-lg"
          >
            <div className="flex items-center gap-2">
              {task.category && (
                <span className="text-xl">{categoryIcons[task.category]}</span>
              )}
              <div>
                <p className="font-medium text-gray-700">{task.title}</p>
                <span className="m-1 text-xs text-gray-500">{task.date}</span>
                <span className="m-1 text-xs text-gray-500">
                  {formatTime(task.time)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                className="w-5 h-5 accent-pink-400"
                onChange={() => handleCompleteTask(task.id)}
              />
              <button
                onClick={() => handleDeletePending(task.id)}
                className="font-bold text-red-500"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
    </div>
  </div>
)}




      
        {completedTasks.length > 0 && (
          <div className="w-10/12 p-4 mx-auto mt-6 bg-white border border-gray-200 shadow-lg sm:w-89 rounded-xl">
            <h3 className="mt-4 text-sm font-bold text-gray-500">Completed</h3>
            <div className="pr-1 overflow-y-auto md:overflow-auto max-h-40">
            {completedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 mt-2 bg-gray-100 rounded-lg">
                <div className="flex items-center gap-2">
                  {task.category && <span className="text-xl">{categoryIcons[task.category]}</span>}
                  <div>
                    <p className="font-medium text-gray-400 line-through">{task.title}</p>
                     <span className="m-1 text-xs text-gray-500">{task.date}</span>
                    <span className="text-xs text-gray-500">{formatTime(task.time)}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteCompleted(task.id)}
                  className="font-bold text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          </div>
        )}

       
        <button
          onClick={() => navigate("/add")}
          className="block w-48 py-2 mx-auto mt-5 text-white bg-pink-400 rounded-full"
        >
          Add New Task
        </button>
      </div>
    </div>
  );
}

export default Home;

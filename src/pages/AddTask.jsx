import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";

const categories = [
  { id: "shopping", name: "Shopping", icon: "🛒" },
  { id: "work", name: "Work", icon: "💼" },
  { id: "personal", name: "Personal", icon: "🎯" },
  { id: "health", name: "Health", icon: "🏥" },
  { id: "home", name: "Home", icon: "🏠" },
  { id: "other", name: "Other", icon: "📌" },
];

function AddTask() {
  const navigate = useNavigate();

  const [taskTitle, setTaskTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");
  
  const [error, setError] = useState({});

  const handleAddTask = () => {
    const msg = {};
    if (!taskTitle.trim()) msg.taskTitle = "Please enter the title";
    if (!selectedCategory) msg.category = "Please select your preferred category";
    if (!taskDate) msg.date = "Please mention date";
    if (!taskTime)  msg.time="Provide time";

    if (Object.keys(msg).length > 0) {
      setError(msg);
      return; 
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      category: selectedCategory,
      date: taskDate,
      time: taskTime,
     
    };

    const storedTasks = JSON.parse(localStorage.getItem("pendingTasks")) || [];
    localStorage.setItem("pendingTasks", JSON.stringify([...storedTasks, newTask]));

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-b from-pink-100 to-yellow-50">
      <div className="overflow-hidden bg-white shadow-xl rounded-3xl w-100">
        <div className="p-5 text-center text-white bg-pink-300">
          <h1 className="text-xl font-bold text-gray-700">Add New Task</h1>
        </div>

        <div className="p-4">
          
          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {error.taskTitle && (
              <p className="mt-1 text-sm text-red-500">{error.taskTitle}</p>
            )}
          </div>

         
          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className={`p-2 border-2 rounded-xl text-center cursor-pointer transition-all text-sm ${
                    selectedCategory === category.id
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-pink-300"
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <div className="mb-1 text-xl">{category.icon}</div>
                  <div>{category.name}</div>
                </div>
              ))}
            </div>
            {error.category && (
              <p className="mt-1 text-sm text-red-500">{error.category}</p>
            )}
          </div>

        
          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">When</label>
            <div className="flex gap-5 p-4 lg:justify-between">
              <div>
              <input
                type="date"
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                className="py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
               {error.date && (
              <p className="mt-1 text-sm text-red-500">{error.date}</p>
            )}
            </div>
            <div >
              <div className="flex items-center py-2 border border-gray-300 rounded-xl">
                <span className="mr-2 text-gray-500">🕒</span>
                <Flatpickr
                 
                  value={taskTime}
                  onChange={([date]) => setTaskTime(date)}
                  options={{
                    enableTime: true,
                    noCalendar: true,
                    dateFormat: "H:i",
                    time_24hr: true,
                    
                  }}
                  className="w-full border-none outline-none bg-transparent"
                />  
            </div>
            {error.time && (
              <p className="mt-1 text-sm text-red-500">{error.time}</p>
            )}
              </div>
              </div>
           
            
          </div>

       
          <div className="flex gap-2">
            <button
              onClick={handleAddTask}
              className="flex-1 py-2 font-medium text-white transition bg-pink-400 rounded-xl hover:bg-pink-500"
            >
              Save Task
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 py-2 font-medium text-gray-700 transition bg-gray-200 rounded-xl hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTask;

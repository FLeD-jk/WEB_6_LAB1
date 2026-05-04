import { useEffect, useState } from 'react'
import api from '../api/axios'

function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      const response = await api.get('tasks/')
      setTasks(response.data)
    } catch (error) {
      console.error('Failed to load tasks', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTask = async (e) => {
    e.preventDefault()

    if (!title.trim()) return

    try {
      await api.post('tasks/', {
        title,
        description: '',
        is_completed: false,
      })

      setTitle('')
      fetchTasks()
    } catch (error) {
      console.error('Failed to create task', error)
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`tasks/${id}/`)
      fetchTasks()
    } catch (error) {
      console.error('Failed to delete task', error)
    }
  }

  const handleToggleComplete = async (task) => {
    try {
      await api.put(`tasks/${task.id}/`, {
        ...task,
        is_completed: !task.is_completed,
      })

      fetchTasks()
    } catch (error) {
      console.error('Failed to update task', error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">My Tasks</h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1"> Manage your daily tasks efficiently</p>
      </div>

      <form
        onSubmit={handleCreateTask}
        className="bg-white p-4 rounded-2xl shadow-sm mb-6 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-medium"
        >
          Add Task
        </button>
      </form>

      {loading ? (
        <div className="text-center text-gray-500 py-10">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
          <p className="text-lg font-medium text-gray-700">No tasks yet</p>
          <p className="text-gray-500 mt-1">Add your first task to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-3 sm:gap-0 sm:items-center justify-between hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.is_completed}
                  onChange={() => handleToggleComplete(task)}
                  className="w-5 h-5 accent-blue-600"
                />

                <span
                  className={`text-lg ${
                    task.is_completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                  }`}
                >
                  {task.title}
                </span>
              </div>

              <button
                onClick={() => handleDeleteTask(task.id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TasksPage
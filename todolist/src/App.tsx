import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import './App.css'



export default function App() {

  const inputRef = useRef<HTMLInputElement>(null)
  const firstRender = useRef(true)

  const [input, setInput] = useState("")
  const [tasks, setTasks] = useState<string[]>([])

  const [editTask, setEditTask] = useState({
    enabled: false,
    task: ''
  })

  useEffect(() => {
    const taskSave = localStorage.getItem("@listatarefa")

    if (taskSave) {
      setTasks(JSON.parse(taskSave))
    }
  }, [])

  useEffect(() => {

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    localStorage.setItem("@listatarefa", JSON.stringify(tasks))
  }, [tasks])


  const handleRegister = useCallback(() => {
    if (!input) {
      alert("preencha o nome da sua tarefa!")
      return;
    }

    if (editTask.enabled) {
      handdleSaveEdit();
      return;
    }

    setTasks(tarefas => [...tarefas, input])
    setInput('')
  }, [input, tasks])

  function handdleSaveEdit() {
    const findIndexTask = tasks.findIndex(task => task === editTask.task)
    const allTasks = [...tasks];
    allTasks[findIndexTask] = input;
    setTasks(allTasks)

    setEditTask({
      enabled: false,
      task: ''
    })
    setInput("")

  }

  function handleDelete(item: string) {
    const removeTask = tasks.filter(task => task !== item)
    setTasks(removeTask)


  }

  function handleEdit(item: string) {

    inputRef.current?.focus()

    setInput(item)
    setEditTask({
      enabled: true,
      task: item
    })
  }
  const totalTasks = useMemo(() => {
    return tasks.length
  }, [tasks])

  return (
    <div className='container'>
      <h1 className='title'>Lista de tarefas</h1>

      <input className='input' placeholder='Digite o nome da tarefa...' value={input} onChange={(e) => setInput(e.target.value)} ref={inputRef} />

      <button className='button' onClick={handleRegister}>
        {editTask.enabled ? "Atualizar tarefa" : "Adicionar tarefa"}
      </button>


      <strong>Você tem {totalTasks} tarefas!</strong>



      {tasks.map((item) => (
        <section key={item} className='task-item'>
          <span>{item}</span>
          <div className='buttons'>
            <button onClick={() => handleEdit(item)}>Editar</button>
            <button onClick={() => handleDelete(item)}>Excluir</button>
          </div>
        </section>
      ))}
    </div>
  )
}
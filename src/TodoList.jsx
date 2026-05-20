import { useState } from "react"

function TodoList() {
    const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой"])

    const randomTasks = [
    "Сделать домашнее задание",
    "Позвонить родителям",
    "Сходить в спортзал",
    "Прочитать книгу",
    "Выучить новый язык программирования",
    "Приготовить ужин",
    "Убраться в комнате",
    "Заплатить за интернет",
    "Записаться к врачу",
    "Купить подарок другу",
    "Полить цветы",
    "Помыть машину",
    "Посмотреть новый фильм",
    "Написать пост в блог",
    "Позаниматься йогой"
  ]

  const generateRandomText = () => {
    const randomIndex = Math.floor(Math.random() * randomTasks.length)
    const randomText = randomTasks[randomIndex]
    setTasks([...tasks, randomText])
  }
  const deleteLastTask = () => {
    setTasks(tasks.slice(0, -1))
  }

    return (
        <div className="card">
            <div className="info">
                <h2>Задачи</h2>
                {tasks.length > 0 ? (
                    <ul>
                        {tasks.map((task, index) => (
                            <li key={index}>
                                {index + 1}.
                                {task}
                            </li>
                        ))}
                    </ul>
                ) : (<p>Список задач пуст!</p>)}
            </div>
            <div className="buttonGroup">
                <button onClick={generateRandomText}>Добавить задачу</button>
                <button onClick={deleteLastTask}>Удалить последнюю задачу</button>
            </div>
        </div>
    )
}

export default TodoList
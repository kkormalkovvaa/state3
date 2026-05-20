import { useState } from "react"

function UserProfile() {
    const [user, setUser] = useState({name: "Иван",age: 25,isActive: true})

    const changeName = () => {
        const newName = prompt("Введите новое имя:", user.name)
        setUser({...user, name: newName})
    }
    const changeAge = () => {setUser({...user, age: user.age+1})}
    const changeActive = () => {setUser({...user, isActive: !user.isActive})}

    return (
        <div className="card">
            <div className="info">
                <h2>Profile</h2>
                <p>Имя: {user.name}</p>
                <p>Возраст: {user.age}</p>
                <p>Активность: {user.isActive ? ' Активен' : ' Неактивен'}</p>
            </div>
            <div className="buttonGroup">
                <button onClick={changeName}>Сменить имя</button>
                <button onClick={changeAge}>Увеличить возраст</button>
                <button onClick={changeActive}>Переключить активность</button>
            </div>
        </div>
    )
}

export default UserProfile
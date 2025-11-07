

// const fetchUsers = (event) => {
    //     fetch("https://dummyjson.com/users")
    // .then(response => response.json()) 
    //     .then(data => {console.log(data)})
    //     .catch(error => console.error("Error fetching users:", error));
    
    // }


let todos;
const fetchTodos = async(event) => {

    try {
        const response = await fetch("https://dummyjson.com/todos")
        if (!response.ok) {
            console.log("Error");
        }
        data = await response.json()

        todos = data.todos
        console.log(todos[0]);
        logtodos();

    } catch (error) {
        console.error("Error in fetchUsers function:", error);
    }
}

const userBtn = document.querySelector(".userBtn");
userBtn.addEventListener('click' ,(event) => {
        fetchTodos(event);
})

function logtodos()
{
    const table = document.querySelector(".table");
    if (!table) {
        console.error('Table element with class "table" not found.');
        return;
    }
    todos.forEach(todo => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td >${todo.id}</td>
            <td>${todo.todo}</td>
            <td>${todo.completed}</td>
            <td>${todo.userId}</td>
        `;
        table.appendChild(row);
    });
    console.log(todos)
}
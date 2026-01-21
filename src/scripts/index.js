const url = "https://api-to-do-list-le7q.onrender.com/";
const lista = document.getElementById("listTasks");
const btnSend = document.getElementById("sendTask");
const btnDel = document.getElementById("delTask");

const btnTodo = document.getElementById("todo");
const btnFazer = document.getElementById("fazer");
const btnAndamento = document.getElementById("andamento");
const btnConcluido = document.getElementById("concluido");

let taskIdToUpdate = null;

async function getTasks() {
    const resp = await fetch(`${url}tarefas`);
    const el = []

    if (!resp.ok) {
        const obj = await resp.json();

        if (obj.message == "Nenhuma tarefa encontrada.") {
            return lista.innerHTML = `Nenhuma tarefa foi encontrada.`
        }
    }

    const obj = await resp.json()

    el.push(...obj)
    lista.innerHTML = ""

    for (let i = 0; i < el.length; i++) {
        lista.innerHTML += `<li class="task">
                    <div class="infor">
                        <h3 id="title">${el[i].titulo}</h3>

                        <p>${el[i].descricao}</p>
                    </div>

                    <div class="divSpan">
                        <span>${el[i].status}</span>
                        <button data-id="${el[i].id}" class="btnUpdate btnUp">
                            Atualizar status
                        </button>
                    </div>
                </li>`
    }
}

getTasks()

async function addTasks() {
    const titulo = document.getElementById("titulo").value.trim();
    let descricao = document.getElementById("descripition").value;
    const status = document.getElementById("status").value;

    if (!titulo || !status) {
        return window.alert("Todos os campos devem ser preenchidos.")
    }

    if (!descricao) {
        descricao = "Sem descrição"
    }

    const resp = await fetch(`${url}tarefas`,
        {
            method: "POST",
            credentials: "include",
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({
                titulo,
                descricao,
                status
            })
        })

    if (resp.status !== 201) {
        return window.alert("Erro ao criar tarefa.")
    }

    document.getElementById("titulo").value = "";
    document.getElementById("descripition").value = "";
    document.getElementById("status").value = "";

    getTasks()
    closePopups()
}

async function deleteTasks() {
    const title = document.getElementById("titleDel").value.trim();

    if (!title) {
        return window.alert("Por favor coloque o titulo da tarefa que deseja apagar.")
    }

    const resp = await fetch(`${url}tarefas`)
    const respJson = await resp.json()
    const obj = [...respJson]

    const findTask = obj.filter(tasks => tasks.titulo == title)

    if (findTask.length === 0) {
        return window.alert("Esta tarefa não foi encontrada.")
    }

    await fetch(`${url}tarefa/${findTask[0].id}`, {
        method: "DELETE",
        credentials: "include",
    })

    document.getElementById("titleDel").value = "";

    closePopups()
    getTasks()
}

async function getTasksByStatus(status) {
    const resp = await fetch(`${url}tarefas`);
    const el = [];

    const obj = await resp.json();

    el.push(...obj);

    const tasksByStatus = el.filter(tasks => tasks.status === status)

    if (tasksByStatus.length === 0) {
        return lista.innerHTML = `<p>Não há nenhuma tarefa com o status ${status}.</p>`
    }

    lista.innerHTML = "";

    for (let i = 0; i < tasksByStatus.length; i++) {
        lista.innerHTML += `<li class="task">
                    <div class="infor">
                        <h3 id="title">${tasksByStatus[i].titulo}</h3>

                        <p>${tasksByStatus[i].descricao}</p>
                    </div>

                    <span>${tasksByStatus[i].status}</span>
                </li>`
    }
}

async function updateTaskStatus() {
    const status = document.getElementById("statusUp").value;

    if (!status) {
        return alert("Selecione um status.");
    }

    if (!taskIdToUpdate) {
        return alert("Tarefa inválida.");
    }

    const resp = await fetch(`${url}tarefa/${taskIdToUpdate}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });

    if (!resp.ok) {
        return alert("Erro ao atualizar status.");
    }

    taskIdToUpdate = null;

    closePopups();
    getTasks();
}

btnSend.addEventListener("click", () => {
    addTasks()
})

btnDel.addEventListener("click", () => {
    deleteTasks()
})

btnTodo.addEventListener("click", () => {
    btnTodo.classList.add("btnControllActive");
    btnAndamento.classList.remove("btnControllActive");
    btnFazer.classList.remove("btnControllActive");
    btnConcluido.classList.remove("btnControllActive");

    getTasks()
})

btnFazer.addEventListener("click", () => {
    btnFazer.classList.add("btnControllActive");
    btnTodo.classList.remove("btnControllActive");
    btnAndamento.classList.remove("btnControllActive");
    btnConcluido.classList.remove("btnControllActive");

    getTasksByStatus("a fazer")
})

btnAndamento.addEventListener("click", () => {
    btnAndamento.classList.add("btnControllActive");
    btnFazer.classList.remove("btnControllActive");
    btnTodo.classList.remove("btnControllActive");
    btnConcluido.classList.remove("btnControllActive");

    getTasksByStatus("em andamento")
})

btnConcluido.addEventListener("click", () => {
    btnConcluido.classList.add("btnControllActive");
    btnFazer.classList.remove("btnControllActive");
    btnTodo.classList.remove("btnControllActive");
    btnAndamento.classList.remove("btnControllActive");

    getTasksByStatus("concluído")
})
const form = document.getElementById("form")
const response = document.getElementById("response")
const inputName = document.getElementById("nameInput")
const buttonSubmit = document.getElementById("buttonSubmit")

const title = document.getElementById("title")
const defaulTitle = title.textContent

inputName.focus()

window.addEventListener("load", () => {
  recebendo_dados()
})

form.addEventListener("submit", async (e) => {
  e.preventDefault()

  if(!inputName.value){
    alertTodo()
    inputName.value = ""
    inputName.focus()
    return
  }
  enviando_dados()
  recebendo_dados()
  inputName.value = ""
  inputName.focus()
})

//depois revisar e trocar os nomes das funções para inglês
async function enviando_dados () {
  const name = inputName.value
  const res = await fetch('/CreatingTask', {
    method: "POST",
    headers: {
      'Content-Type' : 'application/json'
    },
    body: JSON.stringify({ name })
  })
  console.log("dados enviados pelo index")
}

async function recebendo_dados () {
  const res = await fetch('/ListTasks')
  const data = await res.json()
  criandoElementos(data)
}

function criandoElementos(data){
  response.innerHTML = ""
 
  data.forEach((item) => {
    const divTodo = document.createElement("div")
    divTodo.classList.add("div-todo")
    divTodo.dataset.id = item.name_id
    const divTodoName = document.createElement("div")
    divTodoName.classList.add("div-todo-name")

    const li = document.createElement("li")
    li.classList.add("liTodo")
    li.textContent = item.name_task

    divBtn = document.createElement("div")
    divBtn.classList.add("div-btn")

    const imageBtnComplete = document.createElement("i")
    imageBtnComplete.classList.add("image-btn-complete")
    imageBtnComplete.classList.add("bi")
    imageBtnComplete.classList.add("bi-check-lg")

    const imageBtnEdit = document.createElement("i")
    imageBtnEdit.classList.add("image-btn-edit")
    imageBtnEdit.classList.add("bi")
    imageBtnEdit.classList.add("bi-pen")

    response.appendChild(divTodo)
    divTodo.appendChild(divTodoName)
    divTodoName.appendChild(li)
    divTodo.appendChild(divBtn)
    divBtn.appendChild(imageBtnComplete)
    divBtn.appendChild(imageBtnEdit)
    })
}

async function CompleteButtonHandle(e) {
  const btn = e.target
  if(btn.classList.contains("image-btn-complete")){
    const container = btn.closest(".div-todo")
    const id = container.dataset.id
    const res = await fetch(`/Delete/${id}`,{
      method: "DELETE"
    })
    recebendo_dados()
  }
}

async function EditButtonHandle(e) {
  const btn = e.target

  const container = btn.closest(".div-todo")
  const todoName = container.querySelector(".div-todo-name")
  const id = container.dataset.id
  const imageBtnComplete = container.querySelector(".image-btn-complete")
  const li = container.querySelector(".liTodo")

  if(btn.classList.contains("image-btn-edit")) {
    const inputNewName = document.createElement("input")
    
    inputNewName.type = "text"
    inputNewName.value = li.textContent
    inputNewName.classList.add("inputNewName")
    todoName.replaceChild(inputNewName, li)

    imageBtnComplete.style.visibility = "hidden"
    btn.classList.remove("image-btn-edit")
    btn.classList.add("image-btn-atualizar")

  }else if(btn.classList.contains("image-btn-atualizar")) {
    const inputNewName = todoName.querySelector(".inputNewName")
    const newName = inputNewName.value.trim()
    inputName.focus()
    imageBtnComplete.style.visibility = "visible"

    if(!newName) {
      alertTodo()
      return
    }
    await fetch(`/Update/${id}`, {
      method: "PUT", 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ newName }),
    })

    btn.classList.remove("image-btn-atualizar")
    btn.classList.add("image-btn-edit")

    recebendo_dados()
    }
}

response.addEventListener("click", CompleteButtonHandle)
response.addEventListener("click", EditButtonHandle)

function alertTodo() {
  title.textContent = "Por favor Insira uma task válida"

  setTimeout(() => {
    title.textContent = defaulTitle
  }, 2500);
}

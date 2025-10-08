const db = require("../db/dbSQL.js")

exports.creatingTask = async (req, res) => {
  const todo = {
    id: Date.now(),
    name: req.body.name,
    complete: false,
    created_at: new Date().toISOString(),
    updated_at: null
  }

  await db.query(
    `INSERT INTO tasks (name_id, name_task, complete, created_at, updated_at) VALUES ($1, $2, $3, $4, $5)`,
    [todo.id, todo.name, todo.complete, todo.created_at, todo.updated_at ]
  )

  res.status(200).send({
    message: "Tasks succesfuly added",
    body: {
      task: todo.name 
    }
  })
}

exports.listTasks = async (req, res) => {
  const response = await db.query("SELECT * FROM tasks")
  res.json(response.rows)
}


exports.updateTask = async (req, res) => {
  const id = parseInt(req.params.id)
  const new_name_task = req.body.newName
  const updated_at = new Date().toISOString()

  await db.query(
    `UPDATE tasks SET name_task=$1, updated_at=$2 WHERE name_id=$3`,
    [new_name_task, updated_at, id]
  )

  res.status(200).json({ message:"Tarefa Atualizada!" })
}

exports.deleteTask = async (req, res) => {
  const id = parseInt(req.params.id)
  await db.query(
    `DELETE FROM tasks WHERE name_id = $1`,
    [id]
  )
  res.status(200).json({ message: "Tarefa Concluida com sucesso" })
}


const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/hidden', (req, res) => {
  res.send('uhm, this should be hidden')
})

app.get('/users', (req, res) => {
  res.send('Here are the users')
  console.log(req.params)
})

app.get('/users/:name', (req, res) => {
  res.send(req.params.name)
  console.log(req.params)

  return res.status(404).send('user not found')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
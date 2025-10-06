const express = require('express')
const chalk = require('chalk')
const path = require('path')
const {addNote,getNotes,removeNotes,refactNotes} = require('./note.controller')

const port = 3000
const app = express()

app.set('view engine' , 'ejs')
app.set('views', 'pages')
app.use(express.static(path.resolve(__dirname, 'public')))
app.use(express.json())
app.use(express.urlencoded({
    extended:true,
}))

app.get('/', async (request,response) =>{
    response.render('index',{
        title:'Express App',
        notes: await getNotes(),
        created: false
    })
})
app.post('/',async(request,response)=>{
    console.log(request.body)
    await addNote(request.body.title)
    response.render('index',{
        title:'Express App',
        notes: await getNotes(),
        created: true
    })
})

app.delete('/:id', async (request,response)=>{
    console.log('id', request.params.id)
    await removeNotes(request.params.id)
    response.render('index',{
        title:'Express App',
        notes: await getNotes(),
        created: false
})
})
app.put('/:id', async (request,response) =>{
    await refactNotes(request.params.id, request.body.title)
    response.json({ status: 'ok', id: request.params.id, title: request.body.title })
})

app.listen(port, () => {
    console.log(chalk.green(`Server has been started on port ${port}`))
})

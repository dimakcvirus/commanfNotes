const fs = require('fs/promises');
const path = require('path');
const chalk = require('chalk')

const notesPath = path.join(__dirname, 'db.json');

async function addNote(title){
    const notes = await getNotes()
    const note = {
        title,
        id:Date.now().toString()
    }
    notes.push(note)
    await fs.writeFile(notesPath, JSON.stringify(notes))
    console.log(chalk.green.inverse('Note was added!'))
}


async function getNotes(){
    const notes = await fs.readFile(notesPath,{encoding: 'utf-8'})
    return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : []
}

async function printNotes () {
    const notes = await getNotes()

    console.log(chalk.inverse(chalk.green('Here is the list of notes:')))
    notes.forEach(note => {
        console.log(chalk.blue`${note.id}:${note.title}`)

    })

}

async function removeNotes(id){
   const notes =await getNotes()
    const searchId = notes.find(item=> item.id === id)
    if(searchId === undefined){
        return console.log('такова ид не существеует')
    }
    const nameDelete = notes.findIndex(item => item.id === id)
    console.log(chalk.red`вы удалили заметку ${notes[nameDelete].title}`)
const newNotes=notes.filter(item=> item.id !==id)

    await fs.writeFile(notesPath, JSON.stringify(newNotes))

}
async function refactNotes(id,title) {
    const notes = await getNotes()
    const nameDelete = notes.findIndex(item => item.id === id)
        notes[nameDelete].title = title
    await fs.writeFile(notesPath, JSON.stringify(notes))

}

module.exports ={
    addNote, getNotes,removeNotes,refactNotes
}
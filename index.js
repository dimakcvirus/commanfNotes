const yargs = require('yargs')
const { hideBin } = require('yargs/helpers');
const {addNote, printNotes, removeNotes} = require('./note.controller')

yargs(hideBin(process.argv))
    .command({
    command: 'add',
    describe: 'Add new note to list',
    builder: {
        title:{
            type:'string',
            describe:'Note title',
            demandOption:true
        }
    },
    handler({ title }) {
        addNote(title)
    }
})

.command({
    command: 'list',
    describe: 'Print all notes',
   async handler() {
        printNotes()
    }
})
    .command({
        command:'remove',
        describe:'Remove notes',
        builder:{
            id:{
                type:"string",
                describe:'Note title',
                demandOption:true
            }
        },
        async handler({id}) {
            await removeNotes(id)
        }
    })
.parse()
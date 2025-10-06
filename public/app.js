console.log('Hello from app.js')
document.addEventListener('click', event=> {
    if(event.target.dataset.type === 'remove'){
        const id = event.target.dataset.id
        remove(id).then(()=> {
            event.target.closest('li').remove()
        })
    } else if (event.target.dataset.type === 'redact'){
        const id = event.target.dataset.id
        redact(id)
    }
})

async function remove(id) {
   await fetch(`/${id}`, {method:'DELETE'})
}
async  function redact(id) {
    const li = event.target.closest('li')
    const title = li.querySelector('.selectTitle').textContent
   const newTitle = prompt(`редактировать  `, title)

    if (newTitle !==null){
        li.querySelector('.selectTitle').textContent = newTitle
        fetch(`/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle })
        })
    }


}
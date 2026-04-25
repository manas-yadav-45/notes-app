import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({ title, notes })

    setTask(copyTask)

    setTitle('');
    setNotes('');
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className='min-h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e) => {
        submitHandler(e);
      }} className='flex lg:w-1/2 items-start p-10 gap-4 flex-col'>

        <h1 className='text-4xl font-bold'>Add New Notes</h1>

        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 w-full font-medium border-2 outline-none rounded'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <textarea
          type="text"
          placeholder='Write Notes'
          className='px-5 py-2 h-32 font-medium w-full outline-none border-2 rounded'
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value)
          }}
        />

        <button className='px-5 py-2 active:scale-95 font-medium w-full outline-none bg-white rounded text-black'>Add Notes</button>

      </form>

      <div className='lg:w-1/2 border-t-2 lg:border-t-0 lg:border-l-2 p-10'>

        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[95%] overflow-auto">
          {task.map(function (elem, idx) {

            return <div key={idx} className="flex flex-col justify-between items-start relative h-52 w-40 rounded-2xl text-black px-4 pb-5 pt-9 bg-cover bg-[url('https://pngimg.com/d/sticky_note_PNG18952.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-3 leading-tight text-xs font-medium text-gray-700'>{elem.notes}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx);
              }} className='w-full py-1 cursor-pointer active:scale-95 text-xs rounded-xl font-bold bg-red-500 text-white'>delete</button>
            </div>
          })}
        </div>

      </div>

    </div>
  )
}

export default App

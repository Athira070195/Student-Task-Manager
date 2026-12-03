import React from 'react'
import { useState, useEffect, useRef } from 'react'


function Adddetails() {
    const [taskname, settask] = useState("")
    const [taskdescribe, settaskdescribe] = useState("")
    const [status, setStatus] = useState("Pending")
    const [image,setImage]=useState("")
    const [arr, setarr] = useState([])
    const [taskcount, settaskCount] = useState(0)
    const [completedtask, setcompletedtask] = useState(0)
    const [pendingtask, setpendingtask] = useState(0)
    const taskref = useRef()


    //add taskdetsils
    const addstudent = () => {
        if (taskname === "" && taskdescribe === "") {
            alert("enter details")
        }
        const addtasks = {

            taskname: taskname,
            taskdescribe: taskdescribe,
            status: status,
            image:image
        }
        setarr([...arr, addtasks])
        settask("")
        settaskdescribe("")

        taskref.current.focus();
    }

    //delete tasks

    const deltask = (gn) => {
        const del = arr.filter((_, index) => index !== gn)
        setarr(del)
    }


    //button changing from pending to completed

    const completedTaskbtn = (index) => {
        const taskcomplete = arr.map((entertasks, i) => {
            if (i == index) {
                return { ...entertasks, status: "completed" }
            }
            else {

                return entertasks;
            }

        }
        )
        setarr(taskcomplete)
    }

    //to count the number of tasks

    useEffect(() => {

        settaskCount(arr.length)
    }, [arr])




    useEffect(() => {
        const completed= arr.filter((entertasks) => {
            return (entertasks.status ==="completed")

        })
        setcompletedtask(completed.length)

    })

   useEffect(()=>{
    const pending=arr.filter((entertasks)=>{
        return(entertasks.status==="pending")

    })
    setpendingtask(pending.length)
   })





    return (
        <div>
            <div className="task_details"><label className="task_name">Task Name</label>
                <input type="text" name="text" value={taskname} ref={taskref} onChange={(e) => { settask(e.target.value) }} /><br />
                <label className='task_description'>Task Description</label>


                <textarea id="text" value={taskdescribe} onChange={(e) => { settaskdescribe(e.target.value) }} />
                <img src="" alt=""></img>
                <
            </div><br />


            <div><button onClick={() => addstudent()} className="addtask_button">Add Task</button></div>

            <div className="task_style">
                {arr.map((entertasks, index) => (
                    <div key={index} className='styletask'>

                        <div className='name_describe'>
                            <div className='taskname'>{entertasks.taskname}</div>
                            <div className='taskdescribe'>{entertasks.taskdescribe}</div>
                            <div className='line'></div>
                        </div>
                        <div>
                            <div className='taskstatus'><label>Task Status:</label>{entertasks.status}</div>


                        </div>
                        <div className="task_button">
                            <button onClick={() => completedTaskbtn(index)} className='completetask'>Complete Task</button>
                            <div> <button onClick={() => deltask(index)} className='deltask'>Delete</button>
                            </div>

                        </div>




                    </div>
                )

                )}

            </div>
            <div className='total_taskcounting'>
                <div className='totaltasks'>
                    <div className="task1">Total Tasks</div>
                    <div className='taskcount1'>{taskcount}</div>
                </div>
                <div className='completedtasks'>
                    <div className="task2">Completed Tasks</div>
                    <div className='taskcount2'>{completedtask}</div>
                </div>
                <div className='pendingtasks'>
                    <div className="task3">Pending Tasks</div>
                    <div className='taskcount3'>{pendingtask}</div>
                </div>

            </div>
            <div></div>
        </div>
    )
}
export default Adddetails
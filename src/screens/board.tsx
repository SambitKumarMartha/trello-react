import { useState } from 'react';
import { Appbar } from '../components/Appbar';
import { Card } from '../components/Card';
import { Boardsection } from '../components/Boardsection';

export function Board() {
    const [pendingTask, setpendingTask] = useState([]);
    const [onGoingTask, setonGoingTask] = useState([{ id: "1", title: "Node to bun migratation", description: "Move website frim node js to bun " }]);
    const [doneTask,setdoneTask] = useState([{id:"2",title:"Node to bun migration",description: "the web site is moved to bun "}])
    return <div>
        <Appbar />
        <div>
            <Boardsection>
                {}
            </Boardsection>
        </div>
       
    </div>
}

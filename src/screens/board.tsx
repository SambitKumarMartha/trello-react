import { useState } from 'react';
import { Appbar } from '../components/Appbar';
import { Card } from '../components/Card';
import { Boardsection } from '../components/Boardsection';

export function Board() {
    const [pendingTask, setpendingTask] = useState([]);
    const [onGoingTask, setonGoingTask] = useState([{ id: "1", title: "Node to bun migratation", description: "Move website frim node js to bun " }]);
    const [doneTask,setdoneTask] = useState([{id:"2",title:"Node to bun migration",description: "the web site is moved to bun "}])
    return (
      <div>
        <Appbar />
        <div style={{ display: "flex", padding: 30}}>
          <Boardsection
            onDrop={(item) => {
              console.log(item);
              setpendingTask((p) => p.filter((x) => x.id != item.id));
              setonGoingTask((p) => p.filter((x) => x.id != item.id));
              setdoneTask((p) => p.filter((x) => x.id != item.id));
              setpendingTask((p) => [...p, item]);
            }}
          >
            {pendingTask.map((task) => (
              <Card
                id={task.id}
                title={task.title}
                description={task.description}
              />
            ))}
          </Boardsection>
          <Boardsection
            onDrop={(item) => {
              console.log(item);
              setpendingTask((p) => p.filter((x) => x.id != item.id));
              setonGoingTask((p) => p.filter((x) => x.id != item.id));
              setdoneTask((p) => p.filter((x) => x.id != item.id));
              setonGoingTask((p) => [...p, item]);
            }}
          >
            {onGoingTask.map((task) => (
              <Card
                id={task.id}
                title={task.title}
                description={task.description}
              />
            ))}
          </Boardsection>
          <Boardsection
            onDrop={(item) => {
              console.log(item);
              setpendingTask((p) => p.filter((x) => x.id != item.id));
              setonGoingTask((p) => p.filter((x) => x.id != item.id));
              setdoneTask((p) => p.filter((x) => x.id != item.id));
              setdoneTask((p) => [...p, item]);
            }}
          >
            {doneTask.map((task) => (
              <Card
                id={task.id}
                title={task.title}
                description={task.description}
              />
            ))}
          </Boardsection>
        </div>
      </div>
    );
}

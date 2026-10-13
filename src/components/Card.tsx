import { useDrag } from "react-dnd";
export function Card({ title, description, isDragging }) {
  const [{ opacity }, dragRef] = useDrag(
    () => ({
      type: "Card",
      item: { title, description },
      collect: (monitor) => ({
        opacity:monitor.isDragging()?0.5:1
      })
      
    })
  )
    return (
      <div
        ref={dragRef} 

        style={{
          opacity,
          border: "1px solid #A14646",
          borderRadius: "7px",
          padding: "10px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        <div style={{ padding: "10px" }}>{title}</div>
        <div
          style={{ height: "2px", backgroundColor: "black", width: "100" }}
        ></div>
        <div style={{ padding: "10px" }}>{description}</div>
      </div>
    );
}
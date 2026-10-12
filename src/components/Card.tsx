export function Card(props) {
    return (
      <div
        style={{
          border: "1px solid #A14646",
          borderRadius: "7px",
          padding: "10px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        <div style={{ padding: "10px" }}>{props.title}</div>
        <div style={{ padding: "10px" }}>{props.description}</div>
      </div>
    );
}
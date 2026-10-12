export function Input(props) {
    return (
      <input 
        type={props.type}  placeholder={props.placeholder}
        style={{
          minWidth:300,
          margin: "10px",
          padding: 4,
          backgroundColor: "black",
          borderColor: "grey",
          borderRadius: "2px",
          borderWidth:'2px'
        }}
      />
    );
}
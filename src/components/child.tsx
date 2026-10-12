export function Center(props) {
    return <div style={{ display: "flex", justifyContent: "center" ,borderColor:"lightgray", minWidth:"200px"}}>
        {props.children}
    </div>
    
}
// The children prop allows you to pass elements or components as props to other components

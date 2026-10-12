import { Center } from "./child";
import { Input } from "./input";

export function Authcred() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "black",
      }}
    >
      <div style={{ width: "100%" }}>
        <Center>
          <div style={{ fontSize: 30, color: "white",marginBottom:"20px" }}>Log in to Trello</div>
        </Center>

        <Center>
          <div style={{ color: "grey" }}>Connect to Trello with:</div>
        </Center>

        <Center>
          <Input type="text" placeholder="Enter your Email address" />
        </Center>

        <Center>
          <Input type="text" placeholder="Enter a Unique Password" />
        </Center>
      </div>
    </div>
  );

}
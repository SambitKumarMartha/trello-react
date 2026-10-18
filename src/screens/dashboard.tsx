import { Appbar } from "../components/Appbar";
import { Card } from "../components/Card";
export function Dashboard() {
    return (
      <div>
        <Appbar />
        <div style={{ display: "flex", padding: "30px" }}>
          <div
            style={{
              flex: 1,
              borderRight: "1px dotted black",
              minHeight: "80vh",
            }}
          >
            <Card
              title={"node to bun migration"}
              description={"move website from node js to bun "}
            />
            <Card
              title={"node to bun migration"}
              description={"move website from node js to bun "}
            />
          </div>
          <div
            style={{
              flex: 1,
              borderRight: "1px dotted black",
              minHeight: "80vh",
            }}
          >
            <Card
              title={"node to bun migration"}
              description={"now website from node js to bun "}
            />
          </div>
          <div style={{ flex: 1, minHeight: "80vh" }}>
            <Card>Card hbfbfbbdfbgjijdnfnf</Card>
          </div>
        </div>
      </div>
    );
}
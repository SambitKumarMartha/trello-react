export function Authcred() {
  return (
    <div
      style={{
        backgroundColor: "black",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          padding: 10,
          backgroundColor: "beige",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <button>greate engineer</button>
          <button>greate business man</button>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button>greate Brother</button>
          <button>greate Parent Figure</button>
        </div>
      </div>
    </div>
  );
}

import Button from "./Button";

function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "olive",
        borderRadius: "20px",
      }}
    >
      <h2>Navbar</h2>
      <Button />
    </div>
  );
}

export default Navbar;

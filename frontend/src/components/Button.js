export default function Button({ children, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "8px 16px", margin: "5px" }}>
      {children}
    </button>
  );
}

export default function NavBar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>Mi CRUD con Rails + React</h2>
    </nav>
  );
}

const styles = {
  nav: {
    width: "100%",
    padding: "15px 0",
    backgroundColor: "#646cff",
    color: "white",
    textAlign: "center",
    marginBottom: "40px",
  },
  title: {
    margin: 0,
  },
};

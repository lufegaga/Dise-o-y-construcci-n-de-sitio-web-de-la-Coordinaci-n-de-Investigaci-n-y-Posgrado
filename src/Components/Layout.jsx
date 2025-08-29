import Menu from "./Menu"; // Asegúrate de importar tu navbar

const Layout = ({ children }) => {
  return (
    <>
      <Menu />
      <div className="main-content">{children}</div>
    </>
  );
};

export default Layout;

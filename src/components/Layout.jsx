import '../styles/global.css';

const Layout = ({ children }) => {
  return (
    <div className="container">
      <h1 className="title">🐱 고양이 댄싱 파티 🎉</h1>
      {children}
    </div>
  );
};

export default Layout;
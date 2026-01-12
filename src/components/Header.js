function Header() {
  return (
    <header className="App-header">
      <img src={`${process.env.PUBLIC_URL}/TaskTrackerLogo.png`} alt="Logo" className="logo" />
    </header>
  );
}

export default Header;
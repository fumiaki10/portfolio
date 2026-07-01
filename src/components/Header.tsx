function Header() {
  return (
    <div className="header-content">
      <div className="header-main">
        <div className="header-icon"></div>
        <div className="header-title"><img src="./titleLogo.png" width="170" height="110" alt="" /></div>
      </div>
      <div className="header-sub">
        <div className="header-contact">
          <span className="header-mail">
            <img src="./mailIcon.png " width="50"
              height="50" alt="" />
          </span>
        </div>
        <div className="header-menu">
          <span className="header__bar bar-01"></span>
          <span className="header__bar bar-02"></span>
          <span className="header__bar bar-03"></span>
        </div>
      </div>
    </div>

  )
}
export default Header
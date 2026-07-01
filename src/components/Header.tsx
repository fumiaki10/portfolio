import { useState, useEffect, useRef } from "react"

function Header() {
  const [isHidden, setIsHidden] = useState(false)
  const hideTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 0) {
        setIsHidden(false)

        if (hideTimerRef.current !== null) {
          window.clearTimeout(hideTimerRef.current)
        }

        return
      }

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
      }

      hideTimerRef.current = window.setTimeout(() => {
        setIsHidden(true)
      }, 50)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
      }
    }
  }, [])

  return (
    <div className={isHidden ? "header-content hidden" : "header-content"}>
      <div className="header-main">
        <div className="header-icon"></div>
        <div className="header-title">
          <img src="./titleLogo.png" width="170" height="110" alt="" />
        </div>
      </div>

      <div className="header-sub">
        <div className="header-contact">
          <span className="header-mail">
            <img src="./mailIcon.png" width="50" height="50" alt="" />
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

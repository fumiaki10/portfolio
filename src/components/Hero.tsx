function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* 左側：テキストエリア */}
        <div className="hero-content">
          <p className="hero-label">Frontend Engineer / Creator</p>

          <h1 className="hero-title">
            技術とクリエイティブで<br />
            心を動かす体験を
          </h1>

          <p className="hero-description">
            React×TypeScript×クリエイティブを武器に<br />
            ユーザーが「使いたい」と感じるプロダクトを届けます
          </p>

          <div className="hero-buttons">
            <a href="#works" className="btn btn-primary">作品を見る</a>
            <a
              href="https://github.com/fumiaki10/clipnote"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* 右側：ビジュアルエリア */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src="/clipnote-hero.png"
              alt="ClipNote アプリのスクリーンショット"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
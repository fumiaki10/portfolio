function Works() {
  return (
    <section className="works" id="works">
      <div className="works-container">
        {/* 左側：サイドバー */}
        <div className="works-sidebar">

          <h2 className="section-title">WORKS</h2>
          <p className="works-description">「自分が本当に使いたいもの」を形にした製作物です。技術力だけでなく、問題解決のプロセスと試行錯誤の記録も含めて紹介します</p>

          <div className="works-sidebar-tags">
            <span className="tag">React</span>
            <span className="tag">TypeScript</span>
            <span className="tag">Python</span>
          </div>
        </div>
        {/* 右側：メインエリア */}
        <div className="works-main">

          {/* メイン作品：ClipNote */}
          <div className="work-card main-card">
            <div className="work-image-wrapper">
              <img src="/clipnote-hero.png" alt="ClipNote" className="work-image" />
            </div>
            <div className="work-content">
              <h3 className="work-title">ClipNote</h3>
              <p className="work-text">
                Markdownファイルから情報を自動で抽出・整理するノート管理アプリ。本番環境でのデバック経験とLocalStorageを活用したデータ永続化を実装。
              </p>

              <div className="work-tags">
                <div className="tag">React</div>
                <div className="tag">TypeScript</div>
                <div className="tag">Vite</div>
                <div className="tag">Vercel</div>
              </div>
              <div className="work-link">
                <a href="https://clipnote-six.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Live Demo</a>
                <a href="https://github.com/fumiaki10/clipnote" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">GitHub</a>

              </div>
            </div>
          </div>

          {/* サブ作品群（横並び） */}
          <div className="sub-works-grid">
            <div className="work-card sub-card">
              <div className="work-content">
                <h3 className="work-title">フリマアプリ</h3>
                <p className="work-text">基本的なCRUD処理とユーザー認証を実装した商品売買プラットフォーム</p>
                <div className="work-tags">
                  <span className="tag">Ruby on Rails</span>
                </div>
              </div>
            </div>

            <div className="work-card sub-card">
              <div className="work-content">
                <h3 className="work-title">音声認識ツール</h3>
                <p className="work-text">録音データから文字おこしを行い、自動でGoogle検索まで実行っする効率化ツール</p>
                <div className="work-tags">
                  <span className="tag">Python</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Works

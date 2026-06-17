function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* 左側：自己紹介エリア */}
        <div className="about-content">
          <h2 className="section-title">ABOUT ME</h2>
          <p className="about-text">
            介護職として「人をサポートする」経験を積む中で、ITとクリエイティブの力を使えば、より多くの人の生活を豊かにできると気づき、エンジニアへの転身を決意しました。
          </p>
          <p className="about-text">
            ゲーム・アニメなどのオタク文化への深い理解と、動画編集・イラスト制作の経験を活かし、「ユーザーの心を動かすUI/UX」を追求するフロントエンドエンジニアを目指しています。
          </p>
        </div>

        {/* 右側：スキル一覧エリア */}
        <div className="skill-content">
          <h2 className="section-title">SKILLS</h2>

          <div className="skill-group">
            <p className="skill-category">Frontend</p>
            <div className="skill-tags">
              <span className="tag">React</span>
              <span className="tag">TypeScript</span>
              <span className="tag">JavaScript</span>
              <span className="tag">HTML</span>
              <span className="tag">CSS</span>
              <span className="tag">Vite</span>
              <span className="tag">Figma</span>
            </div>
          </div>

          <div className="skill-group">
            <p className="skill-category">Backend</p>
            <div className="skill-tags">
              <span className="tag">Ruby on Rails</span>
              <span className="tag">Python(基礎)</span>
            </div>
          </div>

          <div className="skill-group">
            <p className="skill-category">Creative & Tools</p>
            <div className="skill-tags">
              <span className="tag">動画編集</span>
              <span className="tag">Aviutl</span>
              <span className="tag">YMM4</span>
              <span className="tag">Git/GitHub</span>
            </div>
          </div>
        </div>
      </div>


    </section>
  )
}

export default About
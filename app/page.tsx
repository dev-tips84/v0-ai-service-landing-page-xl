import styles from "./page.module.css"

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>NeuralAI</div>
        <nav className={styles.nav}>
          <a href="#features" className={styles.navLink}>
            機能
          </a>
          <a href="#pricing" className={styles.navLink}>
            料金
          </a>
          <a href="#docs" className={styles.navLink}>
            ドキュメント
          </a>
          <button className={styles.ctaButton}>始める</button>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.badge}>次世代AIプラットフォーム</div>
        <h1 className={styles.heroTitle}>
          最速かつ最もパワフルな
          <br />
          AIプロダクト構築プラットフォーム
        </h1>
        <p className={styles.heroDescription}>
          業界最先端のモデルとツールで、変革的なAI体験を構築。思考のスピードで創造し、セキュリティを最前線に保ちます。
        </p>
        <div className={styles.buttonGroup}>
          <button className={styles.primaryButton}>今すぐ構築を始める</button>
          <button className={styles.secondaryButton}>APIドキュメント →</button>
        </div>
      </section>

      <section className={styles.trustedBy}>
        <h2 className={styles.trustedByTitle}>世界のトップ企業が信頼</h2>
        <div className={styles.logoGrid}>
          <div className={styles.companyLogo}>TechCorp</div>
          <div className={styles.companyLogo}>DataFlow</div>
          <div className={styles.companyLogo}>CloudNext</div>
          <div className={styles.companyLogo}>InnovateLab</div>
          <div className={styles.companyLogo}>FutureAI</div>
        </div>
      </section>

      <section className={styles.features} id="features">
        <div className={styles.featuresHeader}>
          <h2 className={styles.featuresTitle}>フラッグシップモデル</h2>
          <p className={styles.featuresDescription}>実世界のタスクに対応するパワフルな汎用モデル群を提供します</p>
        </div>

        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚀</div>
            <h3 className={styles.featureTitle}>Neural-5.0</h3>
            <p className={styles.featureDescription}>複雑なタスクに最適化された最もスマートなモデル</p>
            <ul className={styles.featureList}>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                テキストとビジョン対応
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                128Kコンテキストウィンドウ
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                最先端の推論能力
              </li>
            </ul>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>⚡</div>
            <h3 className={styles.featureTitle}>Neural-5.0 mini</h3>
            <p className={styles.featureDescription}>スピードとインテリジェンスのバランスが取れた手頃なモデル</p>
            <ul className={styles.featureList}>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                テキストとビジョン対応
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                高速レスポンス
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                コスト効率性
              </li>
            </ul>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>💎</div>
            <h3 className={styles.featureTitle}>Neural-5.0 nano</h3>
            <p className={styles.featureDescription}>低レイテンシータスクに最速かつ最もコスト効率的なモデル</p>
            <ul className={styles.featureList}>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                テキストとビジョン対応
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                超高速処理
              </li>
              <li className={styles.featureListItem}>
                <span className={styles.checkmark}>✓</span>
                リアルタイムアプリ最適化
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.capabilities}>
        <div className={styles.capabilitiesHeader}>
          <h2 className={styles.capabilitiesTitle}>強力な機能セット</h2>
          <p className={styles.capabilitiesDescription}>開発を加速させる包括的なツールとインテグレーション</p>
        </div>

        <div className={styles.capabilitiesGrid}>
          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>リアルタイム処理</h3>
            <p className={styles.capabilityDescription}>ミリ秒単位のレスポンスタイムで高速な応答を実現</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>エンタープライズセキュリティ</h3>
            <p className={styles.capabilityDescription}>SOC2準拠とエンドツーエンド暗号化で安全なデータ保護</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>高度な分析</h3>
            <p className={styles.capabilityDescription}>詳細なメトリクスとインサイトでパフォーマンスを最適化</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>マルチモーダル対応</h3>
            <p className={styles.capabilityDescription}>テキスト、画像、音声を統合的に処理可能</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>チームコラボレーション</h3>
            <p className={styles.capabilityDescription}>チーム全体で効率的にプロジェクトを管理</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>99.9% 稼働率保証</h3>
            <p className={styles.capabilityDescription}>堅牢なインフラで信頼性の高いサービス提供</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v6m0 6v6" />
                <path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24" />
                <path d="M1 12h6m6 0h6" />
                <path d="m4.93 19.07 4.24-4.24m5.66-5.66 4.24-4.24" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>カスタムファインチューニング</h3>
            <p className={styles.capabilityDescription}>独自のデータでモデルを最適化してパフォーマンス向上</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>スケーラブルインフラ</h3>
            <p className={styles.capabilityDescription}>需要に応じて自動的にスケールする柔軟なアーキテクチャ</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>豊富なAPI</h3>
            <p className={styles.capabilityDescription}>直感的で強力なAPIで簡単に統合可能</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>簡単なセットアップ</h3>
            <p className={styles.capabilityDescription}>数分でアカウント作成から本番デプロイまで完了</p>
          </div>

          <div className={styles.capabilityCard}>
            <div className={styles.capabilityIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>
            <h3 className={styles.capabilityTitle}>柔軟なデプロイ</h3>
            <p className={styles.capabilityDescription}>クラウド、オンプレミス、ハイブリッド環境に対応</p>
          </div>
        </div>
      </section>

      <section className={styles.pricing} id="pricing">
        <div className={styles.pricingHeader}>
          <h2 className={styles.pricingTitle}>シンプルで透明な料金プラン</h2>
          <p className={styles.pricingDescription}>ビジネスの規模に合わせて最適なプランを選択</p>
        </div>

        <div className={styles.pricingGrid}>
          <div className={styles.pricingCard}>
            <div className={styles.pricingCardHeader}>
              <h3 className={styles.pricingPlan}>スターター</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.priceAmount}>¥0</span>
                <span className={styles.pricePeriod}>/月</span>
              </div>
              <p className={styles.pricingSubtext}>個人開発者や小規模プロジェクトに最適</p>
            </div>
            <ul className={styles.pricingFeatures}>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                月間10,000リクエスト
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                基本的なモデルアクセス
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                コミュニティサポート
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                基本的なドキュメント
              </li>
            </ul>
            <button className={styles.pricingButton}>始める</button>
          </div>

          <div className={`${styles.pricingCard} ${styles.pricingCardFeatured}`}>
            <div className={styles.featuredBadge}>人気</div>
            <div className={styles.pricingCardHeader}>
              <h3 className={styles.pricingPlan}>プロフェッショナル</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.priceAmount}>¥49,800</span>
                <span className={styles.pricePeriod}>/月</span>
              </div>
              <p className={styles.pricingSubtext}>成長中の企業や本格的な開発に</p>
            </div>
            <ul className={styles.pricingFeatures}>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                月間100万リクエスト
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                すべてのモデルアクセス
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                優先サポート
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                高度な分析ダッシュボード
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                カスタムファインチューニング
              </li>
            </ul>
            <button className={styles.pricingButtonFeatured}>始める</button>
          </div>

          <div className={styles.pricingCard}>
            <div className={styles.pricingCardHeader}>
              <h3 className={styles.pricingPlan}>エンタープライズ</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.priceAmount}>カスタム</span>
              </div>
              <p className={styles.pricingSubtext}>大規模展開とミッションクリティカルなアプリケーションに</p>
            </div>
            <ul className={styles.pricingFeatures}>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                無制限リクエスト
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                専用インフラストラクチャ
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                24/7専任サポート
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                カスタムSLA保証
              </li>
              <li className={styles.pricingFeature}>
                <span className={styles.checkmark}>✓</span>
                オンプレミス展開オプション
              </li>
            </ul>
            <button className={styles.pricingButton}>お問い合わせ</button>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaCard}>
          <h2 className={styles.ctaTitle}>今日からAI構築を始めましょう</h2>
          <p className={styles.ctaDescription}>数分でアカウントを作成し、世界最先端のAIモデルへアクセス</p>
          <button className={styles.primaryButton}>無料で始める</button>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.copyright}>© 2025 NeuralAI. All rights reserved.</div>
          <div className={styles.footerLinks}>
            <a href="#privacy" className={styles.footerLink}>
              プライバシー
            </a>
            <a href="#terms" className={styles.footerLink}>
              利用規約
            </a>
            <a href="#contact" className={styles.footerLink}>
              お問い合わせ
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

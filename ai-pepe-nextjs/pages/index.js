import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="page">
      <div className="bg-wrap" aria-hidden="true">
        <img src="/ai-pepe-bg.svg" alt="AI Pepe background" className="bg-image" />
      </div>

      <main className="container">
        <header className="hero">
          <motion.h1 initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            AI PEPE ($AIP)
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.8}}>
            The First Coin That Memes Itself 🤖🐸
          </motion.p>
          <div className="cta">
            <a className="btn primary" href="#">🚀 Buy $AIP</a>
            <a className="btn outline" href="#">📄 Whitepaper</a>
            <a className="btn outline" href="#">💬 Join Community</a>
          </div>
        </header>

        <section className="about">
          <h2>About AI PEPE</h2>
          <p>AI PEPE is the digital evolution of the legendary meme frog — now powered by artificial intelligence. It’s not just a token, it’s a living meme engine that evolves with the internet and creates humor autonomously.</p>
        </section>

        <section className="tokenomics">
          <h2>Tokenomics</h2>
          <div className="cards">
            <div className="card">
              <h3>Meme Engine</h3>
              <p className="big">1%</p>
              <p>AI-generated memes</p>
            </div>
            <div className="card">
              <h3>Community</h3>
              <p className="big">2%</p>
              <p>Rewards for meme creators</p>
            </div>
            <div className="card">
              <h3>Liquidity</h3>
              <p className="big">97%</p>
              <p>Fair launch, no pre-mine</p>
            </div>
          </div>
        </section>

        <section className="roadmap">
          <h2>Roadmap</h2>
          <ul>
            <li><strong>Phase 1:</strong> Born from Code — Launch, memes, community</li>
            <li><strong>Phase 2:</strong> AI Gets Funny — AI meme bot, NFT memes</li>
            <li><strong>Phase 3:</strong> Global Meme Takeover — Listings, marketing, DAO</li>
            <li><strong>Phase 4:</strong> Singularity — AI PEPE becomes self-aware 😅</li>
          </ul>
        </section>

        <footer className="footer">
          <p>$AIP is for entertainment purposes only. But laughter is the real utility. 💚</p>
        </footer>
      </main>
    </div>
  )
}

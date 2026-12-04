
import './App.css';

function App() {
  // Try changing this message to personalize your website!
  const welcomeMessage = "You've made it.";

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="brand">
            <span className="brand-logo">EYARC</span>
            <span className="brand-divider"></span>
            <span className="brand-name">Launch Lab</span>
          </div>

          <span className="header-label">
            The EYARC Experience
          </span>
        </div>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">

            <div className="status">
              <span className="status-dot"></span>
              APPLICATION RUNNING
            </div>

            <h1>
              Hello, world.
              <span className="hero-highlight">
                {welcomeMessage}
              </span>
            </h1>

            <p className="hero-description">
              From a few lines of code to a website anyone
              can visit. Welcome to your frontend deployment
              experience.
            </p>

            {/* Deployment Journey */}
            <div className="deployment-flow">

              <div className="flow-card">
                <svg
                  viewBox="0 0 64 64"
                  className="flow-icon react-icon"
                  aria-hidden="true"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="2.5">
                    <ellipse cx="32" cy="32" rx="29" ry="11" />
                    <ellipse
                      cx="32" cy="32" rx="29" ry="11"
                      transform="rotate(60 32 32)"
                    />
                    <ellipse
                      cx="32" cy="32" rx="29" ry="11"
                      transform="rotate(120 32 32)"
                    />
                  </g>
                  <circle cx="32" cy="32" r="5" fill="currentColor" />
                </svg>

                <h3>React</h3>
                <span>Build</span>
              </div>

              <span className="flow-arrow" aria-hidden="true">→</span>

              <div className="flow-card">
                <svg
                  viewBox="0 0 24 24"
                  className="flow-icon github-icon"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 0C5.37 0 0 5.37 0 12c0 5.3
                    3.44 9.8 8.21 11.39.6.11.82-.26.82-.58
                    0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61
                    -4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76
                    -1.09-.75.08-.73.08-.73 1.2.08 1.84 1.23
                    1.84 1.23 1.07 1.83 2.81 1.3 3.49.99
                    .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33
                    -5.47-5.93 0-1.31.47-2.38 1.23-3.22
                    -.12-.3-.53-1.52.12-3.17 0 0 1.01-.32
                    3.3 1.23a11.5 11.5 0 016 0c2.29-1.55
                    3.3-1.23 3.3-1.23.65 1.65.24 2.87
                    .12 3.17.76.84 1.23 1.91 1.23 3.22
                    0 4.61-2.81 5.63-5.49 5.93.43.37
                    .82 1.1.82 2.22 0 1.61-.01 2.9-.01
                    3.29 0 .32.22.69.83.57C20.57 21.8
                    24 17.3 24 12 24 5.37 18.63 0 12 0z"
                  />
                </svg>

                <h3>GitHub</h3>
                <span>Store</span>
              </div>

              <span className="flow-arrow" aria-hidden="true">→</span>

              <div className="flow-card flow-card-final">
                <svg
                  viewBox="0 0 64 64"
                  className="flow-icon vercel-icon"
                  aria-hidden="true"
                >
                  <path
                    d="M32 5 L62 57 H2 Z"
                    fill="currentColor"
                  />
                </svg>

                <h3>Vercel</h3>
                <span>Deploy</span>
              </div>

            </div>
          </div>
        </section>

        {/* Learning Section */}
        <section className="learning-section">
          <div className="section-content">

            <div className="section-heading">
              <span className="eyebrow">THE DEPLOYMENT JOURNEY</span>
              <h2>From code to the internet.</h2>
              <p>
                Three technologies. Three different roles.
                One working website.
              </p>
            </div>

            <div className="learning-grid">

              <article className="learning-card">
                <span className="card-number">01</span>
                <h3>Build it.</h3>
                <p>
                  React helps developers turn their code
                  into interactive websites and applications.
                </p>
                <span className="card-technology">React</span>
              </article>

              <article className="learning-card">
                <span className="card-number">02</span>
                <h3>Store it.</h3>
                <p>
                  GitHub stores your source code, tracks changes,
                  and makes it easier to manage your projects.
                </p>
                <span className="card-technology">GitHub</span>
              </article>

              <article className="learning-card">
                <span className="card-number">03</span>
                <h3>Share it.</h3>
                <p>
                  Vercel builds and hosts your application,
                  making it accessible through a public URL.
                </p>
                <span className="card-technology">Vercel</span>
              </article>

            </div>

            {/* Customization Section */}
            <div className="customize-card">

              <div className="customize-content">
                <span className="eyebrow">YOUR NEXT STEP</span>
                <h2>Make it yours.</h2>
                <p>
                  Try changing the welcome message in
                  <code>src/App.jsx</code> and pushing your
                  changes to GitHub. Once Vercel redeploys
                  your application, your updated website
                  will be available online.
                </p>
              </div>

              <div className="code-preview">
                <div className="code-header">
                  <div className="window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <span>App.jsx</span>
                </div>

                <div className="code-body">
                  <div className="code-comment">
                    {'// Make this website yours!'}
                  </div>

                  <div>
                    <span className="code-keyword">const</span>
                    {' welcomeMessage ='}
                  </div>

                  <div className="code-string">
                    &nbsp;&nbsp;{JSON.stringify(welcomeMessage)};
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-logo">EYARC</span>
            <span>Experience</span>
          </div>

          <span className="footer-message">
            Learn. Build. Deploy.
          </span>
        </div>
      </footer>

    </div>
  );
}

export default App;

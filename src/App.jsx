import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [tunnelRunning, setTunnelRunning] = useState(true);
  const [selectedPort, setSelectedPort] = useState(3000);
  const [pingLatency, setPingLatency] = useState(18);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [tunnels, setTunnels] = useState([
    { id: 'tun_01', name: 'api-gateway', port: 3000, protocol: 'HTTPS', status: 'Online', publicUrl: 'https://gateway-x7.tunneldocs.dev' },
    { id: 'tun_02', name: 'auth-service', port: 8080, protocol: 'WSS', status: 'Online', publicUrl: 'wss://auth-sec.tunneldocs.dev' },
    { id: 'tun_03', name: 'database-ui', port: 5432, protocol: 'TCP', status: 'Idle', publicUrl: 'tcp://db-proxy.tunneldocs.dev:20455' }
  ]);

  // Simulação de oscilação de ping
  useEffect(() => {
    if (!tunnelRunning) return;
    const interval = setInterval(() => {
      setPingLatency(Math.floor(14 + Math.random() * 9));
    }, 3000);
    return () => clearInterval(interval);
  }, [tunnelRunning]);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const handleCreateTunnel = (e) => {
    e.preventDefault();
    const newTun = {
      id: `tun_${Date.now().toString().slice(-4)}`,
      name: `app-service-${selectedPort}`,
      port: selectedPort,
      protocol: 'HTTPS',
      status: 'Online',
      publicUrl: `https://svc-${selectedPort}.tunneldocs.dev`
    };
    setTunnels([newTun, ...tunnels]);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-group">
            <div className="logo-badge">⚡</div>
            <div>
              <span className="logo-title">Tunnel Docs</span>
              <span className="framework-tag">React + Vite</span>
            </div>
          </div>

          <nav className="header-nav">
            <button 
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Visão Geral
            </button>
            <button 
              className={`nav-btn ${activeTab === 'config' ? 'active' : ''}`}
              onClick={() => setActiveTab('config')}
            >
              Configuração & CLI
            </button>
            <button 
              className={`nav-btn ${activeTab === 'architecture' ? 'active' : ''}`}
              onClick={() => setActiveTab('architecture')}
            >
              Arquitetura
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <section className="hero-section">
          <div className="badge-pill">🚀 Framework: React Single Page Architecture</div>
          <h1>Documentação de Túneis & Proxies</h1>
          <p className="hero-desc">
            Interface SPA moderna e funcional criada dentro de <code>tunnel-docs/</code> com React e Vite para testes de túneis reversos, TLS termination e roteamento dinâmico.
          </p>
        </section>

        {/* Dynamic Tabs */}
        {activeTab === 'overview' && (
          <div className="content-grid">
            {/* Status Card */}
            <div className="glass-card status-card">
              <div className="card-header">
                <h3>Status do Daemon Local</h3>
                <span className={`status-pill ${tunnelRunning ? 'online' : 'offline'}`}>
                  {tunnelRunning ? '● ATIVO' : '○ DESCONECTADO'}
                </span>
              </div>
              <p className="card-sub">Controlador de túneis de desenvolvimento local</p>
              
              <div className="metrics-row">
                <div className="metric-box">
                  <span className="metric-label">Latência Atual</span>
                  <span className="metric-val">{tunnelRunning ? `${pingLatency} ms` : '--'}</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">Túneis Criados</span>
                  <span className="metric-val">{tunnels.length}</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">Criptografia</span>
                  <span className="metric-val">TLS 1.3 / E2E</span>
                </div>
              </div>

              <div className="action-row">
                <button 
                  className={`btn-action ${tunnelRunning ? 'btn-danger' : 'btn-primary'}`}
                  onClick={() => setTunnelRunning(!tunnelRunning)}
                >
                  {tunnelRunning ? 'Parar Daemon' : 'Iniciar Daemon'}
                </button>
              </div>
            </div>

            {/* Quick Create Tunnel Form */}
            <div className="glass-card">
              <h3>Criar Novo Túnel de Teste</h3>
              <p className="card-sub">Exponha uma porta local instantaneamente</p>
              
              <form onSubmit={handleCreateTunnel} className="tunnel-form">
                <div className="form-group">
                  <label>Porta Local (Host)</label>
                  <input 
                    type="number" 
                    value={selectedPort} 
                    onChange={(e) => setSelectedPort(Number(e.target.value))}
                    min="1024"
                    max="65535"
                    className="input-field"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={!tunnelRunning}>
                  + Criar Túnel Seguro
                </button>
              </form>
            </div>

            {/* Active Tunnels List */}
            <div className="glass-card full-width">
              <h3>Túneis Ativos em Execução</h3>
              <div className="table-responsive">
                <table className="tunnels-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nome / Serviço</th>
                      <th>Porta Interna</th>
                      <th>Protocolo</th>
                      <th>URL Pública Gerada</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tunnels.map((tun, idx) => (
                      <tr key={tun.id}>
                        <td><code>{tun.id}</code></td>
                        <td className="font-semibold">{tun.name}</td>
                        <td><code>:{tun.port}</code></td>
                        <td><span className="protocol-tag">{tun.protocol}</span></td>
                        <td>
                          <span className="url-text">{tun.publicUrl}</span>
                        </td>
                        <td>
                          <button 
                            className="btn-copy"
                            onClick={() => copyToClipboard(tun.publicUrl, idx)}
                          >
                            {copiedIndex === idx ? '✓ Copiado' : 'Copiar URL'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'config' && (
          <div className="content-grid">
            <div className="glass-card full-width">
              <h3>Comandos CLI Rápidos</h3>
              <p className="card-sub">Use a ferramenta de linha de comando para iniciar túneis sem interface gráfica</p>

              <div className="code-example">
                <div className="code-title">Iniciar túnel HTTP na porta 3000</div>
                <pre><code>npx tunnel-cli http 3000 --subdomain=my-dev-api</code></pre>
              </div>

              <div className="code-example">
                <div className="code-title">Túnel seguro com autenticação básica</div>
                <pre><code>npx tunnel-cli http 8080 --auth="admin:supersecret"</code></pre>
              </div>

              <div className="code-example">
                <div className="code-title">Configurar arquivo tunnel.config.json</div>
                <pre><code>{`{
  "tunnels": {
    "web": { "port": 3000, "proto": "http" },
    "api": { "port": 5000, "proto": "http" }
  }
}`}</code></pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="content-grid">
            <div className="glass-card full-width">
              <h3>Arquitetura do Projeto</h3>
              <p className="card-sub">Visão geral da estrutura de pastas e componentes do framework</p>
              
              <div className="arch-tree">
                <pre><code>{`tunnel-docs/
├── package.json          # Dependências React + Vite
├── vite.config.js        # Configuração do Vite Bundler
├── index.html            # Ponto de entrada SPA
└── src/
    ├── main.jsx          # Bootstrap do React 18 DOM
    ├── App.jsx           # Componente Raiz funcional e reativo
    ├── App.css           # Estilos customizados e componentes
    └── index.css         # Design system, tokens e variáveis CSS`}</code></pre>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div>&copy; 2026 Tunnel Docs &bull; Desenvolvido com React + Vite</div>
      </footer>
    </div>
  );
}

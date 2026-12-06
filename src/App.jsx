import { useState } from "react";
import "./App.css";
import basketballImage from "./assets/basketball-api.png";
import coletaImage from "./assets/coleta-verde.png";
import bibliotecaImage from "./assets/biblioteca-api.png";

const projects = [
  {
    number: "01",
    title: "Basketball Backend API",
    category: "Desenvolvimento Backend",
    description:
      "API desenvolvida para gerenciamento de times e jogadores de basquete, com operações CRUD, relacionamentos entre entidades, validações e documentação.",
    technologies: ["NestJS", "TypeScript", "TypeORM", "SQLite", "Swagger"],
    image: "basketball",
    cover: basketballImage,
    github: "https://github.com/matheusg04/basketball-backend",
    secondaryGithub: "https://github.com/matheusg04/basketball-frontend",
    secondaryLabel: "Repositório do Frontend",
    details:
      "Projeto de desenvolvimento de uma API REST para gerenciamento de informações de basquete. A aplicação permite cadastrar, consultar, atualizar e excluir times e jogadores, mantendo o relacionamento entre essas entidades.",
    features: [
      "CRUD de times e jogadores",
      "Relacionamento entre times e jogadores",
      "Validações de dados",
      "Banco de dados SQLite",
      "Documentação e testes de endpoints com Swagger",
    ],
  },
  {
    number: "02",
    title: "Coleta Verde",
    category: "Desenvolvimento Web",
    description:
      "Aplicação web para localização de pontos de coleta de lixo eletrônico, com mapa interativo e recursos de busca.",
    technologies: ["Python", "Flask", "SQLite", "Leaflet", "JavaScript"],
    image: "green",
    cover: coletaImage,
    github: "https://github.com/matheusg04/lixo-eletronico",
    details:
      "Projeto voltado à sustentabilidade, permitindo que usuários encontrem pontos de coleta de lixo eletrônico em Porto Alegre. A aplicação utiliza um mapa interativo para facilitar a localização dos locais.",
    features: [
      "Busca de endereço por CEP",
      "Mapa interativo com pontos de coleta",
      "Filtros por tipo de resíduo",
      "Localização do ponto de coleta mais próximo",
      "Integração com serviços de mapas e endereços",
    ],
  },
  {
    number: "03",
    title: "Biblioteca API",
    category: "Desenvolvimento Backend",
    description:
      "API para gerenciamento de livros e empréstimos, com autenticação de usuários e regras de negócio.",
    technologies: ["Node.js", "Express", "JavaScript", "SQLite", "JWT"],
    image: "library",
    cover: bibliotecaImage,
    github: "https://github.com/matheusg04/biblioteca_api",
    details:
      "Projeto de desenvolvimento de uma API REST para gerenciamento de uma biblioteca. A aplicação possui autenticação de usuários, operações de gerenciamento de livros e controle de empréstimos.",
    features: [
      "Cadastro e autenticação de usuários",
      "Autenticação utilizando JWT",
      "Operações CRUD de livros",
      "Registro e gerenciamento de empréstimos",
      "Regra para impedir empréstimo de livros já emprestados",
    ],
  },
];

const skillGroups = [
  {
    title: "Linguagens de programação",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Desenvolvimento",
    skills: ["React", "Node.js", "NestJS", "Flask"],
  },
  {
    title: "Banco de dados",
    skills: ["SQLite"],
  },
  {
    title: "Ferramentas e análise de dados",
    skills: ["Git e GitHub", "Qlik Sense", "Machine Learning"],
  },
];

const softSkills = [
  "Trabalho em equipe",
  "Comunicação",
  "Resolução de problemas",
  "Organização",
  "Aprendizado contínuo",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  const openProject = (project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToProjects = () => {
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="header">
        <nav className="navbar container">
          <a
            href="#inicio"
            className="logo"
            onClick={() => {
              closeMenu();
              setSelectedProject(null);
            }}
          >
            MATHEUS<span>.DEV</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            {[
              ["Início", "#inicio"],
              ["Sobre", "#sobre"],
              ["Projetos", "#projetos"],
              ["Habilidades", "#habilidades"],
              ["Contato", "#contato"],
            ].map(([label, href]) => (
              <a
                href={href}
                key={href}
                onClick={() => {
                  closeMenu();
                  setSelectedProject(null);
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        {selectedProject ? (
          <section className="project-detail-page section">
            <div className="container">
              <button
                className="back-projects"
                onClick={backToProjects}
              >
                ← Voltar aos projetos
              </button>

              <div className="project-detail">
                <div
                  className={`project-detail-image ${selectedProject.image}`}
                  style={{
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={selectedProject.cover}
                    alt={`Imagem demonstrativa de ${selectedProject.title}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      display: "block",
                      position: "absolute",
                      inset: 0,
                    }}
                  />
                </div>

                <div className="project-detail-content">
                  <span className="project-category">
                    {selectedProject.category}
                  </span>

                  <h1>{selectedProject.title}</h1>

                  <p style={{ fontSize: "12px", opacity: 0.75 }}>
                    Imagem demonstrativa da aplicação.
                  </p>

                  <p className="project-detail-description">
                    {selectedProject.details}
                  </p>

                  <div className="detail-section">
                    <h2>Funcionalidades</h2>

                    <ul className="feature-list">
                      {selectedProject.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-section">
                    <h2>Tecnologias utilizadas</h2>

                    <div className="tech-list">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-github">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary project-detail-button"
                    >
                      Acessar repositório no GitHub ↗
                    </a>

                    {selectedProject.secondaryGithub && (
                      <a
                        href={selectedProject.secondaryGithub}
                        target="_blank"
                        rel="noreferrer"
                        className="secondary-repository"
                      >
                        {selectedProject.secondaryLabel} ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="hero section" id="inicio">
              <div className="container hero-content">
                <div className="hero-text">
                  <div className="status">
                    <span className="status-dot"></span>
                    Portfólio profissional • 2026
                  </div>

                  <p className="eyebrow">
                    OLÁ, SEJA BEM-VINDO(A)
                  </p>

                  <h1>
                    Olá, sou <span>Matheus.</span>
                    <br />
                    Tecnologia, desenvolvimento e dados.
                  </h1>

                  <h2>
                    Desenvolvimento de Software
                    <br />
                    <span>
                      Ciência de Dados e Inteligência Analítica
                    </span>
                  </h2>

                  <p className="hero-description">
                    Sou formado em Ciência de Dados e Inteligência Analítica
                    pelo UniSenac e atualmente curso Análise e Desenvolvimento
                    de Sistemas. Tenho interesse tanto em desenvolvimento de
                    software quanto em análise de dados, buscando aplicar
                    programação e tecnologia na construção de soluções
                    práticas.
                  </p>

                  <div className="hero-buttons">
                    <a href="#projetos" className="btn btn-primary">
                      Conhecer projetos <span>↗</span>
                    </a>

                    <a href="#sobre" className="btn btn-outline">
                      Sobre mim
                    </a>
                  </div>

                  <div className="hero-social">
                    <span>UniSenac • Formação em tecnologia</span>
                    <span className="social-line"></span>
                    <span className="social-label">TI • DADOS • IA</span>
                  </div>
                </div>

                <div className="hero-visual">
                  <div className="visual-glow"></div>

                  <div className="code-window">
                    <div className="window-top">
                      <div className="window-dots">
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>

                      <span>developer.js</span>
                    </div>

                    <div className="code-content">
                      <p>
                        <span className="code-purple">const</span> developer = {"{"}
                      </p>

                      <p className="indent">
                        name: <span className="code-green">"Matheus"</span>,
                      </p>

                      <p className="indent">
                        education: <span className="code-green">"ADS"</span>,
                      </p>

                      <p className="indent">
                        background: <span className="code-green">"Data Science"</span>,
                      </p>

                      <p className="indent">interests: [</p>

                      <p className="indent-2">
                        <span className="code-yellow">"Development"</span>,
                      </p>

                      <p className="indent-2">
                        <span className="code-yellow">"Data"</span>,
                      </p>

                      <p className="indent-2">
                        <span className="code-yellow">"AI"</span>
                      </p>

                      <p className="indent">],</p>

                      <p className="indent">
                        learning: <span className="code-purple">true</span>
                      </p>

                      <p>{"};"}</p>

                      <br />

                      <p className="code-comment">
                        // Transformando ideias em soluções.
                      </p>

                      <p>
                        <span className="code-purple">export default</span>{" "}
                        developer;
                      </p>
                    </div>
                  </div>

                  <div className="floating-tag tag-one">
                    {"{ }"} JavaScript
                  </div>

                  <div className="floating-tag tag-two">
                    SQL · Python
                  </div>
                </div>
              </div>

              <a href="#sobre" className="scroll-indicator">
                <span></span>
                Role para explorar
              </a>
            </section>

            <section className="about section" id="sobre">
              <div className="container">
                <div className="section-heading">
                  <p className="eyebrow">
                    CONHEÇA MINHA TRAJETÓRIA
                  </p>

                  <h2>
                    Sobre <span>mim</span>
                  </h2>

                  <p>
                    Formação, interesses e experiências acadêmicas.
                  </p>
                </div>

                <div className="about-grid">
                  <div className="about-text">
                    <h3>
                      Construindo conhecimentos através da tecnologia.
                    </h3>

                    <p>
                      Sou formado em Ciência de Dados e Inteligência Analítica
                      pelo UniSenac, formação na qual desenvolvi conhecimentos
                      em análise de dados, programação e aprendizado de
                      máquina.
                    </p>

                    <p>
                      Atualmente curso Análise e Desenvolvimento de Sistemas
                      na mesma instituição, ampliando meus conhecimentos em
                      desenvolvimento de aplicações, APIs, bancos de dados e
                      engenharia de software.
                    </p>

                    <p>
                      Gosto de aprender novas tecnologias, trabalhar na
                      resolução de problemas e transformar ideias em soluções
                      práticas.
                    </p>
                  </div>

                  <div className="education-card">
                    <div className="education-icon">01</div>

                    <div>
                      <span className="card-label">
                        FORMAÇÃO CONCLUÍDA
                      </span>

                      <h3>
                        Ciência de Dados e Inteligência Analítica
                      </h3>

                      <p>
                        UniSenac – Centro Universitário Senac RS
                      </p>
                    </div>

                    <div className="education-divider"></div>

                    <div className="education-icon">02</div>

                    <div>
                      <span className="card-label">
                        EM ANDAMENTO
                      </span>

                      <h3>
                        Análise e Desenvolvimento de Sistemas
                      </h3>

                      <p>
                        UniSenac – Centro Universitário Senac RS
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="projects section" id="projetos">
              <div className="container">
                <div className="section-heading">
                  <p className="eyebrow">MEU TRABALHO</p>

                  <h2>
                    Projetos em <span>destaque</span>
                  </h2>

                  <p>
                    Alguns dos projetos desenvolvidos durante minha
                    trajetória acadêmica.
                  </p>
                </div>

                <div className="projects-grid">
                  {projects.map((project) => (
                    <article
                      className={`project-card ${
                        project.number === "01" ? "featured" : ""
                      }`}
                      key={project.number}
                    >
                      <div
                        className={`project-preview ${project.image}`}
                        style={{
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <img
                          src={project.cover}
                          alt={`Imagem demonstrativa de ${project.title}`}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            display: "block",
                            position: "absolute",
                            inset: 0,
                          }}
                        />
                      </div>

                      <div className="project-info">
                        <span className="project-category">
                          {project.category}
                        </span>

                        <h3>{project.title}</h3>

                        <small style={{ opacity: 0.75 }}>
                          Imagem demonstrativa
                        </small>

                        <p>{project.description}</p>

                        <div className="tech-list">
                          {project.technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <div className="project-footer">
                          <button
                            className="project-detail-button"
                            onClick={() => openProject(project)}
                          >
                            Ver detalhes <span>↗</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="skills section" id="habilidades">
              <div className="container">
                <div className="section-heading">
                  <p className="eyebrow">
                    CONHECIMENTOS TÉCNICOS
                  </p>

                  <h2>
                    Minhas <span>habilidades</span>
                  </h2>

                  <p>
                    Tecnologias e ferramentas utilizadas durante minha
                    formação e projetos.
                  </p>
                </div>

                <div className="skill-categories">
                  {skillGroups.map((group) => (
                    <div
                      className="skill-category"
                      key={group.title}
                    >
                      <h3>{group.title}</h3>

                      <div className="skills-grid">
                        {group.skills.map((skill) => (
                          <div className="skill-card" key={skill}>
                            <span className="skill-icon">⌘</span>

                            <div>
                              <h3>{skill}</h3>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="soft-skills">
                  <h3>Habilidades interpessoais</h3>

                  <div className="soft-skills-list">
                    {softSkills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="contact section" id="contato">
              <div className="container">
                <div className="contact-box">
                  <p className="eyebrow">
                    VAMOS CONVERSAR?
                  </p>

                  <h2>
                    Vamos conectar <span>ideias.</span>
                  </h2>

                  <p>
                    Estou aberto a novas oportunidades, conexões e experiências
                    na área de tecnologia.
                  </p>

                  <div className="contact-buttons">
                    <a
                      href="mailto:matheusgantepenta@gmail.com"
                      className="btn btn-primary"
                    >
                      Enviar e-mail ↗
                    </a>

                    <a
                      href="https://github.com/matheusg04"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      GitHub ↗
                    </a>

                    <a
                      href="https://www.linkedin.com/in/matheus-gante-pinto-2232b227b/"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <a
            href="#inicio"
            className="logo"
            onClick={() => setSelectedProject(null)}
          >
            MATHEUS<span>.DEV</span>
          </a>

          <p>Desenvolvido por Matheus · 2026</p>

          <a
            href="#inicio"
            className="back-top"
            onClick={() => setSelectedProject(null)}
          >
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
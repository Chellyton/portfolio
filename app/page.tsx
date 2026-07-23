import { IconBrandWhatsapp } from "@tabler/icons-react";
import Image from "next/image";

const whatsappUrl =
  "https://wa.me/5561981075351?text=Ol%C3%A1%2C%20Chellyton!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto%20de%20site.";

const projects = [
  {
    number: "01",
    title: "Danielle Mesquita",
    label: "Advocacia estratégica",
    description:
      "Uma presença digital sóbria e acolhedora, pensada para comunicar autoridade jurídica sem perder proximidade com o cliente.",
    url: "https://danielle-mesquita-advocacia.vercel.app/",
    domain: "danielle-mesquita-advocacia.vercel.app",
    accent: "violet",
  },
  {
    number: "02",
    title: "Renato Silva",
    label: "Advocacia especializada",
    description:
      "Site institucional com leitura clara, navegação objetiva e uma apresentação profissional que inspira confiança desde o primeiro contato.",
    url: "https://renato-silva-advocacia.vercel.app/",
    domain: "renato-silva-advocacia.vercel.app",
    accent: "electric",
  },
  {
    number: "03",
    title: "Almeida & Rodrigues",
    label: "Escritório de advocacia",
    description:
      "Experiência digital elegante para um escritório que precisava apresentar suas áreas de atuação com clareza, credibilidade e presença.",
    url: "https://advocacia-almeida-rodrigues.vercel.app/",
    domain: "advocacia-almeida-rodrigues.vercel.app",
    accent: "magenta",
  },
];

const services = [
  {
    number: "01",
    title: "Sites responsivos",
    text: "Experiências pensadas primeiro para o celular e refinadas para funcionar com a mesma qualidade em qualquer tela.",
  },
  {
    number: "02",
    title: "Design com propósito",
    text: "Interfaces modernas que transformam a identidade da sua marca em uma presença digital clara, memorável e confiável.",
  },
  {
    number: "03",
    title: "Código bem construído",
    text: "Desenvolvimento focado em organização, performance e facilidade de evolução — do primeiro acesso ao próximo lançamento.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Chellyton — início">
          <span className="brand-mark">C</span>
          <span>Chellyton</span>
        </a>

        <nav aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>

        <a
          className="header-link header-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Conversar com Chellyton pelo WhatsApp"
        >
          <IconBrandWhatsapp size={17} stroke={1.8} aria-hidden="true" />
          WhatsApp
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            Disponível para novos projetos
          </div>

          <h1>
            Sites que transformam
            <span> presença em confiança.</span>
          </h1>

          <p className="hero-lead">
            Sou Chellyton, formando em Engenharia de Software e desenvolvedor
            web. Crio experiências digitais modernas, responsivas e pensadas
            para fazer negócios serem vistos — e lembrados.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Explorar projetos <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/Chellyton"
              target="_blank"
              rel="noreferrer"
            >
              Ver meu código <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>03</dt>
              <dd>Sites publicados</dd>
            </div>
            <div>
              <dt>1:1</dt>
              <dd>Processo colaborativo</dd>
            </div>
            <div>
              <dt>∞</dt>
              <dd>Vontade de evoluir</dd>
            </div>
          </dl>
        </div>

        <div className="portrait-column" aria-label="Retrato de Chellyton">
          <div className="portrait-glow" />
          <div className="portrait-frame">
            <Image
              src="/chellyton-portrait.png"
              alt="Chellyton, desenvolvedor web e formando em Engenharia de Software"
              width={1024}
              height={1536}
              priority
              unoptimized
              sizes="(min-width: 1020px) 430px, 88vw"
            />
            <span className="portrait-corner portrait-corner-top" />
            <span className="portrait-corner portrait-corner-bottom" />
          </div>
          <div className="portrait-note">
            <span>Engenharia de Software</span>
            <strong>Desenvolvimento com visão de produto.</strong>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projetos">
        <div className="section-heading">
          <div>
            <p className="section-kicker">/ Trabalhos selecionados</p>
            <h2>Projetos que já estão no mundo.</h2>
          </div>
          <p>
            Cada projeto combina estratégia, clareza e execução para construir
            uma presença digital alinhada ao negócio.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className={`project-preview accent-${project.accent}`}>
                <div className="browser-bar" aria-hidden="true">
                  <div className="browser-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="browser-address">{project.domain}</div>
                  <span className="browser-live">LIVE</span>
                </div>

                <div className="preview-viewport">
                  <div className="preview-fallback" aria-hidden="true">
                    <span>{project.number}</span>
                    <strong>{project.title}</strong>
                    <small>Visualização do projeto</small>
                  </div>
                  <iframe
                    src={project.url}
                    title={`Preview do projeto ${project.title}`}
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="project-info">
                <div className="project-number">{project.number}</div>
                <div className="project-copy">
                  <p>{project.label}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags" aria-label="Características">
                    <span>UI/UX</span>
                    <span>Responsivo</span>
                    <span>Front-end</span>
                  </div>
                </div>
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Abrir o site ${project.title} em uma nova aba`}
                >
                  <span>Visitar site</span>
                  <b aria-hidden="true">↗</b>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="sobre">
        <div className="about-intro">
          <p className="section-kicker">/ Como eu trabalho</p>
          <h2>
            Engenharia no raciocínio.
            <span> Intenção em cada detalhe.</span>
          </h2>
          <p>
            Não construo apenas páginas bonitas. Entendo o objetivo, organizo a
            informação e transformo cada decisão em uma experiência simples
            para quem acessa e valiosa para quem contrata.
          </p>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <article key={service.number}>
              <span>{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section" id="contato">
        <div className="cta-orbit" aria-hidden="true" />
        <p className="section-kicker">/ Seu próximo site pode começar aqui</p>
        <h2>
          Tem uma ideia?
          <span> Vamos colocar no ar.</span>
        </h2>
        <p>
          Se você procura alguém com olhar de produto, base técnica e atenção ao
          que realmente comunica valor, vamos conversar.
        </p>
        <a
          className="button button-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Conversar com Chellyton sobre um projeto pelo WhatsApp"
        >
          <IconBrandWhatsapp size={19} stroke={1.8} aria-hidden="true" />
          Conversar sobre meu projeto
        </a>
      </section>

      <footer>
        <a className="brand" href="#inicio" aria-label="Voltar ao início">
          <span className="brand-mark">C</span>
          <span>Chellyton</span>
        </a>
        <p>Desenvolvedor web · Engenharia de Software</p>
        <a
          href="https://github.com/Chellyton"
          target="_blank"
          rel="noreferrer"
        >
          github.com/Chellyton <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  );
}

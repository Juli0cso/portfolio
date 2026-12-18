/* Pré-renderização do conteúdo para quem lê o site sem JavaScript: buscadores,
   prévias de link e as IAs de triagem de currículo.

   O HTML é montado a partir dos MESMOS arquivos de dados que o React usa
   (src/data), então os dois nunca divergem. Ele vai dentro de #root no build;
   quando o JS carrega, o createRoot().render() substitui tudo pelo app
   interativo. Não há hidratação, de propósito: o app lê window/localStorage na
   montagem e animações dependem do cliente, e uma hidratação com diferença
   entre servidor e cliente custaria mais do que entrega. */
import { certificates, experiences, languages, projects, skills } from '../src/data/portfolio'
import { expojud } from '../src/data/events'

const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!))
const list = (items: string[]) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`

export const SITE = {
  url: 'https://julio-cesar.dev/',
  name: 'Júlio César Sousa Oliveira',
  title: 'Júlio César | Backend Java Developer',
  description: 'Desenvolvedor backend Java (Spring Boot, APIs REST) e automação com n8n e IA aplicada. Estagiário na Defensoria Pública do DF, apresentou o Lume na ExpoJud 2026. Engenharia da Computação, formatura em jul/2027.',
  image: 'https://julio-cesar.dev/og-image.jpg',
  email: 'jc.nizuu@gmail.com',
  phone: '+55 (61) 98569-5532',
  github: 'https://github.com/Juli0cso',
  linkedin: 'https://www.linkedin.com/in/juli0cso/',
}

export function prerenderContent() {
  const skillGroups: [string, string][] = [['backend', 'Backend & Dados'], ['automacao', 'Automação & IA'], ['infra', 'Infra & DevOps'], ['frontend', 'Frontend & Design'], ['outros', 'IoT e hardware']]
  return `<div class="prerender">
<header><p><strong>${esc(SITE.name)}</strong></p>
<nav><a href="#skills">Skills</a> · <a href="#projects">Projetos</a> · <a href="#experience">Experiência</a> · <a href="#eventos">Eventos</a> · <a href="#certificates">Certificados</a> · <a href="#contact">Contato</a> · <a href="/curriculo-julio-cesar.pdf">Currículo (PDF)</a></nav></header>
<main>
<section id="home"><h1>${esc(SITE.name)}</h1>
<p>Backend Java Developer · Automação &amp; Integrações · DevOps Jr</p>
<p>Estudante do 9º semestre de Engenharia da Computação (formatura em jul/2027), focado em backend Java, Spring Boot, APIs REST, automação com n8n e IA aplicada. Aberto a vagas júnior e trainee. Brasília, DF.</p>
<p><a href="#eventos">Apresentei o Lume na ExpoJud 2026</a></p></section>

<section id="skills"><h2>Skills</h2>
${skillGroups.map(([key, label]) => `<h3>${esc(label)}</h3>${list(skills.filter((skill) => skill.category === key).map((skill) => skill.name))}`).join('\n')}
<p>Idiomas: ${esc(languages.join(', '))}.</p></section>

<section id="projects"><h2>Projetos</h2>
${projects.map((project) => `<article><h3>${esc(project.title)}</h3>
<p>${esc(project.description)}</p>
${project.metrics ? list(project.metrics.map((metric) => `${metric.value}: ${metric.label}`)) : ''}
${list(project.highlights)}
${project.link ? `<p><a href="${esc(project.link)}">${esc(project.link)}</a></p>` : ''}</article>`).join('\n')}</section>

<section id="experience"><h2>Experiência</h2>
${experiences.map((experience) => `<article><h3>${esc(experience.role)}</h3>
<p>${esc(experience.company)} · ${esc(experience.date)}</p>
${list(experience.items)}</article>`).join('\n')}</section>

<section id="${esc(expojud.id)}"><h2>${esc(expojud.title)}</h2>
<p>${esc(expojud.subtitle)}</p>
${expojud.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('\n')}
${list(expojud.stats.map((stat) => `${stat.value} ${stat.label}`))}
<h3>${esc(expojud.product.name)}</h3>
<p>${esc(expojud.product.description)} Minha parte: ${esc(expojud.product.contributions.map((item) => item.title.toLowerCase()).join(' e '))}.</p>
${list(expojud.product.modules.map((module) => `${module.name}: ${module.description}`))}</section>

<section id="certificates"><h2>Certificados</h2>
${list(certificates.map((certificate) => `${certificate.title} · ${certificate.issuer} · ${certificate.date}`))}</section>

<section id="education"><h2>Formação</h2>
<p>Engenharia da Computação · UniCEUB, Brasília · 9º semestre · formatura prevista para julho/2027.</p></section>

<section id="contact"><h2>Contato</h2>
<p>E-mail: <a href="mailto:${SITE.email}">${SITE.email}</a> · Telefone: <a href="tel:+5561985695532">${esc(SITE.phone)}</a></p>
<p><a href="${SITE.linkedin}">LinkedIn</a> · <a href="${SITE.github}">GitHub</a></p></section>
</main></div>`
}

/* Dados estruturados (schema.org/Person): ajudam buscador e ATS a entender
   quem é a pessoa, o cargo e onde trabalha. */
export function personJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url: SITE.url,
    image: SITE.image,
    jobTitle: 'Desenvolvedor Backend Java',
    email: `mailto:${SITE.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Brasília', addressRegion: 'DF', addressCountry: 'BR' },
    worksFor: { '@type': 'GovernmentOrganization', name: 'Defensoria Pública do Distrito Federal' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UniCEUB' },
    knowsAbout: skills.map((skill) => skill.name),
    knowsLanguage: ['pt-BR', 'es', 'en'],
    sameAs: [SITE.github, SITE.linkedin],
  }
  /* `<` escapado para o JSON nunca fechar a tag script antes da hora. */
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

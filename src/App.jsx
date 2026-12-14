// Links a preencher antes do lançamento.
const DISCORD_URL = '#'; // TODO: colocar o convite do Discord da Verbum
const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#' }, // TODO
  { label: 'Twitter', href: '#' }, // TODO
  { label: 'Instagram', href: '#' }, // TODO
  { label: 'Facebook', href: '#' }, // TODO
];

const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In erat metus, sagittis ut purus et, consectetur dignissim augue. Nullam iaculis, massa id venenatis facilisis, velit justo dignissim odio, sit amet pulvinar felis nibh non lacus.';
const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In erat metus, sagittis ut purus et, consectetur dignissim augue.';
const LOREM_TESTIMONIAL =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ullamcorper pretium eros, at malesuada metus porta at. Pellentesque eu efficitur.';

const btn =
  'inline-flex items-center justify-center rounded-full bg-violet px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a href="#inicio" className="text-xl font-semibold tracking-tight text-violet">
          verbum
        </a>
        <nav className="flex items-center gap-5 text-sm font-medium md:gap-10 md:text-base">
          <a href="#sobre" className="transition-opacity hover:opacity-60">Sobre nós</a>
          <a href="#oferecemos" className="transition-opacity hover:opacity-60">O que oferecemos?</a>
          <a href="#contato" className="transition-opacity hover:opacity-60">Contato</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-10 md:grid-cols-2 md:px-10 md:pt-20">
      <div>
        <h1 className="text-3xl font-bold leading-tight md:text-5xl">
          Ainda não dominou a arte de se expressar e se comunicar com eficiência?
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          Aqui você desenvolverá confiança, eloquência e impacto em suas apresentações, dominará a arte de se
          expressar e conquistará o palco!
        </p>
        <a href={DISCORD_URL} className={`${btn} mt-8`}>Vamos lá!</a>
      </div>
      <div className="flex aspect-square items-center justify-center rounded-[40px] bg-violet/10 text-sm text-violet">
        Imagem do topo (a enviar)
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="mx-auto max-w-6xl px-5 md:px-10">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] bg-white p-8 shadow-[2px_4px_17px_0px_#00000026] md:flex-row md:items-center md:p-12">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold md:text-3xl">Junte-se à comunidade da Verbum no Discord!</h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80">
            É grátis! E você pode entrar em contato com milhares de pessoas interessadas em melhorar a argumentação,
            a fala e a conversa.
          </p>
        </div>
        <a href={DISCORD_URL} className={`${btn} shrink-0`}>Junte-se a nós</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-10">
      <div className="order-2 md:order-1">
        <div className="flex aspect-[4/3] items-center justify-center rounded-[40px] bg-violet/10 text-sm text-violet">
          Foto (a enviar)
        </div>
      </div>
      <div className="order-1 md:order-2">
        <h2 className="text-2xl font-bold leading-tight md:text-4xl">
          Nós sabemos o quanto significa ser um bom comunicador
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">{LOREM_LONG}</p>
      </div>
    </section>
  );
}

function Offer() {
  const items = [
    { title: 'Nós queremos dar você a oportunidade para falar o que pensa', text: LOREM_SHORT },
    { title: 'Nós preparamos você para qualquer situação de fala', text: LOREM_LONG },
    { title: 'Entenda a fundo pontos essenciais sobre um bom discurso', text: LOREM_SHORT },
  ];

  return (
    <section id="oferecemos" className="mx-auto max-w-6xl px-5 py-20 md:px-10">
      <h2 className="text-center text-2xl font-bold md:text-4xl">O que temos a oferecer?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-[27px] bg-white p-8 shadow-[2px_4px_17px_0px_#00000026]">
            <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-4 leading-relaxed text-ink/80">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const people = [
    { name: 'Lúcia A.', initial: 'L' },
    { name: 'Mary', initial: 'M' },
  ];

  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-5 py-20 md:px-10">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-violet">Depoimentos</p>
      <h2 className="mt-3 text-center text-2xl font-bold md:text-4xl">O que nossos alunos falam sobre nós?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {people.map((person) => (
          <figure key={person.name} className="rounded-[27px] bg-white p-8 shadow-[2px_4px_17px_0px_#00000026]">
            <div className="flex items-center gap-4">
              <span className="font-script text-6xl leading-none text-violet" aria-hidden="true">“</span>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet/15 text-xl font-semibold text-violet">
                {person.initial}
              </div>
            </div>
            <blockquote className="mt-6 leading-relaxed text-ink/80">{LOREM_TESTIMONIAL}</blockquote>
            <figcaption className="mt-6 font-semibold">{person.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10">
      <div className="rounded-[64px] bg-violet px-8 py-20 text-center text-white md:px-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
          Pronto para falar com mais confiança?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
          Comece hoje a desenvolver sua voz, sua eloquência e sua argumentação com a Verbum.
        </p>
        <a href={DISCORD_URL} className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-violet transition-opacity hover:opacity-90">
          Vamos lá!
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="mx-auto max-w-6xl px-5 pb-10 md:px-10">
      <div className="flex flex-col items-center justify-between gap-6 border-t border-ink/15 pt-8 md:flex-row">
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-60">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-ink/70">© 2026 Verbum · Dicção, oratória e argumentação</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Community />
        <About />
        <Offer />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

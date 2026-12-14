import { FaBullhorn, FaUserTie, FaListCheck, FaDiscord, FaLinkedinIn, FaInstagram, FaXTwitter, FaFacebookF } from 'react-icons/fa6';

// Links a preencher antes do lançamento.
const DISCORD_URL = '#'; // TODO: colocar o convite do Discord da Verbum
const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#', Icon: FaFacebookF }, // TODO
  { label: 'Instagram', href: '#', Icon: FaInstagram }, // TODO
  { label: 'Twitter', href: '#', Icon: FaXTwitter }, // TODO
  { label: 'LinkedIn', href: '#', Icon: FaLinkedinIn }, // TODO
];

const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In erat metus, sagittis ut purus et, consectetur dignissim augue. Nullam iaculis, massa id venenatis facilisis, velit justo dignissim odio, sit amet pulvinar felis nibh non lacus.';
const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In erat metus, sagittis ut purus et, consectetur dignissim augue.';
const LOREM_TESTIMONIAL =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ullamcorper pretium eros, at malesuada metus porta at. Pellentesque eu efficitur.';

const BUTTON = 'grad-btn inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold text-white';
const BUTTON_CAPS = `${BUTTON} uppercase tracking-wider`;

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2" aria-label="Verbum, página inicial">
      <span className="relative block h-10 w-12" aria-hidden="true">
        <span className="absolute left-0 top-3 h-4 w-4 rounded-full bg-violet" />
        <span className="absolute left-3 top-0 h-6 w-6 rounded-full bg-gold" />
        <span className="absolute left-5 top-4 h-6 w-6 rounded-full bg-ink" />
      </span>
      <span className="font-script text-3xl leading-none text-ink">VERBUM</span>
    </a>
  );
}

function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6 md:px-12">
      <Logo />
      <nav className="flex items-center gap-6 text-sm font-medium text-ink md:gap-12 md:text-base">
        <a href="#sobre" className="transition-opacity hover:opacity-60">Sobre nós</a>
        <a href="#oferecemos" className="hidden transition-opacity hover:opacity-60 sm:inline">O que oferecemos?</a>
        <a href="#contato" className={`${BUTTON} px-6 py-2.5`}>Contato</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden rounded-bl-[120px] bg-hero">
      <Header />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-6 md:grid-cols-2 md:px-12 md:pb-28">
        <div>
          <h1 className="text-3xl font-bold uppercase leading-tight text-ink md:text-5xl">
            Ainda não dominou a arte de se expressar e se comunicar com eficiência?
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-ink/80">
            Aqui você desenvolverá confiança, eloquência e impacto em suas apresentações, dominará a arte de se
            expressar e conquistará o palco!
          </p>
          <a href={DISCORD_URL} className={`${BUTTON_CAPS} mt-10`}>Vamos lá!</a>
          <div className="mt-12 flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center text-violet transition-opacity hover:opacity-60"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Formas de gota do logo */}
        <div className="relative mx-auto h-[360px] w-full max-w-md md:h-[460px]" aria-hidden="true">
          <span className="absolute left-[4%] top-[32%] h-[46%] w-[48%] rounded-[50%_50%_0_50%] bg-violet" />
          <span className="absolute right-[6%] top-[4%] h-[46%] w-[40%] rounded-[50%_50%_50%_0] bg-gold" />
          <span className="absolute bottom-[2%] right-[8%] h-[42%] w-[40%] rounded-[50%_50%_50%_0] bg-ink" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="drift-bg text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-12">
        <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-full border-b-4 border-gold bg-white/5 text-sm text-white/60">
          Foto (a enviar)
        </div>
        <div>
          <h2 className="text-3xl font-semibold leading-snug md:text-4xl">
            Nós sabemos o quanto significa ser{' '}
            <span className="inline-block rounded-full border border-gold px-4 leading-snug">um bom comunicador</span>
          </h2>
          <p className="mt-8 text-justify text-base leading-relaxed text-white/80 hyphens-auto">{LOREM_LONG}</p>
        </div>
      </div>
    </section>
  );
}

function Satisfaction() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3">
      <div className="flex h-48 items-center justify-center bg-white/10 text-sm text-white/60 md:h-72">
        Imagem esquerda (a enviar)
      </div>
      <div className="flex h-40 flex-col items-center justify-center bg-gold px-8 text-center md:h-72">
        <p className="text-2xl font-medium leading-snug text-dark md:text-3xl">Nível de satisfação</p>
        <p className="text-2xl font-medium leading-snug text-dark md:text-3xl">de 98%</p>
      </div>
      <div className="flex h-48 items-center justify-center bg-white/10 text-sm text-white/60 md:h-72">
        Imagem direita (a enviar)
      </div>
    </section>
  );
}

function Offer() {
  const items = [
    { Icon: FaBullhorn, title: 'Nós queremos dar você a oportunidade para falar o que pensa', text: LOREM_SHORT },
    { Icon: FaUserTie, title: 'Nós preparamos você para qualquer situação de fala', text: LOREM_LONG },
    { Icon: FaListCheck, title: 'Entenda a fundo pontos essenciais sobre um bom discurso', text: LOREM_SHORT },
  ];

  return (
    <section id="oferecemos" className="bg-dark px-6 py-24 md:px-12">
      <h2 className="text-center text-3xl font-semibold text-gold md:text-4xl">O que temos a oferecer?</h2>
      <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-3">
        {items.map(({ Icon, title, text }) => (
          <article key={title} className="text-white">
            <Icon size={34} className="text-violet" aria-hidden="true" />
            <h3 className="mt-6 text-base font-semibold leading-snug">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="drift-bg px-6 py-24 text-center text-white md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:text-left">
        <div>
          <FaDiscord size={56} className="mx-auto text-white md:mx-0" aria-hidden="true" />
          <h2 className="mt-6 text-2xl font-semibold leading-snug md:text-3xl">
            Junte-se à comunidade da <span className="text-gold">Verbum</span> no Discord!
          </h2>
          <a href={DISCORD_URL} className={`${BUTTON_CAPS} mt-8`}>Junte-se a nós</a>
        </div>
        <p className="text-base leading-relaxed text-white/90">
          <span className="font-semibold">É grátis!</span> E você pode entrar em contato com milhares de pessoas
          interessadas em melhorar a argumentação, a fala e a conversa.
        </p>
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
    <section id="depoimentos" className="rounded-bl-[112px] rounded-tr-[112px] bg-page px-6 py-24 md:px-12">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-violet">Depoimentos</p>
      <h2 className="mt-3 text-center text-2xl font-semibold text-ink md:text-3xl">
        O que nossos alunos falam sobre nós?
      </h2>
      <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
        {people.map((person) => (
          <figure key={person.name} className="rounded-[27px] bg-white p-8 shadow-[2px_4px_17px_0px_#00000026]">
            <div className="flex items-center gap-3">
              <span className="font-script text-6xl leading-none text-violet" aria-hidden="true">“</span>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet/15 text-lg font-semibold text-violet">
                {person.initial}
              </div>
            </div>
            <blockquote className="mt-6 text-sm leading-relaxed text-ink/80">{LOREM_TESTIMONIAL}</blockquote>
            <figcaption className="mt-6 font-semibold text-ink">{person.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-12 flex justify-center gap-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-violet" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-dark px-6 py-24 text-center text-white md:px-12">
      <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
        Pronto para falar com mais confiança?
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
        Comece hoje a desenvolver sua voz, sua eloquência e sua argumentação com a Verbum.
      </p>
      <a href={DISCORD_URL} className={`${BUTTON_CAPS} mt-10`}>Vamos lá!</a>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="bg-dark px-6 pb-10 text-white md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-60"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-sm text-white/60">© 2026 Verbum · Dicção, oratória e argumentação</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Satisfaction />
        <Offer />
        <Community />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

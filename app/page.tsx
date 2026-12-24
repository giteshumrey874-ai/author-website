import Image from "next/image";
import BookShowcase from "./BookShowcase";

type Editions = { kindle?: string; paperback?: string; hardcover?: string };
type Book = { title: string; image: string; topic: string; description: string; editions?: Editions; other?: string; catalogueMatched?: boolean };

const books: Book[] = [
  { title: "The Hours We Fed the Machine", image: "/images/hours-we-fed-the-machine.png", topic: "Attention & modern life", description: "An interactive journey through attention, desire and the habits that quietly shape modern life.", editions: { kindle: "B0HWZXFLTL", paperback: "B0HWZYZZLJ", hardcover: "B0HWZX9MXJ" } },
  { title: "The Art of Not Caring", image: "/images/art-of-not-caring.jpg", topic: "Self-growth & freedom", description: "A thoughtful exploration of letting go of external approval, finding clarity and living freely.", editions: { kindle: "B0HXFWTVKD", paperback: "B0HXFF6JSZ" } },
  { title: "Overthinking: The Invisible Cage", image: "/images/4.png", topic: "Thought patterns", description: "Explore the looping thoughts that keep us stuck and learn to bring perspective to everyday worries.", editions: { paperback: "B0HC9Y9XN9" }, catalogueMatched: true, other: "https://books2read.com/u/3JQNeK" },
  { title: "Rewire Your Brain", image: "/images/1.png", topic: "Mindset & habits", description: "Reflect on the habits, focus and patterns behind your everyday decisions.", editions: { paperback: "B0GRB7CRHG" }, catalogueMatched: true, other: "https://books2read.com/u/3n6gBK" },
  { title: "The Psychology of Human Behaviour", image: "/images/2.png", topic: "Human nature", description: "Look beyond surface impressions and consider the emotions and experiences that shape our actions.", editions: { paperback: "B0GR9ZG6BW" }, catalogueMatched: true, other: "https://books2read.com/u/4A9n2p" },
  { title: "Money: Blessing, Curse or Mirror", image: "/images/3.png", topic: "Money & meaning", description: "Reflect on what your relationship with money reveals about your values and choices.", editions: { paperback: "B0GRC7STZT" }, catalogueMatched: true, other: "https://books2read.com/u/388BnV" },
];

const marketplaces = [
  { label: "India", host: "amazon.in" },
  { label: "UK", host: "amazon.co.uk" },
  { label: "Canada", host: "amazon.ca" },
  { label: "Australia", host: "amazon.com.au" },
  { label: "Germany", host: "amazon.de" },
  { label: "France", host: "amazon.fr" },
  { label: "Italy", host: "amazon.it" },
  { label: "Spain", host: "amazon.es" },
  { label: "Japan", host: "amazon.co.jp" },
  { label: "Netherlands", host: "amazon.nl" },
  { label: "Brazil", host: "amazon.com.br" },
  { label: "Mexico", host: "amazon.com.mx" },
  { label: "Sweden", host: "amazon.se" },
  { label: "Poland", host: "amazon.pl" },
  { label: "Belgium", host: "amazon.com.be" },
];

const searchUrl = (host: string, title: string) => "https://www." + host + "/s?" + new URLSearchParams({ k: title + " Gitesh Umrey" }).toString();
const productUrl = (host: string, asin: string) => "https://www." + host + "/dp/" + asin;
const preferredAsin = (book: Book) => book.editions?.kindle || book.editions?.paperback || book.editions?.hardcover;
const isPrintMarket = (host: string) => !["amazon.in", "amazon.com.br", "amazon.com.mx"].includes(host);
const isKindleMarket = (host: string) => !["amazon.se", "amazon.pl", "amazon.com.be"].includes(host);

function regionUrl(book: Book, host: string) {
  const asin = (isKindleMarket(host) && book.editions?.kindle) || (isPrintMarket(host) && (book.editions?.paperback || book.editions?.hardcover));
  return { url: asin ? productUrl(host, asin) : searchUrl(host, book.title), direct: Boolean(asin) };
}

function StoreLinks({ book }: { book: Book }) {
  const asin = preferredAsin(book);
  const formatLinks = book.editions ? Object.entries(book.editions).filter((entry): entry is [string, string] => Boolean(entry[1])) : [];
  return (
    <div className="mt-auto pt-6">
      <a href={asin ? productUrl("amazon.com", asin) : searchUrl("amazon.com", book.title)} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-between rounded-md bg-[#152e28] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#244a40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#152e28]">
        {asin ? "View on Amazon.com" : "Search on Amazon.com"} <span aria-hidden="true">↗</span>
      </a>
      {formatLinks.length > 0 && <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#405b4d]">
        {formatLinks.map(([label, value]) => <a key={label} href={productUrl("amazon.com", value)} target="_blank" rel="noopener noreferrer" className="capitalize underline decoration-[#a48c52] underline-offset-4 hover:text-[#10261f]">{label}</a>)}
      </div>}
      <div className="mt-5 border-t border-[#d8d0c1] pt-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5a5a4d]">Other Amazon stores</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {marketplaces.map(({label,host}) => {
            const region = regionUrl(book, host);
            return <a key={host} href={region.url} target="_blank" rel="noopener noreferrer" title={region.direct ? "Check " + label + " availability" : "Search Amazon " + label} className="rounded border border-[#ddd4c5] px-2 py-1 text-[11px] leading-5 text-[#34473d] transition hover:border-[#7a734f] hover:bg-[#eee7d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#152e28]">{label}</a>;
          })}
        </div>
        {!asin && <p className="mt-2 text-[11px] leading-relaxed text-[#676458]">Title search links while product IDs are being confirmed.</p>}
        {book.catalogueMatched && <p className="mt-2 text-[11px] leading-relaxed text-[#676458]">Paperback ID matched from a public book catalogue. Check availability on your marketplace.</p>}
        {book.other && <div className="mt-2"><a href={book.other} target="_blank" rel="noopener noreferrer" className="text-xs underline decoration-[#a48c52] underline-offset-4 text-[#405b4d]">Additional store options</a></div>}
      </div>
    </div>
  );
}

export default function Home() {
  const stories = [
    { motif: "attention", tagline: "Your attention is a choice, not a commodity.", message: "Follow Arun through the machinery of the feed. Make a choice, see what follows, then try one small experiment in your own life.", background: "#143a35", accent: "#e8c98e", glow: "#4f9080" },
    { motif: "freedom", tagline: "Care about what matters. Let the rest go.", message: "Through Tara’s story and letters from different lives, explore the difference between indifference and the freedom to stop living for other people’s approval.", background: "#193a34", accent: "#e0be8e", glow: "#a58352" },
    { motif: "cage", tagline: "A thought can be a door, not a prison.", message: "Notice the patterns that keep you reliving the past or fearing the future, and make room for purposeful action instead of another loop.", background: "#352b26", accent: "#e7bc78", glow: "#b67c31" },
    { motif: "brain", tagline: "Small habits can reshape your day.", message: "Explore the relationship between attention, reward, emotional wellbeing and everyday decisions. Begin with a habit you can practice and observe.", background: "#24354c", accent: "#c6d6f1", glow: "#6689bc" },
    { motif: "human", tagline: "Look beyond the reaction. Find the reason.", message: "Explore how emotions, attachment and expectations shape behavior, and why understanding your own response can matter as much as understanding others.", background: "#3c2d2c", accent: "#e5baa0", glow: "#a57869" },
    { motif: "money", tagline: "Money reflects the choices we make.", message: "Look at the beliefs, habits and decisions that drive financial behavior, and ask what prosperity would mean on your own terms.", background: "#333727", accent: "#e3ca8b", glow: "#91864b" },
  ] as const;
  const slides = books.map((book,i) => ({
    ...stories[i],
    title: book.title,
    image: book.image,
    topic: book.topic,
    url: preferredAsin(book) ? productUrl("amazon.com", preferredAsin(book)!) : searchUrl("amazon.com", book.title),
    linkLabel: preferredAsin(book) ? "View on Amazon.com" : "Search Amazon.com",
  }));
  return (
    <main id="home" className="min-h-screen bg-[#f7f3ea] text-[#1b2b24]">
      <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-[#d8d0c1] bg-[#f7f3ea]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-10">
          <a href="#home" className="font-serif text-xl font-bold tracking-tight sm:text-2xl">Gitesh Umrey<span className="ml-1 text-[#a18445]">.</span></a>
          <div className="flex gap-4 text-xs font-semibold uppercase tracking-widest sm:gap-7">
            <a href="#books" className="hover:text-[#967334]">Books</a><a href="#about" className="hover:text-[#967334]">About</a>
          </div>
        </div>
      </nav>
      <BookShowcase slides={slides} />
      <section id="books" aria-labelledby="books-title" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-10 sm:py-20">
        <div className="mb-11 border-b border-[#d8d0c1] pb-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#88703b]">The bookshelf</p>
          <h2 id="books-title" className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Choose your next read.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5e6357]">Start with Amazon.com, or choose another marketplace below each book. Availability varies by country and format.</p>
        </div>
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book.title} className="flex h-full flex-col overflow-hidden rounded-lg border border-[#ded5c7] bg-[#fffcf5] shadow-[0_5px_18px_rgba(57,44,24,0.05)]">
              <div className="flex h-[300px] items-center justify-center overflow-hidden bg-[#eae4d9] p-6 sm:h-[320px]">
                <Image src={book.image} alt={book.title + " front cover"} width={480} height={720} className="h-full w-auto max-w-full object-contain shadow-[8px_10px_20px_rgba(49,39,27,0.25)] transition-transform duration-500 hover:scale-[1.035] motion-reduce:transition-none motion-reduce:hover:scale-100" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#91783f]">{book.topic}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#1e3027]">{book.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586056]">{book.description}</p>
                <StoreLinks book={book} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-7 text-xs leading-relaxed text-[#656458]">Country links may lead to search or show a different format depending on local availability. Readers in India can purchase eligible Kindle editions on Amazon.com.</p>
      </section>
      <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-[#d8d0c1] bg-[#ede7d8]">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#88703b]">Behind the books</p>
          <h2 id="about-title" className="mt-4 font-serif text-4xl tracking-tight">Gitesh Kumar Umrey</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#4c594e]">I write about psychology, self-growth and the hidden patterns behind everyday thoughts and relationships. My aim is to make difficult ideas accessible to readers who want to understand themselves and others more thoughtfully.</p>
          <a href="#books" className="mt-7 inline-block text-sm font-semibold underline decoration-[#a48c52] underline-offset-4">Explore my books</a>
        </div>
      </section>
      <footer className="bg-[#152e28] px-6 py-7 text-center text-xs tracking-wider text-[#e0d6bd]">Gitesh Umrey · Official author website</footer>
    </main>
  );
}

import Image from "next/image";

type Book = {
  title: string;
  image?: string;
  topic: string;
  description: string;
  retailer?: string;
  retailerLabel?: string;
};

const books: Book[] = [
  {
    title: "The Illusion of Love",
    topic: "Relationships",
    description: "A story-driven exploration of attachment, expectations, and the stories we tell ourselves about the people we love.",
  },
  {
    title: "The Hours We Fed the Machine",
    topic: "Attention",
    description: "Follow a choice, trace its consequences, and try an experiment in how everyday habits shape our attention.",
    retailer: "https://www.iberlibro.com/9798154555262/Hours-Fed-Machine-Field-Guide/plp",
    retailerLabel: "Overseas paperback listing",
  },
  {
    title: "Overthinking: The Invisible Cage",
    image: "/images/4.png",
    topic: "Overthinking",
    description: "Explore the repeating thoughts that make it difficult to move forward.",
    retailer: "https://books2read.com/u/3JQNeK",
  },
  {
    title: "Rewire Your Brain",
    image: "/images/1.png",
    topic: "Habits",
    description: "Reflect on your habits, focus, and the patterns behind everyday choices.",
    retailer: "https://books2read.com/u/3n6gBK",
  },
  {
    title: "The Psychology of Human Behaviour",
    image: "/images/2.png",
    topic: "Human behaviour",
    description: "Look beyond first impressions and consider what shapes our actions.",
    retailer: "https://books2read.com/u/4A9n2p",
  },
  {
    title: "Money: Blessing, Curse or Mirror",
    image: "/images/3.png",
    topic: "Money",
    description: "Reflect on the beliefs and decisions behind your relationship with money.",
    retailer: "https://books2read.com/u/388BnV",
  },
];

function indiaSearch(title: string) {
  const query = new URLSearchParams({ k: title + " Gitesh Umrey" });
  return "https://www.amazon.in/s?" + query.toString();
}

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-[#090909] text-white">
      <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-zinc-800 bg-[#090909]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#home" className="text-lg font-bold tracking-wide">Gitesh Umrey</a>
          <div className="flex items-center gap-5 text-sm text-zinc-300 sm:gap-8">
            <a href="#featured" className="hover:text-yellow-400">Featured</a>
            <a href="#books" className="hover:text-yellow-400">Books</a>
            <a href="#about" className="hover:text-yellow-400">About</a>
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">Author · Creator · Thinker</p>
        <h1 className="mx-auto mt-7 max-w-5xl text-5xl font-bold leading-[1.05] sm:text-7xl lg:text-8xl">
          Understand your mind.<br/><span className="text-yellow-400">Understand your life.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          Stories and practical ideas about attention, relationships, human behaviour and the thoughts that shape our everyday lives.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#books" className="rounded-full bg-yellow-400 px-6 py-3 font-semibold text-black hover:bg-yellow-300">Explore the books</a>
          <a href="#featured" className="rounded-full border border-zinc-600 px-6 py-3 font-semibold hover:border-yellow-400">Featured book</a>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8" aria-labelledby="featured-title">
        <div className="grid overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 md:grid-cols-2">
          <div className="flex min-h-64 flex-col justify-center border-b border-zinc-800 bg-[#1b1514] px-8 py-12 sm:px-12 md:border-b-0 md:border-r">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-300">A story about what we see</p>
            <p className="mt-5 font-serif text-4xl leading-tight text-stone-100 sm:text-5xl">The Illusion<br/>of Love</p>
            <p className="mt-6 text-sm uppercase tracking-[0.22em] text-zinc-300">Gitesh Umrey</p>
          </div>
          <div className="p-8 sm:p-12">
            <p className="text-sm font-semibold text-yellow-400">Featured book · Relationships</p>
            <h2 id="featured-title" className="mt-3 text-3xl font-semibold">What did you just assume?</h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-300">
              On her fortieth wedding anniversary, a woman walks into a photo studio and asks for her husband to be removed from their wedding portrait.
            </p>
            <p className="mt-4 text-zinc-400">A single moment can lead us to imagine an entire marriage. This story asks us to look again.</p>
            <a href={indiaSearch("The Illusion of Love")} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-yellow-400 px-6 py-3 font-semibold text-black hover:bg-yellow-300">Find on Amazon India ↗</a>
            <p className="mt-3 text-xs text-zinc-400">Opens a search by title and author, rather than a verified purchase page.</p>
          </div>
        </div>
      </section>

      <section id="books" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8" aria-labelledby="books-title">
        <h2 id="books-title" className="text-4xl font-bold sm:text-5xl">Find the book for you.</h2>
        <p className="mt-4 max-w-xl text-zinc-400">Choose a topic that speaks to what you are thinking about right now.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book.title} className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
              <div className="flex aspect-[5/4] items-center justify-center bg-[#151515] p-5">
                {book.image ? (
                  <Image src={book.image} alt={book.title + " book cover"} width={500} height={700} className="max-h-full w-auto max-w-full object-contain drop-shadow-xl" />
                ) : (
                  <div className="rounded-lg border border-yellow-500/40 bg-[#20201b] p-6 text-center">
                    <p className="font-serif text-2xl text-stone-100">{book.title}</p>
                    <p className="mt-4 text-xs uppercase tracking-widest text-yellow-300">Gitesh Umrey</p>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">{book.topic}</p>
                <h3 className="mt-2 text-2xl font-semibold">{book.title}</h3>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-zinc-300">{book.description}</p>
                <div className="mt-auto flex flex-wrap gap-3">
                  <a href={indiaSearch(book.title)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-yellow-400/70 px-4 py-2 text-sm font-semibold text-yellow-300 hover:bg-yellow-400 hover:text-black">Search Amazon India ↗</a>
                  {book.retailer && <a href={book.retailer} target="_blank" rel="noopener noreferrer" className="rounded-full border border-zinc-600 px-4 py-2 text-sm text-zinc-200 hover:border-yellow-400">{book.retailerLabel || "Other store links"} ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-20 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">About the author</p>
        <h2 className="mt-4 text-3xl font-semibold">Gitesh Kumar Umrey</h2>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300">I write about psychology, self-growth and the hidden patterns behind everyday thoughts and relationships. My aim is to make complex ideas accessible to readers who want to understand themselves and others more thoughtfully.</p>
      </section>
      <footer className="border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-400">Gitesh Umrey · Author</footer>
    </main>
  );
}

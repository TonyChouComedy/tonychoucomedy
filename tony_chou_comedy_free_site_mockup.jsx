export default function TonyChouComedySite() {
  const nav = ["Main", "About", "Shows", "Learn Comedy", "Clips", "Press", "Club", "Contact"];

  const reviews = [
    {
      quote: "A stand-out exponent of stand-up comedy",
      source: "China Daily",
    },
    {
      quote: "Impressive! Tony is one of the stand-up OGs in Mainland China.",
      source: "CGTN",
    },
    {
      quote: "Tony is to bridge both Chinese and Western cultures through humor amid political tensions.",
      source: "BBC",
    },
    {
      quote: "He is the stand-up comedian who has gone global most frequently.",
      source: "China Entrepreneur",
    },
    {
      quote:
        "This combination of choirboy charm and calculated offensiveness has won Chou something of a cult following.",
      source: "The Atlantic",
    },
    {
      quote: "Tony Chou is one of China’s most talked about comedians.",
      source: "The Nation",
    },
  ];

  const posts = [
    "From Beijing to New York — the Humor Section Launches in NYC",
    "Saturday, Tony Chou Live in Sydney!",
    "Tony Chou Live in Sydney – Sydney Fringe Special",
    "Tony Chou’s Thailand Comedy Tour – Summer 2025",
    "Hello from Tony Chou",
  ];

  const socials = [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Threads", href: "#" },
    { label: "X", href: "#" },
    { label: "Email", href: "mailto:hello@example.com" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-lg font-semibold tracking-wide">Tony Chou Comedy</div>
            <div className="text-xs uppercase tracking-[0.25em] text-white/50">Global Stand-Up · Courses · Content</div>
          </div>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="main" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
              First Native Chinese Comedian to Tour the World in English
            </div>
            <h1 className="max-w-2xl text-5xl font-bold leading-tight md:text-7xl">
              Tony Chou
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Award-winning late-night co-host, bilingual stand-up comedian, and global comedy coach.
              Live shows, comedy courses, and online content in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#shows" className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:scale-[1.02]">
                View Shows
              </a>
              <a href="#learn-comedy" className="rounded-2xl border border-white/20 px-6 py-3 font-medium transition hover:bg-white/10">
                Learn Comedy
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-white/70">
              {socials.map((item) => (
                <a key={item.label} href={item.href} className="rounded-full border border-white/15 px-4 py-2 transition hover:bg-white/10">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_30%)]" />
              <div className="absolute inset-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-dashed border-white/20 p-6">
                  <div>
                    <div className="text-sm uppercase tracking-[0.3em] text-white/50">Featured</div>
                    <div className="mt-4 text-3xl font-semibold leading-tight">World-traveling comedy. Chinese roots. Global audience.</div>
                  </div>
                  <div className="space-y-3 text-sm text-white/70">
                    <div>• Stand-up shows</div>
                    <div>• Comedy bootcamps</div>
                    <div>• Media & press</div>
                    <div>• Booking & collaborations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-white/50">Subscribe</div>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Get Tony’s exclusive offers in your inbox</h2>
              </div>
            </div>
            <div className="flex max-w-2xl flex-col gap-4 md:flex-row">
              <input
                type="email"
                placeholder="Type your email…"
                className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-black/30 px-5 py-4 text-white outline-none placeholder:text-white/35"
              />
              <button className="rounded-2xl bg-white px-6 py-4 font-medium text-black transition hover:scale-[1.02]">
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <section id="press" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10">
            <div className="text-sm uppercase tracking-[0.3em] text-white/50">Media Reviews</div>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Press highlights</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.source} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 shadow-lg shadow-black/20">
                <div className="text-4xl leading-none text-white/30">“</div>
                <p className="mt-4 text-lg leading-8 text-white/85">{review.quote}</p>
                <div className="mt-6 text-sm uppercase tracking-[0.25em] text-white/45">{review.source}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-white/50">About</div>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">A Chinese comedian building a global audience in English</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
                Tony Chou performs stand-up across the U.S., China, the U.K., Australia, and Southeast Asia.
                He is known for cross-cultural comedy, bilingual storytelling, and helping new comedians develop strong material and stage presence.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Shows", "Live performances around the world"],
                ["Courses", "Online and in-person stand-up training"],
                ["Clips", "Short videos and performance highlights"],
                ["Contact", "Bookings, media, and collaborations"],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5">
                  <div className="text-lg font-semibold">{title}</div>
                  <div className="mt-2 text-sm leading-7 text-white/65">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="shows" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 text-sm uppercase tracking-[0.3em] text-white/50">Latest Posts</div>
          <div className="grid gap-5 md:grid-cols-2">
            {posts.map((post, index) => (
              <div key={post} className="group rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:bg-white/[0.05]">
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">Post {index + 1}</div>
                <h3 className="mt-3 text-xl font-semibold">{post}</h3>
                <p className="mt-3 text-white/65">A clean card layout for announcements, blog posts, tours, and updates.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="learn-comedy" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-white/50">Learn Comedy</div>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Comedy training for adults, students, and aspiring performers</h2>
                <p className="mt-6 text-lg leading-8 text-white/75">
                  This section can be adapted for bootcamps, online courses, private coaching, after-school programs, or bilingual stand-up training.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-black/25 p-8">
                <div className="space-y-5 text-white/80">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                    <div>8-week training camps and private coaching</div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                    <div>Video lessons, writing guidance, and stage practice</div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                    <div>Bilingual positioning for Mandarin and English audiences</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-white/50">Contact</div>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Bookings, media, and collaborations</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">
                Use this section for show bookings, press requests, workshop inquiries, and brand partnerships.
              </p>
            </div>
            <form className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="grid gap-4">
                <input className="rounded-2xl border border-white/15 bg-black/30 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Name" />
                <input className="rounded-2xl border border-white/15 bg-black/30 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Email" />
                <textarea rows={5} className="rounded-2xl border border-white/15 bg-black/30 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Message" />
                <button className="rounded-2xl bg-white px-6 py-4 font-medium text-black transition hover:scale-[1.02]">Send Message</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45">
        Tony Chou Comedy · Free static site mockup inspired by the structure of the current website
      </footer>
    </div>
  );
}

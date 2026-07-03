import Image from "next/image";
import { content } from "@/content/content";
import { fetchMediumRSS } from "@/lib/rss";

export default async function Home() {
  const writingItems = await fetchMediumRSS();

  return (
    <main className="min-h-screen bg-bg text-fg font-mono p-4 md:p-8">
      <div className="max-w-terminal mx-auto">

        {/* Boot sequence */}
        <div className="mb-6 text-fg-dim text-xs">
          <p>HUCKLE TERMINAL v2.0.0</p>
          <p>Copyright (c) 2026 Erik Huckle</p>
          <p>Loading profile data... <span className="text-fg">OK</span></p>
          <p>Establishing connections... <span className="text-fg">OK</span></p>
          <p className="mt-2">Type &apos;help&apos; for available commands or click any [link]</p>
        </div>

        {/* ASCII Header */}
        <pre className="text-fg text-xs md:text-sm leading-tight mb-6 overflow-x-auto">
{`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   ███████╗██████╗ ██╗██╗  ██╗                                ║
║   ██╔════╝██╔══██╗██║██║ ██╔╝                                ║
║   █████╗  ██████╔╝██║█████╔╝                                 ║
║   ██╔══╝  ██╔══██╗██║██╔═██╗                                 ║
║   ███████╗██║  ██║██║██║  ██╗                                ║
║   ╚══════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝                                ║
║                                                               ║
║   ██╗  ██╗██╗   ██╗ ██████╗██╗  ██╗██╗     ███████╗          ║
║   ██║  ██║██║   ██║██╔════╝██║ ██╔╝██║     ██╔════╝          ║
║   ███████║██║   ██║██║     █████╔╝ ██║     █████╗            ║
║   ██╔══██║██║   ██║██║     ██╔═██╗ ██║     ██╔══╝            ║
║   ██║  ██║╚██████╔╝╚██████╗██║  ██╗███████╗███████╗          ║
║   ╚═╝  ╚═╝ ╚═════╝  ╚═════╝╚═╝  ╚═╝╚══════╝╚══════╝          ║
║                                                               ║
║   Product Leader • Agent Builder • Writer                     ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`}
        </pre>

        {/* Now */}
        <section id="now" className="mb-8 scroll-mt-4">
          <p className="text-muted mb-2">$ cat ./now.txt</p>
          <div className="pl-4 space-y-1">
            {content.now.map((line, index) => (
              <p key={index}>
                <span className="text-muted">&gt;</span> {line}
              </p>
            ))}
          </div>
        </section>

        {/* Links */}
        <div className="mb-8">
          <p className="text-muted mb-2">$ ls -la ./links/</p>
          <div className="pl-4 space-y-1">
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [linkedin]
              </a>{" "}
              <span className="text-muted">-&gt; professional profile</span>
            </p>
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.github} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [github]
              </a>{" "}
              <span className="text-muted">-&gt; tronmongoose</span>
            </p>
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.longliveagents} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [longliveagents]
              </a>{" "}
              <span className="text-muted">-&gt; weekly agent-ops newsletter</span>
            </p>
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.medium} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [medium]
              </a>{" "}
              <span className="text-muted">-&gt; writing &amp; articles</span>
            </p>
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.youtube} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [youtube]
              </a>{" "}
              <span className="text-muted">-&gt; Erik Builds with AI</span>
            </p>
            <p>
              <span className="text-muted">drwxr-xr-x</span>{" "}
              <a href={content.links.twitter} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                [twitter]
              </a>{" "}
              <span className="text-muted">-&gt; @Beyourhuckberry</span>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <p className="text-muted mb-2">$ cat ./sections.txt</p>
          <div className="pl-4 flex flex-wrap gap-4">
            <a href="#projects" className="hover:bg-highlight px-1">[0] projects</a>
            <a href="/digest" className="hover:bg-highlight px-1">[1] weekly digest</a>
            <a href="#writing" className="hover:bg-highlight px-1">[2] writing</a>
            <a href="#linkedin" className="hover:bg-highlight px-1">[3] linkedin</a>
            <a href="#archive" className="hover:bg-highlight px-1">[4] archive</a>
          </div>
        </div>

        <div className="border-t border-border my-8"></div>

        {/* Projects Section */}
        <section id="projects" className="mb-8 scroll-mt-4">
          <p className="text-muted mb-2">$ ls ./projects/ --shipped</p>
          <pre className="text-fg-dim text-xs mb-4">
{`┌──────────────────────────────────────────────────────────────┐
│  PROJECTS                                                    │
└──────────────────────────────────────────────────────────────┘`}
          </pre>
          <div className="pl-4 space-y-4">
            {content.projects.map((project, index) => (
              <div key={index}>
                <p>
                  <span className="text-muted">[{String(index + 1).padStart(2, '0')}]</span>{" "}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-highlight px-1"
                  >
                    {project.title}
                  </a>
                </p>
                <p className="text-muted text-xs pl-5">{project.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-border my-8"></div>

        {/* Writing Section */}
        <section id="writing" className="mb-8 scroll-mt-4">
          <p className="text-muted mb-2">$ cat ./writing/recent.log</p>
          <pre className="text-fg-dim text-xs mb-4">
{`┌──────────────────────────────────────────────────────────────┐
│  RECENT ARTICLES                                             │
└──────────────────────────────────────────────────────────────┘`}
          </pre>
          <div className="pl-4 space-y-4">
            {writingItems.map((item, index) => (
              <div key={index} className="group">
                <p>
                  <span className="text-muted">[{String(index + 1).padStart(2, '0')}]</span>{" "}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-highlight px-1"
                  >
                    {item.title}
                  </a>
                </p>
                <p className="text-muted text-xs pl-5">
                  {item.date} | {item.excerpt}
                </p>
              </div>
            ))}
            <p className="mt-4">
              <span className="text-muted">$</span>{" "}
              <a href={content.links.medium} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                open medium --all
              </a>
            </p>
          </div>
        </section>

        <div className="border-t border-border my-8"></div>

        {/* LinkedIn Section */}
        <section id="linkedin" className="mb-8 scroll-mt-4">
          <p className="text-muted mb-2">$ cat ./linkedin/posts.log</p>
          <pre className="text-fg-dim text-xs mb-4">
{`┌──────────────────────────────────────────────────────────────┐
│  LINKEDIN POSTS                                              │
└──────────────────────────────────────────────────────────────┘`}
          </pre>
          <div className="pl-4 space-y-4">
            {content.linkedinPosts.map((post, index) => (
              <div key={index}>
                <p>
                  <span className="text-muted">[{String(index + 1).padStart(2, '0')}]</span>{" "}
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-highlight px-1"
                  >
                    {post.title}
                  </a>
                </p>
                <p className="text-muted text-xs pl-5">
                  {post.date} | {post.summary}
                </p>
              </div>
            ))}
            <p className="mt-4">
              <span className="text-muted">$</span>{" "}
              <a href={content.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                open linkedin --profile
              </a>
            </p>
          </div>
        </section>

        <div className="border-t border-border my-8"></div>

        {/* Archive Section */}
        <section id="archive" className="mb-8 scroll-mt-4">
          <p className="text-muted mb-2">$ ls ./archive/ --web3-era</p>
          <pre className="text-fg-dim text-xs mb-4">
{`┌──────────────────────────────────────────────────────────────┐
│  ARCHIVE                                                     │
└──────────────────────────────────────────────────────────────┘`}
          </pre>
          <div className="pl-4 space-y-4">
            <div>
              <p>
                <span className="text-muted">[01]</span>{" "}
                <a href={content.archive.oncyber.url} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                  {content.archive.oncyber.title}
                </a>
              </p>
              <p className="text-muted text-xs pl-5">{content.archive.oncyber.summary}</p>
            </div>
            <div>
              <p>
                <span className="text-muted">[02]</span>{" "}
                <a href={content.archive.seize.url} target="_blank" rel="noopener noreferrer" className="hover:bg-highlight px-1">
                  {content.archive.seize.title}
                </a>
              </p>
              <p className="text-muted text-xs pl-5">{content.archive.seize.summary}</p>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <div className="border border-border p-2">
                <Image
                  src="/media/punk2845.png"
                  alt="CryptoPunk #2845"
                  width={80}
                  height={80}
                  className="pixelated"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
              <p className="text-muted text-xs">CryptoPunk #2845</p>
            </div>
          </div>
        </section>

        <div className="border-t border-border my-8"></div>

        {/* Footer */}
        <footer className="text-muted text-xs">
          <p>$ exit</p>
          <p className="mt-2">Connection closed.</p>
          <p className="mt-4">
            <span className="text-fg-dim">───────────────────────────────────────</span>
          </p>
          <p className="mt-2">
            © 2026 Erik Huckle | Built with Next.js
          </p>
          <p className="mt-1">
            <span className="cursor">█</span>
          </p>
        </footer>

      </div>
    </main>
  );
}

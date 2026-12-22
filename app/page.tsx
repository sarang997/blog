import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { engineeringWork, projects, socialLinks } from "../lib/site-data";
import { getAllPosts, formatPostDate } from "../lib/content";
import { sitePath } from "../lib/site";

export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="home-main shell">
        <section className="intro" aria-label="Introduction">
          <img className="portrait" src={sitePath("/sarang.webp")} width="800" height="800" alt="Sarang Bhatnagar" />
          <div className="bio">
            <h1>I love building scalable systems and training machine learning models.</h1>
            <p>
              I’ve worked as a data engineer on pipelines that process large
              datasets. I’m also interested in statistical modelling, which I
              studied during my MSc in Statistics and Data Science at the University of Bath.
            </p>
            <p>
              I use Codex and Antigravity to try out ideas for apps, backend services
              and tools, and to run training experiments. I write here about what
              I’m building and learning.
            </p>
            <div className="profile-links">
              {socialLinks.map(link => (
                <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}>{link.label}</a>
              ))}
              <a href={sitePath("/dissertation.pdf")}>Dissertation (PDF)</a>
            </div>
          </div>
        </section>

        <div className="home-columns">
          <section aria-labelledby="writing-title">
            <h2 id="writing-title">Writing</h2>
            {posts.slice(0, 4).map(post => (
              <a className="entry" key={post.slug} href={sitePath("/writing/" + post.slug + "/")}>
                <span>{post.title}</span>
                <small><time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> · {post.readingTime}</small>
              </a>
            ))}
            <a className="more" href={sitePath("/writing/")}>All writing</a>
          </section>
          <section id="experience" aria-labelledby="work-title">
            <h2 id="work-title">Selected work</h2>
            <a className="entry" href={sitePath("/work/#research")}>
              <span>Comparing CNNs for audio classification</span>
              <small>MSc dissertation · University of Bath</small>
            </a>
            {engineeringWork.slice(0, 2).map(work => (
              <a className="entry" key={work.slug} href={sitePath("/work/#" + work.slug)}>
                <span>{work.title}</span>
                <small>{work.technologies.join(" · ")}</small>
              </a>
            ))}
            <a className="entry" href={sitePath("/work/#" + projects[0].slug)}>
              <span>{projects[0].title}</span>
              <small>{projects[0].technologies.join(" · ")}</small>
            </a>
            <a className="more" href={sitePath("/work/")}>All work and projects</a>
          </section>
        </div>

        <section id="about" className="personal-note" aria-labelledby="about-title">
          <h2 id="about-title">Chess and music</h2>
          <p>
            I play competitive chess and have an ECF rating of 2030. I’ve also studied
            Indian classical music and spent a fair bit of time producing music at home.
          </p>
          <a className="more" href="mailto:bhatnagar.sarang1@gmail.com">bhatnagar.sarang1@gmail.com</a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

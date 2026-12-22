import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { SoundExamples } from "./components/sound-examples";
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
            <h1>My background is in data engineering and statistics.</h1>
            <p>
              I spent three and a half years at Fliplearn and Knimbus. The part of
              data engineering I enjoy most is getting pipelines to work at scale.
              At Knimbus, I built a system that could process up to 140 MB of logs
              per second from hundreds of servers.
            </p>
            <p>
              I love trying out ideas with Codex and Antigravity. I’ve used them
              to build apps, backend services and tools for myself, and to train
              machine learning models.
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

        <section className="sound-study" aria-labelledby="study-title">
          <div className="study-copy">
            <p className="index-label">MSc research · University of Bath</p>
            <h2 id="study-title">Five seconds of birdsong</h2>
            <p>
              I got into audio through tabla and recording music at home. For my
              MSc in Statistics and Data Science, I wanted to see whether a deeper
              neural network could identify bird calls more accurately.
            </p>
            <p>
              I trained ResNet18 and ResNet50 on spectrograms like these. Each one shows five
              seconds of sound, with higher frequencies at the top. Look at the
              repeating pattern in the koel’s call, then compare it with rain.
            </p>
            <div className="profile-links">
              <a href={sitePath("/work/#research")}>Methods and results</a>
              <a href="https://github.com/sarang997/dissertation">Code and experiments</a>
            </div>
          </div>
          <SoundExamples directory={sitePath("/figures/audio/")} />
        </section>

        <div className="home-columns">
          <section id="experience" aria-labelledby="work-title">
            <h2 id="work-title">Selected work</h2>
            {engineeringWork.map(work => (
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

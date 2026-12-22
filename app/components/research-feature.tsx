import { sitePath } from "../../lib/site";

export function ResearchFeature({ detailed = false }: { detailed?: boolean }) {
  return (
    <article className="research-feature">
      <div className="research-context">
        <p className="eyebrow">MSc dissertation · 2026</p>
        <p>University of Bath</p>
        <p>Statistics and Data Science</p>
      </div>
      <div className="research-copy">
        <h3>CNN architectures for audio classification</h3>
        <p>
          My dissertation compared ResNet18 and ResNet50 on bird sounds and
          environmental audio. I built the audio preprocessing and training
          workflow, then evaluated predictive performance, statistical
          uncertainty and inference cost.
        </p>
        {detailed && (
          <div className="research-detail">
            <p>
              Recordings were standardised to five seconds of 32 kHz mono audio
              and converted to mel spectrograms. Both models used pretrained
              weights and the same five-epoch training schedule on BirdCLEF 2024
              subsets and ESC-50.
            </p>
            <p>
              In the experiment with 30 bird species, ResNet18 reached 81.41%
              validation accuracy and ResNet50 reached 80.86%. The smaller model
              ran inference about 3.4 times faster in my measurements.
            </p>
            <p>
              I used bootstrap confidence intervals and paired McNemar tests to
              check how much weight to give the accuracy differences. Only the
              comparison with 50 species was statistically significant.
            </p>
            <p>
              I used one split and seed per experiment. I used the same validation
              set to select the best checkpoint and report its accuracy. The ESC-50 experiment was
              exploratory, using a random split with some shared recording
              sources rather than the official evaluation folds.
            </p>
          </div>
        )}
        <p className="research-tools">PyTorch · Mel spectrograms · Statistical evaluation</p>
        <div className="research-links">
          <a href={sitePath("/dissertation.pdf")} target="_blank" rel="noreferrer">Read dissertation <span className="link-note">PDF, 46 pages</span></a>
          <a href="https://github.com/sarang997/dissertation" target="_blank" rel="noreferrer">Code and experiments</a>
        </div>
      </div>
    </article>
  );
}

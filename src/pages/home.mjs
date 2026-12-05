import { video, SITE, videoPause } from '../templates/layout.mjs';

export const HOME_FAQ = [
  { q: "When should I call you?", a: "A week or two before a project wraps. The best footage happens around final walkthrough, before furniture and daily life move in." },
  { q: "What if the homeowner already lives there?", a: "We still shoot. I work around their schedule and keep personal items out of frame." },
  { q: "Do you film work in progress?", a: "Yes. Framing, tile, and cabinet install days make strong before-and-after footage, and they keep your feeds current between finishes." },
  { q: "Who owns the footage?", a: "You do. Use it anywhere, for good." },
  { q: "Do you need the homeowner's permission?", a: "I'll give you a one-page release to pass along. Most homeowners are proud to show the work." },
  { q: "Where do you work?", a: "Denver metro and the Front Range. Close enough that I'm always there in person." },
];

export function home(projects) {
  const featured = projects.slice(0, 6);
  const cards = featured.map((p) => `
        <a class="card" href="./work/${p.slug}" data-filter="${p.filter}">
          ${video(p.loop + '.mp4', { poster: p.loop + '.jpg' })}
          <div class="card__meta"><h3>${p.title}</h3><span>${p.room} &middot; ${p.city}</span></div>
        </a>`).join('');

  return `
<!-- HERO -->
<section class="hero" id="hero">
  <div class="hero__media" id="heroMedia">
    <video id="heroVideo" muted playsinline loop autoplay preload="auto" poster="./media/hero-poster.jpg"
      data-desktop="./media/hero.mp4" data-mobile="./media/hero-mobile.mp4" data-mobile-poster="./media/hero-mobile-poster.jpg"></video>
    <div class="hero__shade"></div>
    <div class="hero__grain"></div>
    <div class="hero__dim" id="heroDim"></div>
  </div>
  <div class="hero__statement" id="heroStatement" aria-hidden="true">
    <p><span class="w">Your</span> <span class="w">last</span> <span class="w">job</span> <span class="w">should</span><br /><span class="w"><em>sell</em></span> <span class="w">your</span> <span class="w">next</span> <span class="w">one.</span></p>
  </div>
  <div class="hero__content" id="heroContent">
    <p class="eyebrow hero__eyebrow fade-up">Cinematic video and photography for Colorado builders</p>
    <h1 class="display d-1 hero__title" id="heroTitle">
      <span class="line"><span>Your last job</span></span>
      <span class="line"><span>should sell</span></span>
      <span class="line"><span>your next one.</span></span>
    </h1>
    <div class="hero__row">
      <p class="hero__sub fade-up">I film finished kitchens, baths, additions, and custom homes across the Front Range. You get the film, reels, and photos that win the next bid.</p>
      <div class="hero__actions fade-up">
        <a class="btn btn--blue" href="./contact" data-magnetic>Book a project shoot</a>
        <button class="btn btn--ghost" type="button" data-film="./media/film-summit1.mp4" data-magnetic aria-label="Watch the one-minute Summit Custom Builders film, with sound"><svg class="btn__play" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg> Watch a 1-minute film</button>
      </div>
    </div>
    <ul class="hero__chips fade-up"><li>First film $750</li><li>One visit</li><li>Film in 7 days</li><li>No contract</li><li>You own every file</li></ul>
  </div>
  <div class="hero__scroll"><i></i><span>Scroll</span></div>
  ${videoPause}
</section>

<!-- SHIFT: pinned room sequence -->
<section class="shift" id="shift" aria-label="Three rooms">
  <div class="shift__panel" data-panel>${video('room-kitchen.mp4', { poster: 'room-kitchen.jpg' })}</div>
  <div class="shift__panel" data-panel>${video('room-bath.mp4', { poster: 'room-bath.jpg' })}</div>
  <div class="shift__panel" data-panel>${video('room-addition.mp4', { poster: 'room-addition.jpg' })}</div>
  <div class="shift__counter"><b>01</b><span class="shift__bar"><i></i></span><span>03</span></div>
  <div class="shift__copy">
    <p class="shift__line" data-line>You finished a <em>beautiful</em> project.</p>
    <p class="shift__line" data-line>The homeowner <em>moved in.</em></p>
    <p class="shift__line" data-line>All you have is <em>six phone photos.</em></p>
  </div>
</section>

<!-- PROBLEM: homeowners size you up on a phone -->
<section class="section light problem">
  <div class="wrap problem__grid">
    <h2 class="problem__big reveal-lines">
      <span class="line"><span>They size you up</span></span>
      <span class="line"><span>on a phone,</span></span>
      <span class="line"><span>before they call.</span></span>
    </h2>
    <div class="problem__phone" id="problemPhone" aria-hidden="true">
      <div class="phone phone--lg">
        <div class="phone__reel" data-reel>
          ${['u033', 'u048', 'u045'].map((id) => `<video muted playsinline loop preload="metadata" data-src="./media/clips/${id}.mp4" poster="./media/clips/${id}.jpg"></video>`).join('')}
        </div>
        <div class="phone__hud"><b>Builders near me</b><span class="phone__dots"><i class="is-on"></i><i></i><i></i></span></div>
      </div>
    </div>
    <p class="lead problem__lead fade-up">Before a homeowner calls, they look you up on their phone, often next to a couple of other builders. A finished project they can actually see makes a stronger first impression than any list of services. The builder whose work they can see gives them a reason to call.</p>
  </div>
</section>

<!-- STEPS -->
<section class="section steps" id="how">
  <div class="wrap">
    <p class="eyebrow fade-up">How it works</p>
    <h2 class="display d-2 reveal-lines" style="margin-top:24px; max-width: 14ch">
      <span class="line"><span>Everything</span></span>
      <span class="line"><span>from one visit.</span></span>
    </h2>
    <div class="steps__list">
      <div class="step" data-step data-slide="right">
        <div class="step__num">01</div>
        <h3>Tell me when it's done.</h3>
        <p>Send the address and a time window around final walkthrough. That's all I need from you.</p>
      </div>
      <div class="step" data-step data-slide="right">
        <div class="step__num">02</div>
        <h3>I show up and film.</h3>
        <p>Me, not a crew. About 2 to 3 hours on site, with no disruption to your homeowner.</p>
      </div>
      <div class="step" data-step data-slide="right">
        <div class="step__num">03</div>
        <h3>You get the full set.</h3>
        <p>A project film, vertical reels, and edited photos in 7 days, sized for your website, Google profile, Instagram, and Facebook.</p>
      </div>
    </div>
  </div>
</section>

<!-- WORK STRIP -->
<section class="work-strip" id="work">
  <div class="work-strip__pin">
    <div class="work-strip__head">
      <div>
        <p class="eyebrow">Recent work</p>
        <h2 class="display d-3" style="margin-top:16px">Summit Custom Builders</h2>
        <p class="muted" style="margin-top:10px; max-width:58ch">Five years ago a friend asked me to film the remodels he was building at Summit. I've been on his job sites ever since, and now I'm booking other builders.</p>
      </div>
      <a class="btn btn--ghost" href="./work" data-magnetic>All work <span class="arrow">&rarr;</span></a>
    </div>
    <div class="work-strip__track" id="workTrack">
      ${cards}
      <a class="card card--end" href="./work"><span class="display d-4">See every project &rarr;</span></a>
    </div>
  </div>
</section>

<!-- PROOF: a quote from Summit -->
<section class="section light proof">
  <div class="wrap proof__in">
    <img class="proof__logo fade-up" src="./brand/summit-custom-builders.png" alt="Summit Custom Builders" width="520" height="485" loading="lazy" />
    <figure class="proof__quote">
      <blockquote class="display d-4 fade-up">&ldquo;Nick has filmed our finished projects for five years, and he makes the work look the way it does when you walk through it. When a homeowner looks us up, his videos and photos are what they see.&rdquo;</blockquote>
      <figcaption class="muted fade-up">Rick Fleenor, Owner, Summit Custom Builders</figcaption>
    </figure>
  </div>
</section>

<!-- WHO I FILM FOR -->
<section class="section light who">
  <div class="wrap">
    <div class="grid-2" style="align-items:end">
      <div>
        <h2 class="display d-2 reveal-lines"><span class="line"><span>Built for trades where</span></span><span class="line"><span>the work is the proof.</span></span></h2>
      </div>
      <p class="lead fade-up">If a homeowner picks you because of how the last job looks, this is for you.</p>
    </div>
    <ul class="who__chips fade-up">${['Custom home builders', 'Remodelers and design-build', 'Kitchen and bath specialists', 'Additions and ADUs', 'Outdoor living and pools', 'The trades behind them'].map((t) => `<li>${t}</li>`).join('')}</ul>
    <p class="fade-up" style="margin-top:28px"><a class="text-link" href="./builders">What I film for each <span class="arrow">&rarr;</span></a></p>
  </div>
</section>

<!-- DELIVERABLES: stacked cards -->
<section class="section stack" id="deliverables">
  <div class="wrap">
    <h2 class="display d-2 reveal-lines" style="max-width: 16ch">
      <span class="line"><span>What one project</span></span>
      <span class="line"><span>turns into.</span></span>
    </h2>
    <div class="stack__cards" style="margin-top:64px">
      <article class="stack-card">
        <div><div class="stack-card__n">The film</div><h3>A 45 to 60 second project film</h3><p>For your website, your Google profile, and the estimate you send to the next homeowner. It walks them through the room the way a photo never can.</p></div>
        <div class="stack-card__media">${video('p-white-kitchen.mp4', { poster: 'p-white-kitchen.jpg' })}</div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The reels</div><h3>Three vertical reels, ready to post</h3><p>Cut for Instagram and Facebook with the hook in the first two seconds. Post them the week the job wraps, tag your trades, and let the work travel.</p></div>
        <div class="stack-card__media stack-card__media--vert">${video('clips/u033.mp4', { poster: 'clips/u033.jpg' })}</div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The photos</div><h3>20+ edited photos</h3><p>Wide shots, mid shots, and the details. Sized for your gallery and your Google Business Profile, the first place a homeowner checks before they call.</p></div>
        <div class="stack-card__media"><img src="./media/photos/navy-kitchen-02.jpg" alt="Navy kitchen with brass hardware" loading="lazy" /></div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The craft</div><h3>Close-ups of the work itself</h3><p>Tile lines, cabinet reveals, hardware, trim. The things a homeowner notices in person and never sees in a phone photo.</p></div>
        <div class="stack-card__media">${video('clips/u127.mp4', { poster: 'clips/u127.jpg' })}</div>
      </article>
    </div>
  </div>
</section>


<!-- DURING THE BUILD -->
<section class="section light">
  <div class="wrap grid-2">
    <div class="sticky">
      <p class="eyebrow fade-up">During the build</p>
      <h2 class="display d-2 reveal-lines" style="margin-top:24px">
        <span class="line"><span>Your projects</span></span>
        <span class="line"><span>take months.</span></span>
        <span class="line"><span><em>Your visibility</em></span></span>
        <span class="line"><span><em>shouldn't.</em></span></span>
      </h2>
      <p class="lead fade-up" style="margin-top:28px">On the Builder Film Plan I stop by active jobs between finishes. Framing, tile going in, cabinet install day. The footage keeps your feeds and your Google profile current while the big reveal is still months out, and it becomes the before in your before-and-after.</p>
      <a class="btn btn--blue fade-up" style="margin-top:32px" href="./builders" data-magnetic>See the Builder Film Plan</a>
    </div>
    <div class="stack-card__media" data-reveal-clip data-parallax="0.12" style="aspect-ratio: 4/5">${video('room-addition.mp4', { poster: 'room-addition.jpg' })}</div>
  </div>
</section>

<!-- PROJECT VIDEOS: the jobs already finished. Same opening-frame move as the closing call, at a shorter height. -->
<section class="cta cta--mid" id="project-videos">
  <div class="cta__bg">${video('hd/u169.mp4', { poster: 'hd/u169.jpg' })}</div>
  <div class="cta__in">
    <p class="eyebrow fade-up" style="justify-content:center">New: Project Videos</p>
    <h2 class="display d-2 reveal-lines" style="margin-top:24px"><span class="line"><span>Already finished it?</span></span><span class="line"><span>Bring it <em>back to life.</em></span></span></h2>
    <p class="lead fade-up" style="margin: 24px auto 0; text-align:center">I turn the project photos you already have into cinematic video, and post it for you every week. No shoot day needed.</p>
    <a class="btn btn--blue btn--lg fade-up" href="./services" data-magnetic>See Project Videos</a>
    <p class="cta__phone fade-up">Free sample from one of your own projects.</p>
  </div>
</section>

<!-- WHY ME -->
<section class="section why" id="about">
  <div class="wrap grid-2">
    <div class="why__portrait why__portrait--photo" data-reveal-clip data-parallax="0.1">
      <img src="./media/nick.jpg" srcset="./media/nick-640.jpg 640w, ./media/nick.jpg 1024w" sizes="(max-width: 900px) 100vw, 50vw" width="1024" height="1536" alt="Nick Molina" loading="lazy" decoding="async" />
    </div>
    <div>
      <h2 class="display d-2 reveal-lines">
        <span class="line"><span>I show up</span></span>
        <span class="line"><span>in person,</span></span>
        <span class="line"><span>every time.</span></span>
      </h2>
      <p class="lead fade-up" style="margin-top:28px">I'm Nick Molina. I come to your finished project, film it myself, and hand you a film, reels, and photos you own outright. Then I make sure they land where homeowners look you up, so your next bid starts with your best work already in front of them.</p>
      <p class="fade-up muted" style="margin-top:18px">Based in Denver. Front Range only, so I can always be there in person.</p>
      <p class="eyebrow fade-up" style="margin-top:36px">How I work</p>
      <ul class="terms fade-up">
        <li>No contract on single projects</li>
        <li>You own every file, for good</li>
        <li>One revision round on every film</li>
        <li>First visit within a week of booking</li>
        <li>No travel fee inside the Denver metro</li>
        <li>Your company credited by name, everywhere the work appears</li>
      </ul>
    </div>
  </div>
</section>

<!-- BUILDER CREDIT -->
<section class="section camel credit">
  <div class="wrap grid-2" style="align-items:center">
    <h2 class="display d-3 reveal-lines"><span class="line"><span>Every builder credited</span></span><span class="line"><span>by name, everywhere.</span></span></h2>
    <div>
      <p class="lead fade-up">Your company name goes on every film, reel, and photo set wherever the work appears. Homeowners who find the footage find you. Summit Custom Builders is credited on every project on this site.</p>
      <a class="btn btn--ghost fade-up" style="margin-top:24px" href="./work" data-magnetic>See the Summit projects <span class="arrow">&rarr;</span></a>
    </div>
  </div>
</section>

<!-- PACKAGES -->
<section class="section light packages" id="packages">
  <div class="wrap">
    <div class="grid-2" style="align-items:end">
      <div>
        <h2 class="display d-2 reveal-lines"><span class="line"><span>Packages</span></span><span class="line"><span>and prices.</span></span></h2>
      </div>
      <p class="lead fade-up">Three shapes, nothing else to decode: one visit, one whole project, or a monthly rhythm. No contract on the first one. Start with a project, and stay when you see what it brings in.</p>
    </div>
    <div class="packages__grid">
      <div class="pkg pkg--hero" data-slide="left">
        <div class="pkg__tag">One visit</div>
        <h3>Project Film</h3>
        <div class="pkg__price"><strong>$950</strong>per finished project &middot; <b>$750 for your first</b></div>
        <ul><li>45 to 60 second cinematic project film</li><li>Three vertical reels for Instagram and Facebook</li><li>20+ edited photos, wide to detail</li><li>Delivered in 7 days</li></ul>
        <p class="pkg__intro"><strong>Founding builder intro.</strong> The first five builders get their first Project Film for $750 in exchange for permission to feature the project.</p>
        <a class="btn btn--blue" href="./contact?package=project-film">Book a project shoot</a>
      </div>
      <div class="pkg" data-slide="up">
        <div class="pkg__tag">One project, three visits</div>
        <h3>Build Story</h3>
        <div class="pkg__price"><strong>$2,400</strong>per project &middot; before, during, reveal</div>
        <ul><li>Visit one: the before, same angles you'll see again at the end</li><li>Middle visit: framing, tile day, or cabinet install</li><li>Final visit: the reveal</li><li>Before-and-after film, project film, six reels, 30+ photos</li></ul>
        <a class="btn btn--ghost" href="./contact?package=build-story">Book a Build Story</a>
      </div>
      <div class="pkg" data-slide="right">
        <div class="pkg__tag">Every month</div>
        <h3>Builder Film Plan</h3>
        <div class="pkg__price"><strong>$1,500</strong>per month &middot; six-month plan</div>
        <ul><li>One finished-project film shoot a month</li><li>One in-progress visit a month</li><li>Reels and photos posted to your Google Business Profile</li><li>Your feeds stay current while the reveals are months out</li></ul>
        <a class="btn btn--ghost" href="./contact?package=film-plan">Talk about the plan</a>
      </div>
    </div>
    <p class="packages__more fade-up">A $250 deposit holds your date. The balance is due when your files arrive. Need another day on site? Extra visits are $450.</p>
    <p class="packages__more fade-up" style="margin-top:12px">Need the website too? <a href="./contact?package=website">A Signature Website built around your footage, from $2,500 <span class="arrow">&rarr;</span></a></p>
    <p class="packages__more fade-up" style="margin-top:12px">Already have project photos? <a href="./services">Project Videos, $150 a project <span class="arrow">&rarr;</span></a></p>
  </div>
</section>

<!-- FAQ -->
<section class="section light" style="padding-top: clamp(64px, 8vw, 112px)">
  <div class="wrap grid-2">
    <div class="sticky">
      <h2 class="display d-3 reveal-lines"><span class="line"><span>What builders</span></span><span class="line"><span>ask first.</span></span></h2>
    </div>
    <div class="faq__list" id="faq">
      ${HOME_FAQ.map((f) => `<div class="faq__item"><button class="faq__q" aria-expanded="false">${f.q} <span class="plus"></span></button><div class="faq__a"><p>${f.a}</p></div></div>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- CLOSING CTA -->
<section class="cta" id="contact">
  <div class="cta__bg">${video('p-vaulted-kitchen.mp4', { poster: 'p-vaulted-kitchen.jpg' })}</div>
  <div class="cta__in">
    <p class="eyebrow fade-up" style="justify-content:center">Got a project wrapping up?</p>
    <h2 class="display d-1 reveal-lines" style="margin-top:24px"><span class="line"><span>Tell me where</span></span><span class="line"><span>and when.</span></span></h2>
    <p class="lead fade-up" style="margin: 24px auto 0; text-align:center">Send the address and a time window. I'll take it from there.</p>
    <a class="btn btn--blue btn--lg fade-up" href="./contact" data-magnetic>Book a project shoot</a>
    <p class="cta__phone fade-up">Or call or text <a href="tel:${SITE.tel}">${SITE.phone}</a></p>
  </div>
</section>`;
}

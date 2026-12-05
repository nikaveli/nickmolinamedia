import { video, filmHero, SITE } from '../templates/layout.mjs';

// Project Videos: a new service that turns a builder's existing project photos into short videos.
// Wording rules for this page (see MESSAGING.md, "Project Videos"): it is a service Nick offers. Never name
// the method or anything a reader could search for, and never promise leads, rankings or reach.
// One exception since 2026-12-05: the page may name the AI label Instagram and Facebook require on these videos.

export const SERVICES_FAQ = [
  { q: 'Will this get me leads?', a: "It helps you win the people already looking at you. Most of your jobs come from referrals and people searching for you, and every one of those people checks you out online before they call. This makes sure what they find helps you close. I'll send you the numbers every month so you can judge for yourself." },
  { q: 'Do I have to film anything?', a: "No. Every video is made from photos you already have. They're probably on your website right now." },
  { q: 'Is that really my project in the video?', a: 'Yes. Every video is made only from your own photos. I watch each one against the originals and remake any where a detail has shifted.' },
  { q: 'Why does Instagram show an AI label on these?', a: "Because they're made from photos, not filmed. Since December 2026, Instagram and Facebook stop recommending a realistic video like this if it's posted without their AI label. The label itself doesn't reduce reach. On a monthly plan I switch it on for you. If you post them yourself, I'll show you where it is." },
  { q: 'What if I only have a few projects photographed?', a: 'One project is enough to start. When you need more, I can photograph or film your next finished job.' },
  { q: 'Who took your photos?', a: "If a photographer shot them, check that your agreement covers marketing use. I'll ask before anything is posted." },
  { q: 'Am I locked into a contract?', a: 'No. A single project is a one-time price, and the monthly plan runs month to month. Cancel any time.' },
];

// Vertical clips, each checked start to end: no gear in frame, nothing added to the room.
const phones = ['u033', 'u048', 'u041', 'u034', 'u044', 'u038', 'u046', 'u045'];

export function services() {
  return `
${filmHero({
    eyebrow: 'New from Nick Molina Media',
    lines: ['Your project photos,', 'brought to life.'],
    media: 'hd/u078',
    lead: 'Introducing a new video service for custom builders and remodelers. I turn the project photos you already have into cinematic video, and I post it for you every week. No film crew. No shoot day. Nothing for you to do.',
    foot: `<a class="btn btn--blue" href="./contact?package=project-videos" data-magnetic>See your project in motion, free</a><a class="btn btn--ghost" href="#pricing" data-magnetic>See the prices</a>`,
  })}

<!-- SHIFT: pinned three-room sequence -->
<section class="shift" id="shift" aria-label="Your photos, in motion">
  <div class="shift__panel" data-panel>${video('hd/u160.mp4', { poster: 'hd/u160.jpg' })}</div>
  <div class="shift__panel" data-panel>${video('hd/u169.mp4', { poster: 'hd/u169.jpg' })}</div>
  <div class="shift__panel" data-panel>${video('hd/u136.mp4', { poster: 'hd/u136.jpg' })}</div>
  <div class="shift__counter"><b>01</b><span class="shift__bar"><i></i></span><span>03</span></div>
  <div class="shift__copy">
    <p class="shift__line" data-line>You have <em>amazing</em> project photos.</p>
    <p class="shift__line" data-line>They're sitting <em>in a folder.</em></p>
    <p class="shift__line" data-line>Now watch them <em>move.</em></p>
  </div>
</section>

<!-- NOW AVAILABLE -->
<section class="section light problem">
  <div class="wrap problem__grid">
    <h2 class="problem__big reveal-lines">
      <span class="line"><span>A new way</span></span>
      <span class="line"><span>to show off the work</span></span>
      <span class="line"><span>you've already built.</span></span>
    </h2>
    <div class="problem__phone" id="problemPhone" aria-hidden="true">
      <div class="phone phone--lg">
        <div class="phone__reel" data-reel>
          ${['u048', 'u044', 'u038'].map((id) => `<video muted playsinline loop preload="metadata" data-src="./media/clips/${id}.mp4" poster="./media/clips/${id}.jpg"></video>`).join('')}
        </div>
        <div class="phone__hud"><b>Your Instagram</b><span class="phone__dots"><i class="is-on"></i><i></i><i></i></span></div>
      </div>
    </div>
    <p class="lead problem__lead fade-up">Until now, video of a finished home meant a film crew, a shoot day, and getting back into a house after the owners moved in. Not anymore. I take the photos already on your website and turn them into smooth, cinematic video: the camera gliding through the kitchen you built, light moving across the stone, the great room opening up.</p>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="section steps" id="how">
  <div class="wrap">
    <p class="eyebrow fade-up">How it works</p>
    <h2 class="display d-2 reveal-lines" style="margin-top:24px; max-width: 16ch">
      <span class="line"><span>You built it.</span></span>
      <span class="line"><span>I'll handle the rest.</span></span>
    </h2>
    <div class="steps__list">
      <div class="step step--media" data-step data-slide="right"><div class="step__media" data-reveal-clip><video muted playsinline loop preload="metadata" data-src="./media/clips/u013.mp4" poster="./media/clips/u013.jpg" aria-hidden="true"></video></div><div class="step__num">01</div><h3>Pick a project.</h3><p>Any finished job with good photos. They're probably already on your website.</p></div>
      <div class="step step--media" data-step data-slide="right"><div class="step__media" data-reveal-clip><video muted playsinline loop preload="metadata" data-src="./media/clips/u130.mp4" poster="./media/clips/u130.jpg" aria-hidden="true"></video></div><div class="step__num">02</div><h3>I bring it to life.</h3><p>One project becomes six short videos. I watch each one against your photos and remake any where a cabinet line or tile joint has shifted.</p></div>
      <div class="step step--media" data-step data-slide="right"><div class="step__media" data-reveal-clip><video muted playsinline loop preload="metadata" data-src="./media/clips/u137.mp4" poster="./media/clips/u137.jpg" aria-hidden="true"></video></div><div class="step__num">03</div><h3>I post them for you.</h3><p>Instagram, Facebook, and your Google profile, every week, with captions written for homeowners in your area.</p></div>
    </div>
  </div>
</section>

<!-- WHAT ONE PROJECT TURNS INTO: stacked cards -->
<section class="section stack" id="deliverables">
  <div class="wrap">
    <h2 class="display d-2 reveal-lines" style="max-width: 16ch">
      <span class="line"><span>What one project</span></span>
      <span class="line"><span>turns into.</span></span>
    </h2>
    <div class="stack__cards" style="margin-top:64px">
      <article class="stack-card">
        <div><div class="stack-card__n">The videos</div><h3>Six short videos from one project</h3><p>The whole room, the details, the walk-through. Six different looks at a job you already finished, ready for your website and your feeds.</p></div>
        <div class="stack-card__media">${video('clips/u081.mp4', { poster: 'clips/u081.jpg' })}</div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The posting</div><h3>Posted for you, every week</h3><p>Instagram, Facebook, and your Google Business Profile. No scheduling, no logins to remember, nothing on your to-do list.</p></div>
        <div class="stack-card__media stack-card__media--vert">${video('clips/u034.mp4', { poster: 'clips/u034.jpg' })}</div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The words</div><h3>Captions written for your area</h3><p>Every post names the room, the work, and the city, so a homeowner nearby knows exactly what they're looking at and who built it.</p></div>
        <div class="stack-card__media"><img src="./media/photos/vaulted-white-kitchen-03.jpg" alt="Vaulted white kitchen" loading="lazy" /></div>
      </article>
      <article class="stack-card">
        <div><div class="stack-card__n">The numbers</div><h3>A report every month</h3><p>Views, profile visits, and calls from your Google profile, in plain numbers. You see what the videos are doing and judge for yourself.</p></div>
        <div class="stack-card__media">${video('clips/u054.mp4', { poster: 'clips/u054.jpg' })}</div>
      </article>
    </div>
  </div>
</section>

<!-- MADE FOR THE FEED -->
<section class="section reels">
  <div class="wrap">
    <div class="grid-2" style="align-items:end">
      <div><h2 class="display d-2 reveal-lines"><span class="line"><span>You build homes</span></span><span class="line"><span>people stop</span></span><span class="line"><span>and <em>stare at.</em></span></span></h2></div>
      <p class="lead fade-up">Your Instagram should do the same. You spent eight months on that house. It got twelve photos, one post, and then it disappeared down the feed. Every project you've finished is a story you can still tell. One project becomes six videos. Ten projects become sixty.</p>
    </div>
    <div class="phones" data-phones>
      ${phones.map((id) => `<div class="phone"><video muted playsinline loop preload="metadata" data-src="./media/clips/${id}.mp4" poster="./media/clips/${id}.jpg" aria-label="Vertical project video"></video></div>`).join('')}
    </div>
  </div>
</section>

<!-- WHY IT MATTERS -->
<section class="section light">
  <div class="wrap grid-2">
    <div class="sticky">
      <p class="eyebrow fade-up">Why it matters</p>
      <h2 class="display d-2 reveal-lines" style="margin-top:24px">
        <span class="line"><span>Before anyone</span></span>
        <span class="line"><span>spends $100K,</span></span>
        <span class="line"><span><em>they look you up.</em></span></span>
      </h2>
      <p class="lead fade-up" style="margin-top:28px">If your last post is from 2023, they wonder if you're still in business. If they see a new video of a finished kitchen from this week, they see a company that's busy and proud of its work.</p>
      <p class="lead fade-up" style="margin-top:20px">When a homeowner looks you up, they'll see an active company with impressive work. Every week.</p>
      <a class="btn btn--blue fade-up" style="margin-top:32px" href="./contact?package=project-videos" data-magnetic>Send me a project</a>
    </div>
    <div class="stack-card__media" data-reveal-clip data-parallax="0.12" style="aspect-ratio: 4/5">${video('hd/u135.mp4', { poster: 'hd/u135.jpg' })}</div>
  </div>
</section>

<!-- YOUR REAL PHOTOS -->
<section class="section camel credit">
  <div class="wrap grid-2" style="align-items:center">
    <h2 class="display d-3 reveal-lines"><span class="line"><span>Your real project.</span></span><span class="line"><span>Your real photos.</span></span></h2>
    <div>
      <p class="lead fade-up">Every video starts from your own photos of your own project. Turning a still photo into video can shift small details, so I watch each one against your originals and remake any that drift. If I can't get one right, you don't get it.</p>
    </div>
  </div>
</section>

<!-- PRICING -->
<section class="section light packages" id="pricing">
  <div class="wrap">
    <div class="grid-2" style="align-items:end">
      <div>
        <h2 class="display d-2 reveal-lines"><span class="line"><span>Priced by</span></span><span class="line"><span>the project.</span></span></h2>
      </div>
      <p class="lead fade-up">Because that's how you work. One project becomes six videos. Buy them by the project, or have me post them for you every month. Start with a free sample and decide from there.</p>
    </div>
    <div class="packages__grid packages__grid--two">
      <div class="pkg pkg--hero" data-slide="left">
        <div class="pkg__tag">Start here</div>
        <h3>One Project</h3>
        <div class="pkg__price"><strong>$150</strong>per project &middot; <b>six videos, free sample first</b></div>
        <ul><li>Six short videos from one finished project</li><li>A caption written for each one</li><li>Files delivered, yours to post anywhere</li><li>Every video checked against your photos</li></ul>
        <p class="pkg__intro"><strong>Free sample first.</strong> Send me a link to one project and I'll send back a video made from it. No charge, nothing to sign.</p>
        <a class="btn btn--blue" href="./contact?package=project-videos">Send me a project</a>
      </div>
      <div class="pkg" data-slide="up">
        <div class="pkg__tag">Every week</div>
        <h3>Monthly, One Project</h3>
        <div class="pkg__price"><strong>$397</strong>per month &middot; month to month</div>
        <ul><li>One project a month, six new videos</li><li>Posted for you on Instagram, Facebook, and Google, with the label each one requires</li><li>At least one new video every week</li><li>A report every month</li></ul>
        <a class="btn btn--ghost" href="./contact?package=video-plan">Start with one a month</a>
      </div>
    </div>
    <p class="packages__more fade-up">Month to month, cancel any time. Just finished a new job? Monthly clients add an extra project for $150.</p>
    <div class="site-banner" data-slide="up">
      <div>
        <p class="eyebrow">Also from Nick Molina Media</p>
        <h3 class="display d-4" style="margin-top:12px">Want the next one filmed on site?</h3>
        <p class="muted" style="margin-top:10px; max-width:60ch">I film finished projects in person too: a project film, vertical reels, and a full photo set from one visit.</p>
      </div>
      <a class="btn btn--blue" href="./builders" data-magnetic>See the film packages</a>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="section light" style="padding-top: clamp(64px, 8vw, 112px)">
  <div class="wrap grid-2">
    <div class="sticky">
      <h2 class="display d-3 reveal-lines"><span class="line"><span>What builders</span></span><span class="line"><span>ask first.</span></span></h2>
    </div>
    <div class="faq__list" id="faq">
      ${SERVICES_FAQ.map((f) => `<div class="faq__item"><button class="faq__q" aria-expanded="false">${f.q} <span class="plus"></span></button><div class="faq__a"><p>${f.a}</p></div></div>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- CLOSING CTA -->
<section class="cta">
  <div class="cta__bg">${video('hd/u014.mp4', { poster: 'hd/u014.jpg' })}</div>
  <div class="cta__in">
    <p class="eyebrow fade-up" style="justify-content:center">See it before you spend a dollar</p>
    <h2 class="display d-1 reveal-lines" style="margin-top:24px"><span class="line"><span>Send me</span></span><span class="line"><span>one project.</span></span></h2>
    <p class="lead fade-up" style="margin: 24px auto 0; text-align:center">I'll send back a video made from it, free. If it doesn't make you want to show somebody, you owe me nothing.</p>
    <a class="btn btn--blue btn--lg fade-up" href="./contact?package=project-videos" data-magnetic>Send me a project</a>
    <p class="cta__phone fade-up">Or call or text <a href="tel:${SITE.tel}">${SITE.phone}</a></p>
  </div>
</section>`;
}

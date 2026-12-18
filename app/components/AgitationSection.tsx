"use client";

export function AgitationSection() {
  return (
    <section className="agitation-section" aria-labelledby="agitation-title">
      <div className="container agitation-grid">
        <div>
          <span className="eyebrow eyebrow-light">
            <i /> ISIPIN MO LANG SANDALI
          </span>
          <h2 id="agitation-title">
            Kung walang magbabago, ano kaya ang itsura ng trabaho mo
            <em>pagkalipas ng anim na buwan?</em>
          </h2>
        </div>
        <div className="agitation-copy">
          <article className="agitation-point">
            <b className="agitation-label">KUNG EXPERIENCED AGENT KA</b>
            <p>
              Alam mo kung gaano kahirap mag-asikaso ng buyer kapag
              <strong>kulang ang updates o tulong ng team.</strong>
            </p>
          </article>
          <article className="agitation-point">
            <b className="agitation-label">KUNG NAGSISIMULA KA PA LANG</b>
            <p>
              Baka ilang buwan ka nang nag-iisip kung saan magsisimula—kahit puwede
              mo munang <strong>alamin ang basics.</strong>
            </p>
          </article>
          <p className="transition-line">
            <strong>Hindi mo kailangang magdesisyon ngayon.</strong>
            <span>Alamin mo muna kung paano gumagana ang trabaho.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
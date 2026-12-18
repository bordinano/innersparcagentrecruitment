"use client";

export function BridgeSection() {
  return (
    <section className="section bridge-section" aria-labelledby="bridge-title">
      <div className="container">
        <div className="bridge-grid">
          <div>
            <span className="eyebrow">
              <i /> PUWEDE KANG MATUTO, PAUNTI-UNTI
            </span>
            <h2 id="bridge-title">
              Hindi mo kailangang alam na agad ang <em>lahat.</em>
            </h2>
          </div>
          <p>
            Magsimula sa basic: paano kausapin ang buyer, mag-follow up, intindihin ang
            financing options, at mag-ayos ng site visit. Dahan-dahan lang—may guide para
            malaman mo ang susunod na hakbang.
          </p>
        </div>
        <div className="bridge-steps">
          <div>
            <span>01</span>
            <b>Roadmap</b>
            <small>Unawain ang proseso, isang hakbang bawat pagkakataon.</small>
          </div>
          <div>
            <span>02</span>
            <b>Mentorship</b>
            <small>Magtanong kapag may hindi malinaw.</small>
          </div>
          <div>
            <span>03</span>
            <b>Digital tools</b>
            <small>Gamitin ang tools para mas maayos ang follow-up.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { SiteFooter, CheckIcon, XIcon } from '../components/Footer';
import { APCAtool } from '../utils/apca';

export function ContrastPage({ setRoute }) {
  const [fg, setFg] = React.useState('#1B8FFF');
  const [bg, setBg] = React.useState('#0D0F12');
  const [size, setSize] = React.useState(16);
  const [weight, setWeight] = React.useState(400);

  const lc = APCAtool.apca(fg, bg);
  const lcAbs = Math.abs(lc);
  const ratio = APCAtool.wcag(fg, bg);

  // Texto grande pela WCAG: 24px, ou 18.66px (14pt) em negrito
  const isLarge = size >= 24 || (size >= 18.66 && weight >= 700);
  const minRatio = isLarge ? 3 : 4.5;
  const passes = ratio >= minRatio;
  const minLabel = isLarge ? '3:1' : '4,5:1';
  const textKind = isLarge ? 'texto grande' : 'texto normal';
  const verdict = passes
    ? `Passa no AA (${textKind})`
    : `Não passa no AA (${textKind})`;

  // Sugestor: clareia e escurece a cor atual e fica com o menor ajuste que passa
  const suggest = React.useMemo(() => {
    if (passes) return null;
    const startRgb = APCAtool.hexToRgb(fg);
    for (let step = 1; step <= 100; step += 1) {
      const candidates = [0, 255]
        .map(target => APCAtool.rgbToHex(startRgb.map(c => Math.round(c + (target - c) * (step / 100)))))
        .map(hex => ({ hex, ratio: APCAtool.wcag(hex, bg) }))
        .filter(c => c.ratio >= minRatio)
        .sort((a, b) => b.ratio - a.ratio);
      if (candidates.length > 0) return candidates[0];
    }
    return null;
  }, [fg, bg, passes, minRatio]);

  const swap = () => { const t = fg; setFg(bg); setBg(t); };

  const passClass = passes ? 'is-pass' : 'is-fail';

  return (
    <div className="contraste-page" data-screen-label="Contraste">
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/" onClick={(e) => { e.preventDefault(); setRoute('hub'); }}>Início</a>
            <span aria-hidden="true">/</span>
            <a href="#/ferramentas" onClick={(e) => { e.preventDefault(); setRoute('ferramentas'); }}>Ferramentas</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contraste</span>
          </nav>
          <p className="eyebrow">Ferramenta 02</p>
          <h1 className="page-title">Verificador de contraste</h1>
          <p className="lede">
            Quem decide aqui é a <strong>WCAG 2.2</strong>, a mesma conta usada pela
            ABNT NBR 17225. O <strong>APCA</strong> aparece ao lado como leitura extra: ainda é
            experimental e pode ajudar a comparar opções que já passam.
          </p>
        </div>
      </section>

      <section className="contraste-body">
        <div className="container contraste-grid">
          {/* LEFT — Controls */}
          <div className="contraste-controls">
            <div className="color-pair">
              <ColorField label="Cor do texto" value={fg} onChange={setFg} />
              <button className="swap-btn" onClick={swap} aria-label="Trocar cores entre texto e fundo">
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 6h10l-3-3M15 12H5l3 3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <ColorField label="Cor de fundo" value={bg} onChange={setBg} />
            </div>

            <div className="size-controls">
              <div className="sc-row">
                <label className="sc-label" htmlFor="size-slider">Tamanho</label>
                <span className="sc-value mono">{size}px</span>
              </div>
              <input id="size-slider" type="range" min="12" max="48" step="1" value={size}
                onChange={(e) => setSize(Number(e.target.value))} className="range" />

              <div className="sc-row" style={{ marginTop: 16 }}>
                <label className="sc-label">Peso</label>
                <span className="sc-value mono">{weight}</span>
              </div>
              <div className="weight-chips" role="radiogroup" aria-label="Peso da fonte">
                {[300, 400, 500, 600, 700, 800].map(w => (
                  <button key={w}
                    className={`chip ${weight === w ? 'is-active' : ''}`}
                    onClick={() => setWeight(w)}
                    role="radio"
                    aria-checked={weight === w}>{w}</button>
                ))}
              </div>
            </div>

            {suggest && (
              <div className="suggestion-card">
                <div className="eyebrow">Sugestão automática</div>
                <p className="sugg-text">
                  A combinação atual não chega a {minLabel}. Uma cor próxima que passa:
                </p>
                <div className="sugg-row">
                  <div className="sugg-swatch" style={{ background: suggest.hex }} aria-hidden="true" />
                  <div className="sugg-info">
                    <div className="mono sugg-hex">{suggest.hex.toUpperCase()}</div>
                    <div className="sugg-lc mono">{suggest.ratio.toFixed(2)}:1</div>
                  </div>
                  <button className="btn btn-sm btn-primary"
                    onClick={() => setFg(suggest.hex)}>
                    Aplicar
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — Big result + preview */}
          <div className="contraste-result">
            <div className="result-parallel">
              <MetricCard
                title="WCAG 2.2"
                subtitle={`Mínimo de ${minLabel} para ${textKind}`}
                value={`${ratio.toFixed(2)}:1`}
                status={passes}
                desc={verdict}
              />
              <MetricCard
                title="APCA"
                subtitle="Leitura extra, experimental"
                value={`Lc ${lcAbs.toFixed(1)}`}
                desc="Não muda o resultado da WCAG"
              />
            </div>

            <div className="preview-block" style={{ background: bg, color: fg }}>
              <div className="preview-tag">
                <span className="preview-label mono">Visualização · {size}px · {weight}</span>
                <div className={`result-badge ${passClass}`}>
                  {passes ? <CheckIcon /> : <XIcon />} {verdict}
                </div>
              </div>
              <p className="preview-sample" style={{ fontSize: size, fontWeight: weight, lineHeight: 1.5 }}>
                A acessibilidade não é um recurso que se adiciona... é a base sobre
                a qual tudo o mais se constrói. Um produto que exclui é, antes
                de mais nada, um produto mal projetado.
              </p>
              <p className="preview-small" style={{ fontSize: size * 0.75, fontWeight: weight }}>
                Em referência à Lei Brasileira de Inclusão (2015)
              </p>
            </div>

            {/* Reference grid */}
            <div className="reference-grid">
              <h2 className="ref-title">Referência rápida</h2>
              <table className="ref-table">
                <thead>
                  <tr>
                    <th scope="col">Uso</th>
                    <th scope="col">WCAG 2.2 (AA)</th>
                    <th scope="col">APCA (extra)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Corpo de texto · modo claro</td><td className="mono">≥ 4.5:1</td><td className="mono">Lc 75</td></tr>
                  <tr><td>Corpo de texto · modo escuro</td><td className="mono">≥ 4.5:1</td><td className="mono">Lc 60</td></tr>
                  <tr><td>Texto grande (≥ 24px, ou ≥ 18.66px em negrito)</td><td className="mono">≥ 3:1</td><td className="mono">Lc 60</td></tr>
                  <tr><td>Componentes de UI · bordas e ícones</td><td className="mono">≥ 3:1</td><td className="mono">Lc 45</td></tr>
                  <tr><td>Componentes de UI · decorativo</td><td className="mono">sem mínimo</td><td className="mono">Lc 30</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MANIFESTO ============ */}
      <section className="manifesto">
        <div className="container">
          <p className="eyebrow">Princípio unificador</p>
          <blockquote className="manifesto-quote">
            <span className="mark" aria-hidden="true">“</span>
            Acessibilidade <strong>é</strong> excelência. Design aqui não decora o argumento, ele <strong>é</strong> o argumento.
          </blockquote>
        </div>
      </section>

      <SiteFooter setRoute={setRoute} />
    </div>
  );
}

// Aceita #RGB ou #RRGGBB, com ou sem "#". Devolve null enquanto o código está incompleto.
function parseHex(text) {
  const c = text.trim().replace(/^#/, '');
  if (/^[0-9A-Fa-f]{6}$/.test(c)) return '#' + c.toUpperCase();
  if (/^[0-9A-Fa-f]{3}$/.test(c)) return '#' + c.split('').map(x => x + x).join('').toUpperCase();
  return null;
}

function ColorField({ label, value, onChange }) {
  // O rascunho guarda o que a pessoa está digitando, mesmo incompleto
  const [draft, setDraft] = React.useState(value.toUpperCase());
  const [isEditing, setIsEditing] = React.useState(false);

  React.useEffect(() => {
    if (!isEditing) setDraft(value.toUpperCase());
  }, [value, isEditing]);

  const isInvalid = parseHex(draft) === null;
  const hintId = `hex-hint-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="color-field">
      <label className="color-field-label">{label}</label>
      <div className="color-field-inner">
        <span className="color-swatch-big" style={{ background: value }}>
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)}
            aria-label={label} />
        </span>
        <input type="text" className="input color-hex mono" value={draft}
          onFocus={() => setIsEditing(true)}
          onBlur={() => setIsEditing(false)}
          onChange={(e) => {
            const text = e.target.value;
            setDraft(text);
            const hex = parseHex(text);
            if (hex) onChange(hex);
          }}
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? hintId : undefined}
          aria-label={`${label} em hexadecimal`} />
      </div>
      {isInvalid && (
        <p className="color-field-hint" id={hintId}>Use 3 ou 6 dígitos, como #0A5FBF.</p>
      )}
    </div>
  );
}

function MetricCard({ title, subtitle, value, status, desc }) {
  // Sem status, o card só informa: não aprova nem reprova
  const hasStatus = typeof status === 'boolean';
  const cls = !hasStatus ? '' : status ? 'is-pass' : 'is-fail';
  return (
    <div className={`metric-card ${cls}`}>
      <div className="metric-head">
        <div>
          <div className="metric-title">{title}</div>
          <div className="metric-sub">{subtitle}</div>
        </div>
        {hasStatus && (
          <div className={`metric-icon ${cls}`}>
            {status ? <CheckIcon /> : <XIcon />}
          </div>
        )}
      </div>
      <div className="metric-value mono">{value}</div>
      <div className="metric-desc">{desc}</div>
    </div>
  );
}

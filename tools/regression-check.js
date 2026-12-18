/* Court IQ behaviour regression check (no dependencies).
   Serve the project folder (python3 -m http.server 8767 --bind 127.0.0.1), open index.html, then paste this whole
   file into the browser console. It drives the existing UI only (buttons, hash routes) and never touches
   localStorage. It prints a PASS/FAIL table and returns the results.

   Pathway visibility is measured by counting canvas pixels in the potential-pathway blue (VIS.potential #326ca6).
   That checks that pathways appear, stay and disappear at the right moments. It does NOT judge whether a
   pathway's geometry is basketball-correct: use tools/check_source.py and the manual checks in
   docs/REGRESSION-CHECKS.md for that. */
(async () => {
  const W = ms => new Promise(r => setTimeout(r, ms)), $ = s => document.querySelector(s), R = [];
  const ok = (name, pass, info = '') => R.push({ check: name, result: pass ? 'PASS' : 'FAIL', info: String(info) });
  const status = () => ($('#status') || {}).textContent || '', time = () => ($('#time') || {}).textContent || '';
  const btn = (sel, t) => [...document.querySelectorAll(sel)].find(b => b.textContent.includes(t) && !b.hidden);
  const blue = () => { const c = $('#player canvas'), x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 50) < 14 && Math.abs(d[i + 1] - 108) < 14 && Math.abs(d[i + 2] - 166) < 14) n++; return n };
  const until = async (f, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f()) return true; await W(100) } return false };
  const go = async h => { location.hash = '#/library'; await W(600); if (!h.startsWith('#rules')) return;
    const name = { 'OA-R003': 'Help Defender Reads', 'OA-R001': 'Baseline Penetration' }[h.split('/')[1]];
    const open = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || b.textContent).includes('Open lesson: ' + name));
    if (open) open.click(); else location.hash = h;
    await until(() => ($('#player canvas') || {}).width > 0 && $('#bReset')); await W(500) };

  /* Application: library, hidden concepts */
  await go('#/library');
  const lib = ($('#libraryView') || document.body).innerText;
  ok('Library shows six published lessons', /\b6 CONCEPTS\b/i.test(lib), (lib.match(/\d+ concepts?/i) || [''])[0]);
  ok('Unfinished concepts stay hidden', !/Defensive Denial|Penetration Containment|OA-F00\d/i.test(lib));

  for (const [id, name] of [['OA-R003', 'Help Defender Reads'], ['OA-R001', 'Baseline Penetration']]) {
    await go('#rules/' + id);
    $('#bReset').click(); await W(300);
    const p0 = blue();
    $('#bPlay').click(); await W(500);
    const pDev = blue();
    ok(name + ': pathways hidden during the developing possession', pDev < p0 + 2000, /* teaching labels such as "Outlet" share the blue; pathways add ~9000+ */ `start ${p0}, developing ${pDev}`);
    const reached = await until(() => status() === 'Your decision');
    await W(300); const pRead = blue(), tRead = time(), cRead = $('#ruleCommentary').innerText;
    ok(name + ': pauses at the instructional read', reached, status());
    ok(name + ': pathways appear at the read', pRead > p0 + 400, `read ${pRead} vs start ${p0}`);
    await W(1500);
    ok(name + ': pathways stay visible during discussion', Math.abs(blue() - pRead) < 60, blue());
    $('#bPlay').click(); await W(800);
    ok(name + ': Play at an unresolved read does not bypass it', status() === 'Your decision' && time() === tRead && Math.abs(blue() - pRead) < 60, `${status()} ${time()}`);
    const opts = [...document.querySelectorAll('#dOpts button')].filter(b => !b.disabled && b.style.visibility !== 'hidden');
    ok(name + ': playable options available at the read', opts.length > 0, opts.map(b => b.textContent).join(', '));
    opts[0].click(); await W(900);
    const pCont = blue();
    ok(name + ': selecting an option plays its continuation', /Playing|Complete/.test(status()), status());
    ok(name + ': unselected pathways disappear during the continuation', pCont < pRead - 200, `continuation ${pCont} vs read ${pRead}`);
    await until(() => /Complete/.test(status()), 9000);
    const again = btn('#ruleWhat button', 'Try another option'); again.click(); await W(400);
    ok(name + ': return restores the exact paused read', status() === 'Your decision' && time() === tRead && $('#ruleCommentary').innerText === cRead && Math.abs(blue() - pRead) < 60,
      `${status()} ${time()} pixels ${blue()}`);
    opts[0].click(); await W(300);
    const rep = btn('#ruleWhat button', 'Replay'); ok(name + ': Replay available', !!rep && !rep.disabled);
    const look = btn('#ruleWhat button', 'Different Defensive Look') || btn('#ruleWhat button', 'Different Defensive Situation'); ok(name + ': other defensive situations/looks reachable', !!look, look && look.textContent);
    if (look) { const t0 = $('#ruleCommentary').innerText; look.click(); await W(400); ok(name + ': changing situation loads a different possession', $('#ruleCommentary').innerText !== t0) }
    const cd = $('#rdetail .cdet'); ok(name + ': Coaching Details present', !!cd);
    if (cd) { const was = cd.open; cd.querySelector('summary').click(); await W(150); ok(name + ': Coaching Details expands/collapses', cd.open !== was); cd.querySelector('summary').click() }
    ok(name + ': Restart and presentation controls present', !!$('#bReset') && !!$('#lbPresent'));
  }
  console.table(R);
  const fails = R.filter(r => r.result === 'FAIL').length;
  console.log(fails ? `REVIEW: ${fails} of ${R.length} checks failed` : `PASS: all ${R.length} checks passed`);
  return { passed: R.length - fails, failed: fails, results: R };
})();

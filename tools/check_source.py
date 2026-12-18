#!/usr/bin/env python3
"""Court IQ source regression check (no dependencies).

Fingerprints the protected basketball data in index.html: every top-level (line-start) `const NAME=` declaration whose
name starts with a capital letter (positions, paths, timing, phases, reactions, pathways, lesson records,
VIS styling, RL publication data) and every BUILTIN.push(...) lesson record. Compares them with
tools/protected-baseline.json and lists anything added, removed or changed.

  python3 tools/check_source.py            # compare (exit 1 if anything changed)
  python3 tools/check_source.py --update   # re-baseline AFTER a coach-authorized change

A change list is a prompt for review, not a verdict: it cannot judge basketball accuracy or visual correctness.
"""
import hashlib, json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, BASE = ROOT / 'index.html', ROOT / 'tools' / 'protected-baseline.json'

def statement_end(s, i):
    """Index just past the ';' (or newline before a top-level keyword) ending the statement that starts at i."""
    depth, n = 0, len(s)
    while i < n:
        c = s[i]
        if c in '\'"`':
            q = c; i += 1
            while i < n and s[i] != q:
                i += 2 if s[i] == '\\' else 1
        elif s.startswith('/*', i):
            i = s.find('*/', i + 2); i = n if i < 0 else i + 1
        elif c in '([{': depth += 1
        elif c in ')]}': depth -= 1
        elif c == ';' and depth <= 0: return i + 1
        elif c == '\n' and depth <= 0 and re.match(r'\n(const|let|function|BUILTIN|/\*|\s*$)', s[i:i + 12]): return i
        i += 1
    return n

def split_top(stmt):
    """Split `const A=..,B=..` into (name, text) pairs at depth-0 commas."""
    out, depth, start, i, n = [], 0, 0, 0, len(stmt)
    while i < n:
        c = stmt[i]
        if c in '\'"`':
            q = c; i += 1
            while i < n and stmt[i] != q:
                i += 2 if stmt[i] == '\\' else 1
        elif stmt.startswith('/*', i):
            j = stmt.find('*/', i + 2); i = n if j < 0 else j + 1
        elif c in '([{': depth += 1
        elif c in ')]}': depth -= 1
        elif c == ',' and depth == 0: out.append(stmt[start:i]); start = i + 1
        i += 1
    out.append(stmt[start:])
    pairs = []
    for part in out:
        m = re.match(r'\s*([A-Za-z_$][\w$]*)\s*=', part)
        if m: pairs.append((m.group(1), part.strip().rstrip(';')))
    return pairs

def fingerprints(text):
    s = text.split('<script', 1)[-1]
    fp = {}
    for m in re.finditer(r'(?m)^const\s+(?=[A-Z])', s):  # top-level declarations only (function locals are not data)
        body = s[m.end():statement_end(s, m.end())]
        for name, decl in split_top(body):
            if name[0].isupper(): fp['const ' + name] = hashlib.sha256(decl.encode()).hexdigest()[:16]
    for m in re.finditer(r'BUILTIN\.push\(\{id:\'([^\']+)\'', s):
        fp['lesson ' + m.group(1)] = hashlib.sha256(s[m.start():statement_end(s, m.start())].encode()).hexdigest()[:16]
    return fp

def main():
    cur = fingerprints(SRC.read_text())
    if '--update' in sys.argv:
        BASE.write_text(json.dumps(cur, indent=1, sort_keys=True) + '\n'); print(f'Baseline updated: {len(cur)} protected blocks.'); return 0
    if not BASE.exists(): print('No baseline yet. Run with --update once the version is approved.'); return 1
    base = json.loads(BASE.read_text())
    changed = sorted(k for k in cur if k in base and cur[k] != base[k])
    added, removed = sorted(set(cur) - set(base)), sorted(set(base) - set(cur))
    for label, items in (('CHANGED', changed), ('ADDED', added), ('REMOVED', removed)):
        for k in items: print(f'{label:8} {k}')
    ok = not (changed or added or removed)
    print(f'{"PASS" if ok else "REVIEW"}: {len(cur)} protected blocks, {len(changed)} changed, {len(added)} added, {len(removed)} removed.')
    return 0 if ok else 1

if __name__ == '__main__': sys.exit(main())

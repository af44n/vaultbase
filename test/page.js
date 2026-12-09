// loads the stubs in a page, run with: npm run page. hypercore itself is left out of the bundle (-i hypercore),
// it needs the patched browser stack of p2p-news-app first, so hypercore-archive only shows that it loads
const modules = {
  'hypercore-archive': () => require('../lib/node_modules/hypercore-archive'),
  autocore: () => require('../lib/node_modules/autocore'),
  ownbase: () => require('../lib/node_modules/ownbase'),
  autoauto: () => require('../lib/node_modules/autoauto')
}

show(Object.entries(modules).map(try_load))

function try_load ([name, load]) {
  try {
    const mod = load()
    if (typeof mod === 'function') return `${name}\tloads, calling it: ${try_call(mod)}`
    return `${name}\tloads, hypercore itself is not in this page yet`
  } catch (err) {
    return `${name}\tdoes not load: ${err.message}`
  }
}

function try_call (mod) {
  try {
    mod()
    return 'works'
  } catch (err) {
    return err.message
  }
}

function show (lines) {
  const out = document.getElementById('out')
  out.appendChild(document.createTextNode(lines.join('\n')))
}

// npm run page. hypercore is left out of the bundle (-i hypercore) until it runs in the browser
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

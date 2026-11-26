/* Runtime estático para el portafolio de Pierre Orellana.
   Renderiza los componentes .dc (plantillas con {{ }}, sc-for, sc-if, dc-import)
   y reconcilia el DOM en cada cambio de estado para conservar transiciones,
   animaciones, foco y scroll. */
(function () {
  'use strict';
  var SVG = 'http://www.w3.org/2000/svg';

  window.DCLogic = class {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(u) {
      var prev = Object.assign({}, this.state);
      var v = typeof u === 'function' ? u(this.state, this.props) : u;
      this.state = Object.assign({}, this.state, v);
      if (this.__host) this.__host.schedule(prev);
    }
    forceUpdate() { if (this.__host) this.__host.schedule(this.state); }
  };

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, FULL = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function look(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    if (/^'.*'$/.test(path)) return path.slice(1, -1);
    var v = scope, ks = path.split('.');
    for (var i = 0; i < ks.length; i++) { if (v == null) return undefined; v = v[ks[i]]; }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (m, p) { var v = look(p, scope); return v == null ? '' : String(v); });
  }

  var SOURCES = {}, PARSED = {}, INJECTED = {};
  window.__dcRegister = function (name, html) { SOURCES[name] = html; };
  function comp(name) {
    if (PARSED[name]) return PARSED[name];
    var doc = new DOMParser().parseFromString(SOURCES[name], 'text/html');
    var x = doc.querySelector('x-dc'), sc = doc.querySelector('script[data-dc-script]');
    var helm = x.querySelector('helmet'), helmHTML = helm ? helm.innerHTML : '';
    if (helm) helm.remove();
    var Cls = (new Function('DCLogic', sc.textContent + '\n;return Component;'))(window.DCLogic);
    return (PARSED[name] = { tpl: x, helmHTML: helmHTML, Cls: Cls });
  }
  function inject(name, html) {
    if (INJECTED[name]) return; INJECTED[name] = 1;
    var d = document.createElement('div'); d.innerHTML = html;
    Array.prototype.forEach.call(d.querySelectorAll('style'), function (s) {
      var st = document.createElement('style'); st.textContent = s.textContent; document.head.appendChild(st);
    });
  }

  /* ---------- render a vista virtual (nodos DOM sueltos) ---------- */
  function renderNodes(nodes, scope, out) { for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, out); }
  function renderNode(n, scope, out) {
    if (n.nodeType === 3) { out.appendChild(document.createTextNode(interp(n.nodeValue, scope))); return; }
    if (n.nodeType !== 1) return;
    var tag = n.tagName.toLowerCase();
    if (tag === 'sc-for') {
      var list = look(FULL.exec(n.getAttribute('list'))[1], scope) || [], as = n.getAttribute('as');
      list.forEach(function (it, i) { var s = Object.create(scope); s[as] = it; s.$index = i; renderNodes(n.childNodes, s, out); });
      return;
    }
    if (tag === 'sc-if') { if (look(FULL.exec(n.getAttribute('value'))[1], scope)) renderNodes(n.childNodes, scope, out); return; }
    if (tag === 'dc-import') {
      var props = {};
      Array.prototype.forEach.call(n.attributes, function (a) {
        if (a.name === 'name' || a.name.indexOf('hint-') === 0) return;
        var k = a.name.replace(/-([a-z])/g, function (m, c) { return c.toUpperCase(); });
        var m = FULL.exec(a.value); props[k] = m ? look(m[1], scope) : interp(a.value, scope);
      });
      var c = comp(n.getAttribute('name')); inject(n.getAttribute('name'), c.helmHTML);
      var inst = new c.Cls(props);
      renderNodes(c.tpl.childNodes, inst.renderVals ? inst.renderVals() : {}, out);
      return;
    }
    var isSvg = n.namespaceURI === SVG;
    var el = isSvg ? document.createElementNS(SVG, n.tagName) : document.createElement(tag);
    el.__dch = null;
    Array.prototype.forEach.call(n.attributes, function (a) {
      var m = FULL.exec(a.value);
      if (/^on[A-Za-z]+$/.test(a.name) && m) {
        var fn = look(m[1], scope), ev = a.name.slice(2).toLowerCase();
        if (ev === 'doubleclick') ev = 'dblclick';
        if (typeof fn === 'function') { (el.__dch || (el.__dch = {}))[ev] = fn; }
        return;
      }
      var name = a.name === 'classname' ? 'class' : a.name;
      var val = m ? look(m[1], scope) : interp(a.value, scope);
      el.setAttribute(name, val == null ? '' : String(val));
    });
    renderNodes(n.childNodes, scope, el);
    out.appendChild(el);
  }

  /* ---------- reconciliación ---------- */
  function bind(el, map) {
    el.__cur = map || {};
    el.__bound = el.__bound || {};
    for (var ev in el.__cur) {
      if (el.__bound[ev]) continue;
      el.__bound[ev] = true;
      (function (ev) { el.addEventListener(ev, function (e) { var f = el.__cur && el.__cur[ev]; if (f) f(e); }); })(ev);
    }
  }
  function fresh(node) {
    if (node.nodeType === 1) {
      bind(node, node.__dch);
      for (var c = node.firstChild; c; c = c.nextSibling) fresh(c);
    }
    return node;
  }
  function syncAttrs(a, b) {
    var i, at;
    for (i = a.attributes.length - 1; i >= 0; i--) { at = a.attributes[i]; if (!b.hasAttribute(at.name)) a.removeAttribute(at.name); }
    for (i = 0; i < b.attributes.length; i++) { at = b.attributes[i]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
  }
  function same(a, b) { return a.nodeType === b.nodeType && (a.nodeType !== 1 || a.tagName === b.tagName); }
  function morphChildren(parent, next) {
    var oldKids = Array.prototype.slice.call(parent.childNodes), newKids = Array.prototype.slice.call(next.childNodes);
    for (var i = 0; i < newKids.length; i++) {
      var o = oldKids[i], n = newKids[i];
      if (!o) { parent.appendChild(fresh(n)); continue; }
      if (!same(o, n)) { parent.replaceChild(fresh(n), o); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
      if (o.nodeType === 1) { syncAttrs(o, n); bind(o, n.__dch); morphChildren(o, n); }
    }
    for (var j = oldKids.length - 1; j >= newKids.length; j--) parent.removeChild(oldKids[j]);
  }

  window.__dcMount = function (name, host, props) {
    var c = comp(name); inject(name, c.helmHTML);
    var inst = new c.Cls(props || {}), pending = null, prevState = null;
    function draw() {
      var frag = document.createElement('div');
      renderNodes(c.tpl.childNodes, inst.renderVals ? inst.renderVals() : {}, frag);
      morphChildren(host, frag);
    }
    inst.__host = {
      schedule: function (prev) {
        if (prevState == null) prevState = prev;
        if (pending) return;
        pending = Promise.resolve().then(function () {
          pending = null; var ps = prevState; prevState = null; draw();
          if (inst.componentDidUpdate) inst.componentDidUpdate(inst.props, ps);
        });
      }
    };
    draw();
    if (inst.componentDidMount) setTimeout(function () { inst.componentDidMount(); }, 0);
    return inst;
  };
})();

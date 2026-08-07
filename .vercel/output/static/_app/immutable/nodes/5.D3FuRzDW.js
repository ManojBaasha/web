import { b as be, E as xe, d as W, g as ie, t as ke } from '../chunks/B4Ac0M6w.js';
import {
	s as we,
	d,
	i as T,
	l as C,
	g as P,
	c as w,
	e as I,
	j as y,
	h as E,
	k as Ee,
	n as $e,
	b as $,
	p as de,
	q as ce,
	a as G,
	f as A,
	t as R
} from '../chunks/Bit1RA6o.js';
import {
	S as Ce,
	i as Ie,
	d as S,
	t as k,
	a as x,
	e as Z,
	m as M,
	c as N,
	b as j,
	g as ee
} from '../chunks/C5IiiZmU.js';
import { e as Q } from '../chunks/D6uY3Cwt.js';
import { C as De } from '../chunks/DhhK2uIV.js';
import { M as Ve } from '../chunks/DY8D3DT7.js';
import { b as fe } from '../chunks/6NMT5Jx8.js';
import { B as Pe, M as ye } from '../chunks/iYeKhW1B.js';
import { T as Te } from '../chunks/D5SUNNdm.js';
import { C as he } from '../chunks/DMVypNoV.js';
import { U as ne } from '../chunks/Bn7WCPkH.js';
import { C as Se } from '../chunks/EoRxU2mJ.js';
function Me({ params: o }) {
	if (o.slug) return { experience: be.find((l) => l.slug === o.slug) };
}
const lt = Object.freeze(
	Object.defineProperty({ __proto__: null, load: Me }, Symbol.toStringTag, { value: 'Module' })
);
function ue(o, e, l) {
	const t = o.slice();
	return ((t[4] = e[l]), t);
}
function pe(o, e, l) {
	const t = o.slice();
	return ((t[4] = e[l]), t);
}
function Ne(o) {
	let e, l, t, r, n, f, a, s;
	l = new Pe({
		props: { img: W(o[0].experience.logo, o[2]), $$slots: { default: [Ue] }, $$scope: { ctx: o } }
	});
	const m = [ze, qe],
		i = [];
	function b(_, v) {
		return _[0].experience.description ? 0 : 1;
	}
	return (
		(f = b(o)),
		(a = i[f] = m[f](o)),
		{
			c() {
				((e = E('div')),
					j(l.$$.fragment),
					(t = y()),
					(r = E('div')),
					(n = E('div')),
					a.c(),
					this.h());
			},
			l(_) {
				e = w(_, 'DIV', { class: !0 });
				var v = I(e);
				(N(l.$$.fragment, v), (t = P(v)), (r = w(v, 'DIV', { class: !0 })));
				var B = I(r);
				n = w(B, 'DIV', { class: !0 });
				var V = I(n);
				(a.l(V), V.forEach(d), B.forEach(d), v.forEach(d), this.h());
			},
			h() {
				(C(n, 'class', 'px-10px m-y-5'),
					C(r, 'class', 'pt-3 pb-1 overflow-x-hidden w-full'),
					C(e, 'class', 'flex flex-col items-center overflow-x-hidden'));
			},
			m(_, v) {
				(T(_, e, v), M(l, e, null), $(e, t), $(e, r), $(r, n), i[f].m(n, null), (s = !0));
			},
			p(_, v) {
				const B = {};
				(v & 5 && (B.img = W(_[0].experience.logo, _[2])),
					v & 517 && (B.$$scope = { dirty: v, ctx: _ }),
					l.$set(B));
				let V = f;
				((f = b(_)),
					f === V
						? i[f].p(_, v)
						: (ee(),
							k(i[V], 1, 1, () => {
								i[V] = null;
							}),
							Z(),
							(a = i[f]),
							a ? a.p(_, v) : ((a = i[f] = m[f](_)), a.c()),
							x(a, 1),
							a.m(n, null)));
			},
			i(_) {
				s || (x(l.$$.fragment, _), x(a), (s = !0));
			},
			o(_) {
				(k(l.$$.fragment, _), k(a), (s = !1));
			},
			d(_) {
				(_ && d(e), S(l), i[f].d());
			}
		}
	);
}
function je(o) {
	let e,
		l,
		t,
		r,
		n = 'Could not load experience data...',
		f;
	return (
		(l = new ne({ props: { icon: 'i-carbon-cube', classes: 'text-3.5em' } })),
		{
			c() {
				((e = E('div')), j(l.$$.fragment), (t = y()), (r = E('p')), (r.textContent = n), this.h());
			},
			l(a) {
				e = w(a, 'DIV', { class: !0 });
				var s = I(e);
				(N(l.$$.fragment, s),
					(t = P(s)),
					(r = w(s, 'P', { class: !0, 'data-svelte-h': !0 })),
					de(r) !== 'svelte-1o82fhi' && (r.textContent = n),
					s.forEach(d),
					this.h());
			},
			h() {
				(C(r, 'class', 'font-300'),
					C(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--accent-text)]'));
			},
			m(a, s) {
				(T(a, e, s), M(l, e, null), $(e, t), $(e, r), (f = !0));
			},
			p: $e,
			i(a) {
				f || (x(l.$$.fragment, a), (f = !0));
			},
			o(a) {
				(k(l.$$.fragment, a), (f = !1));
			},
			d(a) {
				(a && d(e), S(l));
			}
		}
	);
}
function Be(o) {
	let e = o[0].experience.name + '',
		l;
	return {
		c() {
			l = R(e);
		},
		l(t) {
			l = A(t, e);
		},
		m(t, r) {
			T(t, l, r);
		},
		p(t, r) {
			r & 1 && e !== (e = t[0].experience.name + '') && G(l, e);
		},
		d(t) {
			t && d(l);
		}
	};
}
function Ae(o) {
	let e,
		l,
		t,
		r,
		n = o[4].label + '',
		f,
		a,
		s;
	return (
		(l = new ne({ props: { icon: 'i-carbon-link' } })),
		{
			c() {
				((e = E('div')),
					j(l.$$.fragment),
					(t = y()),
					(r = E('span')),
					(f = R(n)),
					(a = y()),
					this.h());
			},
			l(m) {
				e = w(m, 'DIV', { class: !0 });
				var i = I(e);
				(N(l.$$.fragment, i), (t = P(i)), (r = w(i, 'SPAN', {})));
				var b = I(r);
				((f = A(b, n)), b.forEach(d), i.forEach(d), (a = P(m)), this.h());
			},
			h() {
				C(e, 'class', 'row-center gap-2');
			},
			m(m, i) {
				(T(m, e, i), M(l, e, null), $(e, t), $(e, r), $(r, f), T(m, a, i), (s = !0));
			},
			p(m, i) {
				(!s || i & 1) && n !== (n = m[4].label + '') && G(f, n);
			},
			i(m) {
				s || (x(l.$$.fragment, m), (s = !0));
			},
			o(m) {
				(k(l.$$.fragment, m), (s = !1));
			},
			d(m) {
				(m && (d(e), d(a)), S(l));
			}
		}
	);
}
function me(o) {
	let e, l;
	return (
		(e = new he({ props: { href: o[4].to, $$slots: { default: [Ae] }, $$scope: { ctx: o } } })),
		{
			c() {
				j(e.$$.fragment);
			},
			l(t) {
				N(e.$$.fragment, t);
			},
			m(t, r) {
				(M(e, t, r), (l = !0));
			},
			p(t, r) {
				const n = {};
				(r & 1 && (n.href = t[4].to), r & 513 && (n.$$scope = { dirty: r, ctx: t }), e.$set(n));
			},
			i(t) {
				l || (x(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(k(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Re(o) {
	let e,
		l,
		t,
		r = o[4].name + '',
		n,
		f,
		a;
	return (
		(e = new De({
			props: { src: W(o[4].logo, o[2]), alt: o[4].name, radius: '0px', size: 15, classes: 'mr-2' }
		})),
		{
			c() {
				(j(e.$$.fragment), (l = y()), (t = E('span')), (n = R(r)), (f = y()), this.h());
			},
			l(s) {
				(N(e.$$.fragment, s), (l = P(s)), (t = w(s, 'SPAN', { class: !0 })));
				var m = I(t);
				((n = A(m, r)), m.forEach(d), (f = P(s)), this.h());
			},
			h() {
				C(t, 'class', 'text-[0.9em]');
			},
			m(s, m) {
				(M(e, s, m), T(s, l, m), T(s, t, m), $(t, n), T(s, f, m), (a = !0));
			},
			p(s, m) {
				const i = {};
				(m & 5 && (i.src = W(s[4].logo, s[2])),
					m & 1 && (i.alt = s[4].name),
					e.$set(i),
					(!a || m & 1) && r !== (r = s[4].name + '') && G(n, r));
			},
			i(s) {
				a || (x(e.$$.fragment, s), (a = !0));
			},
			o(s) {
				(k(e.$$.fragment, s), (a = !1));
			},
			d(s) {
				(s && (d(l), d(t), d(f)), S(e, s));
			}
		}
	);
}
function _e(o) {
	let e, l;
	return (
		(e = new he({
			props: {
				classes: 'inline-flex flex-row items-center justify-center',
				href: `${fe}/skills/${o[4].slug}`,
				$$slots: { default: [Re] },
				$$scope: { ctx: o }
			}
		})),
		{
			c() {
				j(e.$$.fragment);
			},
			l(t) {
				N(e.$$.fragment, t);
			},
			m(t, r) {
				(M(e, t, r), (l = !0));
			},
			p(t, r) {
				const n = {};
				(r & 1 && (n.href = `${fe}/skills/${t[4].slug}`),
					r & 517 && (n.$$scope = { dirty: r, ctx: t }),
					e.$set(n));
			},
			i(t) {
				l || (x(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(k(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Ue(o) {
	let e,
		l,
		t,
		r,
		n,
		f = o[0].experience.company + '',
		a,
		s,
		m = o[0].experience.location + '',
		i,
		b,
		_ = o[0].experience.type + '',
		v,
		B,
		V,
		J = ie(o[0].experience.period.from, o[0].experience.period.to) + '',
		K,
		te,
		H,
		z,
		le,
		L,
		re,
		O,
		U;
	((t = new Ve({ props: { $$slots: { default: [Be] }, $$scope: { ctx: o } } })), (z = new Se({})));
	let X = Q(o[0].experience.links),
		h = [];
	for (let c = 0; c < X.length; c += 1) h[c] = me(pe(o, X, c));
	const ge = (c) =>
		k(h[c], 1, 1, () => {
			h[c] = null;
		});
	let Y = Q(o[0].experience.skills),
		g = [];
	for (let c = 0; c < Y.length; c += 1) g[c] = _e(ue(o, Y, c));
	const ve = (c) =>
		k(g[c], 1, 1, () => {
			g[c] = null;
		});
	return {
		c() {
			((e = E('div')),
				(l = E('div')),
				j(t.$$.fragment),
				(r = y()),
				(n = E('p')),
				(a = R(f)),
				(s = R(' · ')),
				(i = R(m)),
				(b = R(' · ')),
				(v = R(_)),
				(B = y()),
				(V = E('p')),
				(K = R(J)),
				(te = y()),
				(H = E('div')),
				j(z.$$.fragment),
				(le = y()),
				(L = E('div')));
			for (let c = 0; c < h.length; c += 1) h[c].c();
			((re = y()), (O = E('div')));
			for (let c = 0; c < g.length; c += 1) g[c].c();
			this.h();
		},
		l(c) {
			e = w(c, 'DIV', { class: !0 });
			var u = I(e);
			l = w(u, 'DIV', { class: !0 });
			var D = I(l);
			(N(t.$$.fragment, D), D.forEach(d), (r = P(u)), (n = w(u, 'P', { class: !0 })));
			var p = I(n);
			((a = A(p, f)),
				(s = A(p, ' · ')),
				(i = A(p, m)),
				(b = A(p, ' · ')),
				(v = A(p, _)),
				p.forEach(d),
				(B = P(u)),
				(V = w(u, 'P', { class: !0 })));
			var q = I(V);
			((K = A(q, J)), q.forEach(d), (te = P(u)), (H = w(u, 'DIV', { class: !0 })));
			var se = I(H);
			(N(z.$$.fragment, se), se.forEach(d), (le = P(u)), (L = w(u, 'DIV', { class: !0 })));
			var ae = I(L);
			for (let F = 0; F < h.length; F += 1) h[F].l(ae);
			(ae.forEach(d), (re = P(u)), (O = w(u, 'DIV', { class: !0 })));
			var oe = I(O);
			for (let F = 0; F < g.length; F += 1) g[F].l(oe);
			(oe.forEach(d), u.forEach(d), this.h());
		},
		h() {
			(C(l, 'class', 'text-0.9em'),
				C(n, 'class', 'font-300 text-[var(--tertiary-text)] m-y-2 text-center'),
				C(V, 'class', 'font-300 text-0.9em text-[var(--tertiary-text)] m-y-2 text-center'),
				C(H, 'class', 'w-75%'),
				C(L, 'class', 'row-center flex-wrap text-[0.9em] text-[var(--tertiary-text)] m-b-2'),
				C(O, 'class', 'row-center flex-wrap m-b-2'),
				C(e, 'class', 'col-center p-y-20'));
		},
		m(c, u) {
			(T(c, e, u),
				$(e, l),
				M(t, l, null),
				$(e, r),
				$(e, n),
				$(n, a),
				$(n, s),
				$(n, i),
				$(n, b),
				$(n, v),
				$(e, B),
				$(e, V),
				$(V, K),
				$(e, te),
				$(e, H),
				M(z, H, null),
				$(e, le),
				$(e, L));
			for (let D = 0; D < h.length; D += 1) h[D] && h[D].m(L, null);
			($(e, re), $(e, O));
			for (let D = 0; D < g.length; D += 1) g[D] && g[D].m(O, null);
			U = !0;
		},
		p(c, u) {
			const D = {};
			if (
				(u & 513 && (D.$$scope = { dirty: u, ctx: c }),
				t.$set(D),
				(!U || u & 1) && f !== (f = c[0].experience.company + '') && G(a, f),
				(!U || u & 1) && m !== (m = c[0].experience.location + '') && G(i, m),
				(!U || u & 1) && _ !== (_ = c[0].experience.type + '') && G(v, _),
				(!U || u & 1) &&
					J !== (J = ie(c[0].experience.period.from, c[0].experience.period.to) + '') &&
					G(K, J),
				u & 1)
			) {
				X = Q(c[0].experience.links);
				let p;
				for (p = 0; p < X.length; p += 1) {
					const q = pe(c, X, p);
					h[p]
						? (h[p].p(q, u), x(h[p], 1))
						: ((h[p] = me(q)), h[p].c(), x(h[p], 1), h[p].m(L, null));
				}
				for (ee(), p = X.length; p < h.length; p += 1) ge(p);
				Z();
			}
			if (u & 5) {
				Y = Q(c[0].experience.skills);
				let p;
				for (p = 0; p < Y.length; p += 1) {
					const q = ue(c, Y, p);
					g[p]
						? (g[p].p(q, u), x(g[p], 1))
						: ((g[p] = _e(q)), g[p].c(), x(g[p], 1), g[p].m(O, null));
				}
				for (ee(), p = Y.length; p < g.length; p += 1) ve(p);
				Z();
			}
		},
		i(c) {
			if (!U) {
				(x(t.$$.fragment, c), x(z.$$.fragment, c));
				for (let u = 0; u < X.length; u += 1) x(h[u]);
				for (let u = 0; u < Y.length; u += 1) x(g[u]);
				U = !0;
			}
		},
		o(c) {
			(k(t.$$.fragment, c), k(z.$$.fragment, c), (h = h.filter(Boolean)));
			for (let u = 0; u < h.length; u += 1) k(h[u]);
			g = g.filter(Boolean);
			for (let u = 0; u < g.length; u += 1) k(g[u]);
			U = !1;
		},
		d(c) {
			(c && d(e), S(t), S(z), ce(h, c), ce(g, c));
		}
	};
}
function qe(o) {
	let e,
		l,
		t,
		r,
		n = 'No description...',
		f;
	return (
		(l = new ne({ props: { icon: 'i-carbon-text-font', classes: 'text-3.5em' } })),
		{
			c() {
				((e = E('div')), j(l.$$.fragment), (t = y()), (r = E('p')), (r.textContent = n), this.h());
			},
			l(a) {
				e = w(a, 'DIV', { class: !0 });
				var s = I(e);
				(N(l.$$.fragment, s),
					(t = P(s)),
					(r = w(s, 'P', { class: !0, 'data-svelte-h': !0 })),
					de(r) !== 'svelte-kl0ixf' && (r.textContent = n),
					s.forEach(d),
					this.h());
			},
			h() {
				(C(r, 'class', 'font-300'),
					C(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--border)]'));
			},
			m(a, s) {
				(T(a, e, s), M(l, e, null), $(e, t), $(e, r), (f = !0));
			},
			p: $e,
			i(a) {
				f || (x(l.$$.fragment, a), (f = !0));
			},
			o(a) {
				(k(l.$$.fragment, a), (f = !1));
			},
			d(a) {
				(a && d(e), S(l));
			}
		}
	);
}
function ze(o) {
	let e, l;
	return (
		(e = new ye({
			props: { content: o[0].experience.description ?? 'This place is yet to be filled...' }
		})),
		{
			c() {
				j(e.$$.fragment);
			},
			l(t) {
				N(e.$$.fragment, t);
			},
			m(t, r) {
				(M(e, t, r), (l = !0));
			},
			p(t, r) {
				const n = {};
				(r & 1 && (n.content = t[0].experience.description ?? 'This place is yet to be filled...'),
					e.$set(n));
			},
			i(t) {
				l || (x(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(k(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Le(o) {
	let e, l, t, r, n, f;
	e = new Te({ props: { title: o[1] } });
	const a = [je, Ne],
		s = [];
	function m(i, b) {
		return i[0].experience === void 0 ? 0 : 1;
	}
	return (
		(r = m(o)),
		(n = s[r] = a[r](o)),
		{
			c() {
				(j(e.$$.fragment), (l = y()), (t = E('div')), n.c(), this.h());
			},
			l(i) {
				(N(e.$$.fragment, i), (l = P(i)), (t = w(i, 'DIV', { class: !0 })));
				var b = I(t);
				(n.l(b), b.forEach(d), this.h());
			},
			h() {
				C(t, 'class', 'pb-10 overflow-x-hidden col flex-1');
			},
			m(i, b) {
				(M(e, i, b), T(i, l, b), T(i, t, b), s[r].m(t, null), (f = !0));
			},
			p(i, [b]) {
				const _ = {};
				(b & 2 && (_.title = i[1]), e.$set(_));
				let v = r;
				((r = m(i)),
					r === v
						? s[r].p(i, b)
						: (ee(),
							k(s[v], 1, 1, () => {
								s[v] = null;
							}),
							Z(),
							(n = s[r]),
							n ? n.p(i, b) : ((n = s[r] = a[r](i)), n.c()),
							x(n, 1),
							n.m(t, null)));
			},
			i(i) {
				f || (x(e.$$.fragment, i), x(n), (f = !0));
			},
			o(i) {
				(k(e.$$.fragment, i), k(n), (f = !1));
			},
			d(i) {
				(i && (d(l), d(t)), S(e, i), s[r].d());
			}
		}
	);
}
function Oe(o, e, l) {
	let t, r;
	Ee(o, ke, (a) => l(2, (r = a)));
	let { data: n } = e;
	const { title: f } = xe;
	return (
		(o.$$set = (a) => {
			'data' in a && l(0, (n = a.data));
		}),
		(o.$$.update = () => {
			o.$$.dirty & 1 && l(1, (t = n.experience ? `${n.experience.name} - ${f}` : f));
		}),
		[n, t, r]
	);
}
class rt extends Ce {
	constructor(e) {
		(super(), Ie(this, e, Oe, Le, we, { data: 0 }));
	}
}
export { rt as component, lt as universal };

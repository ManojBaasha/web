import {
	s as me,
	k as he,
	d,
	q as de,
	a as _e,
	i as U,
	b as p,
	l as x,
	c as C,
	e as D,
	g as P,
	f as le,
	h as E,
	j as M,
	t as oe,
	n as Z,
	p as ve,
	m as se
} from '../chunks/Bit1RA6o.js';
import {
	S as ue,
	i as pe,
	d as I,
	t as w,
	a as _,
	m as V,
	c as y,
	b as L,
	g as re,
	e as ne
} from '../chunks/C5IiiZmU.js';
import { e as O, u as we, o as be } from '../chunks/D6uY3Cwt.js';
import { g as ke, c as ae, d as Q, t as xe, E as Ce } from '../chunks/B4Ac0M6w.js';
import { C as Ee, a as De, b as K } from '../chunks/c-wSqOAn.js';
import { C as Ie } from '../chunks/DhhK2uIV.js';
import { b as W } from '../chunks/6NMT5Jx8.js';
import { U as G } from '../chunks/Bn7WCPkH.js';
import { S as Ve } from '../chunks/1HzvrvUf.js';
import { i as ye } from '../chunks/boLkdWn5.js';
function ie(o, t, r) {
	const e = o.slice();
	return ((e[6] = t[r]), e);
}
function Le(o) {
	let t, r;
	return (
		(t = new G({ props: { icon: 'i-carbon-building' } })),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p: Z,
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function Se(o) {
	let t, r;
	return (
		(t = new G({ props: { icon: 'i-carbon-location' } })),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p: Z,
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function Pe(o) {
	let t, r;
	return (
		(t = new G({ props: { icon: 'i-carbon-hourglass' } })),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p: Z,
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function ce(o) {
	let t, r;
	return (
		(t = new K({
			props: { logo: Q(o[6].logo, o[1]), name: o[6].name, href: `${W}/skills/${o[6].slug}` }
		})),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p(e, n) {
				const a = {};
				(n & 3 && (a.logo = Q(e[6].logo, e[1])),
					n & 1 && (a.name = e[6].name),
					n & 1 && (a.href = `${W}/skills/${e[6].slug}`),
					t.$set(a));
			},
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function Me(o) {
	let t,
		r,
		e,
		n,
		a,
		c,
		$,
		s,
		l,
		f,
		h,
		q,
		g,
		k,
		S,
		F,
		ee,
		R,
		A = o[0].shortDescription + '',
		J,
		te,
		B,
		H;
	((r = new Ie({ props: { src: Q(o[0].logo, o[1]), alt: o[0].company, size: 75 } })),
		(c = new De({ props: { title: o[0].name } })),
		(l = new K({
			props: { name: `Company: ${o[0].company}`, $$slots: { default: [Le] }, $$scope: { ctx: o } }
		})),
		(h = new K({
			props: { name: `Location: ${o[0].location}`, $$slots: { default: [Se] }, $$scope: { ctx: o } }
		})),
		(g = new K({
			props: { name: `Contract: ${o[0].contract}`, $$slots: { default: [Pe] }, $$scope: { ctx: o } }
		})));
	let N = O(o[0].skills),
		u = [];
	for (let i = 0; i < N.length; i += 1) u[i] = ce(ie(o, N, i));
	const ge = (i) =>
		w(u[i], 1, 1, () => {
			u[i] = null;
		});
	return {
		c() {
			((t = E('div')),
				L(r.$$.fragment),
				(e = M()),
				(n = E('div')),
				(a = E('h3')),
				L(c.$$.fragment),
				($ = M()),
				(s = E('div')),
				L(l.$$.fragment),
				(f = M()),
				L(h.$$.fragment),
				(q = M()),
				L(g.$$.fragment),
				(k = M()),
				(S = E('div')),
				(F = oe(o[2])),
				(ee = M()),
				(R = E('div')),
				(J = oe(A)),
				(te = M()),
				(B = E('div')));
			for (let i = 0; i < u.length; i += 1) u[i].c();
			this.h();
		},
		l(i) {
			t = C(i, 'DIV', { class: !0 });
			var m = D(t);
			(y(r.$$.fragment, m), (e = P(m)), (n = C(m, 'DIV', { class: !0 })));
			var v = D(n);
			a = C(v, 'H3', { class: !0 });
			var X = D(a);
			(y(c.$$.fragment, X), X.forEach(d), ($ = P(v)), (s = C(v, 'DIV', { class: !0 })));
			var j = D(s);
			(y(l.$$.fragment, j),
				(f = P(j)),
				y(h.$$.fragment, j),
				(q = P(j)),
				y(g.$$.fragment, j),
				j.forEach(d),
				(k = P(v)),
				(S = C(v, 'DIV', { class: !0 })));
			var T = D(S);
			((F = le(T, o[2])), T.forEach(d), (ee = P(v)), (R = C(v, 'DIV', { class: !0 })));
			var Y = D(R);
			((J = le(Y, A)), Y.forEach(d), (te = P(v)), (B = C(v, 'DIV', { class: !0 })));
			var b = D(B);
			for (let z = 0; z < u.length; z += 1) u[z].l(b);
			(b.forEach(d), v.forEach(d), m.forEach(d), this.h());
		},
		h() {
			(x(
				a,
				'class',
				'flex text-[0.9em] flex-col items-start sm:flex-row sm:items-center justify-between sm:gap-5 md:flex-col md:items-start md:gap-0 lg:flex-row lg:items-center'
			),
				x(s, 'class', 'row flex-wrap m-b-2 gap-1 text-0.9em font-300'),
				x(S, 'class', 'text-[var(--accent-text)] text-[0.9em] font-200'),
				x(R, 'class', 'experience-description'),
				x(B, 'class', 'flex flex-row flex-wrap mt-5'),
				x(n, 'class', 'col ml-0 md:ml-[20px] gap-3 w-full'),
				x(t, 'class', 'col md:flex-row items-start gap-5 md:gap-1'));
		},
		m(i, m) {
			(U(i, t, m),
				V(r, t, null),
				p(t, e),
				p(t, n),
				p(n, a),
				V(c, a, null),
				p(n, $),
				p(n, s),
				V(l, s, null),
				p(s, f),
				V(h, s, null),
				p(s, q),
				V(g, s, null),
				p(n, k),
				p(n, S),
				p(S, F),
				p(n, ee),
				p(n, R),
				p(R, J),
				p(n, te),
				p(n, B));
			for (let v = 0; v < u.length; v += 1) u[v] && u[v].m(B, null);
			H = !0;
		},
		p(i, m) {
			const v = {};
			(m & 3 && (v.src = Q(i[0].logo, i[1])), m & 1 && (v.alt = i[0].company), r.$set(v));
			const X = {};
			(m & 1 && (X.title = i[0].name), c.$set(X));
			const j = {};
			(m & 1 && (j.name = `Company: ${i[0].company}`),
				m & 512 && (j.$$scope = { dirty: m, ctx: i }),
				l.$set(j));
			const T = {};
			(m & 1 && (T.name = `Location: ${i[0].location}`),
				m & 512 && (T.$$scope = { dirty: m, ctx: i }),
				h.$set(T));
			const Y = {};
			if (
				(m & 1 && (Y.name = `Contract: ${i[0].contract}`),
				m & 512 && (Y.$$scope = { dirty: m, ctx: i }),
				g.$set(Y),
				(!H || m & 1) && A !== (A = i[0].shortDescription + '') && _e(J, A),
				m & 3)
			) {
				N = O(i[0].skills);
				let b;
				for (b = 0; b < N.length; b += 1) {
					const z = ie(i, N, b);
					u[b]
						? (u[b].p(z, m), _(u[b], 1))
						: ((u[b] = ce(z)), u[b].c(), _(u[b], 1), u[b].m(B, null));
				}
				for (re(), b = N.length; b < u.length; b += 1) ge(b);
				ne();
			}
		},
		i(i) {
			if (!H) {
				(_(r.$$.fragment, i),
					_(c.$$.fragment, i),
					_(l.$$.fragment, i),
					_(h.$$.fragment, i),
					_(g.$$.fragment, i));
				for (let m = 0; m < N.length; m += 1) _(u[m]);
				H = !0;
			}
		},
		o(i) {
			(w(r.$$.fragment, i),
				w(c.$$.fragment, i),
				w(l.$$.fragment, i),
				w(h.$$.fragment, i),
				w(g.$$.fragment, i),
				(u = u.filter(Boolean)));
			for (let m = 0; m < u.length; m += 1) w(u[m]);
			H = !1;
		},
		d(i) {
			(i && d(t), I(r), I(c), I(l), I(h), I(g), de(u, i));
		}
	};
}
function je(o) {
	let t, r;
	return (
		(t = new Ee({
			props: {
				color: o[0].color,
				margin: '0px 0px 20px 0px',
				tiltDegree: 2,
				href: `${W}/experience/${o[0].slug}`,
				$$slots: { default: [Me] },
				$$scope: { ctx: o }
			}
		})),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p(e, [n]) {
				const a = {};
				(n & 1 && (a.color = e[0].color),
					n & 1 && (a.href = `${W}/experience/${e[0].slug}`),
					n & 515 && (a.$$scope = { dirty: n, ctx: e }),
					t.$set(a));
			},
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function qe(o, t, r) {
	let e;
	he(o, xe, (l) => r(1, (e = l)));
	let { experience: n } = t;
	const a = ke(n.period.from, n.period.to),
		c = `${ae(n.period.from.getMonth())} ${n.period.from.getFullYear()}`,
		$ = n.period.to ? `${ae(n.period.to.getMonth())} ${n.period.to.getFullYear()}` : 'Present',
		s = `${c} - ${$} · ${a}`;
	return (
		(o.$$set = (l) => {
			'experience' in l && r(0, (n = l.experience));
		}),
		[n, e, s]
	);
}
class Be extends ue {
	constructor(t) {
		(super(), pe(this, t, qe, je, me, { experience: 0 }));
	}
}
function fe(o, t, r) {
	const e = o.slice();
	return ((e[4] = t[r]), (e[6] = r), e);
}
function Ne(o) {
	let t,
		r,
		e = [],
		n = new Map(),
		a,
		c,
		$ = O(o[0]);
	const s = (l) => l[4].slug;
	for (let l = 0; l < $.length; l += 1) {
		let f = fe(o, $, l),
			h = s(f);
		n.set(h, (e[l] = $e(h, f)));
	}
	return {
		c() {
			((t = E('div')), (r = M()));
			for (let l = 0; l < e.length; l += 1) e[l].c();
			((a = se()), this.h());
		},
		l(l) {
			((t = C(l, 'DIV', { class: !0 })), D(t).forEach(d), (r = P(l)));
			for (let f = 0; f < e.length; f += 1) e[f].l(l);
			((a = se()), this.h());
		},
		h() {
			x(
				t,
				'class',
				'w-[0.5px] hidden lg:flex top-0 bottom-0 py-50px bg-[var(--border)] absolute rounded'
			);
		},
		m(l, f) {
			(U(l, t, f), U(l, r, f));
			for (let h = 0; h < e.length; h += 1) e[h] && e[h].m(l, f);
			(U(l, a, f), (c = !0));
		},
		p(l, f) {
			f & 1 &&
				(($ = O(l[0])), re(), (e = we(e, f, s, 1, l, $, n, a.parentNode, be, $e, a, fe)), ne());
		},
		i(l) {
			if (!c) {
				for (let f = 0; f < $.length; f += 1) _(e[f]);
				c = !0;
			}
		},
		o(l) {
			for (let f = 0; f < e.length; f += 1) w(e[f]);
			c = !1;
		},
		d(l) {
			l && (d(t), d(r), d(a));
			for (let f = 0; f < e.length; f += 1) e[f].d(l);
		}
	};
}
function Ue(o) {
	let t,
		r,
		e,
		n,
		a = 'Could not find anything...',
		c;
	return (
		(r = new G({ props: { icon: 'i-carbon-development', classes: 'text-3.5em' } })),
		{
			c() {
				((t = E('div')), L(r.$$.fragment), (e = M()), (n = E('p')), (n.textContent = a), this.h());
			},
			l($) {
				t = C($, 'DIV', { class: !0 });
				var s = D(t);
				(y(r.$$.fragment, s),
					(e = P(s)),
					(n = C(s, 'P', { class: !0, 'data-svelte-h': !0 })),
					ve(n) !== 'svelte-1jyyf6v' && (n.textContent = a),
					s.forEach(d),
					this.h());
			},
			h() {
				(x(n, 'class', 'font-300'),
					x(t, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--accent-text)] flex-1'));
			},
			m($, s) {
				(U($, t, s), V(r, t, null), p(t, e), p(t, n), (c = !0));
			},
			p: Z,
			i($) {
				c || (_(r.$$.fragment, $), (c = !0));
			},
			o($) {
				(w(r.$$.fragment, $), (c = !1));
			},
			d($) {
				($ && d(t), I(r));
			}
		}
	);
}
function $e(o, t) {
	let r, e, n, a, c, $, s, l, f, h, q;
	return (
		(c = new G({ props: { icon: 'i-carbon-condition-point', classes: '' } })),
		(l = new Be({ props: { experience: t[4] } })),
		{
			key: o,
			first: null,
			c() {
				((r = E('div')),
					(e = E('div')),
					(n = M()),
					(a = E('div')),
					L(c.$$.fragment),
					($ = M()),
					(s = E('div')),
					L(l.$$.fragment),
					(f = M()),
					this.h());
			},
			l(g) {
				r = C(g, 'DIV', { class: !0 });
				var k = D(r);
				((e = C(k, 'DIV', { class: !0 })),
					D(e).forEach(d),
					(n = P(k)),
					(a = C(k, 'DIV', { class: !0 })));
				var S = D(a);
				(y(c.$$.fragment, S), S.forEach(d), ($ = P(k)), (s = C(k, 'DIV', { class: !0 })));
				var F = D(s);
				(y(l.$$.fragment, F), F.forEach(d), (f = P(k)), k.forEach(d), this.h());
			},
			h() {
				(x(e, 'class', 'flex-1 hidden lg:flex'),
					x(a, 'class', 'hidden lg:inline p-15px bg-[var(--main)] rounded'),
					x(s, 'class', 'flex-1 col items-stretch'),
					x(
						r,
						'class',
						(h = `flex ${t[6] % 2 !== 0 ? 'flex-row' : 'flex-row-reverse'} relative items-center w-full my-[10px]`)
					),
					(this.first = r));
			},
			m(g, k) {
				(U(g, r, k),
					p(r, e),
					p(r, n),
					p(r, a),
					V(c, a, null),
					p(r, $),
					p(r, s),
					V(l, s, null),
					p(r, f),
					(q = !0));
			},
			p(g, k) {
				t = g;
				const S = {};
				(k & 1 && (S.experience = t[4]),
					l.$set(S),
					(!q ||
						(k & 1 &&
							h !==
								(h = `flex ${t[6] % 2 !== 0 ? 'flex-row' : 'flex-row-reverse'} relative items-center w-full my-[10px]`))) &&
						x(r, 'class', h));
			},
			i(g) {
				q || (_(c.$$.fragment, g), _(l.$$.fragment, g), (q = !0));
			},
			o(g) {
				(w(c.$$.fragment, g), w(l.$$.fragment, g), (q = !1));
			},
			d(g) {
				(g && d(r), I(c), I(l));
			}
		}
	);
}
function Fe(o) {
	let t, r, e, n;
	const a = [Ue, Ne],
		c = [];
	function $(s, l) {
		return s[0].length === 0 ? 0 : 1;
	}
	return (
		(r = $(o)),
		(e = c[r] = a[r](o)),
		{
			c() {
				((t = E('div')), e.c(), this.h());
			},
			l(s) {
				t = C(s, 'DIV', { class: !0 });
				var l = D(t);
				(e.l(l), l.forEach(d), this.h());
			},
			h() {
				x(t, 'class', 'col items-center relative mt-10 flex-1');
			},
			m(s, l) {
				(U(s, t, l), c[r].m(t, null), (n = !0));
			},
			p(s, l) {
				let f = r;
				((r = $(s)),
					r === f
						? c[r].p(s, l)
						: (re(),
							w(c[f], 1, 1, () => {
								c[f] = null;
							}),
							ne(),
							(e = c[r]),
							e ? e.p(s, l) : ((e = c[r] = a[r](s)), e.c()),
							_(e, 1),
							e.m(t, null)));
			},
			i(s) {
				n || (_(e), (n = !0));
			},
			o(s) {
				(w(e), (n = !1));
			},
			d(s) {
				(s && d(t), c[r].d());
			}
		}
	);
}
function Re(o) {
	let t, r;
	return (
		(t = new Ve({ props: { title: o[1], $$slots: { default: [Fe] }, $$scope: { ctx: o } } })),
		t.$on('search', o[2]),
		{
			c() {
				L(t.$$.fragment);
			},
			l(e) {
				y(t.$$.fragment, e);
			},
			m(e, n) {
				(V(t, e, n), (r = !0));
			},
			p(e, [n]) {
				const a = {};
				(n & 129 && (a.$$scope = { dirty: n, ctx: e }), t.$set(a));
			},
			i(e) {
				r || (_(t.$$.fragment, e), (r = !0));
			},
			o(e) {
				(w(t.$$.fragment, e), (r = !1));
			},
			d(e) {
				I(t, e);
			}
		}
	);
}
function Te(o, t, r) {
	const { items: e, title: n } = Ce;
	let a = [...e];
	return [
		a,
		n,
		($) => {
			const s = $.detail.search;
			(ye(s) && r(0, (a = e)),
				r(
					0,
					(a = e.filter(
						(l) =>
							l.name.toLowerCase().includes(s) ||
							l.company.toLowerCase().includes(s) ||
							l.description.toLowerCase().includes(s)
					))
				));
		}
	];
}
class We extends ue {
	constructor(t) {
		(super(), pe(this, t, Te, Re, me, {}));
	}
}
export { We as component };

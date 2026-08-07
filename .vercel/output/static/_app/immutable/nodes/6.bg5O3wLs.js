import {
	s as _e,
	d as p,
	l as j,
	i as k,
	c as P,
	e as R,
	h as L,
	k as Ne,
	q as se,
	a as ne,
	b as T,
	g as S,
	f as le,
	j as I,
	t as re,
	o as ze,
	m as ke,
	n as Fe,
	p as Ge
} from '../chunks/Bit1RA6o.js';
import {
	S as de,
	i as ve,
	d as M,
	t as _,
	a as h,
	m as V,
	c as q,
	b as B,
	g as K,
	e as H
} from '../chunks/C5IiiZmU.js';
import { e as z } from '../chunks/D6uY3Cwt.js';
import { C as he } from '../chunks/DMVypNoV.js';
import {
	h as Oe,
	g as Je,
	c as we,
	d as ue,
	t as Ke,
	a as me,
	P as He
} from '../chunks/B4Ac0M6w.js';
import { C as Qe, a as We, b as Xe } from '../chunks/c-wSqOAn.js';
import { U as Re } from '../chunks/Bn7WCPkH.js';
import { C as Ce } from '../chunks/EoRxU2mJ.js';
import { C as Ze } from '../chunks/DhhK2uIV.js';
import { b as pe } from '../chunks/6NMT5Jx8.js';
import { S as xe } from '../chunks/1HzvrvUf.js';
function et(n) {
	let e, r, t;
	return (
		(r = new Re({ props: { icon: 'i-carbon-link', classes: 'text-[var(--secondary-text)]' } })),
		{
			c() {
				((e = L('a')), B(r.$$.fragment), this.h());
			},
			l(l) {
				e = P(l, 'A', { class: !0, href: !0, title: !0, target: !0, rel: !0, 'data-help': !0 });
				var a = R(e);
				(q(r.$$.fragment, a), a.forEach(p), this.h());
			},
			h() {
				(j(
					e,
					'class',
					'card-link row-center relative m-x-2.5px border-1px border-solid border-[var(--border)] p-5px rounded-10px text-inherit svelte-18qy750'
				),
					j(e, 'href', n[1]),
					j(e, 'title', n[0]),
					j(e, 'target', '_blank'),
					j(e, 'rel', 'noreferrer'),
					j(e, 'data-help', n[0]));
			},
			m(l, a) {
				(k(l, e, a), V(r, e, null), (t = !0));
			},
			p(l, [a]) {
				((!t || a & 2) && j(e, 'href', l[1]),
					(!t || a & 1) && j(e, 'title', l[0]),
					(!t || a & 1) && j(e, 'data-help', l[0]));
			},
			i(l) {
				t || (h(r.$$.fragment, l), (t = !0));
			},
			o(l) {
				(_(r.$$.fragment, l), (t = !1));
			},
			d(l) {
				(l && p(e), M(r));
			}
		}
	);
}
function tt(n, e, r) {
	let { label: t } = e,
		{ to: l } = e;
	return (
		(n.$$set = (a) => {
			('label' in a && r(0, (t = a.label)), 'to' in a && r(1, (l = a.to)));
		}),
		[t, l]
	);
}
class lt extends de {
	constructor(e) {
		(super(), ve(this, e, tt, et, _e, { label: 0, to: 1 }));
	}
}
function je(n, e, r) {
	const t = n.slice();
	return ((t[6] = e[r]), t);
}
function ye(n, e, r) {
	const t = n.slice();
	return ((t[9] = e[r]), t);
}
function De(n) {
	let e, r;
	return (
		(e = new lt({ props: { label: n[9].label ?? '', to: n[9].to } })),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, l) {
				const a = {};
				(l & 1 && (a.label = t[9].label ?? ''), l & 1 && (a.to = t[9].to), e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function rt(n) {
	let e;
	return {
		c() {
			e = re(n[2]);
		},
		l(r) {
			e = le(r, n[2]);
		},
		m(r, t) {
			k(r, e, t);
		},
		p(r, t) {
			t & 4 && ne(e, r[2]);
		},
		d(r) {
			r && p(e);
		}
	};
}
function Ee(n) {
	let e, r;
	return (
		(e = new he({ props: { $$slots: { default: [nt] }, $$scope: { ctx: n } } })),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, l) {
				const a = {};
				(l & 4098 && (a.$$scope = { dirty: l, ctx: t }), e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function nt(n) {
	let e;
	return {
		c() {
			e = re(n[1]);
		},
		l(r) {
			e = le(r, n[1]);
		},
		m(r, t) {
			k(r, e, t);
		},
		p(r, t) {
			t & 2 && ne(e, r[1]);
		},
		d(r) {
			r && p(e);
		}
	};
}
function Se(n) {
	let e, r;
	return (
		(e = new Xe({
			props: { logo: ue(n[6].logo, n[4]), name: n[6].name, href: `${pe}/skills/${n[6].slug}` }
		})),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, l) {
				const a = {};
				(l & 17 && (a.logo = ue(t[6].logo, t[4])),
					l & 1 && (a.name = t[6].name),
					l & 1 && (a.href = `${pe}/skills/${t[6].slug}`),
					e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function ot(n) {
	let e,
		r,
		t,
		l,
		a,
		o,
		f,
		i,
		y,
		$,
		U,
		d = n[0].type + '',
		F,
		A,
		Y,
		c,
		m,
		v,
		b = n[0].shortDescription + '',
		Q,
		ae,
		N,
		G,
		$e,
		ie,
		W,
		fe,
		O,
		X;
	((e = new Ze({ props: { alt: n[0].name, src: ue(n[0].logo, n[4]), size: 40, radius: '0' } })),
		(l = new We({ props: { title: n[0].name } })));
	let Z = z(n[0].links),
		w = [];
	for (let s = 0; s < Z.length; s += 1) w[s] = De(ye(n, Z, s));
	const Ue = (s) =>
		_(w[s], 1, 1, () => {
			w[s] = null;
		});
	((i = new Ce({})), (G = new he({ props: { $$slots: { default: [rt] }, $$scope: { ctx: n } } })));
	let D = n[2] !== n[1] && Ee(n);
	W = new Ce({});
	let x = z(n[0].skills),
		C = [];
	for (let s = 0; s < x.length; s += 1) C[s] = Se(je(n, x, s));
	const Ye = (s) =>
		_(C[s], 1, 1, () => {
			C[s] = null;
		});
	return {
		c() {
			(B(e.$$.fragment), (r = I()), (t = L('div')), B(l.$$.fragment), (a = I()), (o = L('div')));
			for (let s = 0; s < w.length; s += 1) w[s].c();
			((f = I()),
				B(i.$$.fragment),
				(y = I()),
				($ = L('div')),
				(U = L('p')),
				(F = re(d)),
				(A = I()),
				(Y = L('p')),
				(c = re(n[3])),
				(m = I()),
				(v = L('p')),
				(Q = re(b)),
				(ae = I()),
				(N = L('div')),
				B(G.$$.fragment),
				($e = I()),
				D && D.c(),
				(ie = I()),
				B(W.$$.fragment),
				(fe = I()),
				(O = L('div')));
			for (let s = 0; s < C.length; s += 1) C[s].c();
			this.h();
		},
		l(s) {
			(q(e.$$.fragment, s), (r = S(s)), (t = P(s, 'DIV', { class: !0 })));
			var u = R(t);
			(q(l.$$.fragment, u), (a = S(u)), (o = P(u, 'DIV', { class: !0 })));
			var E = R(o);
			for (let te = 0; te < w.length; te += 1) w[te].l(E);
			(E.forEach(p),
				u.forEach(p),
				(f = S(s)),
				q(i.$$.fragment, s),
				(y = S(s)),
				($ = P(s, 'DIV', { class: !0 })));
			var ee = R($);
			U = P(ee, 'P', {});
			var oe = R(U);
			((F = le(oe, d)), oe.forEach(p), (A = S(ee)), (Y = P(ee, 'P', {})));
			var g = R(Y);
			((c = le(g, n[3])), g.forEach(p), ee.forEach(p), (m = S(s)), (v = P(s, 'P', { class: !0 })));
			var J = R(v);
			((Q = le(J, b)), J.forEach(p), (ae = S(s)), (N = P(s, 'DIV', { class: !0 })));
			var ce = R(N);
			(q(G.$$.fragment, ce),
				($e = S(ce)),
				D && D.l(ce),
				ce.forEach(p),
				(ie = S(s)),
				q(W.$$.fragment, s),
				(fe = S(s)),
				(O = P(s, 'DIV', { class: !0 })));
			var be = R(O);
			for (let te = 0; te < C.length; te += 1) C[te].l(be);
			(be.forEach(p), this.h());
		},
		h() {
			(j(o, 'class', 'row'),
				j(t, 'class', 'm-t-20px row justify-between items-center'),
				j(
					$,
					'class',
					'row m-b-15px justify-between text-[var(--secondary-text)] text-0.9em font-italic font-300'
				),
				j(
					v,
					'class',
					'text-[0.95em] text-[var(--secondary-text)] font-300 m-t-20px m-b-40px flex-1'
				),
				j(N, 'class', 'row justify-between text-0.8em font-400'),
				j(O, 'class', 'row'));
		},
		m(s, u) {
			(V(e, s, u), k(s, r, u), k(s, t, u), V(l, t, null), T(t, a), T(t, o));
			for (let E = 0; E < w.length; E += 1) w[E] && w[E].m(o, null);
			(k(s, f, u),
				V(i, s, u),
				k(s, y, u),
				k(s, $, u),
				T($, U),
				T(U, F),
				T($, A),
				T($, Y),
				T(Y, c),
				k(s, m, u),
				k(s, v, u),
				T(v, Q),
				k(s, ae, u),
				k(s, N, u),
				V(G, N, null),
				T(N, $e),
				D && D.m(N, null),
				k(s, ie, u),
				V(W, s, u),
				k(s, fe, u),
				k(s, O, u));
			for (let E = 0; E < C.length; E += 1) C[E] && C[E].m(O, null);
			X = !0;
		},
		p(s, u) {
			const E = {};
			(u & 1 && (E.alt = s[0].name), u & 17 && (E.src = ue(s[0].logo, s[4])), e.$set(E));
			const ee = {};
			if ((u & 1 && (ee.title = s[0].name), l.$set(ee), u & 1)) {
				Z = z(s[0].links);
				let g;
				for (g = 0; g < Z.length; g += 1) {
					const J = ye(s, Z, g);
					w[g]
						? (w[g].p(J, u), h(w[g], 1))
						: ((w[g] = De(J)), w[g].c(), h(w[g], 1), w[g].m(o, null));
				}
				for (K(), g = Z.length; g < w.length; g += 1) Ue(g);
				H();
			}
			((!X || u & 1) && d !== (d = s[0].type + '') && ne(F, d),
				(!X || u & 8) && ne(c, s[3]),
				(!X || u & 1) && b !== (b = s[0].shortDescription + '') && ne(Q, b));
			const oe = {};
			if (
				(u & 4100 && (oe.$$scope = { dirty: u, ctx: s }),
				G.$set(oe),
				s[2] !== s[1]
					? D
						? (D.p(s, u), u & 6 && h(D, 1))
						: ((D = Ee(s)), D.c(), h(D, 1), D.m(N, null))
					: D &&
						(K(),
						_(D, 1, 1, () => {
							D = null;
						}),
						H()),
				u & 17)
			) {
				x = z(s[0].skills);
				let g;
				for (g = 0; g < x.length; g += 1) {
					const J = je(s, x, g);
					C[g]
						? (C[g].p(J, u), h(C[g], 1))
						: ((C[g] = Se(J)), C[g].c(), h(C[g], 1), C[g].m(O, null));
				}
				for (K(), g = x.length; g < C.length; g += 1) Ye(g);
				H();
			}
		},
		i(s) {
			if (!X) {
				(h(e.$$.fragment, s), h(l.$$.fragment, s));
				for (let u = 0; u < Z.length; u += 1) h(w[u]);
				(h(i.$$.fragment, s), h(G.$$.fragment, s), h(D), h(W.$$.fragment, s));
				for (let u = 0; u < x.length; u += 1) h(C[u]);
				X = !0;
			}
		},
		o(s) {
			(_(e.$$.fragment, s), _(l.$$.fragment, s), (w = w.filter(Boolean)));
			for (let u = 0; u < w.length; u += 1) _(w[u]);
			(_(i.$$.fragment, s),
				_(G.$$.fragment, s),
				_(D),
				_(W.$$.fragment, s),
				(C = C.filter(Boolean)));
			for (let u = 0; u < C.length; u += 1) _(C[u]);
			X = !1;
		},
		d(s) {
			(s && (p(r), p(t), p(f), p(y), p($), p(m), p(v), p(ae), p(N), p(ie), p(fe), p(O)),
				M(e, s),
				M(l),
				se(w, s),
				M(i, s),
				M(G),
				D && D.d(),
				M(W, s),
				se(C, s));
		}
	};
}
function st(n) {
	let e, r;
	return (
		(e = new Qe({
			props: {
				color: n[0].color,
				href: `${pe}/projects/${n[0].slug}`,
				$$slots: { default: [ot] },
				$$scope: { ctx: n }
			}
		})),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, [l]) {
				const a = {};
				(l & 1 && (a.color = t[0].color),
					l & 1 && (a.href = `${pe}/projects/${t[0].slug}`),
					l & 4127 && (a.$$scope = { dirty: l, ctx: t }),
					e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function at(n, e, r) {
	let t, l, a, o;
	Ne(n, Ke, (i) => r(4, (o = i)));
	let { project: f } = e;
	return (
		(n.$$set = (i) => {
			'project' in i && r(0, (f = i.project));
		}),
		(n.$$.update = () => {
			(n.$$.dirty & 1 && Oe(f.period.from, f.period.to),
				n.$$.dirty & 1 &&
					r(
						3,
						(t = `${Je(f.period.from, f.period.to ?? new Date(Date.now() + 1e3 * 60 * 60 * 24))}`)
					),
				n.$$.dirty & 1 &&
					r(2, (l = `${we(f.period.from.getMonth())} ${f.period.from.getFullYear()}`)),
				n.$$.dirty & 1 &&
					r(
						1,
						(a = f.period.to ? `${we(f.period.to.getMonth())} ${f.period.to.getFullYear()}` : 'now')
					));
		}),
		[f, a, l, t, o]
	);
}
class it extends de {
	constructor(e) {
		(super(), ve(this, e, at, st, _e, { project: 0 }));
	}
}
const Te = [
		{
			mainCategory: 'web-application',
			subCategories: [
				'js',
				'ts',
				'css',
				'html',
				'sass',
				'reactjs',
				'svelte',
				'vuejs',
				'bootstrap',
				'tailwind',
				'nodejs',
				'expressjs',
				'firebase',
				'mongodb',
				'vite'
			]
		},
		{
			mainCategory: 'mobile-application',
			subCategories: ['swift', 'reactnative', 'flutter', 'dart', 'kotlin', 'java', 'objectivec']
		},
		{
			mainCategory: 'embedded-systems',
			subCategories: ['c', 'cpp', 'python', 'matlab', 'arduino', 'raspberrypi', 'verilog']
		},
		{
			mainCategory: 'ai-ml',
			subCategories: [
				'python',
				'tensorflow',
				'pytorch',
				'scikit-learn',
				'opencv',
				'numpy',
				'pandas'
			]
		}
	],
	ge = (n) => {
		const e = Te.find((r) => r.mainCategory === n);
		return e ? e.subCategories : [];
	},
	Ie = () => Te.map((n) => n.mainCategory);
function Pe(n, e, r) {
	const t = n.slice();
	return ((t[14] = e[r]), t);
}
function Le(n, e, r) {
	const t = n.slice();
	return ((t[17] = e[r]), t);
}
function Me(n, e, r) {
	const t = n.slice();
	return ((t[20] = e[r]), t);
}
function ft(n) {
	var a;
	let e = (((a = me.find(l)) == null ? void 0 : a.name) || n[20]) + '',
		r,
		t;
	function l(...o) {
		return n[8](n[20], ...o);
	}
	return {
		c() {
			((r = re(e)), (t = I()));
		},
		l(o) {
			((r = le(o, e)), (t = S(o)));
		},
		m(o, f) {
			(k(o, r, f), k(o, t, f));
		},
		p(o, f) {
			n = o;
		},
		d(o) {
			o && (p(r), p(t));
		}
	};
}
function Ve(n) {
	let e, r;
	function t() {
		return n[9](n[20]);
	}
	return (
		(e = new he({
			props: {
				active: n[0] === n[20],
				classes: 'text-0.8em',
				$$slots: { default: [ft] },
				$$scope: { ctx: n }
			}
		})),
		e.$on('click', t),
		{
			c() {
				B(e.$$.fragment);
			},
			l(l) {
				q(e.$$.fragment, l);
			},
			m(l, a) {
				(V(e, l, a), (r = !0));
			},
			p(l, a) {
				n = l;
				const o = {};
				(a & 1 && (o.active = n[0] === n[20]),
					a & 8388608 && (o.$$scope = { dirty: a, ctx: n }),
					e.$set(o));
			},
			i(l) {
				r || (h(e.$$.fragment, l), (r = !0));
			},
			o(l) {
				(_(e.$$.fragment, l), (r = !1));
			},
			d(l) {
				M(e, l);
			}
		}
	);
}
function qe(n) {
	let e,
		r,
		t = z(ge(n[0])),
		l = [];
	for (let o = 0; o < t.length; o += 1) l[o] = Be(Le(n, t, o));
	const a = (o) =>
		_(l[o], 1, 1, () => {
			l[o] = null;
		});
	return {
		c() {
			e = L('div');
			for (let o = 0; o < l.length; o += 1) l[o].c();
			this.h();
		},
		l(o) {
			e = P(o, 'DIV', { class: !0 });
			var f = R(e);
			for (let i = 0; i < l.length; i += 1) l[i].l(f);
			(f.forEach(p), this.h());
		},
		h() {
			j(e, 'class', 'sub-categories svelte-325y3m');
		},
		m(o, f) {
			k(o, e, f);
			for (let i = 0; i < l.length; i += 1) l[i] && l[i].m(e, null);
			r = !0;
		},
		p(o, f) {
			if (f & 35) {
				t = z(ge(o[0]));
				let i;
				for (i = 0; i < t.length; i += 1) {
					const y = Le(o, t, i);
					l[i]
						? (l[i].p(y, f), h(l[i], 1))
						: ((l[i] = Be(y)), l[i].c(), h(l[i], 1), l[i].m(e, null));
				}
				for (K(), i = t.length; i < l.length; i += 1) a(i);
				H();
			}
		},
		i(o) {
			if (!r) {
				for (let f = 0; f < t.length; f += 1) h(l[f]);
				r = !0;
			}
		},
		o(o) {
			l = l.filter(Boolean);
			for (let f = 0; f < l.length; f += 1) _(l[f]);
			r = !1;
		},
		d(o) {
			(o && p(e), se(l, o));
		}
	};
}
function ct(n) {
	var a;
	let e = (((a = me.find(l)) == null ? void 0 : a.name) || n[17]) + '',
		r,
		t;
	function l(...o) {
		return n[10](n[17], ...o);
	}
	return {
		c() {
			((r = re(e)), (t = I()));
		},
		l(o) {
			((r = le(o, e)), (t = S(o)));
		},
		m(o, f) {
			(k(o, r, f), k(o, t, f));
		},
		p(o, f) {
			var i;
			((n = o),
				f & 1 &&
					e !== (e = (((i = me.find(l)) == null ? void 0 : i.name) || n[17]) + '') &&
					ne(r, e));
		},
		d(o) {
			o && (p(r), p(t));
		}
	};
}
function Be(n) {
	let e, r;
	function t() {
		return n[11](n[17]);
	}
	return (
		(e = new he({
			props: {
				active: n[1].has(n[17]),
				classes: 'text-0.8em',
				$$slots: { default: [ct] },
				$$scope: { ctx: n }
			}
		})),
		e.$on('click', t),
		{
			c() {
				B(e.$$.fragment);
			},
			l(l) {
				q(e.$$.fragment, l);
			},
			m(l, a) {
				(V(e, l, a), (r = !0));
			},
			p(l, a) {
				n = l;
				const o = {};
				(a & 3 && (o.active = n[1].has(n[17])),
					a & 8388609 && (o.$$scope = { dirty: a, ctx: n }),
					e.$set(o));
			},
			i(l) {
				r || (h(e.$$.fragment, l), (r = !0));
			},
			o(l) {
				(_(e.$$.fragment, l), (r = !1));
			},
			d(l) {
				M(e, l);
			}
		}
	);
}
function ut(n) {
	let e,
		r,
		t = z(n[2]),
		l = [];
	for (let o = 0; o < t.length; o += 1) l[o] = Ae(Pe(n, t, o));
	const a = (o) =>
		_(l[o], 1, 1, () => {
			l[o] = null;
		});
	return {
		c() {
			e = L('div');
			for (let o = 0; o < l.length; o += 1) l[o].c();
			this.h();
		},
		l(o) {
			e = P(o, 'DIV', { class: !0 });
			var f = R(e);
			for (let i = 0; i < l.length; i += 1) l[i].l(f);
			(f.forEach(p), this.h());
		},
		h() {
			j(e, 'class', 'projects-list mt-5 svelte-325y3m');
		},
		m(o, f) {
			k(o, e, f);
			for (let i = 0; i < l.length; i += 1) l[i] && l[i].m(e, null);
			r = !0;
		},
		p(o, f) {
			if (f & 4) {
				t = z(o[2]);
				let i;
				for (i = 0; i < t.length; i += 1) {
					const y = Pe(o, t, i);
					l[i]
						? (l[i].p(y, f), h(l[i], 1))
						: ((l[i] = Ae(y)), l[i].c(), h(l[i], 1), l[i].m(e, null));
				}
				for (K(), i = t.length; i < l.length; i += 1) a(i);
				H();
			}
		},
		i(o) {
			if (!r) {
				for (let f = 0; f < t.length; f += 1) h(l[f]);
				r = !0;
			}
		},
		o(o) {
			l = l.filter(Boolean);
			for (let f = 0; f < l.length; f += 1) _(l[f]);
			r = !1;
		},
		d(o) {
			(o && p(e), se(l, o));
		}
	};
}
function mt(n) {
	let e,
		r,
		t,
		l,
		a = 'Could not find anything...',
		o;
	return (
		(r = new Re({ props: { icon: 'i-carbon-cube', classes: 'text-3.5em' } })),
		{
			c() {
				((e = L('div')), B(r.$$.fragment), (t = I()), (l = L('p')), (l.textContent = a), this.h());
			},
			l(f) {
				e = P(f, 'DIV', { class: !0 });
				var i = R(e);
				(q(r.$$.fragment, i),
					(t = S(i)),
					(l = P(i, 'P', { class: !0, 'data-svelte-h': !0 })),
					Ge(l) !== 'svelte-1jyyf6v' && (l.textContent = a),
					i.forEach(p),
					this.h());
			},
			h() {
				(j(l, 'class', 'font-300'),
					j(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--accent-text)] flex-1'));
			},
			m(f, i) {
				(k(f, e, i), V(r, e, null), T(e, t), T(e, l), (o = !0));
			},
			p: Fe,
			i(f) {
				o || (h(r.$$.fragment, f), (o = !0));
			},
			o(f) {
				(_(r.$$.fragment, f), (o = !1));
			},
			d(f) {
				(f && p(e), M(r));
			}
		}
	);
}
function Ae(n) {
	let e, r;
	return (
		(e = new it({ props: { project: n[14] } })),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, l) {
				const a = {};
				(l & 4 && (a.project = t[14]), e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function pt(n) {
	let e,
		r,
		t,
		l,
		a,
		o,
		f,
		i,
		y = z(Ie()),
		$ = [];
	for (let c = 0; c < y.length; c += 1) $[c] = Ve(Me(n, y, c));
	const U = (c) =>
		_($[c], 1, 1, () => {
			$[c] = null;
		});
	let d = n[0] && qe(n);
	const F = [mt, ut],
		A = [];
	function Y(c, m) {
		return c[2].length === 0 ? 0 : 1;
	}
	return (
		(a = Y(n)),
		(o = A[a] = F[a](n)),
		{
			c() {
				((e = L('div')), (r = L('div')));
				for (let c = 0; c < $.length; c += 1) $[c].c();
				((t = I()), d && d.c(), (l = I()), o.c(), (f = ke()), this.h());
			},
			l(c) {
				e = P(c, 'DIV', { class: !0 });
				var m = R(e);
				r = P(m, 'DIV', { class: !0 });
				var v = R(r);
				for (let b = 0; b < $.length; b += 1) $[b].l(v);
				(v.forEach(p),
					(t = S(m)),
					d && d.l(m),
					m.forEach(p),
					(l = S(c)),
					o.l(c),
					(f = ke()),
					this.h());
			},
			h() {
				(j(r, 'class', 'main-categories svelte-325y3m'), j(e, 'class', 'projects-filters'));
			},
			m(c, m) {
				(k(c, e, m), T(e, r));
				for (let v = 0; v < $.length; v += 1) $[v] && $[v].m(r, null);
				(T(e, t), d && d.m(e, null), k(c, l, m), A[a].m(c, m), k(c, f, m), (i = !0));
			},
			p(c, m) {
				if (m & 65) {
					y = z(Ie());
					let b;
					for (b = 0; b < y.length; b += 1) {
						const Q = Me(c, y, b);
						$[b]
							? ($[b].p(Q, m), h($[b], 1))
							: (($[b] = Ve(Q)), $[b].c(), h($[b], 1), $[b].m(r, null));
					}
					for (K(), b = y.length; b < $.length; b += 1) U(b);
					H();
				}
				c[0]
					? d
						? (d.p(c, m), m & 1 && h(d, 1))
						: ((d = qe(c)), d.c(), h(d, 1), d.m(e, null))
					: d &&
						(K(),
						_(d, 1, 1, () => {
							d = null;
						}),
						H());
				let v = a;
				((a = Y(c)),
					a === v
						? A[a].p(c, m)
						: (K(),
							_(A[v], 1, 1, () => {
								A[v] = null;
							}),
							H(),
							(o = A[a]),
							o ? o.p(c, m) : ((o = A[a] = F[a](c)), o.c()),
							h(o, 1),
							o.m(f.parentNode, f)));
			},
			i(c) {
				if (!i) {
					for (let m = 0; m < y.length; m += 1) h($[m]);
					(h(d), h(o), (i = !0));
				}
			},
			o(c) {
				$ = $.filter(Boolean);
				for (let m = 0; m < $.length; m += 1) _($[m]);
				(_(d), _(o), (i = !1));
			},
			d(c) {
				(c && (p(e), p(l), p(f)), se($, c), d && d.d(), A[a].d(c));
			}
		}
	);
}
function ht(n) {
	let e, r;
	return (
		(e = new xe({ props: { title: n[3], $$slots: { default: [pt] }, $$scope: { ctx: n } } })),
		e.$on('search', n[4]),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				q(e.$$.fragment, t);
			},
			m(t, l) {
				(V(e, t, l), (r = !0));
			},
			p(t, [l]) {
				const a = {};
				(l & 8388615 && (a.$$scope = { dirty: l, ctx: t }), e.$set(a));
			},
			i(t) {
				r || (h(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(_(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				M(e, t);
			}
		}
	);
}
function $t(n, e, r) {
	const { items: t, title: l } = He;
	me.filter((c) => t.some((m) => m.skills.some((v) => v.slug === c.slug)));
	let a = '',
		o = [],
		f = null,
		i = new Set();
	const y = (c) => {
		r(7, (a = c.detail.search));
	};
	ze(() => {
		if (location.search) {
			const v = new URLSearchParams(location.search).get('item');
			v && r(7, (a = v));
		}
	});
	function $(c) {
		(i.has(c) ? i.delete(c) : f ? r(1, (i = new Set([c]))) : i.add(c), r(1, i));
	}
	function U(c) {
		f === c ? (r(0, (f = null)), i.clear()) : (r(0, (f = c)), i.clear());
	}
	const d = (c, m) => m.slug === c,
		F = (c) => U(c),
		A = (c, m) => m.slug === c,
		Y = (c) => $(c);
	return (
		(n.$$.update = () => {
			n.$$.dirty & 131 &&
				r(
					2,
					(o = t.filter((c) => {
						const m = a
							? c.name.toLowerCase().includes(a.toLowerCase()) ||
								c.description.toLowerCase().includes(a.toLowerCase())
							: !0;
						if (!f && i.size === 0) return m;
						if (f) {
							const v = ge(f);
							return m && c.skills.some((b) => v.includes(b.slug));
						}
						return m && c.skills.some((v) => i.has(v.slug));
					}))
				);
		}),
		[f, i, o, l, y, $, U, a, d, F, A, Y]
	);
}
class Et extends de {
	constructor(e) {
		(super(), ve(this, e, $t, ht, _e, {}));
	}
}
export { Et as component };

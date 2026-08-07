import { M as ue, P as pe, d as Y, t as _e } from '../chunks/B4Ac0M6w.js';
import {
	s as me,
	d as m,
	i as y,
	l as b,
	g as I,
	c as w,
	e as C,
	j as D,
	h as j,
	k as de,
	n as J,
	b as d,
	p as Z,
	q as X,
	a as K,
	f as L,
	t as G,
	z as he
} from '../chunks/Bit1RA6o.js';
import {
	S as $e,
	i as ge,
	d as S,
	t as x,
	a as k,
	e as F,
	m as T,
	c as z,
	b as B,
	g as H
} from '../chunks/C5IiiZmU.js';
import { e as U } from '../chunks/D6uY3Cwt.js';
import { C as ve } from '../chunks/DhhK2uIV.js';
import { M as be } from '../chunks/DY8D3DT7.js';
import { b as le } from '../chunks/6NMT5Jx8.js';
import { B as ke, M as we } from '../chunks/iYeKhW1B.js';
import { T as je } from '../chunks/D5SUNNdm.js';
import { C as ie } from '../chunks/DMVypNoV.js';
import { U as Q } from '../chunks/Bn7WCPkH.js';
import { C as fe } from '../chunks/EoRxU2mJ.js';
function Ee({ params: c }) {
	if (c.slug) return { project: ue.find((r) => r.slug === c.slug) };
}
const Ke = Object.freeze(
	Object.defineProperty({ __proto__: null, load: Ee }, Symbol.toStringTag, { value: 'Module' })
);
function re(c, e, r) {
	const t = c.slice();
	return ((t[5] = e[r]), t);
}
function ne(c, e, r) {
	const t = c.slice();
	return ((t[5] = e[r]), t);
}
function se(c, e, r) {
	const t = c.slice();
	return ((t[5] = e[r]), t);
}
function xe(c) {
	let e, r, t, l, n, s, a, o, u, i, v, V, M, N;
	r = new ke({
		props: { img: Y(c[0].project.logo, c[2]), $$slots: { default: [Pe] }, $$scope: { ctx: c } }
	});
	const q = [Me, ye],
		P = [];
	function h(g, f) {
		return g[0].project.description ? 0 : 1;
	}
	((s = h(c)), (a = P[s] = q[s](c)), (i = new fe({})));
	const W = [Te, Se],
		O = [];
	function $(g, f) {
		return g[3].length > 0 ? 0 : 1;
	}
	return (
		(V = $(c)),
		(M = O[V] = W[V](c)),
		{
			c() {
				((e = j('div')),
					B(r.$$.fragment),
					(t = D()),
					(l = j('div')),
					(n = j('div')),
					a.c(),
					(o = D()),
					(u = j('div')),
					B(i.$$.fragment),
					(v = D()),
					M.c(),
					this.h());
			},
			l(g) {
				e = w(g, 'DIV', { class: !0 });
				var f = C(e);
				(z(r.$$.fragment, f), (t = I(f)), (l = w(f, 'DIV', { class: !0 })));
				var p = C(l);
				n = w(p, 'DIV', { class: !0 });
				var E = C(n);
				(a.l(E), E.forEach(m), (o = I(p)), (u = w(p, 'DIV', { class: !0 })));
				var _ = C(u);
				(z(i.$$.fragment, _),
					_.forEach(m),
					(v = I(p)),
					M.l(p),
					p.forEach(m),
					f.forEach(m),
					this.h());
			},
			h() {
				(b(n, 'class', 'px-10px m-y-5'),
					b(u, 'class', 'w-100% m-t-8'),
					b(l, 'class', 'pt-3 pb-1 overflow-x-hidden w-full'),
					b(e, 'class', 'flex flex-col items-center overflow-x-hidden'));
			},
			m(g, f) {
				(y(g, e, f),
					T(r, e, null),
					d(e, t),
					d(e, l),
					d(l, n),
					P[s].m(n, null),
					d(l, o),
					d(l, u),
					T(i, u, null),
					d(l, v),
					O[V].m(l, null),
					(N = !0));
			},
			p(g, f) {
				const p = {};
				(f & 5 && (p.img = Y(g[0].project.logo, g[2])),
					f & 4101 && (p.$$scope = { dirty: f, ctx: g }),
					r.$set(p));
				let E = s;
				((s = h(g)),
					s === E
						? P[s].p(g, f)
						: (H(),
							x(P[E], 1, 1, () => {
								P[E] = null;
							}),
							F(),
							(a = P[s]),
							a ? a.p(g, f) : ((a = P[s] = q[s](g)), a.c()),
							k(a, 1),
							a.m(n, null)),
					M.p(g, f));
			},
			i(g) {
				N || (k(r.$$.fragment, g), k(a), k(i.$$.fragment, g), k(M), (N = !0));
			},
			o(g) {
				(x(r.$$.fragment, g), x(a), x(i.$$.fragment, g), x(M), (N = !1));
			},
			d(g) {
				(g && m(e), S(r), P[s].d(), S(i), O[V].d());
			}
		}
	);
}
function Ce(c) {
	let e,
		r,
		t,
		l,
		n = 'Could not load project data...',
		s;
	return (
		(r = new Q({ props: { icon: 'i-carbon-cube', classes: 'text-3.5em' } })),
		{
			c() {
				((e = j('div')), B(r.$$.fragment), (t = D()), (l = j('p')), (l.textContent = n), this.h());
			},
			l(a) {
				e = w(a, 'DIV', { class: !0 });
				var o = C(e);
				(z(r.$$.fragment, o),
					(t = I(o)),
					(l = w(o, 'P', { class: !0, 'data-svelte-h': !0 })),
					Z(l) !== 'svelte-18mwztv' && (l.textContent = n),
					o.forEach(m),
					this.h());
			},
			h() {
				(b(l, 'class', 'font-300'),
					b(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--accent-text)]'));
			},
			m(a, o) {
				(y(a, e, o), T(r, e, null), d(e, t), d(e, l), (s = !0));
			},
			p: J,
			i(a) {
				s || (k(r.$$.fragment, a), (s = !0));
			},
			o(a) {
				(x(r.$$.fragment, a), (s = !1));
			},
			d(a) {
				(a && m(e), S(r));
			}
		}
	);
}
function Ie(c) {
	let e = c[0].project.name + '',
		r;
	return {
		c() {
			r = G(e);
		},
		l(t) {
			r = L(t, e);
		},
		m(t, l) {
			y(t, r, l);
		},
		p(t, l) {
			l & 1 && e !== (e = t[0].project.name + '') && K(r, e);
		},
		d(t) {
			t && m(r);
		}
	};
}
function De(c) {
	let e,
		r,
		t,
		l,
		n = c[5].label + '',
		s,
		a,
		o;
	return (
		(r = new Q({ props: { icon: 'i-carbon-link' } })),
		{
			c() {
				((e = j('div')),
					B(r.$$.fragment),
					(t = D()),
					(l = j('span')),
					(s = G(n)),
					(a = D()),
					this.h());
			},
			l(u) {
				e = w(u, 'DIV', { class: !0 });
				var i = C(e);
				(z(r.$$.fragment, i), (t = I(i)), (l = w(i, 'SPAN', {})));
				var v = C(l);
				((s = L(v, n)), v.forEach(m), i.forEach(m), (a = I(u)), this.h());
			},
			h() {
				b(e, 'class', 'row-center gap-2');
			},
			m(u, i) {
				(y(u, e, i), T(r, e, null), d(e, t), d(e, l), d(l, s), y(u, a, i), (o = !0));
			},
			p(u, i) {
				(!o || i & 1) && n !== (n = u[5].label + '') && K(s, n);
			},
			i(u) {
				o || (k(r.$$.fragment, u), (o = !0));
			},
			o(u) {
				(x(r.$$.fragment, u), (o = !1));
			},
			d(u) {
				(u && (m(e), m(a)), S(r));
			}
		}
	);
}
function oe(c) {
	let e, r;
	return (
		(e = new ie({ props: { href: c[5].to, $$slots: { default: [De] }, $$scope: { ctx: c } } })),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				z(e.$$.fragment, t);
			},
			m(t, l) {
				(T(e, t, l), (r = !0));
			},
			p(t, l) {
				const n = {};
				(l & 1 && (n.href = t[5].to), l & 4097 && (n.$$scope = { dirty: l, ctx: t }), e.$set(n));
			},
			i(t) {
				r || (k(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(x(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Ve(c) {
	let e,
		r,
		t,
		l = c[5].name + '',
		n,
		s,
		a;
	return (
		(e = new ve({
			props: { src: Y(c[5].logo, c[2]), alt: c[5].name, radius: '0px', size: 15, classes: 'mr-2' }
		})),
		{
			c() {
				(B(e.$$.fragment), (r = D()), (t = j('span')), (n = G(l)), (s = D()), this.h());
			},
			l(o) {
				(z(e.$$.fragment, o), (r = I(o)), (t = w(o, 'SPAN', { class: !0 })));
				var u = C(t);
				((n = L(u, l)), u.forEach(m), (s = I(o)), this.h());
			},
			h() {
				b(t, 'class', 'text-[0.9em]');
			},
			m(o, u) {
				(T(e, o, u), y(o, r, u), y(o, t, u), d(t, n), y(o, s, u), (a = !0));
			},
			p(o, u) {
				const i = {};
				(u & 5 && (i.src = Y(o[5].logo, o[2])),
					u & 1 && (i.alt = o[5].name),
					e.$set(i),
					(!a || u & 1) && l !== (l = o[5].name + '') && K(n, l));
			},
			i(o) {
				a || (k(e.$$.fragment, o), (a = !0));
			},
			o(o) {
				(x(e.$$.fragment, o), (a = !1));
			},
			d(o) {
				(o && (m(r), m(t), m(s)), S(e, o));
			}
		}
	);
}
function ae(c) {
	let e, r;
	return (
		(e = new ie({
			props: {
				classes: 'inline-flex flex-row items-center justify-center',
				href: `${le}/skills/${c[5].slug}`,
				$$slots: { default: [Ve] },
				$$scope: { ctx: c }
			}
		})),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				z(e.$$.fragment, t);
			},
			m(t, l) {
				(T(e, t, l), (r = !0));
			},
			p(t, l) {
				const n = {};
				(l & 1 && (n.href = `${le}/skills/${t[5].slug}`),
					l & 4101 && (n.$$scope = { dirty: l, ctx: t }),
					e.$set(n));
			},
			i(t) {
				r || (k(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(x(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Pe(c) {
	let e,
		r,
		t,
		l,
		n,
		s = c[0].project.type + '',
		a,
		o,
		u,
		i,
		v,
		V,
		M,
		N,
		q;
	((t = new be({ props: { $$slots: { default: [Ie] }, $$scope: { ctx: c } } })), (i = new fe({})));
	let P = U(c[0].project.links),
		h = [];
	for (let f = 0; f < P.length; f += 1) h[f] = oe(se(c, P, f));
	const W = (f) =>
		x(h[f], 1, 1, () => {
			h[f] = null;
		});
	let O = U(c[0].project.skills),
		$ = [];
	for (let f = 0; f < O.length; f += 1) $[f] = ae(ne(c, O, f));
	const g = (f) =>
		x($[f], 1, 1, () => {
			$[f] = null;
		});
	return {
		c() {
			((e = j('div')),
				(r = j('div')),
				B(t.$$.fragment),
				(l = D()),
				(n = j('p')),
				(a = G(s)),
				(o = D()),
				(u = j('div')),
				B(i.$$.fragment),
				(v = D()),
				(V = j('div')));
			for (let f = 0; f < h.length; f += 1) h[f].c();
			((M = D()), (N = j('div')));
			for (let f = 0; f < $.length; f += 1) $[f].c();
			this.h();
		},
		l(f) {
			e = w(f, 'DIV', { class: !0 });
			var p = C(e);
			r = w(p, 'DIV', { class: !0 });
			var E = C(r);
			(z(t.$$.fragment, E), E.forEach(m), (l = I(p)), (n = w(p, 'P', { class: !0 })));
			var _ = C(n);
			((a = L(_, s)), _.forEach(m), (o = I(p)), (u = w(p, 'DIV', { class: !0 })));
			var A = C(u);
			(z(i.$$.fragment, A), A.forEach(m), (v = I(p)), (V = w(p, 'DIV', { class: !0 })));
			var ee = C(V);
			for (let R = 0; R < h.length; R += 1) h[R].l(ee);
			(ee.forEach(m), (M = I(p)), (N = w(p, 'DIV', { class: !0 })));
			var te = C(N);
			for (let R = 0; R < $.length; R += 1) $[R].l(te);
			(te.forEach(m), p.forEach(m), this.h());
		},
		h() {
			(b(r, 'class', 'text-0.9em'),
				b(n, 'class', 'font-300 text-center text-[var(--tertiary-text)] m-y-2'),
				b(u, 'class', 'w-75%'),
				b(V, 'class', 'row-center flex-wrap text-[0.9em] text-[var(--tertiary-text)] m-b-2'),
				b(N, 'class', 'row-center flex-wrap m-b-2'),
				b(e, 'class', 'col-center p-y-20'));
		},
		m(f, p) {
			(y(f, e, p),
				d(e, r),
				T(t, r, null),
				d(e, l),
				d(e, n),
				d(n, a),
				d(e, o),
				d(e, u),
				T(i, u, null),
				d(e, v),
				d(e, V));
			for (let E = 0; E < h.length; E += 1) h[E] && h[E].m(V, null);
			(d(e, M), d(e, N));
			for (let E = 0; E < $.length; E += 1) $[E] && $[E].m(N, null);
			q = !0;
		},
		p(f, p) {
			const E = {};
			if (
				(p & 4097 && (E.$$scope = { dirty: p, ctx: f }),
				t.$set(E),
				(!q || p & 1) && s !== (s = f[0].project.type + '') && K(a, s),
				p & 1)
			) {
				P = U(f[0].project.links);
				let _;
				for (_ = 0; _ < P.length; _ += 1) {
					const A = se(f, P, _);
					h[_]
						? (h[_].p(A, p), k(h[_], 1))
						: ((h[_] = oe(A)), h[_].c(), k(h[_], 1), h[_].m(V, null));
				}
				for (H(), _ = P.length; _ < h.length; _ += 1) W(_);
				F();
			}
			if (p & 5) {
				O = U(f[0].project.skills);
				let _;
				for (_ = 0; _ < O.length; _ += 1) {
					const A = ne(f, O, _);
					$[_]
						? ($[_].p(A, p), k($[_], 1))
						: (($[_] = ae(A)), $[_].c(), k($[_], 1), $[_].m(N, null));
				}
				for (H(), _ = O.length; _ < $.length; _ += 1) g(_);
				F();
			}
		},
		i(f) {
			if (!q) {
				(k(t.$$.fragment, f), k(i.$$.fragment, f));
				for (let p = 0; p < P.length; p += 1) k(h[p]);
				for (let p = 0; p < O.length; p += 1) k($[p]);
				q = !0;
			}
		},
		o(f) {
			(x(t.$$.fragment, f), x(i.$$.fragment, f), (h = h.filter(Boolean)));
			for (let p = 0; p < h.length; p += 1) x(h[p]);
			$ = $.filter(Boolean);
			for (let p = 0; p < $.length; p += 1) x($[p]);
			q = !1;
		},
		d(f) {
			(f && m(e), S(t), S(i), X(h, f), X($, f));
		}
	};
}
function ye(c) {
	let e,
		r,
		t,
		l,
		n = 'No description',
		s;
	return (
		(r = new Q({ props: { icon: 'i-carbon-text-font', classes: 'text-3.5em' } })),
		{
			c() {
				((e = j('div')), B(r.$$.fragment), (t = D()), (l = j('p')), (l.textContent = n), this.h());
			},
			l(a) {
				e = w(a, 'DIV', { class: !0 });
				var o = C(e);
				(z(r.$$.fragment, o),
					(t = I(o)),
					(l = w(o, 'P', { class: !0, 'data-svelte-h': !0 })),
					Z(l) !== 'svelte-1ugej71' && (l.textContent = n),
					o.forEach(m),
					this.h());
			},
			h() {
				(b(l, 'class', 'font-300'),
					b(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--border)]'));
			},
			m(a, o) {
				(y(a, e, o), T(r, e, null), d(e, t), d(e, l), (s = !0));
			},
			p: J,
			i(a) {
				s || (k(r.$$.fragment, a), (s = !0));
			},
			o(a) {
				(x(r.$$.fragment, a), (s = !1));
			},
			d(a) {
				(a && m(e), S(r));
			}
		}
	);
}
function Me(c) {
	let e, r;
	return (
		(e = new we({ props: { content: c[0].project.description } })),
		{
			c() {
				B(e.$$.fragment);
			},
			l(t) {
				z(e.$$.fragment, t);
			},
			m(t, l) {
				(T(e, t, l), (r = !0));
			},
			p(t, l) {
				const n = {};
				(l & 1 && (n.content = t[0].project.description), e.$set(n));
			},
			i(t) {
				r || (k(e.$$.fragment, t), (r = !0));
			},
			o(t) {
				(x(e.$$.fragment, t), (r = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Se(c) {
	let e,
		r,
		t,
		l,
		n = 'No screenshots',
		s;
	return (
		(r = new Q({ props: { icon: 'i-carbon-image', classes: 'text-3.5em' } })),
		{
			c() {
				((e = j('div')), B(r.$$.fragment), (t = D()), (l = j('p')), (l.textContent = n), this.h());
			},
			l(a) {
				e = w(a, 'DIV', { class: !0 });
				var o = C(e);
				(z(r.$$.fragment, o),
					(t = I(o)),
					(l = w(o, 'P', { class: !0, 'data-svelte-h': !0 })),
					Z(l) !== 'svelte-s36p3y' && (l.textContent = n),
					o.forEach(m),
					this.h());
			},
			h() {
				(b(l, 'class', 'font-300'),
					b(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--border)]'));
			},
			m(a, o) {
				(y(a, e, o), T(r, e, null), d(e, t), d(e, l), (s = !0));
			},
			p: J,
			i(a) {
				s || (k(r.$$.fragment, a), (s = !0));
			},
			o(a) {
				(x(r.$$.fragment, a), (s = !1));
			},
			d(a) {
				(a && m(e), S(r));
			}
		}
	);
}
function Te(c) {
	let e,
		r = U(c[3]),
		t = [];
	for (let l = 0; l < r.length; l += 1) t[l] = ce(re(c, r, l));
	return {
		c() {
			e = j('div');
			for (let l = 0; l < t.length; l += 1) t[l].c();
			this.h();
		},
		l(l) {
			e = w(l, 'DIV', { class: !0 });
			var n = C(e);
			for (let s = 0; s < t.length; s += 1) t[s].l(n);
			(n.forEach(m), this.h());
		},
		h() {
			b(
				e,
				'class',
				'px-10px grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 m-t-10'
			);
		},
		m(l, n) {
			y(l, e, n);
			for (let s = 0; s < t.length; s += 1) t[s] && t[s].m(e, null);
		},
		p(l, n) {
			if (n & 8) {
				r = U(l[3]);
				let s;
				for (s = 0; s < r.length; s += 1) {
					const a = re(l, r, s);
					t[s] ? t[s].p(a, n) : ((t[s] = ce(a)), t[s].c(), t[s].m(e, null));
				}
				for (; s < t.length; s += 1) t[s].d(1);
				t.length = r.length;
			}
		},
		i: J,
		o: J,
		d(l) {
			(l && m(e), X(t, l));
		}
	};
}
function ce(c) {
	let e,
		r,
		t,
		l,
		n,
		s = c[5].label + '',
		a,
		o;
	return {
		c() {
			((e = j('div')), (r = j('img')), (l = D()), (n = j('p')), (a = G(s)), (o = D()), this.h());
		},
		l(u) {
			e = w(u, 'DIV', { class: !0 });
			var i = C(e);
			((r = w(i, 'IMG', { class: !0, src: !0, alt: !0 })),
				(l = I(i)),
				(n = w(i, 'P', { class: !0 })));
			var v = C(n);
			((a = L(v, s)), v.forEach(m), (o = I(i)), i.forEach(m), this.h());
		},
		h() {
			(b(r, 'class', 'aspect-video w-100%'),
				he(r.src, (t = c[5].src)) || b(r, 'src', t),
				b(r, 'alt', c[5].label),
				b(n, 'class', 'text-[var(--tertiary-text)] font-300'),
				b(e, 'class', 'col-center gap-3 overflow-hidden w-100% h-100% rounded-10px'));
		},
		m(u, i) {
			(y(u, e, i), d(e, r), d(e, l), d(e, n), d(n, a), d(e, o));
		},
		p: J,
		d(u) {
			u && m(e);
		}
	};
}
function ze(c) {
	let e, r, t, l, n, s;
	e = new je({ props: { title: c[1] } });
	const a = [Ce, xe],
		o = [];
	function u(i, v) {
		return i[0].project === void 0 ? 0 : 1;
	}
	return (
		(l = u(c)),
		(n = o[l] = a[l](c)),
		{
			c() {
				(B(e.$$.fragment), (r = D()), (t = j('div')), n.c(), this.h());
			},
			l(i) {
				(z(e.$$.fragment, i), (r = I(i)), (t = w(i, 'DIV', { class: !0 })));
				var v = C(t);
				(n.l(v), v.forEach(m), this.h());
			},
			h() {
				b(t, 'class', 'pb-10 overflow-x-hidden col flex-1');
			},
			m(i, v) {
				(T(e, i, v), y(i, r, v), y(i, t, v), o[l].m(t, null), (s = !0));
			},
			p(i, [v]) {
				const V = {};
				(v & 2 && (V.title = i[1]), e.$set(V));
				let M = l;
				((l = u(i)),
					l === M
						? o[l].p(i, v)
						: (H(),
							x(o[M], 1, 1, () => {
								o[M] = null;
							}),
							F(),
							(n = o[l]),
							n ? n.p(i, v) : ((n = o[l] = a[l](i)), n.c()),
							k(n, 1),
							n.m(t, null)));
			},
			i(i) {
				s || (k(e.$$.fragment, i), k(n), (s = !0));
			},
			o(i) {
				(x(e.$$.fragment, i), x(n), (s = !1));
			},
			d(i) {
				(i && (m(r), m(t)), S(e, i), o[l].d());
			}
		}
	);
}
function Be(c, e, r) {
	var o;
	let t, l;
	de(c, _e, (u) => r(2, (l = u)));
	let { data: n } = e;
	const { title: s } = pe,
		a = ((o = n.project) == null ? void 0 : o.screenshots) ?? [];
	return (
		(c.$$set = (u) => {
			'data' in u && r(0, (n = u.data));
		}),
		(c.$$.update = () => {
			c.$$.dirty & 1 && r(1, (t = n.project ? `${n.project.name} - ${s}` : s));
		}),
		[n, t, l, a]
	);
}
class Qe extends $e {
	constructor(e) {
		(super(), ge(this, e, Be, ze, me, { data: 0 }));
	}
}
export { Qe as component, Ke as universal };

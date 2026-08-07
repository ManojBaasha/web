import { a as se, e as re, d as O, M as ne, b as ae, t as oe } from '../chunks/B4Ac0M6w.js';
import {
	s as ie,
	d as _,
	i as I,
	l as w,
	g as j,
	c as x,
	e as C,
	j as P,
	h as E,
	k as ce,
	n as H,
	b as k,
	p as Q,
	q as fe,
	a as W,
	f as Z,
	t as ee
} from '../chunks/Bit1RA6o.js';
import {
	S as ue,
	i as me,
	d as S,
	t as b,
	a as h,
	e as Y,
	m as D,
	c as M,
	b as T,
	g as q
} from '../chunks/C5IiiZmU.js';
import { e as J } from '../chunks/D6uY3Cwt.js';
import { C as pe } from '../chunks/EoRxU2mJ.js';
import { C as de } from '../chunks/DhhK2uIV.js';
import { M as $e } from '../chunks/DY8D3DT7.js';
import { b as X } from '../chunks/6NMT5Jx8.js';
import { B as _e, M as ge } from '../chunks/iYeKhW1B.js';
import { T as he } from '../chunks/D5SUNNdm.js';
import { C as ve } from '../chunks/DMVypNoV.js';
import { U as te } from '../chunks/Bn7WCPkH.js';
function be({ params: i }) {
	if (i.slug) return { skill: se.find((l) => l.slug === i.slug) };
}
const qe = Object.freeze(
	Object.defineProperty({ __proto__: null, load: be }, Symbol.toStringTag, { value: 'Module' })
);
function F(i, e, l) {
	const t = i.slice();
	return ((t[6] = e[l]), t);
}
function ke(i) {
	let e, l, t, s, n, o, a, r, u, c, $, d, v, N;
	l = new _e({
		props: { img: O(i[0].skill.logo, i[1]), $$slots: { default: [Ee] }, $$scope: { ctx: i } }
	});
	const z = [Ce, ye],
		V = [];
	function A(f, m) {
		return f[0].skill.description ? 0 : 1;
	}
	((o = A(i)), (a = V[o] = z[o](i)), (c = new pe({})));
	let L = J(i[2]),
		p = [];
	for (let f = 0; f < L.length; f += 1) p[f] = G(F(i, L, f));
	const le = (f) =>
		b(p[f], 1, 1, () => {
			p[f] = null;
		});
	return {
		c() {
			((e = E('div')),
				T(l.$$.fragment),
				(t = P()),
				(s = E('div')),
				(n = E('div')),
				a.c(),
				(r = P()),
				(u = E('div')),
				T(c.$$.fragment),
				($ = P()),
				(d = E('div')),
				(v = E('div')));
			for (let f = 0; f < p.length; f += 1) p[f].c();
			this.h();
		},
		l(f) {
			e = x(f, 'DIV', { class: !0 });
			var m = C(e);
			(M(l.$$.fragment, m), (t = j(m)), (s = x(m, 'DIV', { class: !0 })));
			var y = C(s);
			n = x(y, 'DIV', { class: !0 });
			var R = C(n);
			(a.l(R), R.forEach(_), y.forEach(_), (r = j(m)), (u = x(m, 'DIV', { class: !0 })));
			var g = C(u);
			(M(c.$$.fragment, g), g.forEach(_), ($ = j(m)), (d = x(m, 'DIV', { class: !0 })));
			var B = C(d);
			v = x(B, 'DIV', { class: !0 });
			var K = C(v);
			for (let U = 0; U < p.length; U += 1) p[U].l(K);
			(K.forEach(_), B.forEach(_), m.forEach(_), this.h());
		},
		h() {
			(w(n, 'class', 'px-10px m-y-5'),
				w(s, 'class', 'pt-3 pb-1 overflow-x-hidden w-full'),
				w(u, 'class', 'self-stretch mb-2'),
				w(v, 'class', 'px-10px'),
				w(d, 'class', 'flex flex-row gap-1 self-stretch flex-wrap'),
				w(e, 'class', 'flex flex-col items-center overflow-x-hidden'));
		},
		m(f, m) {
			(I(f, e, m),
				D(l, e, null),
				k(e, t),
				k(e, s),
				k(s, n),
				V[o].m(n, null),
				k(e, r),
				k(e, u),
				D(c, u, null),
				k(e, $),
				k(e, d),
				k(d, v));
			for (let y = 0; y < p.length; y += 1) p[y] && p[y].m(v, null);
			N = !0;
		},
		p(f, m) {
			const y = {};
			(m & 3 && (y.img = O(f[0].skill.logo, f[1])),
				m & 513 && (y.$$scope = { dirty: m, ctx: f }),
				l.$set(y));
			let R = o;
			if (
				((o = A(f)),
				o === R
					? V[o].p(f, m)
					: (q(),
						b(V[R], 1, 1, () => {
							V[R] = null;
						}),
						Y(),
						(a = V[o]),
						a ? a.p(f, m) : ((a = V[o] = z[o](f)), a.c()),
						h(a, 1),
						a.m(n, null)),
				m & 4)
			) {
				L = J(f[2]);
				let g;
				for (g = 0; g < L.length; g += 1) {
					const B = F(f, L, g);
					p[g]
						? (p[g].p(B, m), h(p[g], 1))
						: ((p[g] = G(B)), p[g].c(), h(p[g], 1), p[g].m(v, null));
				}
				for (q(), g = L.length; g < p.length; g += 1) le(g);
				Y();
			}
		},
		i(f) {
			if (!N) {
				(h(l.$$.fragment, f), h(a), h(c.$$.fragment, f));
				for (let m = 0; m < L.length; m += 1) h(p[m]);
				N = !0;
			}
		},
		o(f) {
			(b(l.$$.fragment, f), b(a), b(c.$$.fragment, f), (p = p.filter(Boolean)));
			for (let m = 0; m < p.length; m += 1) b(p[m]);
			N = !1;
		},
		d(f) {
			(f && _(e), S(l), V[o].d(), S(c), fe(p, f));
		}
	};
}
function we(i) {
	let e,
		l,
		t,
		s,
		n = 'Could not load skill data.',
		o;
	return (
		(l = new te({ props: { icon: 'i-carbon-software-resource-cluster', classes: 'text-3.5em' } })),
		{
			c() {
				((e = E('div')), T(l.$$.fragment), (t = P()), (s = E('p')), (s.textContent = n), this.h());
			},
			l(a) {
				e = x(a, 'DIV', { class: !0 });
				var r = C(e);
				(M(l.$$.fragment, r),
					(t = j(r)),
					(s = x(r, 'P', { class: !0, 'data-svelte-h': !0 })),
					Q(s) !== 'svelte-o70gx3' && (s.textContent = n),
					r.forEach(_),
					this.h());
			},
			h() {
				(w(s, 'class', 'font-300'),
					w(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--accent-text)]'));
			},
			m(a, r) {
				(I(a, e, r), D(l, e, null), k(e, t), k(e, s), (o = !0));
			},
			p: H,
			i(a) {
				o || (h(l.$$.fragment, a), (o = !0));
			},
			o(a) {
				(b(l.$$.fragment, a), (o = !1));
			},
			d(a) {
				(a && _(e), S(l));
			}
		}
	);
}
function xe(i) {
	let e = i[0].skill.name + '',
		l;
	return {
		c() {
			l = ee(e);
		},
		l(t) {
			l = Z(t, e);
		},
		m(t, s) {
			I(t, l, s);
		},
		p(t, s) {
			s & 1 && e !== (e = t[0].skill.name + '') && W(l, e);
		},
		d(t) {
			t && _(l);
		}
	};
}
function Ee(i) {
	let e, l;
	return (
		(e = new $e({ props: { $$slots: { default: [xe] }, $$scope: { ctx: i } } })),
		{
			c() {
				T(e.$$.fragment);
			},
			l(t) {
				M(e.$$.fragment, t);
			},
			m(t, s) {
				(D(e, t, s), (l = !0));
			},
			p(t, s) {
				const n = {};
				(s & 513 && (n.$$scope = { dirty: s, ctx: t }), e.$set(n));
			},
			i(t) {
				l || (h(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(b(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function ye(i) {
	let e,
		l,
		t,
		s,
		n = 'No description',
		o;
	return (
		(l = new te({ props: { icon: 'i-carbon-text-font', classes: 'text-3.5em' } })),
		{
			c() {
				((e = E('div')), T(l.$$.fragment), (t = P()), (s = E('p')), (s.textContent = n), this.h());
			},
			l(a) {
				e = x(a, 'DIV', { class: !0 });
				var r = C(e);
				(M(l.$$.fragment, r),
					(t = j(r)),
					(s = x(r, 'P', { class: !0, 'data-svelte-h': !0 })),
					Q(s) !== 'svelte-1ugej71' && (s.textContent = n),
					r.forEach(_),
					this.h());
			},
			h() {
				(w(s, 'class', 'font-300'),
					w(e, 'class', 'p-5 col-center gap-3 m-y-auto text-[var(--border)]'));
			},
			m(a, r) {
				(I(a, e, r), D(l, e, null), k(e, t), k(e, s), (o = !0));
			},
			p: H,
			i(a) {
				o || (h(l.$$.fragment, a), (o = !0));
			},
			o(a) {
				(b(l.$$.fragment, a), (o = !1));
			},
			d(a) {
				(a && _(e), S(l));
			}
		}
	);
}
function Ce(i) {
	let e, l;
	return (
		(e = new ge({
			props: { content: i[0].skill.description ?? 'This place is yet to be filled...' }
		})),
		{
			c() {
				T(e.$$.fragment);
			},
			l(t) {
				M(e.$$.fragment, t);
			},
			m(t, s) {
				(D(e, t, s), (l = !0));
			},
			p(t, s) {
				const n = {};
				(s & 1 && (n.content = t[0].skill.description ?? 'This place is yet to be filled...'),
					e.$set(n));
			},
			i(t) {
				l || (h(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(b(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Ie(i) {
	let e,
		l,
		t,
		s = i[6].display + '',
		n,
		o,
		a;
	return (
		(e = new de({
			props: { src: i[6].img, alt: i[6].name, radius: '0px', size: 15, classes: 'mr-2' }
		})),
		{
			c() {
				(T(e.$$.fragment), (l = P()), (t = E('span')), (n = ee(s)), (o = P()), this.h());
			},
			l(r) {
				(M(e.$$.fragment, r), (l = j(r)), (t = x(r, 'SPAN', { class: !0 })));
				var u = C(t);
				((n = Z(u, s)), u.forEach(_), (o = j(r)), this.h());
			},
			h() {
				w(t, 'class', 'text-[0.9em]');
			},
			m(r, u) {
				(D(e, r, u), I(r, l, u), I(r, t, u), k(t, n), I(r, o, u), (a = !0));
			},
			p(r, u) {
				const c = {};
				(u & 4 && (c.src = r[6].img),
					u & 4 && (c.alt = r[6].name),
					e.$set(c),
					(!a || u & 4) && s !== (s = r[6].display + '') && W(n, s));
			},
			i(r) {
				a || (h(e.$$.fragment, r), (a = !0));
			},
			o(r) {
				(b(e.$$.fragment, r), (a = !1));
			},
			d(r) {
				(r && (_(l), _(t), _(o)), S(e, r));
			}
		}
	);
}
function G(i) {
	let e, l;
	return (
		(e = new ve({
			props: {
				classes: 'inline-flex flex-row items-center justify-center',
				href: `${X}${i[6].url}`,
				$$slots: { default: [Ie] },
				$$scope: { ctx: i }
			}
		})),
		{
			c() {
				T(e.$$.fragment);
			},
			l(t) {
				M(e.$$.fragment, t);
			},
			m(t, s) {
				(D(e, t, s), (l = !0));
			},
			p(t, s) {
				const n = {};
				(s & 4 && (n.href = `${X}${t[6].url}`),
					s & 516 && (n.$$scope = { dirty: s, ctx: t }),
					e.$set(n));
			},
			i(t) {
				l || (h(e.$$.fragment, t), (l = !0));
			},
			o(t) {
				(b(e.$$.fragment, t), (l = !1));
			},
			d(t) {
				S(e, t);
			}
		}
	);
}
function Se(i) {
	let e, l, t, s, n, o;
	e = new he({ props: { title: i[3] } });
	const a = [we, ke],
		r = [];
	function u(c, $) {
		return c[0].skill === void 0 ? 0 : 1;
	}
	return (
		(s = u(i)),
		(n = r[s] = a[s](i)),
		{
			c() {
				(T(e.$$.fragment), (l = P()), (t = E('div')), n.c(), this.h());
			},
			l(c) {
				(M(e.$$.fragment, c), (l = j(c)), (t = x(c, 'DIV', { class: !0 })));
				var $ = C(t);
				(n.l($), $.forEach(_), this.h());
			},
			h() {
				w(t, 'class', 'pb-10 overflow-x-hidden col flex-1');
			},
			m(c, $) {
				(D(e, c, $), I(c, l, $), I(c, t, $), r[s].m(t, null), (o = !0));
			},
			p(c, [$]) {
				const d = {};
				($ & 8 && (d.title = c[3]), e.$set(d));
				let v = s;
				((s = u(c)),
					s === v
						? r[s].p(c, $)
						: (q(),
							b(r[v], 1, 1, () => {
								r[v] = null;
							}),
							Y(),
							(n = r[s]),
							n ? n.p(c, $) : ((n = r[s] = a[s](c)), n.c()),
							h(n, 1),
							n.m(t, null)));
			},
			i(c) {
				o || (h(e.$$.fragment, c), h(n), (o = !0));
			},
			o(c) {
				(b(e.$$.fragment, c), b(n), (o = !1));
			},
			d(c) {
				(c && (_(l), _(t)), S(e, c), r[s].d());
			}
		}
	);
}
function De(i, e, l) {
	let t, s, n;
	ce(i, oe, (u) => l(1, (n = u)));
	let { data: o } = e;
	const { title: a } = re,
		r = (u) => {
			const c = [],
				$ = o.skill;
			return $
				? (ne.forEach((d) => {
						d.skills.some((v) => v.slug === $.slug) &&
							c.push({
								img: O(d.logo, u),
								display: `${d.name} (${d.type})`,
								name: d.name,
								type: 'projects',
								url: `/projects/${d.slug}`
							});
					}),
					ae.forEach((d) => {
						d.skills.some((v) => v.slug === $.slug) &&
							c.push({
								img: O(d.logo, u),
								display: `${d.name} @ ${d.company}`,
								name: d.name,
								type: 'experience',
								url: `/experience/${d.slug}`
							});
					}),
					c)
				: [];
		};
	return (
		(i.$$set = (u) => {
			'data' in u && l(0, (o = u.data));
		}),
		(i.$$.update = () => {
			(i.$$.dirty & 1 && l(3, (t = o.skill ? `${o.skill.name} - ${a}` : a)),
				i.$$.dirty & 3 && l(2, (s = o.skill ? r(n) : [])));
		}),
		[o, n, s, t]
	);
}
class ze extends ue {
	constructor(e) {
		(super(), me(this, e, De, Se, ie, { data: 0 }));
	}
}
export { ze as component, qe as universal };

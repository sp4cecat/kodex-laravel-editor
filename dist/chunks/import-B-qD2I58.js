// packages/docx/src/import/html.ts
var e = /* @__PURE__ */ new Set([
	"br",
	"hr",
	"img",
	"col"
]);
function t(e, t = {}, n = [], r = {}) {
	let i = {
		tag: e,
		attrs: {},
		style: {},
		children: n
	};
	for (let [e, n] of Object.entries(t)) n !== void 0 && (i.attrs[e] = n);
	for (let [e, t] of Object.entries(r)) t !== void 0 && (i.style[e] = t);
	return i;
}
function n(e) {
	return typeof e == "object" && !!e;
}
function r(e) {
	return e.replace(/[&<>\u00a0]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&nbsp;");
}
function i(e) {
	return e.replace(/[&<>"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function a(e) {
	return e.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "");
}
function o(t, n) {
	if (typeof t == "string") {
		n.push(r(a(t)));
		return;
	}
	if (t.omit) return;
	n.push("<", t.tag);
	for (let [e, r] of Object.entries(t.attrs)) r === !0 ? n.push(" ", e) : n.push(" ", e, "=\"", i(a(r)), "\"");
	let s = Object.entries(t.style);
	if (s.length && n.push(" style=\"", i(s.map(([e, t]) => `${e}: ${t}`).join("; ")), "\""), n.push(">"), !e.has(t.tag)) {
		for (let e of t.children) o(e, n);
		n.push("</", t.tag, ">");
	}
}
function s(e) {
	let t = [];
	for (let n of e) o(n, t);
	return t.join("");
}
function c(e) {
	let t = !1, n = !1, r = (e, i) => {
		for (let a of e) if (typeof a == "string") {
			if (a.trim() === "") continue;
			t = !0, i || (n = !0);
		} else a.tag !== "table" && r(a.children, i || a.tag === "strong");
	};
	if (r(e, !1), !t || n) return;
	let i = (e) => {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			typeof n != "string" && n.tag !== "table" && (i(n.children), n.tag === "strong" && (e.splice(t, 1, ...n.children), t += n.children.length - 1));
		}
	};
	i(e);
}
function l(e) {
	return e.children.every((e) => typeof e == "string" ? e === "" : e.omit === !0);
}
// packages/docx/src/import/inline.ts
var u = (e) => ({
	key: e,
	open: () => t(e)
}), d = u("strong"), f = u("em"), p = u("u"), m = u("s"), h = u("sup"), g = u("sub"), _ = u("code");
function v(e) {
	return t("a", {
		href: e.href,
		target: e.blank ? "_blank" : void 0,
		rel: e.blank ? "noopener noreferrer" : void 0,
		title: e.title || void 0
	});
}
function y(e) {
	return {
		key: `a\u0000${e.href}\u0000${e.title ?? ""}\u0000${+!!e.blank}`,
		open: () => v(e)
	};
}
function b(e, n) {
	let r = [];
	n && r.push(y(n));
	let i = Object.entries(e.style);
	if (i.length) {
		let n = { ...e.style };
		r.push({
			key: `span\u0000${i.map(([e, t]) => `${e}:${t}`).join(";")}`,
			open: () => t("span", {}, [], n)
		});
	}
	return e.bold && r.push(d), e.italic && r.push(f), e.underline && r.push(p), e.strike && r.push(m), e.vert === "sup" ? r.push(h) : e.vert === "sub" && r.push(g), r;
}
function x(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n].key !== t[n].key) return !1;
	return !0;
}
function S(e, t, n) {
	if (!t) return;
	let r = e[e.length - 1];
	r && r.kind === "text" && x(r.marks, n) ? r.text += t : e.push({
		kind: "text",
		text: t,
		marks: n
	});
}
function ee(e, t) {
	let n = [], r = [], i = () => r.length ? r[r.length - 1].el.children : n;
	for (let n of e) {
		if (n.kind === "pageBreak") continue;
		let e = 0;
		for (; e < r.length && e < n.marks.length && r[e].key === n.marks[e].key;) e++;
		r.length = e;
		for (let t = e; t < n.marks.length; t++) {
			let e = n.marks[t].open();
			i().push(e), r.push({
				key: n.marks[t].key,
				el: e
			});
		}
		let a = i();
		if (n.kind === "text") {
			let e = a[a.length - 1];
			typeof e == "string" ? a[a.length - 1] = e + n.text : a.push(n.text);
		} else n.kind === "node" ? a.push(n.node) : a.push(t(n.picture));
	}
	return n;
}
// packages/docx/src/import/lists.ts
function C(e, n) {
	return t(e.kind, { start: n !== void 0 && n !== 1 ? String(Math.max(0, n)) : void 0 }, [], { "list-style-type": e.styleType });
}
function w(e, t) {
	return e.task || t.task ? e.task && !!t.task : e.key !== t.key || e.kind !== t.kind || e.styleType !== t.styleType ? !1 : t.kind === "ul" || t.value === e.lastValue + 1;
}
function T(e) {
	let n = [], r = [], i, a;
	for (let o of e) {
		if (o.code !== void 0) {
			r.length = 0, i = void 0, a ? a.children[0] = `${a.children[0]}\n${o.code}` : (a = t("code", {}, [o.code]), n.push(t("pre", {}, [a])));
			continue;
		}
		if (a = void 0, o.quote) {
			r.length = 0, i || n.push(i = t("blockquote")), i.children.push(o.el);
			continue;
		}
		i = void 0;
		let e = o.list;
		if (!e) {
			r.length = 0, n.push(o.el);
			continue;
		}
		let s = Math.min(Math.max(0, e.level), 8);
		for (r.length > s + 1 && (r.length = s + 1), r.length === s + 1 && !w(r[s], e) && r.pop(); r.length < s + 1;) {
			let i = r.length, a = i === s, o = a ? e : e.shapeAt(i), c = a && !!e.task, l = c ? t("ul", { "data-type": "taskList" }) : C(o, a && e.kind === "ol" ? e.value : void 0);
			if (i === 0) n.push(l);
			else {
				let e = r[i - 1];
				e.lastItem || (e.lastItem = t("li", {}, [t("p")]), e.el.children.push(e.lastItem)), e.lastItem.children.push(l);
			}
			r.push({
				el: l,
				key: e.key,
				kind: o.kind,
				styleType: o.styleType,
				lastValue: a ? e.value - 1 : 0,
				task: c
			});
		}
		let c = r[s], l = t("li", e.task ? {
			"data-type": "taskItem",
			"data-checked": e.task === "checked" ? "true" : "false"
		} : {}, [o.el, ...e.extra]);
		c.el.children.push(l), c.lastItem = l, c.lastValue = e.value;
	}
	return n;
}
// packages/docx/src/import/xml.ts
var E = class extends Error {}, D = "http://schemas.openxmlformats.org/", O = "http://purl.oclc.org/ooxml/", k = "http://schemas.microsoft.com/office/", A = {
	[`${D}wordprocessingml/2006/main`]: "w",
	[`${O}wordprocessingml/main`]: "w",
	[`${D}officeDocument/2006/relationships`]: "r",
	[`${O}officeDocument/relationships`]: "r",
	[`${D}drawingml/2006/wordprocessingDrawing`]: "wp",
	[`${O}drawingml/wordprocessingDrawing`]: "wp",
	[`${D}drawingml/2006/main`]: "a",
	[`${O}drawingml/main`]: "a",
	[`${D}drawingml/2006/picture`]: "pic",
	[`${O}drawingml/picture`]: "pic",
	[`${D}drawingml/2006/chart`]: "c",
	[`${O}drawingml/chart`]: "c",
	[`${D}drawingml/2006/diagram`]: "dgm",
	[`${O}drawingml/diagram`]: "dgm",
	[`${D}officeDocument/2006/math`]: "m",
	[`${O}officeDocument/math`]: "m",
	[`${D}markup-compatibility/2006`]: "mc",
	[`${D}package/2006/relationships`]: "rel",
	[`${D}package/2006/content-types`]: "ct",
	"urn:schemas-microsoft-com:vml": "v",
	"urn:schemas-microsoft-com:office:office": "o",
	"urn:schemas-microsoft-com:office:word": "w10",
	[`${k}word/2010/wordprocessingShape`]: "wps",
	[`${k}word/2010/wordprocessingGroup`]: "wpg",
	[`${k}word/2010/wordprocessingCanvas`]: "wpc",
	[`${k}word/2010/wordprocessingInk`]: "wpi",
	[`${k}word/2010/wordml`]: "w14",
	[`${k}word/2012/wordml`]: "w15",
	[`${k}word/2010/wordprocessingDrawing`]: "wp14",
	[`${k}drawing/2010/main`]: "a14",
	"http://www.w3.org/XML/1998/namespace": "xml"
}, j = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'"
};
function te(e) {
	return e.indexOf("&") < 0 ? e : e.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[A-Za-z]+);/g, (e, t) => {
		if (t[0] === "#") {
			let e = t[1] === "x" || t[1] === "X" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
			if (!Number.isFinite(e) || e <= 0 || e > 1114111) return "";
			try {
				return String.fromCodePoint(e);
			} catch {
				return "";
			}
		}
		return j[t] ?? e;
	});
}
function ne(e) {
	return e === 32 || e === 9 || e === 10 || e === 13;
}
function M(e) {
	let t = e.length, n = +(e.charCodeAt(0) === 65279), r = {
		uris: { xml: "http://www.w3.org/XML/1998/namespace" },
		names: /* @__PURE__ */ new Map()
	}, i = [], a, o = (e, t) => {
		let n = t ? `@${e}` : e, i = r.names.get(n);
		if (i !== void 0) return i;
		let a = e.indexOf(":"), o = e;
		if (a > 0) {
			let t = e.slice(0, a), n = r.uris[t], i = n === void 0 ? void 0 : A[n];
			i && (o = `${i}:${e.slice(a + 1)}`);
		} else if (!t) {
			let t = r.uris[""], n = t === void 0 ? void 0 : A[t];
			n && (o = `${n}:${e}`);
		}
		return r.names.set(n, o), o;
	};
	for (; n < t;) {
		let s = e.indexOf("<", n);
		if (s < 0) break;
		s > n && i.length && (i[i.length - 1].el.text += te(e.slice(n, s)));
		let c = e.charCodeAt(s + 1);
		if (c === 63) {
			let t = e.indexOf("?>", s);
			if (t < 0) throw new E("Unterminated processing instruction");
			n = t + 2;
			continue;
		}
		if (c === 33) {
			if (e.startsWith("<!--", s)) {
				let t = e.indexOf("-->", s + 4);
				if (t < 0) throw new E("Unterminated comment");
				n = t + 3;
				continue;
			}
			if (e.startsWith("<![CDATA[", s)) {
				let t = e.indexOf("]]>", s + 9);
				if (t < 0) throw new E("Unterminated CDATA section");
				i.length && (i[i.length - 1].el.text += e.slice(s + 9, t)), n = t + 3;
				continue;
			}
			throw new E("Document type declarations are not supported");
		}
		if (c === 47) {
			let t = e.indexOf(">", s);
			if (t < 0) throw new E("Unterminated closing tag");
			let a = e.slice(s + 2, t).trim(), o = i.pop();
			if (!o || o.raw !== a) throw new E(`Mismatched closing tag </${a}>`);
			o.el.children.length && !/\S/.test(o.el.text) && (o.el.text = ""), r = o.outer, n = t + 1;
			continue;
		}
		let l = s + 1;
		for (; l < t;) {
			let t = e.charCodeAt(l);
			if (ne(t) || t === 47 || t === 62) break;
			l++;
		}
		let u = e.slice(s + 1, l);
		if (!u) throw new E("Malformed tag");
		let d = [], f = !1, p = !1;
		for (;;) {
			for (; l < t && ne(e.charCodeAt(l));) l++;
			if (l >= t) throw new E("Unterminated tag");
			let n = e.charCodeAt(l);
			if (n === 62) {
				l++;
				break;
			}
			if (n === 47) {
				if (e.charCodeAt(l + 1) !== 62) throw new E("Malformed tag");
				f = !0, l += 2;
				break;
			}
			let r = l;
			for (; l < t;) {
				let t = e.charCodeAt(l);
				if (t === 61 || ne(t) || t === 62 || t === 47) break;
				l++;
			}
			let i = e.slice(r, l);
			for (; l < t && ne(e.charCodeAt(l));) l++;
			if (e.charCodeAt(l) !== 61) throw new E(`Attribute ${i} has no value`);
			for (l++; l < t && ne(e.charCodeAt(l));) l++;
			let a = e.charCodeAt(l);
			if (a !== 34 && a !== 39) throw new E(`Attribute ${i} is not quoted`);
			let o = e.indexOf(a === 34 ? "\"" : "'", l + 1);
			if (o < 0) throw new E("Unterminated attribute value");
			d.push([i, te(e.slice(l + 1, o))]), (i === "xmlns" || i.startsWith("xmlns:")) && (p = !0), l = o + 1;
		}
		let m = r;
		if (p) {
			let e = { ...r.uris };
			for (let [t, n] of d) t === "xmlns" ? e[""] = n : t.startsWith("xmlns:") && (e[t.slice(6)] = n);
			r = {
				uris: e,
				names: /* @__PURE__ */ new Map()
			};
		}
		let h = {
			name: o(u, !1),
			attrs: {},
			children: [],
			text: ""
		};
		for (let [e, t] of d) e === "xmlns" || e.startsWith("xmlns:") || (h.attrs[o(e, !0)] = t);
		if (h.name === "mc:Choice" && h.attrs.Requires && (h.attrs.Requires = h.attrs.Requires.split(/\s+/).filter(Boolean).map((e) => A[r.uris[e] ?? ""] ?? e).join(" ")), i.length) i[i.length - 1].el.children.push(h);
		else if (!a) a = h;
		else throw new E("More than one root element");
		f ? r = m : i.push({
			el: h,
			raw: u,
			outer: m
		}), n = l;
	}
	if (i.length) throw new E(`Unclosed element <${i[i.length - 1].raw}>`);
	if (!a) throw new E("No root element");
	return a;
}
function re(e) {
	if (e.length >= 2) {
		if (e[0] === 255 && e[1] === 254) return new TextDecoder("utf-16le").decode(e);
		if (e[0] === 254 && e[1] === 255) return new TextDecoder("utf-16be").decode(e);
	}
	return new TextDecoder("utf-8").decode(e);
}
function N(e, t) {
	if (e) {
		for (let n of e.children) if (n.name === t) return n;
	}
}
function ie(e, t) {
	return e ? e.children.filter((e) => e.name === t) : [];
}
function P(e, ...t) {
	let n = e;
	for (let e of t) if (n = N(n, e), !n) return;
	return n;
}
function F(e, t) {
	return e ? e.attrs[t] : void 0;
}
function I(e, t) {
	let n = F(e, t);
	if (n === void 0) return;
	let r = parseFloat(n);
	return Number.isFinite(r) ? Math.round(r) : void 0;
}
function L(e, t, n = []) {
	let r = typeof t == "string" ? [t] : t;
	for (let t of e.children) r.includes(t.name) && n.push(t), L(t, r, n);
	return n;
}
function ae(e, t) {
	let n = "", r = (e) => {
		if (!e.children.length) t && e.name !== t || (n += e.text);
		else for (let t of e.children) r(t);
	};
	return r(e), n;
}
// packages/docx/src/import/units.ts
function R(e, t = 2) {
	let n = 10 ** t, r = Math.round(e * n) / n;
	return Object.is(r, -0) ? "0" : String(r);
}
function z(e) {
	return `${R(e / 20)}pt`;
}
function oe(e) {
	return Math.round(e / 15);
}
function se(e) {
	return Math.round(e / 9525);
}
function ce(e) {
	return `${R(e / 2)}pt`;
}
function le(e) {
	return !!e && /^[0-9a-fA-F]{6}$/.test(e);
}
function ue(e) {
	if (!e) return;
	let t = /^\s*(-?[0-9]*\.?[0-9]+)\s*(pt|px|in|cm|mm|pc|emu)?\s*$/i.exec(e);
	if (!t) return;
	let n = parseFloat(t[1]);
	switch ((t[2] ?? "px").toLowerCase()) {
		case "pt": return n * 96 / 72;
		case "in": return n * 96;
		case "cm": return n * 96 / 2.54;
		case "mm": return n * 96 / 25.4;
		case "pc": return n * 16;
		case "emu": return n / 9525;
		default: return n;
	}
}
// packages/docx/src/import/theme.ts
var de = {
	dark1: "dk1",
	light1: "lt1",
	dark2: "dk2",
	light2: "lt2",
	accent1: "accent1",
	accent2: "accent2",
	accent3: "accent3",
	accent4: "accent4",
	accent5: "accent5",
	accent6: "accent6",
	hyperlink: "hlink",
	followedHyperlink: "folHlink"
}, fe = {
	"w:bg1": "background1",
	"w:t1": "text1",
	"w:bg2": "background2",
	"w:t2": "text2",
	"w:accent1": "accent1",
	"w:accent2": "accent2",
	"w:accent3": "accent3",
	"w:accent4": "accent4",
	"w:accent5": "accent5",
	"w:accent6": "accent6",
	"w:hyperlink": "hyperlink",
	"w:followedHyperlink": "followedHyperlink"
};
function pe(e, t) {
	let n = {
		colors: {},
		slots: {
			...de,
			background1: "lt1",
			text1: "dk1",
			background2: "lt2",
			text2: "dk2"
		}
	}, r = N(e, "a:themeElements");
	for (let e of N(r, "a:clrScheme")?.children ?? []) {
		let t = N(e, "a:srgbClr")?.attrs.val, r = N(e, "a:sysClr")?.attrs.lastClr, i = le(t) ? t : le(r) ? r : void 0;
		i && (n.colors[e.name.replace(/^a:/, "")] = i.toLowerCase());
	}
	let i = N(r, "a:fontScheme");
	n.majorFont = P(i, "a:majorFont", "a:latin")?.attrs.typeface || void 0, n.minorFont = P(i, "a:minorFont", "a:latin")?.attrs.typeface || void 0;
	let a = N(t, "w:clrSchemeMapping");
	if (a) for (let [e, t] of Object.entries(fe)) {
		let r = a.attrs[e];
		r && de[r] && (n.slots[t] = de[r]);
	}
	return n;
}
function me(e) {
	let t = parseInt(e.slice(0, 2), 16) / 255, n = parseInt(e.slice(2, 4), 16) / 255, r = parseInt(e.slice(4, 6), 16) / 255, i = Math.max(t, n, r), a = Math.min(t, n, r), o = (i + a) / 2, s = i - a;
	if (s === 0) return [
		0,
		0,
		o
	];
	let c = s / (1 - Math.abs(2 * o - 1)), l;
	return l = i === t ? (n - r) / s % 6 : i === n ? (r - t) / s + 2 : (t - n) / s + 4, l *= 60, l < 0 && (l += 360), [
		l,
		c,
		o
	];
}
function he(e, t, n) {
	let r = (1 - Math.abs(2 * n - 1)) * t, i = r * (1 - Math.abs(e / 60 % 2 - 1)), a = n - r / 2, o;
	return o = e < 60 ? [
		r,
		i,
		0
	] : e < 120 ? [
		i,
		r,
		0
	] : e < 180 ? [
		0,
		r,
		i
	] : e < 240 ? [
		0,
		i,
		r
	] : e < 300 ? [
		i,
		0,
		r
	] : [
		r,
		0,
		i
	], o.map((e) => Math.max(0, Math.min(255, Math.floor((e + a) * 255 + 1e-9))).toString(16).padStart(2, "0")).join("");
}
function ge(e, t, n, r) {
	if (!t || t === "none") return;
	let i = e.colors[e.slots[t] ?? ""];
	if (!i) return;
	let a = n === void 0 ? NaN : parseInt(n, 16), o = r === void 0 ? NaN : parseInt(r, 16);
	if (!(a >= 0 && a < 255) && !(o >= 0 && o < 255)) return i;
	let [s, c, l] = me(i), u = l;
	return o >= 0 && o < 255 && (u = o / 255 * u), a >= 0 && a < 255 && (u = a / 255 * u + (1 - a / 255)), he(s, c, u);
}
function _e(e, t) {
	if (t) {
		if (t.startsWith("major")) return e.majorFont;
		if (t.startsWith("minor")) return e.minorFont;
	}
}
// packages/docx/src/import/props.ts
var ve = [
	"bold",
	"italic",
	"caps",
	"smallCaps",
	"strike",
	"dstrike",
	"vanish",
	"boldCs",
	"italicCs"
];
function ye(e) {
	return {
		...e,
		bold: e.boldCs,
		italic: e.italicCs,
		size: e.sizeCs ?? e.size,
		font: e.fontCs ?? e.font
	};
}
function B(e) {
	if (e) return be(e.attrs["w:val"]);
}
function be(e) {
	return e !== "0" && e !== "false" && e !== "off";
}
var xe = {
	yellow: "ffff00",
	green: "00ff00",
	cyan: "00ffff",
	magenta: "ff00ff",
	blue: "0000ff",
	red: "ff0000",
	darkBlue: "000080",
	darkCyan: "008080",
	darkGreen: "008000",
	darkMagenta: "800080",
	darkRed: "800000",
	darkYellow: "808000",
	darkGray: "808080",
	lightGray: "c0c0c0",
	black: "000000",
	white: "ffffff",
	none: "none"
};
function Se(e, t, n, r, i, a) {
	let o = ge(t, e.attrs[r], e.attrs[i], e.attrs[a]);
	if (o) return o;
	let s = e.attrs[n];
	if (le(s)) return s.toLowerCase();
	if (s === "auto") return "auto";
}
function Ce(e, t, n) {
	let r = "";
	for (let i = 0; i < 6; i += 2) {
		let a = parseInt(e.slice(i, i + 2), 16), o = parseInt(t.slice(i, i + 2), 16);
		r += Math.round(a * n + o * (1 - n)).toString(16).padStart(2, "0");
	}
	return r;
}
function we(e, t) {
	let n = e.attrs["w:val"], r = Se(e, t, "w:fill", "w:themeFill", "w:themeFillTint", "w:themeFillShade"), i = r && r !== "auto" ? r : void 0;
	if (!n || n === "clear" || n === "nil") return i ?? "none";
	let a = Se(e, t, "w:color", "w:themeColor", "w:themeTint", "w:themeShade"), o = a && a !== "auto" ? a : "000000";
	if (n === "solid") return o;
	let s = /^pct(\d+)$/.exec(n);
	return s ? Ce(o, i ?? "ffffff", Math.min(100, parseInt(s[1], 10)) / 100) : i ?? "none";
}
function Te(e, t) {
	let n = {};
	if (!e) return n;
	for (let r of e.children) switch (r.name) {
		case "w:b":
			n.bold = B(r);
			break;
		case "w:i":
			n.italic = B(r);
			break;
		case "w:bCs":
			n.boldCs = B(r);
			break;
		case "w:iCs":
			n.italicCs = B(r);
			break;
		case "w:rtl":
			n.rtl = B(r);
			break;
		case "w:cs":
			n.cs = B(r);
			break;
		case "w:szCs": {
			let e = I(r, "w:val");
			e !== void 0 && e > 0 && (n.sizeCs = e);
			break;
		}
		case "w:caps":
			n.caps = B(r);
			break;
		case "w:smallCaps":
			n.smallCaps = B(r);
			break;
		case "w:strike":
			n.strike = B(r);
			break;
		case "w:dstrike":
			n.dstrike = B(r);
			break;
		case "w:vanish":
			n.vanish = B(r);
			break;
		case "w:webHidden":
			n.webHidden = B(r);
			break;
		case "w:u": {
			let e = r.attrs["w:val"];
			e !== void 0 && (n.underline = e !== "none");
			break;
		}
		case "w:color": {
			let e = Se(r, t, "w:val", "w:themeColor", "w:themeTint", "w:themeShade");
			e && (n.color = e);
			break;
		}
		case "w:highlight": {
			let e = xe[r.attrs["w:val"] ?? ""];
			e && (n.highlight = e);
			break;
		}
		case "w:shd": {
			let e = we(r, t);
			e && (n.shade = e);
			break;
		}
		case "w:rFonts": {
			let e = _e(t, r.attrs["w:asciiTheme"] ?? r.attrs["w:hAnsiTheme"]) ?? r.attrs["w:ascii"] ?? r.attrs["w:hAnsi"];
			e && (n.font = e);
			let i = _e(t, r.attrs["w:cstheme"]) ?? r.attrs["w:cs"];
			i && (n.fontCs = i);
			break;
		}
		case "w:sz": {
			let e = I(r, "w:val");
			e !== void 0 && e > 0 && (n.size = e);
			break;
		}
		case "w:vertAlign": {
			let e = r.attrs["w:val"];
			(e === "superscript" || e === "subscript" || e === "baseline") && (n.vertAlign = e);
			break;
		}
		case "w:spacing": {
			let e = I(r, "w:val");
			e !== void 0 && (n.spacing = e);
			break;
		}
		case "w:rStyle": n.styleId = r.attrs["w:val"];
	}
	return n;
}
var Ee = {
	left: "start",
	start: "start",
	center: "center",
	right: "end",
	end: "end",
	both: "justify",
	distribute: "justify",
	lowKashida: "justify",
	mediumKashida: "justify",
	highKashida: "justify",
	thaiDistribute: "justify"
};
function De(e, t) {
	let n = {};
	if (!e) return n;
	for (let r of e.children) switch (r.name) {
		case "w:pStyle":
			n.styleId = r.attrs["w:val"];
			break;
		case "w:jc": {
			let e = Ee[r.attrs["w:val"] ?? ""];
			e && (n.align = e);
			break;
		}
		case "w:ind": {
			let e = I(r, "w:left") ?? I(r, "w:start"), t = I(r, "w:right") ?? I(r, "w:end"), i = I(r, "w:hanging"), a = I(r, "w:firstLine");
			e !== void 0 && (n.indLeft = e), t !== void 0 && (n.indRight = t), i === void 0 ? a !== void 0 && (n.indFirst = a) : n.indFirst = -i;
			break;
		}
		case "w:spacing": {
			let e = I(r, "w:before"), t = I(r, "w:after"), i = I(r, "w:line"), a = r.attrs["w:lineRule"];
			e !== void 0 && (n.before = e), t !== void 0 && (n.after = t), r.attrs["w:beforeAutospacing"] !== void 0 && (n.beforeAuto = be(r.attrs["w:beforeAutospacing"])), r.attrs["w:afterAutospacing"] !== void 0 && (n.afterAuto = be(r.attrs["w:afterAutospacing"])), i !== void 0 && (n.line = i), (a === "auto" || a === "exact" || a === "atLeast") && (n.lineRule = a);
			break;
		}
		case "w:shd": {
			let e = we(r, t);
			e && (n.shade = e);
			break;
		}
		case "w:numPr": {
			let e = I(N(r, "w:numId"), "w:val"), t = I(N(r, "w:ilvl"), "w:val");
			e !== void 0 && (n.numId = e), t !== void 0 && (n.ilvl = t);
			break;
		}
		case "w:outlineLvl": {
			let e = I(r, "w:val");
			e !== void 0 && (n.outlineLvl = e);
			break;
		}
		case "w:pageBreakBefore":
			n.pageBreakBefore = B(r);
			break;
		case "w:bidi":
			n.bidi = B(r);
			break;
		case "w:tabs":
			n.leaderTabs = r.children.some((e) => {
				let t = e.attrs["w:leader"];
				return e.attrs["w:val"] !== "clear" && !!t && t !== "none";
			});
			break;
		case "w:pBdr": {
			let e = "";
			for (let t of r.children) {
				let n = t.attrs["w:val"];
				n && n !== "nil" && n !== "none" && (t.name === "w:top" ? e += "t" : t.name === "w:bottom" ? e += "b" : t.name === "w:left" || t.name === "w:start" ? e += "l" : (t.name === "w:right" || t.name === "w:end") && (e += "r"));
			}
			n.borders = e;
			break;
		}
		case "w:rPr":
			(N(r, "w:del") || N(r, "w:moveFrom")) && (n.markDeleted = !0);
			break;
		case "w:sectPr": n.sectPr = r;
	}
	return n;
}
var Oe = {
	single: "solid",
	thick: "solid",
	dashed: "dashed",
	dashSmallGap: "dashed",
	dotted: "dotted",
	double: "double",
	nil: "none",
	none: "none"
};
function ke(e) {
	return Math.min(12, Math.max(.5, Math.round(e * 2) / 2));
}
function Ae(e, t) {
	let n = e.attrs["w:val"];
	if (!n) return;
	let r = Oe[n] ?? "solid";
	if (r === "none") return {
		style: r,
		width: 0,
		color: ""
	};
	let i = (I(e, "w:sz") ?? 4) / 6, a = Se(e, t, "w:color", "w:themeColor", "w:themeTint", "w:themeShade");
	return {
		style: r,
		width: ke(r === "double" ? Math.max(3, i * 3) : i),
		color: `#${a && a !== "auto" ? a : "000000"}`
	};
}
var je = {
	"w:top": "top",
	"w:left": "left",
	"w:start": "left",
	"w:bottom": "bottom",
	"w:right": "right",
	"w:end": "right",
	"w:insideH": "insideH",
	"w:insideV": "insideV"
};
function Me(e, t) {
	if (!e) return;
	let n = {}, r = !1;
	for (let i of e.children) {
		let e = je[i.name];
		if (!e) continue;
		let a = Ae(i, t);
		a && (n[e] = a, r = !0);
	}
	return r ? n : void 0;
}
function Ne(e) {
	if (!e) return;
	let t = {}, n = !1;
	for (let r of e.children) {
		let e = je[r.name];
		if (e !== "top" && e !== "left" && e !== "bottom" && e !== "right") continue;
		let i = r.attrs["w:type"], a = I(r, "w:w");
		a === void 0 || i && i !== "dxa" || (t[e] = Math.max(0, a), n = !0);
	}
	return n ? t : void 0;
}
function Pe(e) {
	if (e) return e.attrs["w:val"] === "restart" ? "restart" : "continue";
}
function Fe(e, t) {
	let n = {};
	if (!e) return n;
	let r = I(N(e, "w:gridSpan"), "w:val");
	r !== void 0 && r > 1 && (n.gridSpan = r), n.vMerge = Pe(N(e, "w:vMerge")), n.hMerge = Pe(N(e, "w:hMerge"));
	let i = N(e, "w:tcW");
	i && (i.attrs["w:type"] ?? "dxa") === "dxa" && (n.width = I(i, "w:w")), n.borders = Me(N(e, "w:tcBorders"), t);
	let a = N(e, "w:shd");
	a && (n.shade = we(a, t));
	let o = F(N(e, "w:vAlign"), "w:val");
	return o === "top" || o === "bottom" ? n.vAlign = o : o === "center" ? n.vAlign = "middle" : o === "both" && (n.vAlign = "top"), n.mar = Ne(N(e, "w:tcMar")), n;
}
function Ie(e) {
	if (!e) return;
	let t = e.attrs;
	if (t["w:firstRow"] !== void 0 || t["w:noHBand"] !== void 0 || t["w:firstColumn"] !== void 0) {
		let e = (e) => t[e] !== void 0 && be(t[e]);
		return {
			firstRow: e("w:firstRow"),
			lastRow: e("w:lastRow"),
			firstCol: e("w:firstColumn"),
			lastCol: e("w:lastColumn"),
			hBand: !e("w:noHBand"),
			vBand: !e("w:noVBand")
		};
	}
	let n = parseInt(t["w:val"] ?? "", 16);
	if (Number.isFinite(n)) return {
		firstRow: !!(n & 32),
		lastRow: !!(n & 64),
		firstCol: !!(n & 128),
		lastCol: !!(n & 256),
		hBand: !(n & 512),
		vBand: !(n & 1024)
	};
}
function Le(e, t) {
	let n = {};
	if (!e) return n;
	n.styleId = F(N(e, "w:tblStyle"), "w:val");
	let r = N(e, "w:tblW");
	if (r) {
		let e = r.attrs["w:w"] ?? "", t = r.attrs["w:type"], i = parseFloat(e);
		n.width = e.endsWith("%") && Number.isFinite(i) ? {
			type: "pct",
			value: i
		} : t === "pct" && Number.isFinite(i) ? {
			type: "pct",
			value: i / 50
		} : t === "dxa" && i > 0 ? {
			type: "dxa",
			value: i
		} : {
			type: "auto",
			value: 0
		};
	}
	let i = F(N(e, "w:jc"), "w:val");
	return i === "center" ? n.jc = "center" : (i === "right" || i === "end") && (n.jc = "right"), n.borders = Me(N(e, "w:tblBorders"), t), n.cellMar = Ne(N(e, "w:tblCellMar")), n.look = Ie(N(e, "w:tblLook")), n.rowBandSize = I(N(e, "w:tblStyleRowBandSize"), "w:val"), n.colBandSize = I(N(e, "w:tblStyleColBandSize"), "w:val"), n;
}
function V(e, t) {
	if (!t) return e;
	for (let n of Object.keys(t)) t[n] !== void 0 && (e[n] = t[n]);
	return e;
}
// packages/docx/src/import/symbols.ts
var Re = " !∀#∃%&∋()∗+,−./0123456789:;<=>?≅ΑΒΧΔΕΦΓΗΙϑΚΛΜΝΟΠΘΡΣΤΥςΩΞΨΖ[∴]⊥_‾αβχδεφγηιϕκλμνοπθρστυϖωξψζ{|}∼", ze = "€ϒ′≤⁄∞ƒ♣♦♥♠↔←↑→↓°±″≥×∝∂•÷≠≡≈…⏐⎯↵ℵℑℜ℘⊗⊕∅∩∪⊃⊇⊄⊂⊆∈∉∠∇®©™∏√⋅¬∧∨⇔⇐⇑⇒⇓◊〈®©™∑           〉∫⌠⎮⌡         ", Be = {
	33: "✏",
	34: "✂",
	35: "✁",
	37: "🔔",
	38: "📖",
	40: "☎",
	41: "✆",
	42: "✉",
	43: "✉",
	48: "📁",
	49: "📂",
	50: "📄",
	54: "⌛",
	62: "✇",
	63: "✍",
	65: "✌",
	66: "👌",
	67: "👍",
	68: "👎",
	69: "☜",
	70: "☞",
	71: "☝",
	72: "☟",
	73: "✋",
	74: "☺",
	75: "😐",
	76: "☹",
	77: "💣",
	78: "☠",
	79: "⚐",
	80: "⚑",
	81: "✈",
	82: "☼",
	83: "💧",
	84: "❄",
	86: "✞",
	88: "✠",
	89: "✡",
	90: "☪",
	91: "☯",
	92: "ॐ",
	93: "☸",
	94: "♈",
	95: "♉",
	96: "♊",
	97: "♋",
	98: "♌",
	99: "♍",
	100: "♎",
	101: "♏",
	102: "♐",
	103: "♑",
	104: "♒",
	105: "♓",
	106: "&",
	107: "&",
	108: "●",
	109: "❍",
	110: "■",
	111: "□",
	113: "❑",
	114: "❒",
	115: "⬧",
	116: "⧫",
	117: "◆",
	118: "❖",
	119: "⬥",
	120: "⌧",
	121: "⍓",
	122: "⌘",
	123: "❀",
	124: "✿",
	125: "❝",
	126: "❞",
	128: "⓪",
	129: "①",
	130: "②",
	131: "③",
	132: "④",
	133: "⑤",
	134: "⑥",
	135: "⑦",
	136: "⑧",
	137: "⑨",
	138: "⑩",
	139: "⓿",
	140: "❶",
	141: "❷",
	142: "❸",
	143: "❹",
	144: "❺",
	145: "❻",
	146: "❼",
	147: "❽",
	148: "❾",
	149: "❿",
	158: "·",
	159: "•",
	160: "▪",
	161: "○",
	164: "◉",
	165: "◎",
	167: "▪",
	168: "◻",
	170: "✦",
	171: "★",
	172: "✶",
	173: "✴",
	174: "✹",
	175: "✵",
	177: "⌖",
	178: "⟡",
	179: "⌑",
	181: "✪",
	182: "✰",
	183: "🕐",
	184: "🕑",
	185: "🕒",
	186: "🕓",
	187: "🕔",
	188: "🕕",
	189: "🕖",
	190: "🕗",
	191: "🕘",
	192: "🕙",
	193: "🕚",
	194: "🕛",
	213: "⌫",
	214: "⌦",
	216: "➢",
	220: "➲",
	223: "←",
	224: "→",
	225: "↑",
	226: "↓",
	227: "↖",
	228: "↗",
	229: "↙",
	230: "↘",
	231: "←",
	232: "➔",
	233: "↑",
	234: "↓",
	235: "↖",
	236: "↗",
	237: "↙",
	238: "↘",
	239: "⇦",
	240: "⇨",
	241: "⇧",
	242: "⇩",
	243: "⇔",
	244: "⇕",
	245: "⇖",
	246: "⇗",
	247: "⇙",
	248: "⇘",
	251: "✘",
	252: "✔",
	253: "☒",
	254: "☑"
}, Ve = {
	79: "✗",
	80: "✓",
	81: "☒",
	82: "☑",
	83: "☒",
	84: "☒",
	85: "⊗",
	86: "⊗",
	151: "•",
	163: "☐",
	162: "■",
	234: "★"
}, He = {
	125: "▶",
	117: "◀",
	112: "▲",
	113: "▼",
	34: "→",
	33: "←",
	35: "↑",
	36: "↓"
};
function Ue(e) {
	if (!e) return !1;
	let t = e.toLowerCase();
	return t === "symbol" || t.startsWith("wingdings") || t === "webdings";
}
function We(e, t) {
	let n = t >= 61440 && t <= 61695 ? t - 61440 : t, r = (e ?? "").toLowerCase();
	if (!(n < 32 || n > 255)) {
		if (n === 32) return " ";
		if (r === "symbol") {
			let e = n <= 126 ? [...Re][n - 32] : n >= 160 ? [...ze][n - 160] : void 0;
			return e && e !== " " ? e : void 0;
		}
		if (r === "wingdings") return Be[n];
		if (r === "wingdings 2") return Ve[n];
		if (r === "wingdings 3") return He[n];
	}
}
// packages/docx/src/import/numbering.ts
var Ge = {
	decimal: void 0,
	lowerLetter: "lower-alpha",
	upperLetter: "upper-alpha",
	lowerRoman: "lower-roman",
	upperRoman: "upper-roman"
};
function Ke(e) {
	if (e <= 0 || e >= 4e3) return String(e);
	let t = [
		[1e3, "m"],
		[900, "cm"],
		[500, "d"],
		[400, "cd"],
		[100, "c"],
		[90, "xc"],
		[50, "l"],
		[40, "xl"],
		[10, "x"],
		[9, "ix"],
		[5, "v"],
		[4, "iv"],
		[1, "i"]
	], n = "", r = e;
	for (let [e, i] of t) for (; r >= e;) n += i, r -= e;
	return n;
}
function qe(e) {
	return e <= 0 ? String(e) : String.fromCharCode(97 + (e - 1) % 26).repeat(Math.floor((e - 1) / 26) + 1);
}
function Je(e) {
	let t = e % 100;
	return t >= 11 && t <= 13 ? `${e}th` : `${e}${[
		"th",
		"st",
		"nd",
		"rd"
	][e % 10] ?? "th"}`;
}
function Ye(e, t) {
	switch (t) {
		case "lowerLetter": return qe(e);
		case "upperLetter": return qe(e).toUpperCase();
		case "lowerRoman": return Ke(e);
		case "upperRoman": return Ke(e).toUpperCase();
		case "decimalZero": return e < 10 ? `0${e}` : String(e);
		case "ordinal": return Je(e);
		case "none":
		case "bullet": return "";
		default: return String(e);
	}
}
function Xe(e) {
	let t = e.lvlText.codePointAt(0) ?? 0, n = t >= 61440 && t <= 61695 ? t - 61440 : t;
	if ((e.run.font ?? "").toLowerCase().startsWith("wingdings")) return n === 167 || n === 110 || n === 113 || n === 111 || n === 168 ? "square" : n === 161 || n === 109 ? "circle" : void 0;
	if (n === 111 || t === 9675 || t === 9702 || t === 9898) return "circle";
	if (t === 9642 || t === 9632 || t === 9643 || t === 9633 || t === 11037) return "square";
}
function Ze(e) {
	let t = e.lvlText.codePointAt(0) ?? 0, n = (t >= 61440 && t <= 61695 ? We(e.run.font, t) : e.lvlText) ?? "";
	if (n.startsWith("☐")) return "unchecked";
	if (n.startsWith("☑") || n.startsWith("☒")) return "checked";
}
function Qe(e, t) {
	if (e.numFmt === "bullet") {
		let t = Ze(e);
		return t ? {
			kind: "ul",
			task: t
		} : {
			kind: "ul",
			styleType: Xe(e)
		};
	}
	if (e.numFmt === "none" || e.lvlText === "") return { kind: "none" };
	if (e.numFmt in Ge && !e.legal) {
		let n = /^%([1-9])[.)]?$/.exec(e.lvlText);
		if (n && parseInt(n[1], 10) === t + 1) return {
			kind: "ol",
			styleType: Ge[e.numFmt]
		};
	}
	return { kind: "literal" };
}
var $e = class {
	numberingStyleNumId;
	abstracts = /* @__PURE__ */ new Map();
	styleLinks = /* @__PURE__ */ new Map();
	nums = /* @__PURE__ */ new Map();
	counters = /* @__PURE__ */ new Map();
	startsApplied = /* @__PURE__ */ new Set();
	constructor(e, t, n) {
		this.numberingStyleNumId = n;
		for (let n of e?.children ?? []) if (n.name === "w:abstractNum") {
			let e = n.attrs["w:abstractNumId"];
			if (e === void 0) continue;
			let r = /* @__PURE__ */ new Map();
			for (let e of n.children) {
				if (e.name !== "w:lvl") continue;
				let n = I(e, "w:ilvl");
				n !== void 0 && r.set(n, this.parseLevel(e, t));
			}
			this.abstracts.set(e, r);
			let i = F(N(n, "w:numStyleLink"), "w:val");
			i && this.styleLinks.set(e, i);
		} else if (n.name === "w:num") {
			let e = I(n, "w:numId"), r = F(N(n, "w:abstractNumId"), "w:val");
			if (e === void 0 || r === void 0) continue;
			let i = /* @__PURE__ */ new Map();
			for (let e of n.children) {
				if (e.name !== "w:lvlOverride") continue;
				let n = I(e, "w:ilvl");
				if (n === void 0) continue;
				let r = N(e, "w:lvl");
				i.set(n, {
					start: I(N(e, "w:startOverride"), "w:val"),
					level: r ? this.parseLevel(r, t) : void 0
				});
			}
			this.nums.set(e, {
				abstractId: r,
				overrides: i
			});
		}
	}
	parseLevel(e, t) {
		let n = F(N(e, "w:suff"), "w:val");
		return {
			start: I(N(e, "w:start"), "w:val") ?? 1,
			numFmt: F(N(e, "w:numFmt"), "w:val") ?? "decimal",
			lvlText: F(N(e, "w:lvlText"), "w:val") ?? "",
			suff: n === "space" || n === "nothing" ? n : "tab",
			legal: N(e, "w:isLgl") !== void 0 && F(N(e, "w:isLgl"), "w:val") !== "0",
			restart: I(N(e, "w:lvlRestart"), "w:val"),
			pStyle: F(N(e, "w:pStyle"), "w:val"),
			para: De(N(e, "w:pPr"), t),
			run: Te(N(e, "w:rPr"), t)
		};
	}
	abstractOf(e) {
		let t = this.nums.get(e)?.abstractId;
		for (let e = 0; t !== void 0 && e < 4; e++) {
			if (this.abstracts.get(t)?.size) return t;
			let e = this.styleLinks.get(t), n = e ? this.numberingStyleNumId(e) : void 0, r = n === void 0 ? void 0 : this.nums.get(n)?.abstractId;
			if (r === void 0 || r === t) return t;
			t = r;
		}
		return t;
	}
	listKey(e) {
		return this.abstractOf(e);
	}
	level(e, t) {
		let n = this.nums.get(e);
		if (!n) return;
		let r = n.overrides.get(t)?.level;
		if (r) return r;
		let i = this.abstractOf(e);
		return i === void 0 ? void 0 : this.abstracts.get(i)?.get(t);
	}
	levelForStyle(e, t) {
		let n = this.abstractOf(e);
		if (n === void 0 || !t) return 0;
		for (let [e, r] of this.abstracts.get(n) ?? []) if (r.pStyle === t) return e;
		return 0;
	}
	advance(e, t) {
		let n = this.abstractOf(e) ?? `num:${e}`, r = this.counters.get(n);
		r || this.counters.set(n, r = []);
		let i = this.nums.get(e)?.overrides.get(t)?.start, a = `${e}:${t}`, o = r[t];
		i !== void 0 && !this.startsApplied.has(a) ? (this.startsApplied.add(a), r[t] = i) : o === void 0 ? r[t] = this.level(e, t)?.start ?? 1 : r[t] = o + 1;
		for (let n = t + 1; n < 9; n++) {
			let i = this.level(e, n)?.restart;
			i !== 0 && (i !== void 0 && t > i - 1 || (r[n] = void 0));
		}
		for (let n = 0; n < t; n++) r[n] ??= this.level(e, n)?.start ?? 1;
		return r.slice(0, t + 1).map((e) => e ?? 1);
	}
	markerText(e, t, n) {
		let r = this.level(e, t);
		return r ? r.lvlText.replace(/%([1-9])/g, (i, a) => {
			let o = parseInt(a, 10) - 1;
			if (o > t) return "";
			let s = this.level(e, o)?.numFmt ?? "decimal";
			return Ye(n[o] ?? 1, r.legal && o < t ? "decimal" : s);
		}) : "";
	}
};
// packages/docx/src/import/picture.ts
function et(e, t, n, r) {
	let i = Math.min(1, Math.max(0, e)), a = Math.min(1, Math.max(0, t)), o = 1 - i - Math.min(1, Math.max(0, n)), s = 1 - a - Math.min(1, Math.max(0, r));
	if (!(o > .01) || !(s > .01) || i < 5e-4 && a < 5e-4 && o > .999 && s > .999) return;
	let c = (e) => Math.round(e * 1e4) / 1e4;
	return [
		c(i),
		c(a),
		c(o),
		c(s)
	];
}
function tt(e, t) {
	let [n, r, i, a] = e, o = t.width, s = t.height;
	return {
		aspectRatio: `${R(i * o, 4)} / ${R(a * s, 4)}`,
		width: `${R(100 / i, 4)}%`,
		marginLeft: `${R(-(n / i) * 100, 4)}%`,
		marginTop: `${R(-(r * s / (i * o)) * 100, 4)}%`
	};
}
function nt(e, n) {
	let { entry: r } = e, i = e.crop && r.width && r.height ? e.crop : void 0, a = t("img", {
		"data-kodex": n ? "image" : void 0,
		src: "",
		alt: e.alt,
		width: "",
		height: "",
		"data-crop": i ? i.map((e) => R(e, 4)).join(" ") : void 0
	}), o;
	if (i) {
		if (o = t("span", {
			class: "kodex-crop",
			"data-kodex": n ? "image-crop" : void 0
		}, [a]), n) {
			let t = e.widthPx ?? Math.round(i[2] * (r.width ?? 0));
			t > 0 && (o.style.width = `${t}px`);
		}
	} else n && e.widthPx && (a.style.width = `${e.widthPx}px`);
	return {
		img: a,
		wrapper: o
	};
}
function rt(e, t, n, r) {
	let { img: i, wrapper: a } = e;
	if (i.attrs.src = n, r ? (i.attrs.width = String(r.width), i.attrs.height = String(r.height)) : (delete i.attrs.width, delete i.attrs.height), a && t.crop) {
		let e = r ?? {
			width: t.entry.width ?? 1,
			height: t.entry.height ?? 1
		}, n = tt(t.crop, e);
		a.style["aspect-ratio"] = n.aspectRatio, i.style.width = n.width, i.style["margin-left"] = n.marginLeft, i.style["margin-top"] = n.marginTop;
	}
}
function it(e, t) {
	let n = nt(e, !0), r = n.wrapper ?? n.img;
	return t.stats.images++, e.entry.uses.push({
		place: (t, r) => rt(n, e, t, r),
		fail: () => {
			r.omit = !0, t.stats.images--;
		}
	}), r;
}
function at(e, n, r) {
	let i = nt(e, !1), a = i.wrapper ?? i.img;
	if (e.link) {
		let t = v(e.link);
		t.children.push(a), a = t;
	}
	let o = t("figure", {
		"data-kodex": "figure",
		"data-align": n.align,
		"data-wrap": n.wrap
	}, [a]);
	e.widthPx && (o.style.width = `${e.widthPx}px`);
	let s = n.margins, c = (e) => e && e > 0 ? `${e}px` : void 0, l, u;
	n.wrap === "none" ? (n.align !== "left" && (l = "auto"), n.align === "center" && (u = "auto")) : (o.style.float = n.wrap, n.wrap === "left" ? u = c(s?.right) : l = c(s?.left));
	let d = [
		["margin-top", c(s?.top)],
		["margin-right", u],
		["margin-bottom", c(s?.bottom)],
		["margin-left", l]
	];
	for (let [e, t] of d) t && (o.style[e] = t);
	return r.stats.images++, e.entry.uses.push({
		place: (t, n) => rt(i, e, t, n),
		fail: () => {
			o.tag = "p", o.attrs = {}, o.style = {}, o.children = [], r.stats.images--;
		}
	}), o;
}
// packages/docx/src/import/context.ts
function ot(e) {
	let t = e.replace(/[^A-Za-z0-9\-_:.]/g, "_");
	return /^[A-Za-z_]/.test(t) || (t = `_${t}`), t.slice(0, 80);
}
// packages/docx/src/import/fields.ts
function st(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		let r = e[n];
		if (/\s/.test(r)) {
			n++;
			continue;
		}
		if (r === "\"") {
			let r = "";
			for (n++; n < e.length && e[n] !== "\"";) e[n] === "\\" && n + 1 < e.length && n++, r += e[n++];
			n++, t.push({
				text: r,
				quoted: !0
			});
			continue;
		}
		let i = "";
		for (; n < e.length && !/\s/.test(e[n]) && e[n] !== "\"";) i += e[n++];
		t.push({
			text: i,
			quoted: !1
		});
	}
	return t;
}
function ct(e) {
	let t = st(e);
	if (!t.length || t[0].quoted || t[0].text.toUpperCase() !== "HYPERLINK") return;
	let n = { url: "" };
	for (let e = 1; e < t.length; e++) {
		let r = t[e];
		if (!r.quoted && r.text.startsWith("\\")) {
			let i = r.text.slice(1).toLowerCase();
			if (i === "l") n.anchor = t[++e]?.text;
			else if (i === "o") n.title = t[++e]?.text;
			else if (i === "t") n.blank = t[++e]?.text === "_blank";
			else if (i === "n") n.blank = !0;
			else if (i === "m") continue;
		} else n.url ||= r.text;
	}
	return n;
}
function lt(e, t, n, r, i) {
	let a = (t ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim(), o;
	if (!a) {
		if (!n) return;
		o = `#${ot(n)}`;
	} else if (a.startsWith("#") && a.length > 1) o = `#${ot(a.slice(1))}`;
	else if (/^(https?|mailto|tel):/i.test(a)) o = a.replace(/ /g, "%20"), n && !o.includes("#") && (o += `#${encodeURIComponent(n)}`);
	else return;
	let s = { href: o };
	return r && (s.title = r), i && (s.blank = !0), s;
}
function ut(e, t) {
	let n = (e ?? "").trim();
	if (!n) return t || void 0;
	if (n.startsWith("#") && n.length > 1) return n.slice(1);
}
// packages/docx/src/import/drawing.ts
function dt(e) {
	return e.some((e) => n(e) ? e.tag !== "p" || dt(e.children) : e.trim() !== "");
}
function ft(e, t, n, r) {
	if (n.depth > 12) return;
	let i = On(e.children, {
		...n,
		pageBreaks: !1,
		depth: n.depth + 1
	}, t);
	dt(i) && (t.warnings.add("text-box"), r.blocks(i));
}
function pt(e, t, n, r, i) {
	if (!t && n) {
		e.warnings.add("image-linked");
		return;
	}
	let a = e.images.lookup(e.pkg, e.part, t);
	if (!a.entry) e.warnings.add(i && a.problem.startsWith("image-unsupported") ? i : a.problem);
	else return {
		entry: a.entry,
		widthPx: r.widthPx && r.widthPx > 0 ? r.widthPx : void 0,
		crop: r.crop,
		alt: r.alt ?? "",
		link: r.link
	};
}
function mt(e, t) {
	let n = N(t, "a:hlinkClick"), r = n?.attrs["r:id"], i = r ? e.pkg.rels(e.part).get(r) : void 0;
	if (i && i.external) return lt(e, i.target, void 0, n?.attrs.tooltip);
}
function ht(e, t, n, r, i) {
	let a = N(e, "pic:blipFill"), o = N(a, "a:blip"), s = N(a, "a:srcRect"), c = (e) => (parseFloat(s?.attrs[e] ?? "0") || 0) / 1e5, l = s ? et(c("l"), c("t"), c("r"), c("b")) : void 0, u = parseFloat(P(e, "pic:spPr", "a:xfrm", "a:ext")?.attrs.cx ?? ""), d = P(e, "pic:nvPicPr", "pic:cNvPr"), f = n ?? (Number.isFinite(u) ? u : void 0);
	return pt(t, o?.attrs["r:embed"], o?.attrs["r:link"] !== void 0, {
		widthPx: f === void 0 ? void 0 : se(f),
		crop: l,
		alt: r ?? d?.attrs.descr,
		link: i ?? mt(t, d)
	});
}
function gt(e, t, n) {
	let r = e.children.find((e) => e.name.startsWith("wp:wrap"))?.name ?? "wp:wrapNone", i = N(e, "wp:positionH"), a = i?.attrs.relativeFrom ?? "column", o = N(i, "wp:align")?.text.trim(), s = "left";
	if (o) s = o === "center" ? "center" : o === "right" || o === "outside" ? "right" : "left";
	else if (a === "rightMargin" || a === "outsideMargin") s = "right";
	else if (a === "leftMargin" || a === "insideMargin") s = "left";
	else {
		let e = parseFloat(N(i, "wp:posOffset")?.text ?? "0") || 0, r = a === "page" ? t.page.width : t.page.textWidth, o = e + n / 2 - r / 2;
		s = Math.abs(o) <= r * .05 ? "center" : o < 0 ? "left" : "right";
	}
	let c = (t) => se(parseFloat(e.attrs[t] ?? "0") || 0), l = {
		top: c("distT"),
		right: c("distR"),
		bottom: c("distB"),
		left: c("distL")
	};
	r === "wp:wrapNone" && t.warnings.add("image-overlap");
	let u = n >= t.page.textWidth * .9;
	return r === "wp:wrapTopAndBottom" || s === "center" || u ? {
		wrap: "none",
		align: s,
		margins: l
	} : {
		wrap: s,
		align: s,
		margins: l
	};
}
function _t(e, t, n) {
	for (let r of e.children) switch (r.name) {
		case "pic:pic":
			t.pics.push(r);
			break;
		case "wps:wsp": {
			let e = P(r, "wps:txbx", "w:txbxContent");
			e ? t.textBoxes.push(e) : t.shapes++;
			break;
		}
		case "wpg:wgp":
		case "wpg:grpSp":
		case "wpc:wpc":
			_t(r, t, n);
			break;
		case "c:chart":
			n.warnings.add("chart");
			break;
		case "dgm:relIds":
			n.warnings.add("smartart");
			break;
		case "wpg:graphicFrame":
		case "wpc:graphicFrame":
			L(r, "c:chart").length ? n.warnings.add("chart") : L(r, "dgm:relIds").length ? n.warnings.add("smartart") : t.shapes++;
			break;
		default:
			if (r.name.startsWith("wpg:") || r.name.startsWith("wpc:") || r.name.startsWith("wps:")) break;
			t.shapes++;
	}
}
function vt(e, t, n, r, i) {
	let a = N(e, "wp:inline") ?? N(e, "wp:anchor"), o = P(a, "a:graphic", "a:graphicData");
	if (!a || !o) return;
	let s = a.name === "wp:anchor", c = N(a, "wp:docPr"), l = c?.attrs.descr || c?.attrs.title || void 0, u = parseFloat(N(a, "wp:extent")?.attrs.cx ?? "") || 0, d = i ?? mt(t, c), f = {
		pics: [],
		textBoxes: [],
		shapes: 0
	};
	_t(o, f, t), f.shapes && t.warnings.add("shape", f.shapes);
	let p = f.pics.length === 1 && !f.textBoxes.length, m;
	for (let e of f.pics) {
		let n = ht(e, t, p && u ? u : void 0, p ? l : void 0, d);
		n && (s ? (m ??= gt(a, t, u), r.figure(at(n, p ? m : {
			wrap: "none",
			align: m.align
		}, t))) : r.inline(n));
	}
	for (let e of f.textBoxes) ft(e, t, n, r);
}
function yt(e) {
	let t = {};
	for (let n of (e ?? "").split(";")) {
		let e = n.indexOf(":");
		e > 0 && (t[n.slice(0, e).trim().toLowerCase()] = n.slice(e + 1).trim());
	}
	return t;
}
function bt(e) {
	if (!e) return 0;
	let t = parseFloat(e);
	return Number.isFinite(t) ? /f\s*$/i.test(e) ? t / 65536 : t : 0;
}
var xt = /* @__PURE__ */ new Set([
	"v:shape",
	"v:rect",
	"v:roundrect",
	"v:oval",
	"v:group",
	"v:line",
	"v:polyline"
]);
function St(e, t, n, r, i, a) {
	let o = (e, i) => {
		for (let a of e.children) if (a.name === "v:imagedata") s(a, i);
		else if (a.name === "v:textbox") {
			let e = N(a, "w:txbxContent");
			e && ft(e, t, n, r);
		} else xt.has(a.name) ? o(a, a) : a.name !== "v:shapetype" && o(a, i);
	}, s = (e, n) => {
		let o = yt(n?.attrs.style), s = ue(o.width), c = et(bt(e.attrs.cropleft), bt(e.attrs.croptop), bt(e.attrs.cropright), bt(e.attrs.cropbottom)), l = pt(t, e.attrs["r:id"] ?? e.attrs["o:relid"] ?? e.attrs["r:pict"], e.attrs["r:href"] !== void 0, {
			widthPx: s === void 0 ? void 0 : Math.round(s),
			crop: c,
			alt: n?.attrs.alt,
			link: i
		}, a ? "embedded-object" : void 0);
		if (!l) return;
		if (o.position !== "absolute") {
			r.inline(l);
			return;
		}
		let u = n?.children.find((e) => e.name === "w10:wrap")?.attrs.type, d = o["mso-position-horizontal"], f = "left";
		if (d === "center" || d === "right") f = d;
		else if (d !== "left") {
			let e = ue(o["margin-left"]) ?? 0, n = se(t.page.textWidth), r = e + (s ?? 0) / 2 - n / 2;
			f = Math.abs(r) <= n * .05 ? "center" : r < 0 ? "left" : "right";
		}
		u && u !== "none" || t.warnings.add("image-overlap");
		let p = u === "topAndBottom" || f === "center" ? "none" : f;
		r.figure(at(l, {
			wrap: p,
			align: f
		}, t));
	};
	o(e, void 0);
}
// packages/docx/src/import/fonts.ts
var Ct = /(^|\s)(times|georgia|cambria|garamond|palatino|book antiqua|bookman|century|constantia|baskerville|didot|caslon|minion|sabon|charter|rockwell|perpetua|goudy|bodoni|elephant|linux libertine|mincho|simsun|song|ming|batang)|serif|roman|antiqua/i, wt = /courier|consolas|mono|menlo|monaco|lucida console|source code|fira code|cascadia|terminal|typewriter|fixedsys/i;
function Tt(e) {
	if (!e) return;
	let t = e.split(/[;,]/)[0].trim().replace(/\s+/g, " ");
	if (t && /^[\p{L}\p{N} _-]+$/u.test(t)) return t;
}
function Et(e) {
	return wt.test(e) ? "monospace" : /sans/i.test(e) ? "sans-serif" : Ct.test(e) ? "serif" : "sans-serif";
}
function Dt(e) {
	let t = Tt(e);
	if (t) return `${t.includes(" ") ? `"${t}"` : t}, ${Et(t)}`;
}
function Ot(e, t) {
	return (Tt(e) ?? "").toLowerCase() === (Tt(t) ?? "").toLowerCase();
}
// packages/docx/src/import/styles.ts
var kt = 24;
function At(e, t) {
	if (!t) return e;
	let { borders: n, mar: r, ...i } = t;
	return V(e, i), n && (e.borders = {
		...e.borders,
		...n
	}), r && (e.mar = {
		...e.mar,
		...r
	}), e;
}
function jt(e, t) {
	let { borders: n, cellMar: r, ...i } = t;
	return V(e, i), n && (e.borders = {
		...e.borders,
		...n
	}), r && (e.cellMar = {
		...e.cellMar,
		...r
	}), e;
}
function Mt() {
	return {
		para: {},
		run: {},
		cell: {}
	};
}
function Nt(e, t, n) {
	let r = { ...e }, i = {}, a = ve;
	for (let e of t) if (e) for (let [t, n] of Object.entries(e)) n !== void 0 && (a.includes(t) ? n === !0 && (i[t] = !i[t]) : r[t] = n);
	for (let t of a) r[t] = e[t] === !0 || i[t] === !0;
	return n && V(r, n), delete r.styleId, r;
}
var Pt = class {
	theme;
	defaultsRun;
	defaultsPara;
	defaultParaStyleId;
	defaultTableStyleId;
	raw = /* @__PURE__ */ new Map();
	paraCache = /* @__PURE__ */ new Map();
	charCache = /* @__PURE__ */ new Map();
	tableCache = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.theme = t;
		let n = N(e, "w:docDefaults");
		this.defaultsRun = Te(P(n, "w:rPrDefault", "w:rPr"), t), this.defaultsRun.size ??= 20, this.defaultsPara = De(P(n, "w:pPrDefault", "w:pPr"), t);
		for (let t of e?.children ?? []) {
			if (t.name !== "w:style") continue;
			let e = t.attrs["w:styleId"];
			if (!e) continue;
			let n = t.attrs["w:type"] ?? "paragraph";
			this.raw.set(e, {
				id: e,
				type: n,
				name: F(N(t, "w:name"), "w:val") ?? e,
				basedOn: F(N(t, "w:basedOn"), "w:val"),
				el: t
			});
			let r = t.attrs["w:default"] === "1" || t.attrs["w:default"] === "true";
			r && n === "paragraph" && (this.defaultParaStyleId ??= e), r && n === "table" && (this.defaultTableStyleId ??= e);
		}
		this.defaultParaStyleId ??= this.byName("paragraph", ["normal", "standard"]), this.defaultTableStyleId ??= this.byName("table", ["normal table", "table normal"]);
	}
	byName(e, t) {
		for (let n of this.raw.values()) if (n.type === e && t.includes(n.name.trim().toLowerCase())) return n.id;
	}
	chain(e, t) {
		let n = [], r = /* @__PURE__ */ new Set(), i = e;
		for (; i && !r.has(i) && n.length < kt;) {
			r.add(i);
			let e = this.raw.get(i);
			if (!e || e.type !== t) break;
			n.unshift(e), i = e.basedOn;
		}
		return n;
	}
	paraStyle(e) {
		let t = e !== void 0 && this.raw.get(e)?.type === "paragraph" ? e : this.defaultParaStyleId, n = t ?? "", r = this.paraCache.get(n);
		if (r) return r;
		let i = {
			id: t,
			para: {},
			run: {}
		}, a = this.chain(t, "paragraph");
		for (let e of a) V(i.para, De(N(e.el, "w:pPr"), this.theme)), V(i.run, Te(N(e.el, "w:rPr"), this.theme));
		delete i.para.styleId;
		for (let e = a.length - 1; e >= 0 && i.headingLevel === void 0; e--) {
			let t = a[e].name.trim().toLowerCase(), n = /^heading ([1-9])$/.exec(t);
			if (n) i.headingLevel = Math.min(6, parseInt(n[1], 10));
			else if (t === "title") i.headingLevel = 1;
			else if (t === "subtitle") break;
		}
		for (let e = a.length - 1; e >= 0 && i.role === void 0 && i.headingLevel === void 0; e--) {
			let t = a[e].name.trim().toLowerCase();
			t === "quote" ? i.role = "quote" : t === "caption" ? i.role = "caption" : (t === "code" || a[e].id.toLowerCase() === "code") && (i.role = "code");
		}
		let o = i.para.outlineLvl;
		return i.headingLevel === void 0 && o !== void 0 && o >= 0 && o < 9 && (a.some((e) => e.name.trim().toLowerCase() === "subtitle") || (i.headingLevel = Math.min(6, o + 1))), this.paraCache.set(n, i), i;
	}
	charStyle(e) {
		if (!e) return;
		let t = this.charCache.get(e);
		if (t) return t;
		let n = this.chain(e, "character");
		if (!n.length) return;
		let r = {
			run: {},
			hyperlink: !1,
			code: !1
		};
		for (let e of n) V(r.run, Te(N(e.el, "w:rPr"), this.theme)), (/hyperlink|internet ?link/i.test(e.name) || /hyperlink|internet ?link/i.test(e.id)) && (r.hyperlink = !0), (/^(code ?char|html code|code)$/i.test(e.name.trim()) || /^codechar$/i.test(e.id)) && (r.code = !0);
		return delete r.run.styleId, this.charCache.set(e, r), r;
	}
	tableStyle(e) {
		let t = e !== void 0 && this.raw.get(e)?.type === "table" ? e : this.defaultTableStyleId, n = t ?? "", r = this.tableCache.get(n);
		if (r) return r;
		let i = {
			base: Mt(),
			tbl: {},
			cond: {}
		};
		for (let e of this.chain(t, "table")) {
			jt(i.tbl, Le(N(e.el, "w:tblPr"), this.theme)), this.mergeBlock(i.base, e.el);
			for (let t of e.el.children) {
				if (t.name !== "w:tblStylePr") continue;
				let e = t.attrs["w:type"];
				e && this.mergeBlock(i.cond[e] ??= Mt(), t);
			}
		}
		return delete i.tbl.styleId, this.tableCache.set(n, i), i;
	}
	mergeBlock(e, t) {
		V(e.para, De(N(t, "w:pPr"), this.theme)), V(e.run, Te(N(t, "w:rPr"), this.theme)), At(e.cell, Fe(N(t, "w:tcPr"), this.theme));
	}
	numberingStyleNumId(e) {
		let t = this.raw.get(e);
		if (t) return I(P(t.el, "w:pPr", "w:numPr", "w:numId"), "w:val");
	}
}, Ft = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/, It = /* @__PURE__ */ new Set([
	"wps",
	"wpg",
	"wpc",
	"w14",
	"w15",
	"wp14",
	"a14",
	"w16",
	"w16se",
	"w16cid",
	"w16cex"
]);
function Lt(e) {
	for (let t of e.children) {
		if (t.name !== "mc:Choice") continue;
		let e = (t.attrs.Requires ?? "").split(/\s+/).filter(Boolean);
		if (e.length && e.every((e) => It.has(e))) return t.children;
	}
	return N(e, "mc:Fallback")?.children ?? [];
}
function Rt(e, t, n, r = !1) {
	let i = {
		bold: !!e.bold && !(n.isHeading && (r ? n.levelBoldCs : n.levelBold)),
		italic: !!e.italic,
		underline: !!e.underline,
		strike: !!e.strike || !!e.dstrike,
		vert: e.vertAlign === "superscript" ? "sup" : e.vertAlign === "subscript" ? "sub" : void 0,
		style: {}
	}, a = n.own ? r ? n.own.runCs : n.own.run : void 0;
	if (a && (i.bold &&= !a.bold, i.italic &&= !a.italic, i.underline &&= !a.underline, i.strike &&= !(a.strike || a.dstrike)), t.mode !== "keep") return i;
	let o = a ?? (r ? t.baseRunCs : t.baseRun), s = t.baseFont === "document";
	e.color && e.color !== "auto" && e.color !== o.color && (i.style.color = `#${e.color}`);
	let c = e.highlight && e.highlight !== "none" ? e.highlight : e.shade && e.shade !== "none" ? e.shade : void 0;
	c && (i.style["background-color"] = `#${c}`);
	let l = Dt(e.font);
	return l && (s || !Ot(e.font, o.font)) && (i.style["font-family"] = l), e.size && (s || e.size !== o.size) && (i.style["font-size"] = ce(e.size)), e.spacing && e.spacing !== (o.spacing ?? 0) && (i.style["letter-spacing"] = z(e.spacing)), e.caps && !a?.caps ? i.style["text-transform"] = "uppercase" : e.smallCaps && !e.caps && !a?.smallCaps && (i.style["font-variant"] = "small-caps"), i;
}
function zt(e, t, n, r) {
	let i = +!!r;
	if (!e && !r && t.plain[i]) return t.plain[i];
	let a = e ? Te(e, n.theme) : void 0, o = n.styles.charStyle(a?.styleId);
	if (r && o?.hyperlink) {
		let { color: e, underline: t, ...n } = o.run;
		o = {
			run: n,
			hyperlink: !0,
			code: o.code
		};
	}
	let s = Nt(n.styles.defaultsRun, [
		t.info.tableRun,
		t.info.paraRun,
		o?.run
	], a), c = Rt(s, n, t.info), l = o?.code ? [...r ? [y(r)] : [], _] : void 0, u = {
		hidden: !!s.vanish || !!s.webHidden,
		font: s.font,
		format: c,
		marks: l ?? b(c, r),
		eff: s,
		complexMarks: l
	};
	return !e && !r && (t.plain[i] = u), u;
}
function Bt(e) {
	for (let t = e.fields.length - 1; t >= 0; t--) {
		let n = e.fields[t];
		if (n.phase === "result" && n.link) return n.link;
	}
}
function Vt(e) {
	for (let t of e.fields) if (t.phase === "instr") return !0;
	return !1;
}
function Ht(e, t) {
	let n = e.attrs["w:fldCharType"];
	if (n === "begin") t.fields.push({
		instr: "",
		phase: "instr"
	});
	else if (n === "separate") {
		let e = t.fields[t.fields.length - 1];
		if (!e) return;
		e.phase = "result";
		let n = ct(e.instr);
		n && (e.link = lt(t, n.url, n.anchor, n.title, n.blank));
	} else n === "end" && t.fields.pop();
}
function Ut(e, n) {
	if (!n || !e.linkedAnchors.has(n)) return;
	let r = ot(n);
	if (!e.usedAnchorIds.has(r)) return e.usedAnchorIds.add(r), t("a", {
		id: r,
		"data-kodex": "anchor"
	});
}
function Wt(e, t, n) {
	let r = Ut(t, n);
	r && e.items.push({
		kind: "node",
		node: r,
		marks: []
	});
}
function Gt(e, t, n) {
	let r = "";
	for (let i of e) {
		let e = i.codePointAt(0) ?? 0;
		if (e >= 61440 && e <= 61695) {
			let i = We(t, e);
			i === void 0 && n.warnings.add("symbol"), r += i ?? "□";
		} else r += i;
	}
	return r;
}
function Kt(e) {
	return e.info.code ? "	" : (e.tabs++, " ");
}
function qt(e, t) {
	if (!e.format.style["font-family"]) return e.marks;
	let { "font-family": n, ...r } = e.format.style;
	return b({
		...e.format,
		style: r
	}, t);
}
function Jt(e, n, r, i) {
	let a = N(e, "w:rPr"), o = /* @__PURE__ */ new Map(), s = (e) => {
		let t = o.get(e);
		return t || o.set(e, t = zt(a, n, r, e)), t;
	}, c = (e) => {
		let a = i ?? Bt(r), o = s(a);
		if (!o.hidden) switch (e.name) {
			case "w:t": {
				let t = e.attrs["xml:space"] === "preserve" ? e.text : e.text.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "");
				if (t = t.replace(/[\r\n]/g, " ").replace(/\t/g, () => Kt(n)), !t) return;
				Ue(o.font) && /[\uf000-\uf0ff]/.test(t) ? S(n.items, Gt(t, o.font, r), qt(o, a)) : o.eff.rtl || o.eff.cs || Ft.test(t) ? (o.complexMarks ??= b(Rt(ye(o.eff), r, n.info, !0), a), S(n.items, t, o.complexMarks)) : S(n.items, t, o.marks);
				return;
			}
			case "w:tab":
			case "w:ptab":
				S(n.items, Kt(n), o.marks);
				return;
			case "w:br":
				if (e.attrs["w:type"] === "page") {
					n.env.pageBreaks && n.items.push({ kind: "pageBreak" });
					return;
				}
				n.items.push({
					kind: "node",
					node: t("br"),
					marks: o.marks
				});
				return;
			case "w:cr":
				n.items.push({
					kind: "node",
					node: t("br"),
					marks: o.marks
				});
				return;
			case "w:noBreakHyphen":
				S(n.items, "‑", o.marks);
				return;
			case "w:softHyphen":
				S(n.items, "­", o.marks);
				return;
			case "w:sym": {
				let t = e.attrs["w:font"], i = parseInt(e.attrs["w:char"] ?? "", 16);
				if (!Number.isFinite(i)) return;
				let s = We(t, i);
				s === void 0 && (i >= 57344 && i <= 63743 ? (r.warnings.add("symbol"), s = "□") : s = String.fromCodePoint(i)), S(n.items, s, qt(o, a));
				return;
			}
			case "w:footnoteReference":
			case "w:endnoteReference": {
				if (n.env.inNote) return;
				let i = e.attrs["w:id"], a = i === void 0 ? void 0 : r.notes.reference(e.name === "w:footnoteReference" ? "footnote" : "endnote", i);
				if (a === void 0) return;
				let o = t("sup", {}, [t("a", { href: `#fn-${a}` }, [String(a)])]);
				n.items.push({
					kind: "node",
					node: o,
					marks: []
				});
				return;
			}
			case "w:drawing":
			case "w:pict":
			case "w:object": {
				let t = {
					inline: (e) => n.items.push({
						kind: "image",
						picture: e,
						marks: e.link ? [y(e.link)] : []
					}),
					figure: (e) => n.hoisted.push(e),
					blocks: (e) => n.trailing.push(...e)
				};
				n.drawings++, e.name === "w:drawing" ? vt(e, r, n.env, t, a) : St(e, r, n.env, t, a, e.name === "w:object");
				return;
			}
			case "mc:AlternateContent":
				for (let t of Lt(e)) c(t);
				return;
			case "w:ruby":
				Xt(N(e, "w:rubyBase")?.children ?? [], n, r, i);
				return;
			default: return;
		}
	};
	for (let t of e.children) if (t.name === "w:fldChar") Ht(t, r);
	else if (t.name === "w:instrText") {
		let e = r.fields[r.fields.length - 1];
		e && e.phase === "instr" && (e.instr += t.text);
	} else t.name !== "w:rPr" && !Vt(r) && c(t);
}
function Yt(e, t, n) {
	let r = ae(e, "m:t");
	n.warnings.add("equation", e.name === "m:oMathPara" ? Math.max(1, e.children.filter((e) => e.name === "m:oMath").length) : 1), !Vt(n) && r && S(t.items, r, zt(void 0, t, n, void 0).marks);
}
function Xt(e, t, n, r) {
	for (let i of e) switch (i.name) {
		case "w:r":
			Jt(i, t, n, r);
			break;
		case "w:hyperlink": {
			let e = i.attrs["r:id"], a = e ? n.pkg.rels(n.part).get(e) : void 0, o = lt(n, a?.external ? a.target : void 0, i.attrs["w:anchor"], i.attrs["w:tooltip"], i.attrs["w:tgtFrame"] === "_blank");
			Xt(i.children, t, n, e && !a?.external && !i.attrs["w:anchor"] ? r : o ?? r);
			break;
		}
		case "w:fldSimple": {
			let e = ct(i.attrs["w:instr"] ?? ""), a = e ? lt(n, e.url, e.anchor, e.title, e.blank) : void 0;
			Xt(i.children, t, n, a ?? r);
			break;
		}
		case "w:ins":
		case "w:moveTo":
		case "w:smartTag":
		case "w:customXml":
		case "w:dir":
		case "w:bdo":
			Xt(i.children, t, n, r);
			break;
		case "w:sdt":
			Xt(N(i, "w:sdtContent")?.children ?? [], t, n, r);
			break;
		case "mc:AlternateContent":
			Xt(Lt(i), t, n, r);
			break;
		case "w:bookmarkStart":
			Wt(t, n, i.attrs["w:name"]);
			break;
		case "m:oMath":
		case "m:oMathPara": Yt(i, t, n);
	}
}
function Zt(e, t) {
	let n = "", r = (e) => {
		let n = ct(e), r = n ? ut(n.url, n.anchor) : void 0;
		r && t.add(r);
	}, i = (e) => {
		for (let a of e.children) a.name === "w:hyperlink" ? !a.attrs["r:id"] && a.attrs["w:anchor"] && t.add(a.attrs["w:anchor"]) : a.name === "w:fldSimple" ? r(a.attrs["w:instr"] ?? "") : a.name === "w:instrText" ? n += a.text : a.name === "w:fldChar" && (a.attrs["w:fldCharType"] !== "begin" && r(n), n = ""), a.children.length && i(a);
	};
	i(e);
}
// packages/docx/src/import/tables.ts
var Qt = [
	"top",
	"right",
	"bottom",
	"left"
], $t = {
	top: 0,
	left: 108,
	bottom: 0,
	right: 108
}, en = {
	firstRow: !0,
	lastRow: !1,
	firstCol: !0,
	lastCol: !1,
	hBand: !0,
	vBand: !1
};
function tn(e, t, n) {
	for (let r of e.children) if (r.name === "w:tr") {
		let e = N(r, "w:trPr");
		if (N(e, "w:del")) continue;
		let i = I(N(e, "w:trHeight"), "w:val");
		n.push({
			el: r,
			cells: nn(r, []),
			header: B(N(e, "w:tblHeader")) === !0,
			height: i && i > 0 ? i : void 0,
			gridBefore: Math.max(0, I(N(e, "w:gridBefore"), "w:val") ?? 0),
			gridAfter: Math.max(0, I(N(e, "w:gridAfter"), "w:val") ?? 0),
			borders: Me(N(N(r, "w:tblPrEx"), "w:tblBorders"), t.theme)
		});
	} else if (r.name === "w:sdt") {
		let e = N(r, "w:sdtContent");
		e && tn(e, t, n);
	} else r.name === "w:customXml" || r.name === "w:ins" || r.name === "w:moveTo" ? tn(r, t, n) : r.name === "mc:AlternateContent" && tn({
		name: "",
		attrs: {},
		children: Lt(r),
		text: ""
	}, t, n);
	return n;
}
function nn(e, t) {
	for (let n of e.children) if (n.name === "w:tc") t.push(n);
	else if (n.name === "w:sdt") {
		let e = N(n, "w:sdtContent");
		e && nn(e, t);
	} else (n.name === "w:customXml" || n.name === "w:ins" || n.name === "w:moveTo") && nn(n, t);
	return t;
}
function rn(e) {
	return e.children.filter((e) => e.name !== "w:tcPr");
}
function an(e, t, n) {
	let r = [], i = [], a = t, o = (e) => {
		r.push(e);
		for (let t = e.col; t < e.col + e.colspan; t++) i[e.row][t] = e;
	}, s = (e, t, n) => {
		n > 0 && o({
			row: e,
			col: t,
			colspan: n,
			rowspan: 1,
			props: {},
			merging: !1,
			sides: []
		});
	};
	return e.forEach((e, t) => {
		i[t] = [];
		let r = e.gridBefore;
		s(t, 0, e.gridBefore);
		let c;
		for (let a of e.cells) {
			let e = Fe(N(a, "w:tcPr"), n.theme), s = Math.min(63, e.gridSpan ?? 1);
			if (e.vMerge === "continue" && t > 0) {
				let e = i[t - 1][r];
				if (e && e.merging && e.col === r && e.colspan === s && e.row + e.rowspan === t) {
					e.rowspan++;
					for (let n = r; n < r + s; n++) i[t][n] = e;
					r += s, c = void 0;
					continue;
				}
			}
			if (e.hMerge === "continue" && c && c.props.hMerge !== void 0) {
				c.colspan += s;
				for (let e = r; e < r + s; e++) i[t][e] = c;
				r += s;
				continue;
			}
			let l = {
				row: t,
				col: r,
				colspan: s,
				rowspan: 1,
				tc: a,
				props: e,
				merging: e.vMerge !== void 0,
				sides: []
			};
			o(l), c = l, r += s;
		}
		s(t, r, e.gridAfter), a = Math.max(a, r + e.gridAfter);
	}), e.forEach((e, t) => {
		let n = 0;
		for (; n < a;) {
			if (i[t][n]) {
				n++;
				continue;
			}
			let e = n;
			for (; e < a && !i[t][e];) e++;
			s(t, n, e - n), n = e;
		}
	}), r.sort((e, t) => e.row - t.row || e.col - t.col), {
		cells: r,
		owner: i,
		cols: a
	};
}
function on(e, t) {
	let n = ie(N(e, "w:tblGrid"), "w:gridCol").map((e) => {
		let t = I(e, "w:w");
		return t && t > 0 ? t : void 0;
	});
	n.length = t.cols;
	for (let e of t.cells) e.colspan === 1 && n[e.col] === void 0 && e.props.width && e.props.width > 0 && (n[e.col] = e.props.width);
	let r = n.filter((e) => e !== void 0), i = r.length ? r.reduce((e, t) => e + t, 0) / r.length : 1440;
	return Array.from(n, (e) => e ?? i);
}
function sn(e, t, n, r, i) {
	let a = e.row + e.rowspan - 1, o = e.col + e.colspan - 1, s = r.firstRow && e.row === 0, c = r.lastRow && a === t - 1 && t > 1, l = r.firstCol && e.col === 0, u = r.lastCol && o === n - 1 && n > 1, d = [];
	if (s && l && d.push("nwCell"), s && u && d.push("neCell"), c && l && d.push("swCell"), c && u && d.push("seCell"), u && d.push("lastCol"), l && d.push("firstCol"), c && d.push("lastRow"), s && d.push("firstRow"), r.hBand && !s && !c) {
		let t = Math.max(1, i.tbl.rowBandSize ?? 1), n = Math.floor((e.row - +!!r.firstRow) / t);
		d.push(n % 2 == 0 ? "band1Horz" : "band2Horz");
	}
	if (r.vBand && !l && !u) {
		let t = Math.max(1, i.tbl.colBandSize ?? 1), n = Math.floor((e.col - +!!r.firstCol) / t);
		d.push(n % 2 == 0 ? "band1Vert" : "band2Vert");
	}
	return d.push("wholeTable"), d.filter((e) => i.cond[e] !== void 0);
}
function cn(e, t, n, r, i, a) {
	let o = {
		r0: 0,
		r1: n - 1,
		c0: 0,
		c1: r - 1
	};
	switch (e) {
		case "firstRow": return {
			...o,
			r1: 0
		};
		case "lastRow": return {
			...o,
			r0: n - 1
		};
		case "firstCol": return {
			...o,
			c1: 0
		};
		case "lastCol": return {
			...o,
			c0: r - 1
		};
		case "band1Horz":
		case "band2Horz": {
			let e = Math.max(1, a.tbl.rowBandSize ?? 1), r = +!!i.firstRow, s = r + Math.floor((t.row - r) / e) * e;
			return {
				...o,
				r0: s,
				r1: Math.min(n - 1, s + e - 1)
			};
		}
		case "band1Vert":
		case "band2Vert": {
			let e = Math.max(1, a.tbl.colBandSize ?? 1), n = +!!i.firstCol, s = n + Math.floor((t.col - n) / e) * e;
			return {
				...o,
				c0: s,
				c1: Math.min(r - 1, s + e - 1)
			};
		}
		case "nwCell":
		case "neCell":
		case "swCell":
		case "seCell": return {
			r0: t.row,
			r1: t.row + t.rowspan - 1,
			c0: t.col,
			c1: t.col + t.colspan - 1
		};
		default: return o;
	}
}
function ln(e, t, n, r) {
	if (e) switch (t) {
		case "top": return n.row <= r.r0 ? e.top : e.insideH;
		case "bottom": return n.row + n.rowspan - 1 >= r.r1 ? e.bottom : e.insideH;
		case "left": return n.col <= r.c0 ? e.left : e.insideV;
		default: return n.col + n.colspan - 1 >= r.c1 ? e.right : e.insideV;
	}
}
function un(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = e.border.style !== "none";
	return n === (t.border.style !== "none") ? e.rank === t.rank ? e.border.width === t.border.width || e.border.width > t.border.width ? e : t : e.rank > t.rank ? e : t : n ? e : t;
}
function dn(e, t) {
	let { cells: n, owner: r, cols: i } = e, a = /* @__PURE__ */ new Map();
	n.forEach((e, t) => a.set(e, t));
	let o = n.flatMap((e, t) => [
		t * 4,
		t * 4 + 1,
		t * 4 + 2,
		t * 4 + 3
	]), s = (e) => {
		for (; o[e] !== e;) o[e] = o[o[e]], e = o[e];
		return e;
	}, c = (e, t) => {
		let n = s(e), r = s(t);
		n !== r && (o[Math.max(n, r)] = Math.min(n, r));
	};
	n.forEach((e, n) => {
		let o = e.col + e.colspan;
		if (o < i) for (let i = e.row; i < e.row + e.rowspan && i < t; i++) {
			let e = r[i][o];
			e && c(n * 4 + 1, a.get(e) * 4 + 3);
		}
		let s = e.row + e.rowspan;
		if (s < t) for (let t = e.col; t < e.col + e.colspan; t++) {
			let e = r[s][t];
			e && c(n * 4 + 2, a.get(e) * 4);
		}
	});
	let l = /* @__PURE__ */ new Map();
	n.forEach((e, t) => {
		for (let n = 0; n < 4; n++) {
			let r = s(t * 4 + n);
			l.set(r, un(l.get(r), e.sides[n]));
		}
	}), n.forEach((e, t) => {
		for (let n = 0; n < 4; n++) e.sides[n] = l.get(s(t * 4 + n));
	});
}
function fn(e, t, r) {
	let i = e[e.length - 1], a = e[e.length - 2];
	n(i) && i.tag === "p" && l(i) && !Object.keys(i.attrs).length && n(a) && a.tag === "table" && (!t || e.slice(0, -1).some((e) => n(e) && e.tag === "p")) && (e.pop(), r.stats.paragraphs--);
}
function pn(e) {
	return e.style === "none" ? "none" : `${R(e.width, 1)}px ${e.style} ${e.color}`;
}
function mn(e, t, r) {
	r.warnings.add("table-nesting");
	let i = [];
	for (let a of e) for (let e of a.cells) for (let a of On(rn(e), {
		...t,
		depth: t.depth + 1
	}, r)) n(a) && i.push(a);
	return i;
}
function hn(e, r, i) {
	let a = tn(e, i, []);
	if (!a.length || r.depth > 16) return [];
	if (r.tableDepth >= 2) return mn(a, r, i);
	let o = Le(N(e, "w:tblPr"), i.theme), s = i.styles.tableStyle(o.styleId), l = o.look ?? en, u = ie(N(e, "w:tblGrid"), "w:gridCol").length, d = an(a, u, i), f = new Set(d.cells.filter((e) => e.tc).map((e) => e.row));
	if (f.size < a.length) {
		if (a = a.filter((e, t) => f.has(t)), !a.length) return [];
		d = an(a, u, i);
	}
	let p = a.length, m = d.cols;
	if (!m) return [];
	let h = {
		r0: 0,
		r1: p - 1,
		c0: 0,
		c1: m - 1
	}, g = i.mode === "keep", _ = /* @__PURE__ */ new Map();
	for (let e of d.cells) {
		let t = e.tc ? sn(e, p, m, l, s) : [];
		if (_.set(e, t), !e.tc) continue;
		let n = a[e.row].borders ?? o.borders;
		Qt.forEach((r, i) => {
			let a = e.props.borders?.[r], o = 3;
			if (a || (a = ln(n, r, e, h), o = 2), !a) {
				o = 1;
				for (let n of t) if (a = ln(s.cond[n]?.cell.borders, r, e, cn(n, e, p, m, l, s)), a) break;
				a ??= ln(s.base.cell.borders, r, e, h) ?? ln(s.tbl.borders, r, e, h);
			}
			e.sides[i] = a ? {
				border: a,
				rank: o
			} : void 0;
		});
	}
	dn(d, p);
	let v = d.cells.some((e) => e.sides.some((e) => e !== void 0)), y = 0;
	for (; y < p && a[y].header;) y++;
	!y && l.firstRow && s.cond.firstRow && (y = 1);
	let b = on(e, d), x = b.map((e) => Math.max(1, oe(e))), S = b.reduce((e, t) => e + t, 0) || 1, ee = o.width?.type === "dxa", C = t("table", {
		"data-kodex": "table",
		"data-table-style": !g || !v ? "grid" : void 0,
		"data-header-row": y > 0 || void 0,
		"data-align": o.jc
	});
	o.width?.type === "pct" && o.width.value > 0 ? C.style.width = `${R(Math.min(100, o.width.value))}%` : ee && (C.style.width = `${oe(o.width.value)}px`), o.jc && (C.style["margin-left"] = "auto", C.style["margin-right"] = o.jc === "center" ? "auto" : "0");
	let w = t("colgroup");
	if (ee) for (let e of x) w.children.push(t("col", {}, [], { width: `${e}px` }));
	else {
		let e = 0;
		b.forEach((n, r) => {
			let i = r === b.length - 1 ? Math.round((100 - e) * 100) / 100 : Math.round(n / S * 1e4) / 100;
			e += i, w.children.push(t("col", {}, [], { width: `${R(i)}%` }));
		});
	}
	let T = t("tbody"), E = a.map((e) => {
		let n = t("tr");
		return g && e.height && (n.style.height = `${oe(e.height)}px`), T.children.push(n), n;
	}), D = {
		...$t,
		...s.tbl.cellMar,
		...o.cellMar
	};
	for (let e of d.cells) {
		let a = [..._.get(e) ?? []].reverse(), o = e.row < y ? "th" : "td", l = t(o, {
			colspan: e.colspan > 1 ? String(e.colspan) : void 0,
			rowspan: e.rowspan > 1 ? String(e.rowspan) : void 0,
			"data-colwidth": x.slice(e.col, e.col + e.colspan).join(",")
		});
		if (g) {
			let t = {};
			V(t, {
				shade: s.base.cell.shade,
				vAlign: s.base.cell.vAlign
			});
			let n = {
				...D,
				...s.base.cell.mar
			};
			for (let e of a) {
				let r = s.cond[e].cell;
				V(t, {
					shade: r.shade,
					vAlign: r.vAlign
				}), Object.assign(n, r.mar);
			}
			if (V(t, {
				shade: e.props.shade,
				vAlign: e.props.vAlign
			}), Object.assign(n, e.props.mar), t.shade && t.shade !== "none" && (l.style["background-color"] = `#${t.shade}`), Qt.forEach((t, n) => {
				let r = e.sides[n];
				r ? l.style[`border-${t}`] = pn(r.border) : !e.tc && v && (l.style[`border-${t}`] = "none");
			}), Qt.some((e) => (n[e] ?? 0) !== $t[e]) && e.tc) for (let e of Qt) l.style[`padding-${e}`] = z(Math.max(0, n[e] ?? 0));
			t.vAlign && (l.style["vertical-align"] = t.vAlign);
		}
		if (e.tc) {
			let t = { ...s.base.run }, n = { ...s.base.para };
			for (let e of a) V(t, s.cond[e].run), V(n, s.cond[e].para);
			let o = {
				tableDepth: r.tableDepth + 1,
				tableRun: t,
				tablePara: n,
				pageBreaks: !1,
				inNote: r.inNote,
				depth: r.depth + 1
			};
			l.children = On(rn(e.tc), o, i);
		}
		l.children.some(n) || (i.stats.paragraphs++, l.children = [t("p")]), fn(l.children, !0, i), o === "th" && c(l.children), E[e.row].children.push(l);
	}
	return C.children.push(w, T), i.stats.tables++, [C];
}
// packages/docx/src/import/blocks.ts
function gn() {
	return t("div", { "data-kodex": "page-break" }, [], { "break-after": "page" });
}
function _n(e) {
	return typeof e == "object" && e.tag === "div" && e.attrs["data-kodex"] === "page-break";
}
function vn(e, t) {
	return e === "center" || e === "justify" ? e : e === "end" === t ? "left" : "right";
}
function yn(e, t, n, r) {
	let i = {}, a = !!e.bidi, o = vn(e.align, a);
	if (o !== (r ? vn(r.align, !!r.bidi) : a ? "right" : "left") && (i["text-align"] = o), t.mode !== "keep") return i;
	let s = r ?? t.basePara, c = n ? 0 : Math.max(0, e.indLeft ?? 0), l = Math.max(0, e.indRight ?? 0), u = n ? 0 : e.indFirst ?? 0;
	u < 0 && -u > c && (u = -c), r && (c === Math.max(0, r.indLeft ?? 0) && (c = 0), l === Math.max(0, r.indRight ?? 0) && (l = 0), u === (r.indFirst ?? 0) && (u = 0));
	let d = a ? l : c, f = a ? c : l;
	d > 0 && (i["margin-left"] = z(d)), f > 0 && (i["margin-right"] = z(f)), u !== 0 && (i["text-indent"] = z(u));
	let p = e.beforeAuto ? void 0 : Math.max(0, e.before ?? 0), m = e.afterAuto ? void 0 : Math.max(0, e.after ?? 0);
	if (p !== void 0 && p !== Math.max(0, s.before ?? 0) && (i["margin-top"] = z(p)), m !== void 0 && m !== Math.max(0, s.after ?? 0) && (i["margin-bottom"] = z(m)), e.line !== void 0 && e.line > 0) {
		let t = e.lineRule ?? "auto";
		(e.line !== s.line || t !== (s.lineRule ?? "auto")) && (i["line-height"] = t === "auto" ? R(e.line / 240, 2) : z(e.line));
	}
	return e.shade && e.shade !== "none" && (i["background-color"] = `#${e.shade}`), i;
}
function bn(e) {
	if (e.tag === "figure" && e.attrs["data-kodex"] === "figure") return e.children.some((e) => typeof e != "string" && e.tag === "figcaption") ? void 0 : e;
	if (e.tag === "table") {
		let t = e.children[0];
		return typeof t == "object" && t.tag === "caption" ? void 0 : e;
	}
}
function xn(e, t) {
	let n = "";
	for (let r of e) r.kind === "text" ? n += r.text : r.kind === "node" && r.node.tag === "br" && (n += t);
	return n;
}
function Sn(e) {
	let t = [[]];
	for (let n of e) n.kind === "pageBreak" ? t.push([]) : t[t.length - 1].push(n);
	return t;
}
function Cn(e) {
	let t;
	for (let n of e) if (n.kind === "image") {
		if (t) return;
		t = n;
	} else if (n.kind !== "text" || n.text.trim() !== "") return;
	return t;
}
function wn(e, n, r, i) {
	let a = De(N(e, "w:pPr"), r.theme), o = r.styles.paraStyle(a.styleId), s = a.numId, l = a.ilvl, u = !1;
	s === void 0 && o.para.numId !== void 0 && (s = o.para.numId, l = a.ilvl ?? o.para.ilvl ?? r.numbering.levelForStyle(s, o.id), u = !0), l = Math.min(8, Math.max(0, l ?? 0));
	let d = s ? r.numbering.level(s, l) : void 0, f = {};
	V(f, r.styles.defaultsPara), V(f, n.tablePara), u ? (V(f, d?.para), V(f, o.para)) : (V(f, o.para), V(f, d?.para)), V(f, a);
	let p = o.headingLevel;
	p === void 0 && a.outlineLvl !== void 0 && a.outlineLvl >= 0 && a.outlineLvl < 9 && (p = Math.min(6, a.outlineLvl + 1));
	let m = Nt(r.styles.defaultsRun, [n.tableRun, o.run]), h = p === void 0 ? o.role : void 0, g = i[i.length - 1], _ = h === "caption" && g && !g.list && !g.quote ? bn(g.el) : void 0, v = h === "quote" || _ !== void 0, y = {
		tableRun: n.tableRun,
		paraRun: o.run,
		isHeading: p !== void 0,
		levelBold: !!m.bold,
		levelBoldCs: !!m.boldCs,
		own: v ? {
			run: m,
			runCs: ye(m)
		} : void 0,
		code: h === "code"
	}, x = {
		items: r.carry ?? [],
		hoisted: [],
		trailing: [],
		tabs: 0,
		drawings: 0,
		info: y,
		env: n,
		plain: []
	};
	r.carry = void 0;
	for (let e of r.pendingAnchors.splice(0)) Wt(x, r, e);
	Xt(e.children, x, r);
	let S = !!a.sectPr && n.pageBreaks && r.sectionBreaks.get(a.sectPr) === !0, C = (e, t, n) => {
		i.push({
			el: e,
			list: t,
			quote: n
		});
	};
	if (a.markDeleted) {
		r.carry = x.items;
		for (let e of x.hoisted) C(e);
		for (let e of x.trailing) typeof e != "string" && C(e);
		return;
	}
	if (h === "code") {
		for (let e of x.hoisted) C(e);
		i.push({
			el: t("pre"),
			code: xn(x.items, "\n")
		});
		for (let e of x.trailing) typeof e != "string" && C(e);
		S && C(gn());
		return;
	}
	if (_ && x.items.some((e) => e.kind === "text" && e.text.trim() !== "") && !x.items.some((e) => e.kind === "pageBreak")) {
		_.tag === "figure" ? _.children.push(t("figcaption", {}, ee(x.items, (e) => it(e, r)))) : _.children.unshift(t("caption", {}, [xn(x.items, " ").trim()]));
		for (let e of x.hoisted) C(e);
		for (let e of x.trailing) typeof e != "string" && C(e);
		S && C(gn());
		return;
	}
	let w;
	if (d && s && h !== "quote") {
		let e = Qe(d, l), t = e.kind === "ul" ? [] : r.numbering.advance(s, l), n = r.numbering.listKey(s) ?? `num:${s}`;
		if (e.kind === "literal" || e.kind === "ol" && (p !== void 0 || r.literalLists.has(n))) {
			let e = r.numbering.markerText(s, l, t);
			if (e) {
				let t = b(Rt(m, r, y), void 0);
				x.items.unshift({
					kind: "text",
					text: e + (d.suff === "nothing" ? "" : " "),
					marks: t
				}), r.warnings.add("list-numbering");
			}
		} else if ((e.kind === "ul" || e.kind === "ol") && p === void 0) {
			let i = s;
			w = {
				key: n,
				level: l,
				kind: e.kind,
				styleType: e.styleType,
				value: t[l] ?? 1,
				shapeAt: (t) => {
					let n = r.numbering.level(i, t), a = n ? Qe(n, t) : void 0;
					return a && (a.kind === "ul" || a.kind === "ol") ? a : { kind: e.kind };
				},
				extra: [],
				task: e.kind === "ul" ? e.task : void 0
			};
		}
	}
	if ((x.tabs >= 3 || x.tabs >= 1 && f.leaderTabs) && r.warnings.add("tabs"), f.pageBreakBefore && n.pageBreaks && C(gn()), w) w.extra.push(...x.hoisted);
	else for (let e of x.hoisted) C(e);
	let T = Sn(x.items), E = !w && (x.drawings > 0 || !!a.sectPr), D = h === "quote", O = D ? V(V(V({}, r.styles.defaultsPara), n.tablePara), o.para) : void 0, k = yn(f, r, !!w, O), A = w;
	T.forEach((e, n) => {
		if (n > 0 && C(gn()), !e.length) {
			if (T.length > 1 || E) return;
			if (!A && f.borders && /^[tb]+$/.test(f.borders)) {
				C(t("hr"));
				return;
			}
			r.stats.paragraphs++, C(t("p"), A, D), A = void 0;
			return;
		}
		let i = !A && !D ? Cn(e) : void 0;
		if (i) {
			let e = vn(f.align, !!f.bidi);
			C(at(i.picture, {
				wrap: "none",
				align: e === "justify" ? "left" : e
			}, r));
			return;
		}
		f.borders && r.warnings.add("paragraph-border");
		let a = ee(e, (e) => it(e, r)), o = p !== void 0 && !A ? `h${p}` : "p";
		o !== "p" && c(a), r.stats.paragraphs++, C(t(o, { dir: f.bidi ? "rtl" : void 0 }, a, k), A, D), A = void 0;
	});
	let j = x.trailing.filter((e) => typeof e != "string");
	if (w && !A) w.extra.push(...j);
	else for (let e of j) C(e);
	S && C(gn());
}
function Tn(e, n, r, i) {
	switch (e.name) {
		case "w:p":
			wn(e, n, r, i);
			break;
		case "w:tbl":
			for (let t of hn(e, n, r)) i.push({ el: t });
			break;
		case "w:sdt":
			En(N(e, "w:sdtContent")?.children ?? [], n, r, i);
			break;
		case "w:customXml":
		case "w:ins":
		case "w:moveTo":
		case "w:smartTag":
			En(e.children, n, r, i);
			break;
		case "mc:AlternateContent":
			En(Lt(e), n, r, i);
			break;
		case "w:bookmarkStart":
			e.attrs["w:name"] && r.linkedAnchors.has(e.attrs["w:name"]) && r.pendingAnchors.push(e.attrs["w:name"]);
			break;
		case "m:oMathPara":
		case "m:oMath": {
			let n = ae(e, "m:t");
			r.warnings.add("equation"), n && (r.stats.paragraphs++, i.push({ el: t("p", {}, [n]) }));
			break;
		}
		case "w:altChunk": r.warnings.add("embedded-object");
	}
}
function En(e, t, n, r) {
	for (let i of e) {
		let e = r.length;
		try {
			Tn(i, t, n, r);
		} catch {
			r.length = Math.min(r.length, e), n.warnings.add("block-failed");
		}
	}
}
function Dn(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		for (let i of e.children) {
			if (i.name === "w:p") {
				let e = N(i, "w:pPr"), r = N(e, "w:numPr"), a = t.styles.paraStyle(N(e, "w:pStyle")?.attrs["w:val"]), o = I(N(r, "w:numId"), "w:val"), s = I(N(r, "w:ilvl"), "w:val");
				if (o === void 0 && a.para.numId !== void 0 && (o = a.para.numId, s ??= a.para.ilvl ?? t.numbering.levelForStyle(o, a.id)), o && a.headingLevel === void 0) {
					let e = Math.min(8, Math.max(0, s ?? 0)), r = t.numbering.level(o, e);
					r && Qe(r, e).kind === "literal" && n.add(t.numbering.listKey(o) ?? `num:${o}`);
				}
			}
			i.children.length && r(i);
		}
	};
	for (let t of e) r(t);
	return n;
}
function On(e, n, r) {
	let i = [], a = r.carry;
	r.carry = void 0, En(e, n, r, i);
	let o = r.carry;
	return r.carry = a, o && o.some((e) => e.kind !== "pageBreak") && (r.stats.paragraphs++, i.push({ el: t("p", {}, ee(o, (e) => it(e, r))) })), T(i);
}
// node_modules/fflate/esm/browser.js
var H = Uint8Array, kn = Uint16Array, An = Int32Array, jn = new H([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), Mn = new H([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), Nn = new H([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), Pn = function(e, t) {
	for (var n = new kn(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new An(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, Fn = Pn(jn, 2), In = Fn.b, Ln = Fn.r;
In[28] = 258, Ln[258] = 28;
var Rn = Pn(Mn, 0), zn = Rn.b;
Rn.r;
for (var Bn = new kn(32768), U = 0; U < 32768; ++U) {
	var W = (U & 43690) >> 1 | (U & 21845) << 1;
	W = (W & 52428) >> 2 | (W & 13107) << 2, W = (W & 61680) >> 4 | (W & 3855) << 4, Bn[U] = ((W & 65280) >> 8 | (W & 255) << 8) >> 1;
}
for (var Vn = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new kn(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new kn(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new kn(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[Bn[d] >> c] = l;
	} else for (s = new kn(r), i = 0; i < r; ++i) e[i] && (s[i] = Bn[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), Hn = new H(288), U = 0; U < 144; ++U) Hn[U] = 8;
for (var U = 144; U < 256; ++U) Hn[U] = 9;
for (var U = 256; U < 280; ++U) Hn[U] = 7;
for (var U = 280; U < 288; ++U) Hn[U] = 8;
for (var Un = new H(32), U = 0; U < 32; ++U) Un[U] = 5;
var Wn = /*#__PURE__*/ Vn(Hn, 9, 1), Gn = /*#__PURE__*/ Vn(Un, 5, 1), Kn = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, G = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, qn = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, Jn = function(e) {
	return (e + 7) / 8 | 0;
}, Yn = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new H(e.subarray(t, n));
}, Xn = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], K = function(e, t, n) {
	var r = Error(t || Xn[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, K), !n) throw r;
	return r;
}, Zn = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new H(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new H(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new H(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, p = t.l, m = t.d, h = t.m, g = t.n, _ = i * 8;
	do {
		if (!p) {
			u = G(e, d, 1);
			var v = G(e, d + 1, 3);
			if (d += 3, !v) {
				var y = Jn(d) + 4, b = e[y - 4] | e[y - 3] << 8, x = y + b;
				if (x > i) {
					c && K(0);
					break;
				}
				s && l(f + b), n.set(e.subarray(y, x), f), t.b = f += b, t.p = d = x * 8, t.f = u;
				continue;
			}
			if (v == 1) p = Wn, m = Gn, h = 9, g = 5;
			else if (v == 2) {
				var S = G(e, d, 31) + 257, ee = G(e, d + 10, 15) + 4, C = S + G(e, d + 5, 31) + 1;
				d += 14;
				for (var w = new H(C), T = new H(19), E = 0; E < ee; ++E) T[Nn[E]] = G(e, d + E * 3, 7);
				d += ee * 3;
				for (var D = Kn(T), O = (1 << D) - 1, k = Vn(T, D, 1), E = 0; E < C;) {
					var A = k[G(e, d, O)];
					d += A & 15;
					var y = A >> 4;
					if (y < 16) w[E++] = y;
					else {
						var j = 0, te = 0;
						for (y == 16 ? (te = 3 + G(e, d, 3), d += 2, j = w[E - 1]) : y == 17 ? (te = 3 + G(e, d, 7), d += 3) : y == 18 && (te = 11 + G(e, d, 127), d += 7); te--;) w[E++] = j;
					}
				}
				var ne = w.subarray(0, S), M = w.subarray(S);
				h = Kn(ne), g = Kn(M), p = Vn(ne, h, 1), m = Vn(M, g, 1);
			} else K(1);
			if (d > _) {
				c && K(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var re = (1 << h) - 1, N = (1 << g) - 1, ie = d;; ie = d) {
			var j = p[qn(e, d) & re], P = j >> 4;
			if (d += j & 15, d > _) {
				c && K(0);
				break;
			}
			if (j || K(2), P < 256) n[f++] = P;
			else if (P == 256) {
				ie = d, p = null;
				break;
			} else {
				var F = P - 254;
				if (P > 264) {
					var E = P - 257, I = jn[E];
					F = G(e, d, (1 << I) - 1) + In[E], d += I;
				}
				var L = m[qn(e, d) & N], ae = L >> 4;
				L || K(3), d += L & 15;
				var M = zn[ae];
				if (ae > 3) {
					var I = Mn[ae];
					M += qn(e, d) & (1 << I) - 1, d += I;
				}
				if (d > _) {
					c && K(0);
					break;
				}
				s && l(f + 131072);
				var R = f + F;
				if (f < M) {
					var z = a - M, oe = Math.min(M, R);
					for (z + f < 0 && K(3); f < oe; ++f) n[f] = r[z + f];
				}
				for (; f < R; ++f) n[f] = n[f - M];
			}
		}
		t.l = p, t.p = ie, t.b = f, t.f = u, p && (u = 1, t.m = h, t.d = m, t.n = g);
	} while (!u);
	return f != n.length && o ? Yn(n, 0, f) : n.subarray(0, f);
}, Qn = /*#__PURE__*/ new H(0), q = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, J = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, $n = function(e, t) {
	return J(e, t) + J(e, t + 4) * 4294967296;
};
function er(e, t) {
	return Zn(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var tr = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	tr.decode(Qn, { stream: !0 });
} catch {}
var nr = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: Yn(e, n - 1)
		};
		i ? i == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : i & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
	}
};
function rr(e, t) {
	if (t) {
		for (var n = "", r = 0; r < e.length; r += 16384) n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
		return n;
	}
	if (tr) return tr.decode(e);
	var i = nr(e), a = i.s, n = i.r;
	return n.length && K(8), a;
}
var ir = function(e, t) {
	return t + 30 + q(e, t + 26) + q(e, t + 28);
}, ar = function(e, t, n) {
	var r = q(e, t + 28), i = q(e, t + 30), a = rr(e.subarray(t + 46, t + 46 + r), !(q(e, t + 8) & 2048)), o = t + 46 + r, s = or(e, o, i, n, J(e, t + 20), J(e, t + 24), J(e, t + 42)), c = s[0], l = s[1], u = s[2];
	return [
		q(e, t + 10),
		c,
		l,
		a,
		o + i + q(e, t + 32),
		u
	];
}, or = function(e, t, n, r, i, a, o) {
	var s = i == 0xffffffff, c = a == 0xffffffff, l = o == 0xffffffff, u = t + n, d = s + c + l;
	if (r && d) {
		for (; t + 4 < u; t += 4 + q(e, t + 2)) if (q(e, t) == 1) return [
			s ? $n(e, t + 4 + 8 * c) : i,
			c ? $n(e, t + 4) : a,
			l ? $n(e, t + 4 + 8 * (c + s)) : o,
			1
		];
		r < 2 && K(13);
	}
	return [
		i,
		a,
		o,
		0
	];
};
function sr(e, t) {
	for (var n = {}, r = e.length - 22; J(e, r) != 0x6054b50; --r) (!r || e.length - r > 65558) && K(13);
	var i = q(e, r + 8);
	if (!i) return {};
	var a = J(e, r + 16), o = J(e, r - 20) == 0x7064b50;
	if (o) {
		var s = J(e, r - 12);
		o = J(e, s) == 0x6064b50, o && (i = J(e, s + 32), a = J(e, s + 48));
	}
	for (var c = t && t.filter, l = 0; l < i; ++l) {
		var u = ar(e, a, o), d = u[0], f = u[1], p = u[2], m = u[3], h = u[4], g = ir(e, u[5]);
		a = h, (!c || c({
			name: m,
			size: f,
			originalSize: p,
			compression: d
		})) && (d ? d == 8 ? n[m] = er(e.subarray(g, g + f), { out: new H(p) }) : K(14, "unknown compression type " + d) : n[m] = Yn(e, g, g + f));
	}
	return n;
}
// packages/docx/src/import/container.ts
var Y = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.name = "DocxImportError", this.code = e;
	}
}, X = {
	oldDoc: "This looks like an older Word document (.doc). Open it in Word, choose Save As, pick \"Word Document (.docx)\" and try again.",
	notWord: "This file is not a Word document. Please choose a .docx file.",
	encrypted: "This document is protected with a password. Remove the password in Word and try again.",
	corrupt: "This Word document appears to be damaged and could not be opened."
}, cr = [
	208,
	207,
	17,
	224,
	161,
	177,
	26,
	225
], lr = 0xc800000, ur = 629145600;
function dr(e, t) {
	if (e.length < t.length) return !1;
	for (let n = 0; n < t.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function fr(e, t) {
	let n = t.charCodeAt(0);
	e: for (let r = 0; r + t.length * 2 <= e.length; r++) if (e[r] === n && e[r + 1] === 0) {
		for (let n = 1; n < t.length; n++) if (e[r + n * 2] !== t.charCodeAt(n) || e[r + n * 2 + 1] !== 0) continue e;
		return !0;
	}
	return !1;
}
function pr(e) {
	let t = [];
	for (let n of e.split("/")) n && n !== "." && (n === ".." ? t.pop() : t.push(n));
	return t.join("/");
}
var mr = class {
	files = /* @__PURE__ */ new Map();
	lower = /* @__PURE__ */ new Map();
	xmlCache = /* @__PURE__ */ new Map();
	relCache = /* @__PURE__ */ new Map();
	overrides = /* @__PURE__ */ new Map();
	defaults = /* @__PURE__ */ new Map();
	mainPath;
	constructor(e) {
		if (dr(e, cr)) throw fr(e, "EncryptedPackage") ? new Y("encrypted", X.encrypted) : new Y("not-docx", X.oldDoc);
		if (!(e.length >= 4 && e[0] === 80 && e[1] === 75)) throw new Y("not-docx", X.notWord);
		let t = 0, n;
		try {
			n = sr(e, { filter: (e) => /^word\/embeddings\//i.test(e.name) || /\.bin$/i.test(e.name) || e.originalSize > lr ? !1 : (t += e.originalSize, t <= ur) });
		} catch {
			throw new Y("corrupt", X.corrupt);
		}
		for (let e of Object.keys(n)) {
			let t = pr(e.replace(/\\/g, "/"));
			this.files.set(t, n[e]), this.lower.set(t.toLowerCase(), t);
		}
		this.readContentTypes();
		let r = [...this.rels("").values()].find((e) => e.type === "officeDocument" && !e.external), i = r?.target ?? "word/document.xml";
		if (!this.has(i)) throw r && /^word\//i.test(i) ? new Y("corrupt", X.corrupt) : new Y("not-docx", X.notWord);
		let a = this.contentType(i) ?? "";
		if (/spreadsheetml|presentationml|drawingml\.diagram|visio/i.test(a)) throw new Y("not-docx", X.notWord);
		this.mainPath = this.resolveKey(i) ?? i;
		let o = this.xml(this.mainPath);
		if (!o) throw new Y("corrupt", X.corrupt);
		if (o.name !== "w:document") throw new Y("not-docx", X.notWord);
	}
	resolveKey(e) {
		let t = pr(e);
		if (this.files.has(t)) return t;
		let n = this.lower.get(t.toLowerCase());
		if (n) return n;
		if (t.indexOf("%") >= 0) try {
			let e = decodeURIComponent(t);
			return this.files.has(e) ? e : this.lower.get(e.toLowerCase());
		} catch {
			return;
		}
	}
	has(e) {
		return this.resolveKey(e) !== void 0;
	}
	read(e) {
		let t = this.resolveKey(e);
		return t === void 0 ? void 0 : this.files.get(t);
	}
	xml(e) {
		let t = this.resolveKey(e);
		if (t === void 0) return;
		let n = this.xmlCache.get(t);
		if (n !== void 0) return n ?? void 0;
		let r = null;
		try {
			r = M(re(this.files.get(t)));
		} catch {
			r = null;
		}
		return this.xmlCache.set(t, r), r ?? void 0;
	}
	readContentTypes() {
		let e = this.xml("[Content_Types].xml");
		if (e) for (let t of e.children) t.name === "ct:Override" && t.attrs.PartName ? this.overrides.set(pr(t.attrs.PartName).toLowerCase(), t.attrs.ContentType ?? "") : t.name === "ct:Default" && t.attrs.Extension && this.defaults.set(t.attrs.Extension.toLowerCase(), t.attrs.ContentType ?? "");
	}
	contentType(e) {
		let t = pr(e).toLowerCase(), n = this.overrides.get(t);
		if (n) return n;
		let r = t.lastIndexOf(".");
		return r >= 0 ? this.defaults.get(t.slice(r + 1)) : void 0;
	}
	rels(e) {
		let t = this.relCache.get(e);
		if (t) return t;
		let n = /* @__PURE__ */ new Map(), r = e.lastIndexOf("/"), i = r >= 0 ? e.slice(0, r) : "", a = r >= 0 ? e.slice(r + 1) : e, o = e === "" ? "_rels/.rels" : `${i ? `${i}/` : ""}_rels/${a}.rels`, s = this.xml(o);
		if (s) for (let e of s.children) {
			if (e.name !== "rel:Relationship" || !e.attrs.Id) continue;
			let t = e.attrs.Target ?? "", r = e.attrs.TargetMode === "External", a = (e.attrs.Type ?? "").replace(/^.*\//, ""), o = r ? t : t.startsWith("/") ? pr(t) : pr(`${i}/${t}`);
			n.set(e.attrs.Id, {
				id: e.attrs.Id,
				type: a,
				target: o,
				external: r
			});
		}
		return this.relCache.set(e, n), n;
	}
	related(e, t) {
		for (let n of this.rels(e).values()) if (n.type === t && !n.external && this.has(n.target)) return n.target;
	}
}, hr = {
	png: "image/png",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	bmp: "image/bmp",
	tiff: "image/tiff",
	emf: "image/x-emf",
	wmf: "image/x-wmf",
	svg: "image/svg+xml",
	unknown: "application/octet-stream"
};
function Z(e, t, n) {
	if (t + n.length > e.length) return !1;
	for (let r = 0; r < n.length; r++) if (e[t + r] !== n.charCodeAt(r)) return !1;
	return !0;
}
function gr(e) {
	if (e.length >= 8 && e[0] === 137 && Z(e, 1, "PNG")) return "png";
	if (e.length >= 3 && e[0] === 255 && e[1] === 216 && e[2] === 255) return "jpeg";
	if (Z(e, 0, "GIF87a") || Z(e, 0, "GIF89a")) return "gif";
	if (Z(e, 0, "RIFF") && Z(e, 8, "WEBP")) return "webp";
	if (Z(e, 0, "BM") && e.length >= 26) return "bmp";
	if (Z(e, 0, "II") && e[2] === 42 && e[3] === 0 || Z(e, 0, "MM") && e[2] === 0 && e[3] === 42) return "tiff";
	if (e.length >= 44 && e[0] === 1 && e[1] === 0 && e[2] === 0 && e[3] === 0 && Z(e, 40, " EMF")) return "emf";
	if (e.length >= 4 && e[0] === 215 && e[1] === 205 && e[2] === 198 && e[3] === 154 || e.length >= 6 && (e[0] === 1 || e[0] === 2) && e[1] === 0 && e[2] === 9 && e[3] === 0) return "wmf";
	let t = new TextDecoder("utf-8").decode(e.subarray(0, Math.min(e.length, 512))).replace(/^\ufeff/, "");
	return /^\s*(<\?xml[^>]*\?>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(t) ? "svg" : "unknown";
}
var _r = (e, t) => e[t] << 8 | e[t + 1], vr = (e, t) => e[t] | e[t + 1] << 8, yr = (e, t) => (e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0, br = (e, t) => (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0, xr = (e, t) => e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24;
function Sr(e, t, n) {
	if (n < 14 || !Z(e, t, "Exif\0\0")) return 1;
	let r = t + 6, i = t + n, a = Z(e, r, "II");
	if (!a && !Z(e, r, "MM")) return 1;
	let o = (t) => a ? vr(e, t) : _r(e, t), s = r + ((t) => a ? br(e, t) : yr(e, t))(r + 4);
	if (s + 2 > i) return 1;
	let c = o(s);
	for (let e = 0; e < c; e++) {
		let t = s + 2 + e * 12;
		if (t + 12 > i) return 1;
		if (o(t) === 274) {
			let e = o(t + 8);
			return e >= 1 && e <= 8 ? e : 1;
		}
	}
	return 1;
}
function Cr(e) {
	let t = 2, n = 1;
	for (; t + 4 <= e.length;) {
		if (e[t] !== 255) {
			t++;
			continue;
		}
		let r = e[t + 1];
		if (r === 255) {
			t++;
			continue;
		}
		if (r >= 208 && r <= 217 || r === 1) {
			t += 2;
			continue;
		}
		let i = _r(e, t + 2);
		if (i < 2) return;
		if (r === 225 && (n = Sr(e, t + 4, i - 2)), r >= 192 && r <= 207 && r !== 196 && r !== 200 && r !== 204) {
			if (t + 9 > e.length) return;
			let r = _r(e, t + 5), i = _r(e, t + 7);
			return n >= 5 ? {
				width: r,
				height: i
			} : {
				width: i,
				height: r
			};
		}
		t += 2 + i;
	}
}
function wr(e) {
	if (!(e.length < 30)) {
		if (Z(e, 12, "VP8 ")) return {
			width: vr(e, 26) & 16383,
			height: vr(e, 28) & 16383
		};
		if (Z(e, 12, "VP8L")) {
			let t = br(e, 21);
			return {
				width: (t & 16383) + 1,
				height: (t >>> 14 & 16383) + 1
			};
		}
		if (Z(e, 12, "VP8X")) return {
			width: 1 + (e[24] | e[25] << 8 | e[26] << 16),
			height: 1 + (e[27] | e[28] << 8 | e[29] << 16)
		};
	}
}
function Tr(e, t = gr(e)) {
	let n;
	try {
		switch (t) {
			case "png":
				e.length >= 24 && (n = {
					width: yr(e, 16),
					height: yr(e, 20)
				});
				break;
			case "jpeg":
				n = Cr(e);
				break;
			case "gif":
				e.length >= 10 && (n = {
					width: vr(e, 6),
					height: vr(e, 8)
				});
				break;
			case "webp":
				n = wr(e);
				break;
			case "bmp": e.length >= 26 && (n = br(e, 14) === 12 ? {
				width: vr(e, 18),
				height: vr(e, 20)
			} : {
				width: Math.abs(xr(e, 18)),
				height: Math.abs(xr(e, 22))
			});
		}
	} catch {
		return;
	}
	if (n && n.width > 0 && n.height > 0) return n;
}
// packages/docx/src/import/images.ts
var Er = /* @__PURE__ */ new Set([
	"png",
	"jpeg",
	"gif",
	"webp",
	"bmp"
]), Dr = /* @__PURE__ */ new Set([
	"image/png",
	"image/jpeg",
	"image/gif",
	"image/webp",
	"image/avif"
]), Or = 4;
function kr(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e[n], t = Math.imul(t, 16777619);
	return t >>> 0;
}
function Ar(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
var jr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function Mr(e) {
	let t = [], n = "";
	for (let r = 0; r < e.length; r += 3) {
		let i = e[r], a = r + 1 < e.length ? e[r + 1] : 0, o = r + 2 < e.length ? e[r + 2] : 0;
		n += jr[i >> 2] + jr[(i & 3) << 4 | a >> 4], n += r + 1 < e.length ? jr[(a & 15) << 2 | o >> 6] : "=", n += r + 2 < e.length ? jr[o & 63] : "=", n.length >= 8192 && (t.push(n), n = "");
	}
	return t.push(n), t.join("");
}
function Nr(e) {
	if (typeof e != "string" || !e.trim()) return !1;
	let t = /^\s*([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(e);
	if (!t) return !0;
	let n = t[1].toLowerCase();
	return n === "http" || n === "https" || /^data:image\/(png|jpeg|gif|webp|avif);base64,/i.test(e);
}
var Pr = class {
	byPart = /* @__PURE__ */ new Map();
	byHash = /* @__PURE__ */ new Map();
	entries = [];
	lookup(e, t, n) {
		let r = n ? e.rels(t).get(n) : void 0;
		if (!r) return { problem: "image-missing" };
		if (r.external) return { problem: "image-linked" };
		let i = this.byPart.get(r.target);
		if (i) return i;
		let a = this.load(e, r.target);
		return this.byPart.set(r.target, a), a;
	}
	load(e, t) {
		let n = e.read(t);
		if (!n || !n.length) return { problem: "image-missing" };
		let r = gr(n);
		if (!Er.has(r)) return { problem: `image-unsupported-${r}` };
		let i = kr(n), a = this.byHash.get(i) ?? [], o = a.find((e) => Ar(e.bytes, n));
		if (o) return { entry: o };
		let s = Tr(n, r), c = {
			bytes: n,
			format: r,
			contentType: hr[r],
			name: t.slice(t.lastIndexOf("/") + 1),
			width: s?.width,
			height: s?.height,
			uses: []
		};
		return a.push(c), this.byHash.set(i, a), this.entries.push(c), { entry: c };
	}
	async finalize(e, t) {
		let n = this.entries.filter((e) => e.uses.length), r = n.length, i = 0, a = 0;
		r && e.onProgress?.(0, r);
		let o = async (n) => {
			try {
				let r = {
					bytes: n.bytes,
					contentType: n.contentType,
					name: n.name,
					width: n.width,
					height: n.height
				};
				if (e.transformImage && (r = await e.transformImage(r)), !r || !(r.bytes instanceof Uint8Array)) throw Error("transformImage returned no image");
				let i;
				if (e.uploadImage) i = await e.uploadImage(r);
				else if (Dr.has(r.contentType)) i = `data:${r.contentType};base64,${Mr(r.bytes)}`;
				else {
					t.add(`image-unsupported-${n.format}`, n.uses.length);
					for (let e of n.uses) e.fail();
					return;
				}
				if (!Nr(i)) throw Error("uploadImage returned an unusable URL");
				let o = (r.bytes === n.bytes ? void 0 : Tr(r.bytes)) ?? (r.width && r.height ? {
					width: Math.round(r.width),
					height: Math.round(r.height)
				} : void 0);
				for (let e of n.uses) e.place(i, o);
				a += n.uses.length;
			} catch {
				t.add("image-upload-failed", n.uses.length);
				for (let e of n.uses) e.fail();
			} finally {
				i++;
				try {
					e.onProgress?.(i, r);
				} catch {}
			}
		}, s = 0;
		return await Promise.all(Array.from({ length: Math.min(Or, r) }, async () => {
			for (; s < n.length;) await o(n[s++]);
		})), a;
	}
}, Fr = /* @__PURE__ */ new Set([
	"br",
	"img",
	"hr"
]);
function Ir(e) {
	for (; e.length;) {
		let t = e[0];
		if (typeof t == "string") {
			let n = t.replace(/^[\s\u00a0\u2003]+/, "");
			if (n) return e[0] = n, !0;
			e.shift();
		} else {
			if (Fr.has(t.tag) || t.attrs["data-kodex"] || Ir(t.children)) return !0;
			e.shift();
		}
	}
	return !1;
}
var Lr = class {
	parts;
	order = [];
	numbers = /* @__PURE__ */ new Map();
	constructor(e) {
		this.parts = e;
	}
	reference(e, t) {
		let n = `${e}:${t}`, r = this.numbers.get(n);
		if (r !== void 0) return r;
		let i = this.parts[e]?.root.children.find((n) => {
			if (n.name !== `w:${e}` || n.attrs["w:id"] !== t) return !1;
			let r = n.attrs["w:type"];
			return !r || r === "normal";
		});
		if (i) return this.order.push({
			kind: e,
			el: i
		}), this.numbers.set(n, this.order.length), this.order.length;
	}
	build(e) {
		if (!this.order.length) return [];
		let r = t("ol"), i = e.part, a = e.fields;
		return this.order.forEach((i, a) => {
			e.part = this.parts[i.kind].path, e.fields = [];
			let o = [];
			try {
				o = On(i.el.children, {
					tableDepth: 0,
					pageBreaks: !1,
					inNote: !0,
					depth: 0
				}, e).filter(n);
			} catch {
				e.warnings.add("block-failed");
			}
			let s = t("a", {
				id: `fn-${a + 1}`,
				"data-kodex": "anchor"
			}), c = o[0];
			c && c.tag === "p" ? (Ir(c.children), c.children.unshift(s)) : (e.stats.paragraphs++, o.unshift(t("p", {}, [s]))), r.children.push(t("li", {}, o));
		}), e.part = i, e.fields = a, e.stats.footnotes = this.order.length, [t("hr"), r];
	}
}, Q = (e, t, n) => e === 1 ? t : n.replace("{n}", String(e)), Rr = (e) => (t) => Q(t, `1 picture in ${e} format could not be displayed`, `{n} pictures in ${e} format could not be displayed`), zr = {
	"image-unsupported-emf": Rr("EMF"),
	"image-unsupported-wmf": Rr("WMF"),
	"image-unsupported-tiff": Rr("TIFF"),
	"image-unsupported-svg": Rr("SVG"),
	"image-unsupported-bmp": Rr("BMP"),
	"image-unsupported-unknown": (e) => Q(e, "1 picture is in a format that could not be displayed", "{n} pictures are in a format that could not be displayed"),
	"image-missing": (e) => Q(e, "1 picture was missing from the file", "{n} pictures were missing from the file"),
	"image-linked": (e) => Q(e, "1 picture is linked from another location rather than stored in the document, and was not imported", "{n} pictures are linked from another location rather than stored in the document, and were not imported"),
	"image-upload-failed": (e) => Q(e, "1 picture could not be saved", "{n} pictures could not be saved"),
	"image-overlap": (e) => Q(e, "1 picture placed in front of or behind the text was moved next to the text", "{n} pictures placed in front of or behind the text were moved next to the text"),
	equation: (e) => Q(e, "1 equation was converted to plain text", "{n} equations were converted to plain text"),
	smartart: (e) => Q(e, "1 SmartArt diagram could not be imported", "{n} SmartArt diagrams could not be imported"),
	chart: (e) => Q(e, "1 chart could not be imported", "{n} charts could not be imported"),
	shape: (e) => Q(e, "1 drawn shape was left out", "{n} drawn shapes were left out"),
	"embedded-object": (e) => Q(e, "1 embedded object (such as a spreadsheet) could not be imported", "{n} embedded objects (such as spreadsheets) could not be imported"),
	"text-box": (e) => Q(e, "1 text box was turned into ordinary paragraphs", "{n} text boxes were turned into ordinary paragraphs"),
	tabs: (e) => Q(e, "1 paragraph lines its text up with tab stops and may look different", "{n} paragraphs line their text up with tab stops and may look different"),
	"header-footer": () => "Page headers and footers were not imported",
	"list-numbering": (e) => Q(e, "1 numbered paragraph uses a numbering style that cannot be kept as an automatic list; its number was written as plain text", "{n} numbered paragraphs use a numbering style that cannot be kept as an automatic list; their numbers were written as plain text"),
	"table-nesting": (e) => Q(e, "1 table nested more than two levels deep was turned into paragraphs", "{n} tables nested more than two levels deep were turned into paragraphs"),
	"paragraph-border": (e) => Q(e, "1 paragraph had a border that was removed", "{n} paragraphs had borders that were removed"),
	symbol: (e) => Q(e, "1 special symbol could not be converted", "{n} special symbols could not be converted"),
	"block-failed": (e) => Q(e, "1 part of the document could not be read", "{n} parts of the document could not be read")
}, Br = class {
	counts = /* @__PURE__ */ new Map();
	add(e, t = 1) {
		t <= 0 || this.counts.set(e, (this.counts.get(e) ?? 0) + t);
	}
	list() {
		return [...this.counts].map(([e, t]) => ({
			code: e,
			count: t,
			message: (zr[e] ?? (() => e))(t)
		}));
	}
}, Vr = /* @__PURE__ */ new Set([
	"br",
	"hr",
	"img",
	"col"
]), Hr = /^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+)\s*\))$/, Ur = /^-?(\d+\.?\d*|\.\d+)(px|pt|pc|in|cm|mm|rem|em|%)$/, Wr = /* @__PURE__ */ new Set([
	"p",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"blockquote",
	"pre",
	"hr",
	"div",
	"ul",
	"ol",
	"figure",
	"table",
	"video",
	"audio",
	"details"
]), Gr = /* @__PURE__ */ new Set([
	"strong",
	"em",
	"u",
	"s",
	"code",
	"sub",
	"sup"
]);
function Kr(e) {
	return e.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (e, t) => t[0] === "#" ? String.fromCodePoint(t[1] === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10)) : {
		amp: "&",
		lt: "<",
		gt: ">",
		quot: "\"",
		apos: "'",
		nbsp: "\xA0"
	}[t] ?? e);
}
function qr(e, t) {
	let n = {
		tag: "#root",
		attrs: /* @__PURE__ */ new Map(),
		children: []
	}, r = [n], i = 0, a = () => r[r.length - 1];
	for (; i < e.length;) {
		let n = e.indexOf("<", i), o = e.slice(i, n < 0 ? e.length : n);
		if (o && (o.includes(">") && t.push("unescaped \">\" in text"), /&(?!(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);)/.test(o) && t.push("unescaped \"&\" in text"), a().children.push(Kr(o))), n < 0) break;
		if (e.startsWith("<!--", n)) {
			t.push("comments are not allowed");
			let r = e.indexOf("-->", n);
			i = r < 0 ? e.length : r + 3;
			continue;
		}
		let s = e.indexOf(">", n);
		if (s < 0) {
			t.push("unterminated tag");
			break;
		}
		let c = e.slice(n + 1, s);
		if (i = s + 1, c.startsWith("/")) {
			let e = c.slice(1).trim();
			if (r.length < 2 || a().tag !== e) {
				t.push(`unexpected </${e}>`);
				continue;
			}
			r.pop();
			continue;
		}
		let l = /^([a-zA-Z][a-zA-Z0-9]*)/.exec(c);
		if (!l) {
			t.push(`malformed tag <${c.slice(0, 20)}>`);
			continue;
		}
		let u = {
			tag: l[1],
			attrs: /* @__PURE__ */ new Map(),
			children: []
		};
		l[1] !== l[1].toLowerCase() && t.push(`tag <${l[1]}> is not lower case`);
		let d = c.slice(l[1].length), f = /\s+([^\s=/"'<>]+)(?:="([^"]*)")?/y, p = 0;
		for (;;) {
			f.lastIndex = p;
			let e = f.exec(d);
			if (!e) break;
			p = f.lastIndex, u.attrs.has(e[1]) && t.push(`duplicate attribute ${e[1]} on <${u.tag}>`), e[2] !== void 0 && /[<>]/.test(e[2]) && t.push(`unescaped angle bracket in attribute ${e[1]}`), u.attrs.set(e[1], e[2] === void 0 || Kr(e[2]));
		}
		d.slice(p).trim() !== "" && t.push(`malformed attributes on <${u.tag}>: ${d.slice(p).trim().slice(0, 30)}`), a().children.push(u), Vr.has(u.tag) || r.push(u);
	}
	return r.length > 1 && t.push(`unclosed <${a().tag}>`), n;
}
var Jr = class {
	problems;
	ids = /* @__PURE__ */ new Set();
	constructor(e) {
		this.problems = e;
	}
	fail(e) {
		this.problems.push(e);
	}
	str(e, t) {
		let n = e.attrs.get(t);
		return typeof n == "string" ? n : void 0;
	}
	attrs(e, t) {
		for (let n of e.attrs.keys()) /^on/i.test(n) ? this.fail(`event handler attribute ${n} on <${e.tag}>`) : t.includes(n) || this.fail(`attribute ${n} is not allowed on <${e.tag}>`);
	}
	style(e, t) {
		let n = /* @__PURE__ */ new Map(), r = e.attrs.get("style");
		if (r === void 0) return n;
		if (r === !0 || r.trim() === "") return this.fail(`empty style attribute on <${e.tag}>`), n;
		/url\(|expression\(|position|z-index|var\(/i.test(r) && this.fail(`forbidden construct in style of <${e.tag}>: ${r}`);
		for (let i of r.split(";")) {
			if (!i.trim()) continue;
			let r = i.indexOf(":"), a = r < 0 ? i.trim() : i.slice(0, r).trim(), o = r < 0 ? "" : i.slice(r + 1).trim(), s = t[a];
			s ? s(o) || this.fail(`bad value for ${a} on <${e.tag}>: "${o}"`) : this.fail(`style property ${a} is not allowed on <${e.tag}>`), n.has(a) && this.fail(`duplicate style property ${a} on <${e.tag}>`), n.set(a, o);
		}
		return n;
	}
	url(e, t, n) {
		if (e === void 0 || e === "") {
			this.fail(`${t} is empty`);
			return;
		}
		let r = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(e.trim());
		if (!r) return;
		let i = r[1].toLowerCase();
		i !== "http" && i !== "https" && (n || i !== "mailto" && i !== "tel") && (n && /^data:image\/(png|jpeg|gif|webp|avif);base64,[A-Za-z0-9+/=]*$/.test(e) || this.fail(`${t} uses a URL that is not allowed: ${e.slice(0, 60)}`));
	}
	blocks(e, t, n) {
		for (let r of e) typeof r == "string" ? r.trim() !== "" && this.fail(`text directly inside ${t}: "${r.slice(0, 30)}"`) : this.block(r, t, n);
	}
	block(e, t, n) {
		if (!Wr.has(e.tag)) this.fail(`<${e.tag}> is not a block element (inside ${t})`);
		else switch (e.tag) {
			case "p":
			case "h1":
			case "h2":
			case "h3":
			case "h4":
			case "h5":
			case "h6":
				this.attrs(e, [
					"style",
					"dir",
					"class"
				]), e.attrs.has("dir") && !["ltr", "rtl"].includes(this.str(e, "dir") ?? "") && this.fail(`bad dir on <${e.tag}>`), this.style(e, {
					"text-align": (e) => [
						"left",
						"center",
						"right",
						"justify"
					].includes(e),
					"margin-left": $,
					"margin-right": $,
					"text-indent": (e) => Ur.test(e),
					"margin-top": $,
					"margin-bottom": $,
					margin: (e) => Yr(e, $),
					"line-height": (e) => /^\d+(\.\d+)?$/.test(e) || $(e),
					"background-color": (e) => Hr.test(e)
				}), this.inline(e.children, e.tag);
				break;
			case "blockquote":
				this.attrs(e, []), this.blocks(e.children, "blockquote", n);
				break;
			case "pre": {
				this.attrs(e, []);
				let t = e.children.length === 1 && typeof e.children[0] != "string" ? e.children[0] : void 0;
				!t || t.tag !== "code" ? this.fail("<pre> must hold exactly one <code>") : (this.attrs(t, ["class"]), t.children.some((e) => typeof e != "string") && this.fail("<pre><code> holds text only"));
				break;
			}
			case "hr":
				this.attrs(e, []);
				break;
			case "div":
				this.div(e, n);
				break;
			case "ul":
			case "ol":
				this.list(e, n);
				break;
			case "figure":
				this.figure(e);
				break;
			case "table":
				this.table(e, n);
				break;
			case "video":
				this.attrs(e, [
					"data-kodex",
					"src",
					"controls",
					"poster",
					"style",
					"data-align"
				]);
				break;
			case "audio":
				this.attrs(e, [
					"data-kodex",
					"src",
					"controls"
				]);
				break;
			case "details": {
				this.attrs(e, ["open"]);
				let [t, r] = e.children.filter((e) => typeof e != "string");
				!t || t.tag !== "summary" ? this.fail("<details> must start with <summary>") : this.inline(t.children, "summary"), !r || r.tag !== "div" || r.attrs.get("data-type") !== "detailsContent" ? this.fail("<details> needs <div data-type=\"detailsContent\">") : this.blocks(r.children, "details", n);
				break;
			}
		}
	}
	div(e, t) {
		let n = e.attrs.get("data-kodex");
		n === "page-break" ? (this.attrs(e, ["data-kodex", "style"]), this.str(e, "style") !== "break-after: page" && this.fail("page break must have style=\"break-after: page\""), e.children.length && this.fail("page break must be empty")) : n === "embed" ? this.attrs(e, [
			"data-kodex",
			"style",
			"data-align"
		]) : this.fail("<div> is only allowed as a page break or an embed");
	}
	list(e, t) {
		let n = e.tag === "ul" && e.attrs.get("data-type") === "taskList";
		this.attrs(e, e.tag === "ol" ? ["start", "style"] : ["style", "data-type"]), e.tag === "ol" && e.attrs.has("start") && !/^\d+$/.test(this.str(e, "start") ?? "") && this.fail("bad start on <ol>");
		let r = e.tag === "ol" ? [
			"lower-alpha",
			"upper-alpha",
			"lower-roman",
			"upper-roman",
			"lower-greek"
		] : ["circle", "square"];
		this.style(e, { "list-style-type": (e) => r.includes(e) }), e.children.length || this.fail(`<${e.tag}> has no items`);
		for (let r of e.children) {
			if (typeof r == "string" || r.tag !== "li") {
				this.fail(`<${e.tag}> may only hold <li>`);
				continue;
			}
			this.attrs(r, n ? ["data-type", "data-checked"] : []), n && (r.attrs.get("data-type") !== "taskItem" || !["true", "false"].includes(String(r.attrs.get("data-checked")))) && this.fail("check-list items need data-type=\"taskItem\" and data-checked=\"true\" or \"false\"");
			let i = r.children[0];
			(typeof i != "object" || i.tag !== "p") && this.fail("<li> must start with <p>"), this.blocks(r.children, "li", t);
		}
	}
	image(e, t, n) {
		this.attrs(e, t ? [
			"data-kodex",
			"src",
			"alt",
			"title",
			"width",
			"height",
			"data-crop",
			"style"
		] : [
			"src",
			"alt",
			"title",
			"width",
			"height",
			"data-crop",
			"style"
		]), t && e.attrs.get("data-kodex") !== "image" && this.fail("inline <img> needs data-kodex=\"image\""), this.url(this.str(e, "src"), "<img src>", !0);
		for (let t of ["width", "height"]) e.attrs.has(t) && !/^[1-9]\d*$/.test(this.str(e, t) ?? "") && this.fail(`<img ${t}> must be a positive integer`);
		let r = (e) => /^-?\d+(\.\d{1,4})?%$/.test(e), i = this.str(e, "data-crop");
		if (i === void 0) {
			n && this.fail("crop wrapper without data-crop on its <img>"), this.style(e, t ? { width: (e) => /^\d+(\.\d+)?(px|%)$/.test(e) } : {});
			return;
		}
		let a = i.split(" ").map(Number);
		if (a.length !== 4 || a.some((e) => !(e >= 0 && e <= 1))) {
			this.fail(`bad data-crop "${i}"`);
			return;
		}
		if (!n) {
			this.fail("a cropped <img> must sit in <span class=\"kodex-crop\">");
			return;
		}
		let o = this.style(e, {
			width: r,
			"margin-left": r,
			"margin-top": r
		}), s = Number(this.str(e, "width")), c = Number(this.str(e, "height")), l = this.style(n, {
			"aspect-ratio": (e) => /^\d+(\.\d+)? \/ \d+(\.\d+)?$/.test(e),
			...t ? { width: (e) => /^\d+(\.\d+)?(px|%)$/.test(e) } : {}
		});
		if (!(s > 0 && c > 0)) {
			this.fail("a cropped <img> needs width and height");
			return;
		}
		let [u, d, f, p] = a, m = (e, t) => e !== void 0 && Math.abs(parseFloat(e) - t) < 11e-5;
		m(o.get("width"), 100 / f) || this.fail(`crop: img width should be ${100 / f}%`), m(o.get("margin-left"), -(u / f) * 100) || this.fail(`crop: img margin-left should be ${-(u / f) * 100}%`), m(o.get("margin-top"), -(d * c / (f * s)) * 100) || this.fail(`crop: img margin-top should be ${-(d * c / (f * s)) * 100}%`);
		let h = /^([\d.]+) \/ ([\d.]+)$/.exec(l.get("aspect-ratio") ?? "");
		(!h || Math.abs(parseFloat(h[1]) / parseFloat(h[2]) - f * s / (p * c)) > .001) && this.fail(`crop: wrapper aspect-ratio should be ${f * s} / ${p * c}`);
	}
	picture(e, t) {
		if (typeof e != "object") return !1;
		if (e.tag === "img") return this.image(e, t, void 0), !0;
		if (e.tag === "span" && e.attrs.get("class") === "kodex-crop") {
			this.attrs(e, t ? [
				"class",
				"data-kodex",
				"style"
			] : ["class", "style"]), t && e.attrs.get("data-kodex") !== "image-crop" && this.fail("inline crop wrapper needs data-kodex=\"image-crop\"");
			let n = e.children.length === 1 ? e.children[0] : void 0;
			return typeof n != "object" || n.tag !== "img" ? this.fail("crop wrapper must hold exactly one <img>") : this.image(n, t, e), !0;
		}
		return !1;
	}
	figure(e) {
		this.attrs(e, [
			"data-kodex",
			"data-align",
			"data-wrap",
			"style"
		]), e.attrs.get("data-kodex") !== "figure" && this.fail("<figure> needs data-kodex=\"figure\"");
		let t = this.str(e, "data-align"), n = this.str(e, "data-wrap");
		t !== void 0 && ![
			"left",
			"center",
			"right"
		].includes(t) && this.fail(`bad data-align "${t}" on <figure>`), n !== void 0 && ![
			"none",
			"left",
			"right"
		].includes(n) && this.fail(`bad data-wrap "${n}" on <figure>`);
		let r = (e) => e === "auto" || e === "0" || $(e), i = this.style(e, {
			width: (e) => /^\d+(\.\d+)?(px|%)$/.test(e),
			float: (e) => e === "left" || e === "right",
			"margin-top": $,
			"margin-bottom": $,
			"margin-left": r,
			"margin-right": r,
			margin: (e) => Yr(e, r),
			padding: (e) => Yr(e, $),
			"padding-top": $,
			"padding-right": $,
			"padding-bottom": $,
			"padding-left": $,
			border: (e) => /^\d+(\.\d+)?px (solid|dashed|dotted) \S+$/.test(e) && Hr.test(e.split(" ").slice(2).join(" ")),
			"border-radius": $,
			"background-color": (e) => Hr.test(e)
		}), a = n === "left" || n === "right";
		(a !== i.has("float") || a && i.get("float") !== n) && this.fail("<figure> float must be present exactly when data-wrap is left or right, and match it");
		let o = e.children.filter((e) => typeof e != "string" || e.trim() !== ""), s = o[0];
		typeof s == "object" && s.tag === "a" && (this.link(s), s = s.children.length === 1 ? s.children[0] : void 0), this.picture(s, !1) || this.fail("<figure> must start with its picture");
		let c = o[1];
		c !== void 0 && (typeof c != "object" || c.tag !== "figcaption" ? this.fail("only <figcaption> may follow the picture in <figure>") : this.inline(c.children, "figcaption")), o.length > 2 && this.fail("<figure> has too many children");
	}
	link(e) {
		this.attrs(e, [
			"href",
			"target",
			"rel",
			"title"
		]);
		let t = this.str(e, "href");
		t === void 0 ? this.fail("<a> without href") : /^\s*(javascript|vbscript|data|file):/i.test(t) ? this.fail(`forbidden link target ${t.slice(0, 40)}`) : this.url(t, "<a href>", !1);
		let n = e.attrs.get("target");
		n !== void 0 && n !== "_blank" && this.fail("<a target> must be _blank or absent"), (n === "_blank" != (e.attrs.get("rel") === "noopener noreferrer") || n === void 0 && e.attrs.has("rel")) && this.fail("<a rel=\"noopener noreferrer\"> must be present exactly when target=\"_blank\"");
	}
	inline(e, t) {
		for (let n of e) if (typeof n != "string") {
			if (Gr.has(n.tag)) this.attrs(n, []), this.inline(n.children, t);
			else if (n.tag === "br") this.attrs(n, []);
			else if (n.tag === "a") {
				if (n.attrs.get("data-kodex") === "anchor") {
					this.attrs(n, ["id", "data-kodex"]);
					let e = this.str(n, "id") ?? "";
					/^[A-Za-z_][A-Za-z0-9\-_:.]{0,79}$/.test(e) || this.fail(`bad anchor id "${e}"`), this.ids.has(e) && this.fail(`duplicate anchor id "${e}"`), this.ids.add(e), n.children.length && this.fail("an anchor must be empty");
				} else this.link(n), this.inline(n.children, t);
			} else n.tag === "img" ? this.image(n, !0, void 0) : n.tag === "span" && n.attrs.get("class") === "kodex-crop" ? this.picture(n, !0) : n.tag === "span" ? (this.attrs(n, ["style", "class"]), !n.attrs.has("style") && !n.attrs.has("class") && this.fail("<span> without style or class"), this.style(n, {
				color: (e) => Hr.test(e),
				"background-color": (e) => Hr.test(e),
				"font-family": (e) => e.split(",").every((e) => /^\s*("[\p{L}\p{N} _-]+"|[\p{L}\p{N}_-]+( [\p{L}\p{N}_-]+)*)\s*$/u.test(e)),
				"font-size": (e) => /^\d+(\.\d+)?(px|pt|rem|em|%)$/.test(e),
				"letter-spacing": (e) => /^-?\d+(\.\d+)?(px|pt|em|rem)$/.test(e),
				"text-transform": (e) => [
					"uppercase",
					"lowercase",
					"capitalize"
				].includes(e),
				"font-variant": (e) => e === "small-caps"
			}), this.inline(n.children, t)) : this.fail(`<${n.tag}> is not allowed inside ${t}`);
		}
	}
	table(e, t) {
		t >= 2 && this.fail("tables may nest to two levels only"), this.attrs(e, [
			"data-kodex",
			"data-table-style",
			"data-header-row",
			"data-banded-rows",
			"data-first-column",
			"data-total-row",
			"data-align",
			"style"
		]), e.attrs.get("data-kodex") !== "table" && this.fail("<table> needs data-kodex=\"table\"");
		let n = e.attrs.get("data-table-style");
		n !== void 0 && ![
			"grid",
			"lines",
			"minimal",
			"accent"
		].includes(String(n)) && this.fail(`bad data-table-style "${String(n)}"`);
		let r = e.attrs.get("data-align");
		r !== void 0 && r !== "center" && r !== "right" && this.fail("bad data-align on <table>");
		let i = (e) => e === "auto" || e === "0", a = this.style(e, {
			width: (e) => /^\d+(\.\d+)?(px|%)$/.test(e),
			"margin-left": i,
			"margin-right": i
		}).get("width"), o = e.children.filter((e) => typeof e != "string"), s = 0;
		o[s]?.tag === "caption" && (this.attrs(o[s], []), o[s].children.some((e) => typeof e != "string") && this.fail("<caption> holds plain text only"), s++);
		let c;
		if (o[s]?.tag === "colgroup") {
			let e = o[s].children.filter((e) => typeof e != "string");
			c = e.length;
			let t = a?.endsWith("px") ? "px" : "%", n = 0;
			for (let r of e) {
				r.tag !== "col" && this.fail("<colgroup> may only hold <col>"), this.attrs(r, ["style"]);
				let e = this.style(r, { width: (e) => /^\d+(\.\d+)?(px|%)$/.test(e) }).get("width");
				e && !e.endsWith(t) && this.fail(`<col> width must be in ${t} to match the table width`), e && (n += parseFloat(e));
			}
			t === "%" && e.length && Math.abs(n - 100) > .011 && this.fail(`<col> percentages sum to ${n}, not 100`), s++;
		}
		let l = o[s];
		if (!l || l.tag !== "tbody" || o.length !== s + 1) {
			this.fail("<table> must hold one <tbody> (after optional caption and colgroup)");
			return;
		}
		this.attrs(l, []);
		let u = [], d = l.children.filter((e) => typeof e != "string");
		d.forEach((e, n) => {
			if (e.tag !== "tr") {
				this.fail("<tbody> may only hold <tr>");
				return;
			}
			this.attrs(e, ["style"]), this.style(e, { height: (e) => /^\d+(\.\d+)?px$/.test(e) }), u[n] ??= [];
			let r = 0;
			for (let i of e.children) {
				if (typeof i == "string" || i.tag !== "td" && i.tag !== "th") {
					this.fail("<tr> may only hold <td> and <th>");
					continue;
				}
				this.attrs(i, [
					"colspan",
					"rowspan",
					"data-colwidth",
					"style"
				]);
				let e = (e) => {
					if (!i.attrs.has(e)) return 1;
					let t = this.str(i, e) ?? "";
					return (!/^\d+$/.test(t) || parseInt(t, 10) < 2) && this.fail(`${e} must be an integer of 2 or more`), Math.max(1, parseInt(t, 10) || 1);
				}, a = e("colspan"), o = e("rowspan"), s = this.str(i, "data-colwidth");
				s === void 0 || /^\d+(,\d+)*$/.test(s) && s.split(",").length === a || this.fail(`data-colwidth "${s}" must list one pixel width per spanned column`);
				let c = (e) => {
					if (e === "none") return !0;
					let t = /^(\d+(?:\.\d+)?)px (solid|dashed|dotted|double) (\S+)$/.exec(e);
					return !!t && parseFloat(t[1]) >= .5 && parseFloat(t[1]) <= 12 && Hr.test(t[3]);
				}, l = this.style(i, {
					"background-color": (e) => Hr.test(e),
					"border-top": c,
					"border-right": c,
					"border-bottom": c,
					"border-left": c,
					"padding-top": $,
					"padding-right": $,
					"padding-bottom": $,
					"padding-left": $,
					padding: (e) => Yr(e, $),
					"vertical-align": (e) => [
						"top",
						"middle",
						"bottom"
					].includes(e)
				});
				for (i.children.some((e) => typeof e == "object") || this.fail(`<${i.tag}> must hold at least one block`), this.blocks(i.children, i.tag, t + 1); u[n][r];) r++;
				for (let e = n; e < n + o; e++) {
					u[e] ??= [];
					for (let t = r; t < r + a; t++) u[e][t] && this.fail("table cells overlap"), u[e][t] = {
						cell: i,
						style: l,
						top: e === n,
						left: t === r,
						bottom: e === n + o - 1,
						right: t === r + a - 1
					};
				}
				r += a;
			}
		}), u.length > d.length && this.fail("a rowspan runs past the last row");
		let f = c ?? Math.max(0, ...u.map((e) => e.length));
		u.forEach((e, t) => {
			for (let n = 0; n < f; n++) e[n] || this.fail(`row ${t + 1} does not cover column ${n + 1}`);
			e.length > f && this.fail(`row ${t + 1} has more columns than the table`);
			for (let n = 0; n < e.length; n++) {
				let r = e[n];
				if (!r) continue;
				let i = e[n + 1];
				r.right && i && i.left && r.style.get("border-right") !== i.style.get("border-left") && this.fail(`cells at row ${t + 1}, columns ${n + 1}/${n + 2} disagree about their shared border`);
				let a = u[t + 1]?.[n];
				r.bottom && a && a.top && r.style.get("border-bottom") !== a.style.get("border-top") && this.fail(`cells at rows ${t + 1}/${t + 2}, column ${n + 1} disagree about their shared border`);
			}
		});
	}
};
function $(e) {
	return Ur.test(e) && !e.startsWith("-");
}
function Yr(e, t) {
	let n = e.split(/\s+/).filter(Boolean);
	return n.length >= 1 && n.length <= 4 && n.every((e) => e === "0" || t(e));
}
function Xr(e) {
	let t = [];
	/<(script|style|link|meta|object|embed|form|input|button|select|textarea|svg|math)[\s>]/i.test(e) && t.push("forbidden element present");
	let n = qr(e, t);
	return new Jr(t).blocks(n.children, "the document", 0), [...new Set(t)];
}
function Zr(e) {
	let t = Xr(e);
	if (t.length) throw Error(`Not valid Kodex content:\n- ${t.join("\n- ")}`);
}
// packages/docx/src/import/index.ts
var Qr = 635;
function $r(e) {
	let t = L(e, "w:sectPr"), n = /* @__PURE__ */ new Map();
	return t.forEach((e, r) => {
		let i = t[r + 1];
		if (!i) return;
		let a = F(N(i, "w:type"), "w:val") ?? "nextPage";
		n.set(e, a !== "continuous" && a !== "nextColumn");
	}), {
		breaks: n,
		last: t[t.length - 1]
	};
}
function ei(e) {
	let t = I(N(e, "w:pgSz"), "w:w") ?? 12240, n = N(e, "w:pgMar"), r = I(n, "w:left") ?? 1440, i = I(n, "w:right") ?? 1440;
	return {
		width: t * Qr,
		textWidth: Math.max(1440, t - r - i) * Qr
	};
}
function ti(e) {
	for (let t of e.rels(e.mainPath).values()) {
		if (t.external || t.type !== "header" && t.type !== "footer") continue;
		let n = e.xml(t.target);
		if (n && (ae(n, "w:t").trim() || L(n, ["w:drawing", "w:pict"]).length)) return !0;
	}
	return !1;
}
function ni(e) {
	let t = [];
	for (let n of e) (!_n(n) || t.length && !_n(t[t.length - 1])) && t.push(n);
	for (; t.length && _n(t[t.length - 1]);) t.pop();
	return t;
}
function ri(e, t) {
	for (;;) {
		let r = e[e.length - 1];
		if (_n(r)) e.pop();
		else if (n(r) && r.tag === "p" && l(r) && !Object.keys(r.attrs).length) e.pop(), t.stats.paragraphs--;
		else return;
	}
}
function ii(e, t) {
	try {
		return e();
	} catch {
		return t;
	}
}
async function ai(e, t = {}) {
	let n = new mr(e instanceof Uint8Array ? e : new Uint8Array(e));
	try {
		return await oi(n, t);
	} catch (e) {
		throw e instanceof Y ? e : new Y("corrupt", X.corrupt);
	}
}
async function oi(e, t) {
	let n = e.mainPath, r = N(e.xml(n), "w:body");
	if (!r) throw new Y("corrupt", X.corrupt);
	let i = (t, r) => e.xml(e.related(n, t) ?? r), a = pe(i("theme", "word/theme/theme1.xml"), i("settings", "word/settings.xml")), o = new Pt(i("styles", "word/styles.xml"), a), c = new $e(i("numbering", "word/numbering.xml"), a, (e) => o.numberingStyleNumId(e)), l = {};
	for (let [t, r] of [["footnote", "footnotes"], ["endnote", "endnotes"]]) {
		let i = e.related(n, r) ?? `word/${r}.xml`, a = e.xml(i);
		a && (l[t] = {
			path: i,
			root: a
		});
	}
	let u = new Lr(l), d = o.paraStyle(void 0), f = V(V({}, o.defaultsPara), d.para), p = ii(() => $r(r), { breaks: /* @__PURE__ */ new Map() }), m = /* @__PURE__ */ new Set(), h = [r, ...Object.values(l).map((e) => e.root)];
	ii(() => h.forEach((e) => Zt(e, m)), void 0);
	let g = new Br(), _ = new Pr(), v = {
		pkg: e,
		part: n,
		theme: a,
		styles: o,
		numbering: c,
		mode: t.mode === "match" ? "match" : "keep",
		baseFont: t.baseFont === "document" ? "document" : "site",
		baseRun: Nt(o.defaultsRun, [d.run]),
		baseRunCs: ye(Nt(o.defaultsRun, [d.run])),
		basePara: f,
		warnings: g,
		images: _,
		notes: u,
		fields: [],
		pendingAnchors: [],
		linkedAnchors: m,
		usedAnchorIds: /* @__PURE__ */ new Set(),
		literalLists: ii(() => Dn(h, {
			styles: o,
			numbering: c
		}), /* @__PURE__ */ new Set()),
		page: ei(p.last),
		sectionBreaks: p.breaks,
		stats: {
			paragraphs: 0,
			tables: 0,
			images: 0,
			footnotes: 0
		}
	}, y = ni(On(r.children, {
		tableDepth: 0,
		pageBreaks: !0,
		inNote: !1,
		depth: 0
	}, v));
	ri(y, v);
	let b = [...y, ...u.build(v)];
	return ii(() => ti(e), !1) && g.add("header-footer"), await _.finalize(t, g), {
		html: s(b),
		warnings: g.list(),
		base: {
			fontFamily: Tt(v.baseRun.font) ?? null,
			fontSize: v.baseRun.size ? ce(v.baseRun.size) : null,
			fontFamilyCss: Dt(v.baseRun.font) ?? null
		},
		stats: v.stats
	};
}
export { Y as DocxImportError, zr as IMPORT_WARNING_MESSAGES, Zr as assertValidContent, ai as importDocx, Xr as validateContent };

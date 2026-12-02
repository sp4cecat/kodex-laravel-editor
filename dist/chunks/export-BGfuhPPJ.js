// node_modules/docx/dist/index.mjs
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);
function t(e) {
	"@babel/helpers - typeof";
	return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, t(e);
}
function n(e, n) {
	if (t(e) != "object" || !e) return e;
	var r = e[Symbol.toPrimitive];
	if (r !== void 0) {
		var i = r.call(e, n || "default");
		if (t(i) != "object") return i;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (n === "string" ? String : Number)(e);
}
function r(e) {
	var r = n(e, "string");
	return t(r) == "symbol" ? r : r + "";
}
function i(e, t, n) {
	return (t = r(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var a = class {
	constructor(e) {
		i(this, "rootKey", void 0), this.rootKey = e;
	}
	get writtenAs() {}
}, o = (e) => e instanceof a || typeof e == "object" && !!e && typeof e.prepForXml == "function", s = (e) => o(e) ? e.rootKey : void 0, c = Object.seal({}), l = (e, t) => {
	t !== void 0 && e.push(t);
}, u = class extends a {
	constructor(e) {
		super(e), i(this, "root", void 0), this.root = [];
	}
	prepForXml(e) {
		e.stack.push(this);
		let t = [];
		for (let n of this.root) {
			let r = o(n) ? n.writtenAs : void 0, i = r ? r.map((t) => t.prepForXml(e)) : o(n) ? n.prepForXml(e) : n;
			if (Array.isArray(i)) for (let e of i) l(t, e);
			else l(t, i);
		}
		return e.stack.pop(), { [this.rootKey]: t.length ? t.length === 1 && t[0]?._attr ? t[0] : t : c };
	}
	addChildElement(e) {
		return this.root.push(e), this;
	}
}, d = class extends u {
	constructor(e, t) {
		super(e), i(this, "includeIfEmpty", void 0), this.includeIfEmpty = t;
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return this.includeIfEmpty || t && (typeof t[this.rootKey] != "object" || Object.keys(t[this.rootKey]).length) ? t : void 0;
	}
}, f = class extends a {
	constructor(e) {
		super("_attr"), i(this, "root", void 0), i(this, "xmlKeys", void 0), this.root = e;
	}
	prepForXml(e) {
		let t = {};
		for (let e of Object.keys(this.root)) {
			let n = this.root[e];
			if (n !== void 0) {
				let r = this.xmlKeys && this.xmlKeys[e] || e;
				t[r] = n;
			}
		}
		return { _attr: t };
	}
}, p = class extends a {
	constructor(e) {
		super("_attr"), i(this, "root", void 0), this.root = e;
	}
	prepForXml(e) {
		let t = {};
		for (let { key: e, value: n } of Object.values(this.root)) n !== void 0 && (e === "__proto__" ? Object.defineProperty(t, e, {
			value: n,
			enumerable: !0,
			writable: !0,
			configurable: !0
		}) : t[e] = n);
		return { _attr: t };
	}
}, m = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			val: "w:val",
			color: "w:color",
			fill: "w:fill",
			space: "w:space",
			sz: "w:sz",
			type: "w:type",
			rsidR: "w:rsidR",
			rsidRPr: "w:rsidRPr",
			rsidSect: "w:rsidSect",
			w: "w:w",
			h: "w:h",
			top: "w:top",
			right: "w:right",
			bottom: "w:bottom",
			left: "w:left",
			header: "w:header",
			footer: "w:footer",
			gutter: "w:gutter",
			linePitch: "w:linePitch",
			pos: "w:pos"
		});
	}
};
function h(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.includes(r)) continue;
		n[r] = e[r];
	}
	return n;
}
function g(e, t) {
	if (e == null) return {};
	var n, r, i = h(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.includes(n) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function _(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function v(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _(Object(n), !0).forEach(function(t) {
			i(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var y = ["elements"], b = /* @__PURE__ */ new Map([
	["amp", "&"],
	["lt", "<"],
	["gt", ">"],
	["quot", "\""],
	["apos", "'"]
]), x = /&([^;]*);?/g, S = (e) => e.indexOf("&") === -1 ? e : e.replace(x, (t, n) => {
	if (!t.endsWith(";")) throw Error(`Invalid XML: "&" that starts no entity, in "${e}"`);
	let r = b.get(n);
	if (r !== void 0) return r;
	let i = /^#x[0-9a-f]+$/i.test(n) ? parseInt(n.slice(2), 16) : /^#[0-9]+$/.test(n) ? parseInt(n.slice(1), 10) : NaN;
	if (!(i > 0 && i <= 1114111)) throw Error(`Invalid XML: unknown entity "${t}"`);
	return String.fromCodePoint(i);
}), C = (e) => e === " " || e === "\n" || e === "	" || e === "\r", w = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, T = (e) => Object.fromEntries([...e.matchAll(w)].map(([, e, t, n]) => [e, t ?? n])), E = (e, { keepWhitespaceText: t = !1 } = {}) => {
	let n = {}, r = [], i = +(e.charCodeAt(0) === 65279);
	for (; i < e.length && C(e[i]);) i++;
	let a = (e) => {
		let t = r.length === 0 ? n : r[r.length - 1];
		(t.elements ??= []).push(e);
	}, o = (e) => {
		if (e.trim() === "") e !== "" && t && a({
			type: "text",
			text: e
		});
		else {
			if (r.length === 0) throw Error(`Invalid XML: text outside of the root element, "${e.trim()}"`);
			a({
				type: "text",
				text: S(e)
			});
		}
	}, s = (t, n, r) => {
		let i = e.indexOf(t, n);
		if (i === -1) throw Error(`Invalid XML: ${r} that isn't closed`);
		return i;
	};
	for (; i < e.length;) {
		let t = e.indexOf("<", i);
		if (o(e.slice(i, t === -1 ? e.length : t)), t === -1) break;
		if (e.startsWith("<?", t)) {
			let r = s("?>", t + 2, "processing instruction"), o = e.slice(t + 2, r), c = o.search(/\s/), l = c === -1 ? o : o.slice(0, c), u = c === -1 ? "" : o.slice(c).trimStart();
			if (l.toLowerCase() === "xml") {
				let e = T(u);
				n.declaration = Object.keys(e).length > 0 ? { attributes: e } : {};
			} else a({
				type: "instruction",
				name: l,
				instruction: u
			});
			i = r + 2;
		} else if (e.startsWith("<!--", t)) {
			let n = s("-->", t + 4, "comment"), r = e.slice(t + 4, n);
			r !== "" && a({
				type: "comment",
				comment: r
			}), i = n + 3;
		} else if (e.startsWith("<![CDATA[", t)) {
			let n = s("]]>", t + 9, "CDATA section"), r = e.slice(t + 9, n);
			r !== "" && a({
				type: "cdata",
				cdata: r
			}), i = n + 3;
		} else if (e.startsWith("<!DOCTYPE", t)) {
			let n = t + 9, r, o = !1;
			for (; n < e.length; n++) {
				let t = e[n];
				if (r !== void 0) r = t === r ? void 0 : r;
				else if (t === "\"" || t === "'") r = t;
				else if (t === "[") o = !0;
				else if (t === "]") o = !1;
				else if (t === ">" && !o) break;
			}
			if (n === e.length) throw Error("Invalid XML: DOCTYPE that isn't closed");
			a({
				type: "doctype",
				doctype: e.slice(t + 9, n).replace(/^ /, "")
			}), i = n + 1;
		} else if (e.startsWith("</", t)) {
			let n = s(">", t + 2, "closing tag"), a = e.slice(t + 2, n).trimEnd(), o = r.pop();
			if (o?.name !== a) throw Error(`Invalid XML: closing tag </${a}> doesn't match <${o?.name ?? ""}>`);
			i = n + 1;
		} else i = D(e, t + 1, (e, t) => {
			a(e), t || r.push(e);
		});
	}
	if (r.length > 0) throw Error(`Invalid XML: <${r[r.length - 1].name}> isn't closed`);
	let { elements: c } = n, l = g(n, y);
	return c === void 0 ? l : v(v({}, l), {}, { elements: c });
}, D = (e, t, n) => {
	let r = t;
	for (; r < e.length && !C(e[r]) && e[r] !== "/" && e[r] !== ">";) r++;
	let i = e.slice(t, r);
	if (i === "") throw Error("Invalid XML: tag without a name");
	let a = [], o = r;
	for (;;) {
		for (; o < e.length && C(e[o]);) o++;
		if (o >= e.length) throw Error(`Invalid XML: <${i}> that isn't closed`);
		if (e[o] === ">" || e.startsWith("/>", o)) {
			let t = e[o] === "/";
			return n(v({
				type: "element",
				name: i
			}, a.length > 0 ? { attributes: Object.fromEntries(a) } : {}), t), o + (t ? 2 : 1);
		}
		let t = e.indexOf("=", o), r = e.slice(o, t === -1 ? e.length : t).trimEnd();
		if (t === -1 || r === "" || /[\s/>]/.test(r)) throw Error(`Invalid XML: attribute of <${i}> without a value`);
		let s = t + 1;
		for (; s < e.length && C(e[s]);) s++;
		let c = e[s];
		if (c !== "\"" && c !== "'") throw Error(`Invalid XML: value of ${r} on <${i}> isn't quoted`);
		let l = e.indexOf(c, s + 1);
		if (l === -1) throw Error(`Invalid XML: value of ${r} on <${i}> isn't closed`);
		a.some(([e]) => e === r) || a.push([r, S(e.slice(s + 1, l))]), o = l + 1;
	}
}, O = /* @__PURE__ */ new Map([
	["&", "&amp;"],
	["\"", "&quot;"],
	["'", "&apos;"],
	["<", "&lt;"],
	[">", "&gt;"]
]), ee = (e) => e.replace(/[&"'<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (e) => O.get(e) ?? ""), k = (e) => e.replace(/[&<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (e) => O.get(e) ?? ""), A = (e) => typeof e == "string" ? ee(e) : e, j = (e) => e === void 0 ? "" : String(A(e)), M = (e, t, n, r, i) => {
	let a = Object.keys(e)[0], o = a === void 0 ? void 0 : e[a], s = i.length;
	i.push("");
	let c = "", l = 0, u = (e) => {
		for (let t of Object.keys(e)) c += ` ${t}="${String(A(e[t]))}"`;
	};
	if (typeof o == "object") {
		if (o !== null) {
			let { _attr: e, _cdata: r } = o;
			if (e && u(e), r && (i.push(`<![CDATA[${r.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`), l++), Array.isArray(o)) {
				let e = !1, r = n + t, a = i.length;
				l++;
				for (let n of o) typeof n == "object" ? Object.keys(n)[0] === "_attr" ? u(n._attr) : (a = i.length, l++, M(n, t, r, !1, i)) : (i.length = a, e = !0, i.push(j(n)));
				e || l++;
			}
		}
	} else i.push(j(o)), l++;
	let d = n + (a ? `<${a}` : "") + c + (l > 0 ? a ? ">" : "" : "/>") + (t && l > 1 ? "\n" : "");
	l === 0 ? i[s] = d + (t ? "\n" : "") : (i[s] = d, i.push((l > 1 ? n : "") + (a ? `</${a}>` : "") + (t && !r ? "\n" : "")));
}, N = (e, { indent: t = "", declaration: n } = {}) => {
	let r = Array.isArray(e) ? e : [e], i = n?.standalone ? ` standalone="${ee(n.standalone)}"` : "", a = [n === void 0 ? "" : `<?xml version="1.0" encoding="${ee(n.encoding || "UTF-8")}"${i}?>${t ? "\n" : ""}`];
	return r.forEach((e, n) => M(e, t, "", n === r.length - 1, a)), a.join("");
}, P = (e) => Object.entries(e ?? {}).flatMap(([e, t]) => t == null ? [] : [` ${e}="${ee(String(t))}"`]).join(""), te = (e) => {
	switch (e.type) {
		case "element": {
			let t = e.elements ?? [], n = `<${e.name}${P(e.attributes)}`;
			return t.length > 0 || e.attributes?.["xml:space"] === "preserve" ? `${n}>${t.map(te).join("")}</${e.name}>` : `${n}/>`;
		}
		case "text": return k(String(e.text));
		case "cdata": return `<![CDATA[${String(e.cdata).replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
		case "comment": return `<!--${e.comment}-->`;
		case "doctype": return `<!DOCTYPE ${e.doctype}>`;
		case "instruction": return `<?${e.name}${e.instruction ? ` ${e.instruction}` : ""}?>`;
		default: return "";
	}
}, ne = (e) => (e.declaration ? `<?xml${P(e.declaration.attributes)}?>` : "") + (e.elements ?? []).map(te).join(""), re = (e) => {
	switch (e.type) {
		case void 0:
		case "element":
			let t = new ae(e.name, e.attributes), n = e.elements || [];
			for (let e of n) {
				let n = re(e);
				n !== void 0 && t.push(n);
			}
			return t;
		case "text": return e.text;
		default: return;
	}
}, ie = class extends f {}, ae = class extends u {
	static fromXmlString(e) {
		return re(E(e));
	}
	constructor(e, t) {
		super(e), t && this.root.push(new ie(t));
	}
	push(e) {
		this.root.push(e);
	}
	get writtenAs() {
		return this.rootKey === void 0 ? this.root.filter((e) => typeof e != "string") : void 0;
	}
	prepForXml(e) {
		let t = this.writtenAs;
		return t?.length === 1 ? t[0].prepForXml(e) : super.prepForXml(e);
	}
}, F = class extends u {
	constructor(e) {
		super(""), i(this, "_attr", void 0), this._attr = e;
	}
	prepForXml(e) {
		return { _attr: this._attr };
	}
}, oe = class extends u {
	constructor(e, t) {
		super(e), t && (this.root = t.root);
	}
}, I = (e) => {
	if (!Number.isFinite(e)) throw Error(`Invalid value '${e}' specified. Must be an integer.`);
	return Math.floor(e);
}, se = (e) => {
	let t = I(e);
	if (t < 0) throw Error(`Invalid value '${e}' specified. Must be a positive integer.`);
	return t;
}, ce = (e, t) => {
	let n = t * 2;
	if (e.length !== n || isNaN(Number(`0x${e}`))) throw Error(`Invalid hex value '${e}'. Expected ${n} digit hex value`);
	return e;
}, le = (e) => ce(e, 1), ue = (e) => {
	let t = e.slice(-2), n = e.substring(0, e.length - 2);
	return `${Number(n)}${t}`;
}, de = {
	in: 1440,
	cm: 1440 / 2.54,
	mm: 1440 / 25.4,
	pt: 20,
	pc: 240,
	pi: 240
}, fe = (e) => {
	if (typeof e == "number") return e;
	let t = e.slice(-2), n = Number(e.substring(0, e.length - 2)), r = de[t];
	if (r === void 0 || Number.isNaN(n)) throw Error(`Invalid universal measure '${e}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
	return n * r;
}, pe = (e) => {
	let t = ue(e);
	if (parseFloat(t) < 0) throw Error(`Invalid value '${t}' specified. Expected a positive number.`);
	return t;
}, me = (e) => e === "auto" ? e : ce(e.charAt(0) === "#" ? e.substring(1) : e, 3), he = (e) => typeof e == "string" ? ue(e) : I(e), ge = (e) => typeof e == "string" ? pe(e) : se(e), L = (e) => typeof e == "string" ? pe(e) : se(e), _e = (e) => {
	let t = e.substring(0, e.length - 1);
	return `${Number(t)}%`;
}, ve = (e) => typeof e == "number" ? I(e) : e.slice(-1) === "%" ? _e(e) : ue(e), ye = se, be = se, xe = (e) => e.toISOString(), R = class extends u {
	constructor(e, t = !0) {
		super(e), t !== !0 && this.root.push(new m({ val: t }));
	}
}, Se = class extends u {
	constructor(e, t) {
		super(e), this.root.push(new m({ val: ge(t) }));
	}
}, Ce = class extends u {}, we = class extends u {
	constructor(e, t) {
		super(e), this.root.push(new m({ val: t }));
	}
}, Te = (e, t) => new z({
	name: e,
	attributes: { value: {
		key: "w:val",
		value: t
	} }
}), Ee = class extends u {
	constructor(e, t) {
		super(e), this.root.push(new m({ val: t }));
	}
}, De = class extends u {
	constructor(e, t) {
		super(e), this.root.push(t);
	}
}, z = class extends u {
	constructor({ name: e, attributes: t, children: n }) {
		super(e), t && this.root.push(new p(t)), n && this.root.push(...n);
	}
}, B = {
	START: "start",
	CENTER: "center",
	END: "end",
	BOTH: "both",
	MEDIUM_KASHIDA: "mediumKashida",
	DISTRIBUTE: "distribute",
	NUM_TAB: "numTab",
	HIGH_KASHIDA: "highKashida",
	LOW_KASHIDA: "lowKashida",
	THAI_DISTRIBUTE: "thaiDistribute",
	LEFT: "left",
	RIGHT: "right",
	JUSTIFIED: "both"
}, Oe = (e) => new z({
	name: "w:jc",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), ke = {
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
}, Ae = {
	dark2: "44546A",
	light2: "E7E6E6",
	accent1: "4472C4",
	accent2: "ED7D31",
	accent3: "A5A5A5",
	accent4: "FFC000",
	accent5: "5B9BD5",
	accent6: "70AD47",
	hyperlink: "0563C1",
	followedHyperlink: "954F72"
}, je = {
	dark1: {
		value: "windowText",
		lastColor: "000000"
	},
	light1: {
		value: "window",
		lastColor: "FFFFFF"
	}
}, Me = (e, t) => {
	if (t === "auto") throw Error(`Invalid theme color ${e} 'auto'. Expected 6 digit hex value`);
	return me(t);
}, Ne = (e = {}) => Object.fromEntries(Object.keys(ke).map((t) => {
	let n = e[t], r = t === "dark1" || t === "light1" ? je[t].lastColor : Ae[t];
	return [t, n === void 0 ? r : Me(t, n)];
})), Pe = (e, t) => new z({
	name: "a:srgbClr",
	attributes: { value: {
		key: "val",
		value: Me(e, t)
	} }
}), Fe = (e, t) => {
	let n = t[e], r = e === "dark1" || e === "light1" ? je[e] : void 0;
	return new z({
		name: `a:${ke[e]}`,
		children: [n === void 0 && r ? new z({
			name: "a:sysClr",
			attributes: {
				value: {
					key: "val",
					value: r.value
				},
				lastColor: {
					key: "lastClr",
					value: r.lastColor
				}
			}
		}) : Pe(e, n ?? Ae[e])]
	});
}, Ie = (e, t = {}) => new z({
	name: "a:clrScheme",
	attributes: { name: {
		key: "name",
		value: e
	} },
	children: Object.keys(ke).map((e) => Fe(e, t))
}), Le = /* @__PURE__ */ new Set([
	"dark1",
	"light1",
	"dark2",
	"light2",
	"accent1",
	"accent2",
	"accent3",
	"accent4",
	"accent5",
	"accent6",
	"hyperlink",
	"followedHyperlink"
]), Re = /* @__PURE__ */ new Map([
	["dk1", "dark1"],
	["lt1", "light1"],
	["dk2", "dark2"],
	["lt2", "light2"],
	["hlink", "hyperlink"],
	["folHlink", "followedHyperlink"],
	["text1", "dark1"],
	["background1", "light1"],
	["text2", "dark2"],
	["background2", "light2"]
]), ze = (e, t) => {
	if (!(e >= 0 && e <= 100)) throw Error(`Invalid ${t} ${e}. Expected a number from 0 to 100`);
	return Math.round(255 * (1 - e / 100));
}, Be = ({ theme: e, lighter: t, darker: n }) => {
	if (!Le.has(e)) {
		let t = Re.get(e);
		throw Error(`Invalid theme color "${e}". ${t ? `Did you mean "${t}"?` : `Expected one of ${[...Le].join(", ")}`}`);
	}
	if (t !== void 0 && n !== void 0) throw Error("Invalid theme color. Expected lighter or darker, not both");
	let r = t === void 0 ? void 0 : ze(t, "lighter"), i = n === void 0 ? void 0 : ze(n, "darker");
	return {
		tint: r === 255 ? void 0 : r,
		shade: i === 255 ? void 0 : i
	};
}, Ve = (e) => {
	let [t, n, r] = [
		0,
		2,
		4
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), i = Math.max(t, n, r), a = Math.min(t, n, r), o = (i + a) / 2, s = i - a;
	return s === 0 ? {
		hue: 0,
		saturation: 0,
		lightness: o
	} : {
		hue: (i === t ? ((n - r) / s + 6) % 6 : i === n ? (r - t) / s + 2 : (t - n) / s + 4) * 60,
		saturation: s / (1 - Math.abs(2 * o - 1)),
		lightness: o
	};
}, He = ({ hue: e, saturation: t, lightness: n }) => {
	let r = (1 - Math.abs(2 * n - 1)) * t, i = r * (1 - Math.abs(e / 60 % 2 - 1)), [a, o, s] = e < 60 ? [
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
	], c = n - r / 2;
	return [
		a,
		o,
		s
	].map((e) => Math.floor((e + c) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
}, Ue = (e, { tint: t, shade: n }) => {
	if (t === void 0 && n === void 0) return e;
	let r = Ve(e), i = t === void 0 ? r.lightness * n / 255 : r.lightness * t / 255 + (1 - t / 255);
	return He(v(v({}, r), {}, { lightness: i }));
}, We = (e) => e === void 0 ? void 0 : e.toString(16).padStart(2, "0").toUpperCase(), Ge = (e) => typeof e == "string" ? {
	type: "hex",
	value: me(e)
} : {
	type: "theme",
	color: e,
	change: Be(e)
}, Ke = (e, t) => e.type === "hex" ? { color: e.value } : {
	color: Ue(t[e.color.theme], e.change),
	theme: e.color.theme,
	tint: We(e.change.tint),
	shade: We(e.change.shade)
}, qe = Ne(), Je = class extends a {
	constructor(e) {
		super("_attr"), i(this, "attributes", void 0), this.attributes = e.map((e) => "keys" in e ? {
			keys: e.keys,
			color: e.color === void 0 ? void 0 : Ge(e.color)
		} : e);
	}
	prepForXml(e) {
		var t;
		let n = ((t = e.file) == null || (t = t.Theme) == null ? void 0 : t.Colors) ?? qe, r = this.attributes.flatMap((e) => {
			if (!("keys" in e)) return [[e.key, e.value]];
			if (e.color === void 0) return [];
			let { keys: t } = e, r = Ke(e.color, n);
			return [
				[t.color, r.color],
				[t.theme, r.theme],
				[t.tint, r.tint],
				[t.shade, r.shade]
			];
		});
		return { _attr: Object.fromEntries(r.filter(([, e]) => e !== void 0)) };
	}
}, Ye = class extends u {
	constructor(e, t) {
		super(e), this.root.push(new Je(t));
	}
}, Xe = (e, t) => new Ye(e, t), Ze = {
	color: "w:color",
	theme: "w:themeColor",
	tint: "w:themeTint",
	shade: "w:themeShade"
}, V = (e, { color: t, size: n, space: r, style: i }) => Xe(e, [
	{
		key: "w:val",
		value: i
	},
	{
		keys: Ze,
		color: t
	},
	{
		key: "w:sz",
		value: n === void 0 ? void 0 : ye(n)
	},
	{
		key: "w:space",
		value: r === void 0 ? void 0 : be(r)
	}
]), Qe = {
	SINGLE: "single",
	DASH_DOT_STROKED: "dashDotStroked",
	DASHED: "dashed",
	DASH_SMALL_GAP: "dashSmallGap",
	DOT_DASH: "dotDash",
	DOT_DOT_DASH: "dotDotDash",
	DOTTED: "dotted",
	DOUBLE: "double",
	DOUBLE_WAVE: "doubleWave",
	INSET: "inset",
	NIL: "nil",
	NONE: "none",
	OUTSET: "outset",
	THICK: "thick",
	THICK_THIN_LARGE_GAP: "thickThinLargeGap",
	THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
	THICK_THIN_SMALL_GAP: "thickThinSmallGap",
	THIN_THICK_LARGE_GAP: "thinThickLargeGap",
	THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
	THIN_THICK_SMALL_GAP: "thinThickSmallGap",
	THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
	THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
	THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
	THREE_D_EMBOSS: "threeDEmboss",
	THREE_D_ENGRAVE: "threeDEngrave",
	TRIPLE: "triple",
	WAVE: "wave"
}, $e = class extends d {
	constructor(e) {
		super("w:pBdr"), e.top && this.root.push(V("w:top", e.top)), e.left && this.root.push(V("w:left", e.left)), e.bottom && this.root.push(V("w:bottom", e.bottom)), e.right && this.root.push(V("w:right", e.right)), e.between && this.root.push(V("w:between", e.between));
	}
}, et = class extends $e {
	constructor(e = {}) {
		super(v(v({}, e), {}, { bottom: {
			color: "auto",
			space: 1,
			style: Qe.SINGLE,
			size: 6
		} }));
	}
}, tt = ({ start: e, end: t, left: n, right: r, hanging: i, firstLine: a, firstLineChars: o }) => new z({
	name: "w:ind",
	attributes: {
		start: {
			key: "w:start",
			value: e === void 0 ? void 0 : he(e)
		},
		end: {
			key: "w:end",
			value: t === void 0 ? void 0 : he(t)
		},
		left: {
			key: "w:left",
			value: n === void 0 ? void 0 : he(n)
		},
		right: {
			key: "w:right",
			value: r === void 0 ? void 0 : he(r)
		},
		hanging: {
			key: "w:hanging",
			value: i === void 0 ? void 0 : L(i)
		},
		firstLine: {
			key: "w:firstLine",
			value: a === void 0 ? void 0 : L(a)
		},
		firstLineChars: {
			key: "w:firstLineChars",
			value: o === void 0 ? void 0 : I(o)
		}
	}
}), nt = () => new z({ name: "w:br" }), rt = {
	BEGIN: "begin",
	END: "end",
	SEPARATE: "separate"
}, it = (e, t, n) => new z({
	name: "w:fldChar",
	attributes: {
		type: {
			key: "w:fldCharType",
			value: e
		},
		dirty: {
			key: "w:dirty",
			value: t
		},
		locked: {
			key: "w:fldLock",
			value: n
		}
	}
}), at = (e, t) => it(rt.BEGIN, e, t), ot = /* @__PURE__ */ new WeakSet(), st = class extends z {
	constructor() {
		super({
			name: "w:fldChar",
			attributes: {
				type: {
					key: "w:fldCharType",
					value: rt.BEGIN
				},
				dirty: {
					key: "w:dirty",
					value: !0
				}
			}
		});
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return ot.add(t), t;
	}
}, ct = () => new st(), lt = (e) => typeof e == "object" && !!e && ot.has(e), ut = (e) => it(rt.SEPARATE, e), dt = (e) => it(rt.END, e), ft = {
	CENTER: "center",
	INSIDE: "inside",
	LEFT: "left",
	OUTSIDE: "outside",
	RIGHT: "right"
}, pt = {
	DEFAULT: "default",
	PRESERVE: "preserve"
}, mt = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { space: "xml:space" });
	}
}, ht = class extends u {
	constructor() {
		super("w:instrText"), this.root.push(new mt({ space: pt.PRESERVE })), this.root.push("PAGE");
	}
}, gt = class extends u {
	constructor() {
		super("w:instrText"), this.root.push(new mt({ space: pt.PRESERVE })), this.root.push("NUMPAGES");
	}
}, _t = class extends u {
	constructor() {
		super("w:instrText"), this.root.push(new mt({ space: pt.PRESERVE })), this.root.push("SECTIONPAGES");
	}
}, vt = class extends u {
	constructor() {
		super("w:instrText"), this.root.push(new mt({ space: pt.PRESERVE })), this.root.push("SECTION");
	}
}, yt = ({ fill: e, color: t, type: n }) => Xe("w:shd", [
	{
		keys: {
			color: "w:fill",
			theme: "w:themeFill",
			tint: "w:themeFillTint",
			shade: "w:themeFillShade"
		},
		color: e
	},
	{
		keys: Ze,
		color: t
	},
	{
		key: "w:val",
		value: n ?? bt.CLEAR
	}
]), bt = {
	CLEAR: "clear",
	DIAGONAL_CROSS: "diagCross",
	DIAGONAL_STRIPE: "diagStripe",
	HORIZONTAL_CROSS: "horzCross",
	HORIZONTAL_STRIPE: "horzStripe",
	NIL: "nil",
	PERCENT_5: "pct5",
	PERCENT_10: "pct10",
	PERCENT_12: "pct12",
	PERCENT_15: "pct15",
	PERCENT_20: "pct20",
	PERCENT_25: "pct25",
	PERCENT_30: "pct30",
	PERCENT_35: "pct35",
	PERCENT_37: "pct37",
	PERCENT_40: "pct40",
	PERCENT_45: "pct45",
	PERCENT_50: "pct50",
	PERCENT_55: "pct55",
	PERCENT_60: "pct60",
	PERCENT_62: "pct62",
	PERCENT_65: "pct65",
	PERCENT_70: "pct70",
	PERCENT_75: "pct75",
	PERCENT_80: "pct80",
	PERCENT_85: "pct85",
	PERCENT_87: "pct87",
	PERCENT_90: "pct90",
	PERCENT_95: "pct95",
	REVERSE_DIAGONAL_STRIPE: "reverseDiagStripe",
	SOLID: "solid",
	THIN_DIAGONAL_CROSS: "thinDiagCross",
	THIN_DIAGONAL_STRIPE: "thinDiagStripe",
	THIN_HORIZONTAL_CROSS: "thinHorzCross",
	THIN_REVERSE_DIAGONAL_STRIPE: "thinReverseDiagStripe",
	THIN_VERTICAL_STRIPE: "thinVertStripe",
	VERTICAL_STRIPE: "vertStripe"
}, xt = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "w:id",
			author: "w:author",
			date: "w:date"
		});
	}
}, St = class extends u {
	constructor(e) {
		super("w:del"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, Ct = class extends u {
	constructor(e) {
		super("w:ins"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, wt = ({ twoLinesInOne: e, brackets: t, horizontalInVertical: n, fitToLine: r, group: i }) => new z({
	name: "w:eastAsianLayout",
	attributes: {
		id: {
			key: "w:id",
			value: i === void 0 ? void 0 : I(i)
		},
		combine: {
			key: "w:combine",
			value: e
		},
		combineBrackets: {
			key: "w:combineBrackets",
			value: t
		},
		vert: {
			key: "w:vert",
			value: n
		},
		vertCompress: {
			key: "w:vertCompress",
			value: r
		}
	}
}), Tt = { DOT: "dot" }, Et = (e = Tt.DOT) => new z({
	name: "w:em",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), Dt = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9", Ot = (e, t = 21) => (n = t) => {
	let r = "", i = n | 0;
	for (; i-- > 0;) r += e[Math.random() * e.length | 0];
	return r;
}, kt = (e = 21) => {
	let t = "", n = e | 0;
	for (; n-- > 0;) t += Dt[Math.random() * 64 | 0];
	return t;
}, At = (e) => {
	let t = new Int32Array(Math.ceil((e.length + 9) / 64) * 16);
	for (let n = 0; n < e.length; n++) t[n >> 2] |= e[n] << 24 - (n & 3) * 8;
	return t[e.length >> 2] |= 128 << 24 - (e.length & 3) * 8, t[t.length - 2] = Math.floor(e.length / 536870912), t[t.length - 1] = e.length * 8, t;
}, jt = (e) => {
	let t = new Uint8Array(e.length * 4);
	for (let n = 0; n < t.length; n++) t[n] = e[n >> 2] >>> 24 - (n & 3) * 8;
	return t;
}, Mt = (e, t) => e << t | e >>> 32 - t, Nt = (e, t) => e >>> t | e << 32 - t, Pt = [
	0x67452301,
	0xefcdab89,
	0x98badcfe,
	271733878,
	0xc3d2e1f0
], Ft = Int32Array.of(0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xca62c1d6), It = /* @__PURE__ */ new Int32Array(80), Lt = (e) => {
	let t = At(e), n = It, [r, i, a, o, s] = Pt;
	for (let e = 0; e < t.length; e += 16) {
		n.set(t.subarray(e, e + 16));
		for (let e = 16; e < 80; e++) n[e] = Mt(n[e - 3] ^ n[e - 8] ^ n[e - 14] ^ n[e - 16], 1);
		let [c, l, u, d, f] = [
			r,
			i,
			a,
			o,
			s
		];
		for (let e = 0; e < 80; e++) {
			let t = e < 20 ? l & u | ~l & d : e >= 40 && e < 60 ? l & u | l & d | u & d : l ^ u ^ d, r = Mt(c, 5) + t + f + Ft[Math.floor(e / 20)] + n[e] | 0;
			f = d, d = u, u = Mt(l, 30), l = c, c = r;
		}
		[r, i, a, o, s] = [
			r + c | 0,
			i + l | 0,
			a + u | 0,
			o + d | 0,
			s + f | 0
		];
	}
	return jt([
		r,
		i,
		a,
		o,
		s
	]);
}, Rt = Int32Array.of(0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 961987163, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 310598401, 607225278, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 604807628, 770255983, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 338241895, 666307205, 773529912, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2), zt = [
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
], Bt = /* @__PURE__ */ new Int32Array(64), Vt = (e) => {
	let t = At(e), n = Bt, [r, i, a, o, s, c, l, u] = zt;
	for (let e = 0; e < t.length; e += 16) {
		n.set(t.subarray(e, e + 16));
		for (let e = 16; e < 64; e++) {
			let t = n[e - 15], r = n[e - 2];
			n[e] = n[e - 16] + (Nt(t, 7) ^ Nt(t, 18) ^ t >>> 3) + n[e - 7] + (Nt(r, 17) ^ Nt(r, 19) ^ r >>> 10);
		}
		let [d, f, p, m, h, g, _, v] = [
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u
		];
		for (let e = 0; e < 64; e++) {
			let t = v + (Nt(h, 6) ^ Nt(h, 11) ^ Nt(h, 25)) + (h & g ^ ~h & _) + Rt[e] + n[e] | 0, r = (Nt(d, 2) ^ Nt(d, 13) ^ Nt(d, 22)) + (d & f ^ d & p ^ f & p) | 0;
			v = _, _ = g, g = h, h = m + t | 0, m = p, p = f, f = d, d = t + r | 0;
		}
		[r, i, a, o, s, c, l, u] = [
			r + d | 0,
			i + f | 0,
			a + p | 0,
			o + m | 0,
			s + h | 0,
			c + g | 0,
			l + _ | 0,
			u + v | 0
		];
	}
	return jt([
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		u
	]);
}, Ht = (e) => Math.floor(e * 72 * 20), Ut = (e = 0) => {
	let t = e;
	return () => ++t;
}, Wt = () => Ut(), Gt = () => Ut(1), Kt = Ut(), qt = Ut(), Jt = Ut(), Yt = () => -Jt(), Xt = () => kt().toLowerCase(), Zt = (e) => Array.from(Lt(typeof e == "string" ? en(e) : ArrayBuffer.isView(e) ? e : new Uint8Array(e)), (e) => e.toString(16).padStart(2, "0")).join(""), Qt = (e) => Ot("1234567890abcdef", e)(), $t = () => `${Qt(8)}-${Qt(4)}-${Qt(4)}-${Qt(4)}-${Qt(12)}`, en = (e) => new Uint8Array(new TextEncoder().encode(e)), tn = ({ width: e, group: t }) => new z({
	name: "w:fitText",
	attributes: {
		val: {
			key: "w:val",
			value: Math.round(fe(L(e)))
		},
		id: {
			key: "w:id",
			value: t === void 0 ? Yt() : I(t)
		}
	}
}), nn = class extends u {
	constructor(e) {
		super("w:spacing"), this.root.push(new m({ val: he(e) }));
	}
}, rn = class extends u {
	constructor(e) {
		super("w:color"), this.root.push(new Je([{
			keys: v(v({}, Ze), {}, { color: "w:val" }),
			color: e
		}]));
	}
}, an = class extends u {
	constructor(e) {
		super("w:highlight"), this.root.push(new m({ val: e }));
	}
}, on = (e) => new z({
	name: "w:lang",
	attributes: {
		value: {
			key: "w:val",
			value: e.value
		},
		eastAsia: {
			key: "w:eastAsia",
			value: e.eastAsia
		},
		bidirectional: {
			key: "w:bidi",
			value: e.bidirectional
		}
	}
}), sn = (e, t) => {
	if (typeof e == "string") {
		let n = e;
		return new z({
			name: "w:rFonts",
			attributes: {
				ascii: {
					key: "w:ascii",
					value: n
				},
				cs: {
					key: "w:cs",
					value: n
				},
				eastAsia: {
					key: "w:eastAsia",
					value: n
				},
				hAnsi: {
					key: "w:hAnsi",
					value: n
				},
				hint: {
					key: "w:hint",
					value: t
				}
			}
		});
	}
	if ("theme" in e) {
		let t = e.theme === "headings" ? "major" : "minor";
		return new z({
			name: "w:rFonts",
			attributes: {
				ascii: {
					key: "w:asciiTheme",
					value: `${t}HAnsi`
				},
				eastAsia: {
					key: "w:eastAsiaTheme",
					value: `${t}EastAsia`
				},
				hAnsi: {
					key: "w:hAnsiTheme",
					value: `${t}HAnsi`
				},
				cs: {
					key: "w:cstheme",
					value: `${t}Bidi`
				}
			}
		});
	}
	let n = e;
	return new z({
		name: "w:rFonts",
		attributes: {
			ascii: {
				key: "w:ascii",
				value: n.ascii
			},
			cs: {
				key: "w:cs",
				value: n.cs
			},
			eastAsia: {
				key: "w:eastAsia",
				value: n.eastAsia
			},
			hAnsi: {
				key: "w:hAnsi",
				value: n.hAnsi
			},
			hint: {
				key: "w:hint",
				value: n.hint
			}
		}
	});
}, cn = (e) => new z({
	name: "w:vertAlign",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), ln = () => cn("superscript"), un = () => cn("subscript"), dn = {
	SINGLE: "single",
	WORDS: "words",
	DOUBLE: "double",
	THICK: "thick",
	DOTTED: "dotted",
	DOTTEDHEAVY: "dottedHeavy",
	DASH: "dash",
	DASHEDHEAVY: "dashedHeavy",
	DASHLONG: "dashLong",
	DASHLONGHEAVY: "dashLongHeavy",
	DOTDASH: "dotDash",
	DASHDOTHEAVY: "dashDotHeavy",
	DOTDOTDASH: "dotDotDash",
	DASHDOTDOTHEAVY: "dashDotDotHeavy",
	WAVE: "wave",
	WAVYHEAVY: "wavyHeavy",
	WAVYDOUBLE: "wavyDouble",
	NONE: "none"
}, fn = (e = dn.SINGLE, t) => Xe("w:u", [{
	key: "w:val",
	value: e
}, {
	keys: Ze,
	color: t
}]), pn = class extends d {
	constructor(e) {
		if (super("w:rPr"), !e) return;
		e.style && this.push(new we("w:rStyle", e.style)), e.font && (typeof e.font == "string" ? this.push(sn(e.font)) : "name" in e.font ? this.push(sn(e.font.name, e.font.hint)) : this.push(sn(e.font))), e.bold !== void 0 && this.push(new R("w:b", e.bold)), (e.boldComplexScript === void 0 && e.bold !== void 0 || e.boldComplexScript) && this.push(new R("w:bCs", e.boldComplexScript ?? e.bold)), e.italics !== void 0 && this.push(new R("w:i", e.italics)), (e.italicsComplexScript === void 0 && e.italics !== void 0 || e.italicsComplexScript) && this.push(new R("w:iCs", e.italicsComplexScript ?? e.italics)), e.smallCaps === void 0 ? e.allCaps !== void 0 && this.push(new R("w:caps", e.allCaps)) : this.push(new R("w:smallCaps", e.smallCaps)), e.strike !== void 0 && this.push(new R("w:strike", e.strike)), e.doubleStrike !== void 0 && this.push(new R("w:dstrike", e.doubleStrike)), e.emboss !== void 0 && this.push(new R("w:emboss", e.emboss)), e.imprint !== void 0 && this.push(new R("w:imprint", e.imprint)), e.noProof !== void 0 && this.push(new R("w:noProof", e.noProof)), e.snapToGrid !== void 0 && this.push(new R("w:snapToGrid", e.snapToGrid)), e.vanish !== void 0 && this.push(new R("w:vanish", e.vanish)), e.color && this.push(new rn(e.color)), e.characterSpacing && this.push(new nn(e.characterSpacing)), e.scale !== void 0 && this.push(new Ee("w:w", e.scale)), e.kern && this.push(new Se("w:kern", e.kern)), e.position && this.push(new we("w:position", e.position)), e.size !== void 0 && this.push(new Se("w:sz", e.size));
		let t = e.sizeComplexScript === void 0 || e.sizeComplexScript === !0 ? e.size : e.sizeComplexScript;
		t && this.push(new Se("w:szCs", t)), e.highlight && this.push(new an(e.highlight)), e.underline && this.push(fn(e.underline.type, e.underline.color)), e.effect && this.push(new we("w:effect", e.effect)), e.border && this.push(V("w:bdr", e.border)), e.shading && this.push(yt(e.shading)), e.fitText && this.push(tn(e.fitText)), e.subScript && this.push(un()), e.superScript && this.push(ln()), e.rightToLeft !== void 0 && this.push(new R("w:rtl", e.rightToLeft)), e.emphasisMark && this.push(Et(e.emphasisMark.type)), e.language && this.push(on(e.language)), e.eastAsianLayout && this.push(wt(e.eastAsianLayout)), e.specVanish !== void 0 && this.push(new R("w:specVanish", e.specVanish)), e.math !== void 0 && this.push(new R("w:oMath", e.math)), e.revision && this.push(new hn(e.revision));
	}
	push(e) {
		this.root.push(e);
	}
}, mn = class extends pn {
	constructor(e) {
		super(e), this.root.unshift(...e?.insertion ? [new Ct(e.insertion)] : [], ...e?.deletion ? [new St(e.deletion)] : []);
	}
}, hn = class extends u {
	constructor(e) {
		super("w:rPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.addChildElement(new pn(e));
	}
}, gn = class extends u {
	constructor(e) {
		super("w:t"), typeof e == "string" ? (this.root.push(new mt({ space: pt.PRESERVE })), this.root.push(e)) : (this.root.push(new mt({ space: e.space ?? pt.DEFAULT })), this.root.push(e.text));
	}
}, _n = {
	CURRENT: "CURRENT",
	TOTAL_PAGES: "TOTAL_PAGES",
	TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
	CURRENT_SECTION: "SECTION"
}, vn = (e) => {
	switch (e) {
		case _n.CURRENT: return [
			at(),
			new ht(),
			ut(),
			dt()
		];
		case _n.TOTAL_PAGES: return [
			at(),
			new gt(),
			ut(),
			dt()
		];
		case _n.TOTAL_PAGES_IN_SECTION: return [
			at(),
			new _t(),
			ut(),
			dt()
		];
		case _n.CURRENT_SECTION: return [
			at(),
			new vt(),
			ut(),
			dt()
		];
		default: return;
	}
}, yn = class e extends u {
	constructor(t) {
		if (super("w:r"), i(this, "properties", void 0), i(this, "following", []), this.properties = new pn(t), this.root.push(this.properties), t.break) for (let e = 0; e < t.break; e++) this.root.push(nt());
		if (t.children) for (let [n, r] of t.children.entries()) {
			if (s(r) === "w:r") {
				let i = t.children.slice(n + 1);
				this.following = [r, ...i.length > 0 ? [new e(v(v({}, t), {}, {
					break: void 0,
					children: i
				}))] : []];
				break;
			}
			if (typeof r == "string") {
				let i = vn(r);
				if (i) {
					let r = t.children.slice(n + 1), a = (n) => new e(v(v({}, t), {}, {
						break: void 0,
						children: n
					})), o = this.root.length === 1;
					o && this.root.push(i[0]);
					let s = o ? i.slice(1) : i;
					this.following = [...s.map((e) => a([e])), ...r.length > 0 ? [a(r)] : []];
					break;
				}
				this.root.push(new gn(r));
			} else this.root.push(r);
		}
		else t.text !== void 0 && this.root.push(new gn(t.text));
	}
	get writtenAs() {
		return this.following.length > 0 ? [this, ...this.following.flatMap((e) => e.writtenAs ?? e)] : void 0;
	}
}, H = class extends yn {
	constructor(e) {
		super(typeof e == "string" ? { text: e } : e);
	}
}, bn = {
	CHARACTER: "character",
	COLUMN: "column",
	INSIDE_MARGIN: "insideMargin",
	LEFT_MARGIN: "leftMargin",
	MARGIN: "margin",
	OUTSIDE_MARGIN: "outsideMargin",
	PAGE: "page",
	RIGHT_MARGIN: "rightMargin"
}, xn = {
	BOTTOM_MARGIN: "bottomMargin",
	INSIDE_MARGIN: "insideMargin",
	LINE: "line",
	MARGIN: "margin",
	OUTSIDE_MARGIN: "outsideMargin",
	PAGE: "page",
	PARAGRAPH: "paragraph",
	TOP_MARGIN: "topMargin"
}, Sn = () => new z({
	name: "wp:simplePos",
	attributes: {
		x: {
			key: "x",
			value: 0
		},
		y: {
			key: "y",
			value: 0
		}
	}
}), Cn = (e) => new z({
	name: "wp:align",
	children: [e]
}), wn = (e) => new z({
	name: "wp:posOffset",
	children: [e.toString()]
}), Tn = ({ relative: e, align: t, offset: n }) => new z({
	name: "wp:positionH",
	attributes: { relativeFrom: {
		key: "relativeFrom",
		value: e ?? bn.PAGE
	} },
	children: [(() => {
		if (t) return Cn(t);
		if (n !== void 0) return wn(n);
		throw Error("There is no configuration provided for floating position (Align or offset)");
	})()]
}), En = ({ relative: e, align: t, offset: n }) => new z({
	name: "wp:positionV",
	attributes: { relativeFrom: {
		key: "relativeFrom",
		value: e ?? xn.PAGE
	} },
	children: [(() => {
		if (t) return Cn(t);
		if (n !== void 0) return wn(n);
		throw Error("There is no configuration provided for floating position (Align or offset)");
	})()]
}), Dn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			cx: "cx",
			cy: "cy"
		});
	}
}, On = class extends u {
	constructor(e, t) {
		super("a:ext"), i(this, "attributes", void 0), this.attributes = new Dn({
			cx: e,
			cy: t
		}), this.root.push(this.attributes);
	}
}, kn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			x: "x",
			y: "y"
		});
	}
}, An = class extends u {
	constructor(e, t) {
		super("a:off"), this.root.push(new kn({
			x: e ?? 0,
			y: t ?? 0
		}));
	}
}, jn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			flipVertical: "flipV",
			flipHorizontal: "flipH",
			rotation: "rot"
		});
	}
}, Mn = class extends u {
	constructor(e) {
		var t, n;
		super("a:xfrm"), i(this, "extents", void 0), i(this, "offset", void 0), this.root.push(new jn({
			flipVertical: e.flip?.vertical,
			flipHorizontal: e.flip?.horizontal,
			rotation: e.rotation
		})), this.offset = new An((t = e.offset) == null || (t = t.emus) == null ? void 0 : t.x, (n = e.offset) == null || (n = n.emus) == null ? void 0 : n.y), this.extents = new On(e.emus.x, e.emus.y), this.root.push(this.offset), this.root.push(this.extents);
	}
}, Nn = () => new z({ name: "a:noFill" }), Pn = (e) => new z({
	name: "a:srgbClr",
	attributes: { value: {
		key: "val",
		value: e.value
	} }
}), Fn = (e) => new z({
	name: "a:schemeClr",
	attributes: { value: {
		key: "val",
		value: e.value
	} }
}), In = (e) => new z({
	name: "a:solidFill",
	children: [e.type === "rgb" ? Pn(e) : Fn(e)]
}), Ln = {
	ROUND: "rnd",
	SQUARE: "sq",
	FLAT: "flat"
}, Rn = {
	SINGLE: "sng",
	DOUBLE: "dbl",
	THICK_THIN: "thickThin",
	THIN_THICK: "thinThick",
	TRI: "tri"
}, zn = {
	CENTER: "ctr",
	INSET: "in"
}, Bn = (e) => new z({
	name: "a:ln",
	attributes: {
		width: {
			key: "w",
			value: e.width
		},
		cap: {
			key: "cap",
			value: e.cap === void 0 ? void 0 : Ln[e.cap]
		},
		compoundLine: {
			key: "cmpd",
			value: e.compoundLine === void 0 ? void 0 : Rn[e.compoundLine]
		},
		align: {
			key: "algn",
			value: e.align === void 0 ? void 0 : zn[e.align]
		}
	},
	children: [e.type === "noFill" ? Nn() : e.solidFillType === "rgb" ? In({
		type: "rgb",
		value: e.value
	}) : In({
		type: "scheme",
		value: e.value
	})]
}), Vn = class extends u {
	constructor() {
		super("a:avLst");
	}
}, Hn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { prst: "prst" });
	}
}, Un = class extends u {
	constructor() {
		super("a:prstGeom"), this.root.push(new Hn({ prst: "rect" })), this.root.push(new Vn());
	}
}, Wn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { bwMode: "bwMode" });
	}
}, Gn = class extends u {
	constructor({ element: e, outline: t, solidFill: n, transform: r }) {
		super(`${e}:spPr`), i(this, "form", void 0), this.root.push(new Wn({ bwMode: "auto" })), this.form = new Mn(r), this.root.push(this.form), this.root.push(new Un()), n ? this.root.push(In(n)) : t && this.root.push(Nn()), t && this.root.push(Bn(t));
	}
}, Kn = (e = {}) => new z({
	name: "wps:bodyPr",
	attributes: {
		lIns: {
			key: "lIns",
			value: e.margins?.left
		},
		rIns: {
			key: "rIns",
			value: e.margins?.right
		},
		tIns: {
			key: "tIns",
			value: e.margins?.top
		},
		bIns: {
			key: "bIns",
			value: e.margins?.bottom
		},
		anchor: {
			key: "anchor",
			value: e.verticalAnchor
		}
	},
	children: [...e.noAutoFit ? [new R("a:noAutofit", e.noAutoFit)] : []]
}), qn = (e = { txBox: "1" }) => new z({
	name: "wps:cNvSpPr",
	attributes: { txBox: {
		key: "txBox",
		value: e.txBox
	} }
}), Jn = (e) => new z({
	name: "w:txbxContent",
	children: [...e]
}), Yn = (e) => new z({
	name: "wps:txbx",
	children: [Jn(e)]
}), Xn = (e) => new z({
	name: "wps:wsp",
	children: [
		qn(e.nonVisualProperties),
		new Gn({
			element: "wps",
			transform: e.transformation,
			outline: e.outline,
			solidFill: e.solidFill
		}),
		Yn(e.children),
		Kn(e.bodyProperties)
	]
}), Zn = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { uri: "uri" });
	}
}, Qn = (e) => new z({
	name: "asvg:svgBlip",
	attributes: {
		asvg: {
			key: "xmlns:asvg",
			value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
		},
		embed: {
			key: "r:embed",
			value: `rId{${e.fileName}}`
		}
	}
}), $n = (e) => new z({
	name: "a:ext",
	attributes: { uri: {
		key: "uri",
		value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
	} },
	children: [Qn(e)]
}), er = (e) => new z({
	name: "a:extLst",
	children: [$n(e)]
}), tr = (e) => new z({
	name: "a:blip",
	attributes: {
		embed: {
			key: "r:embed",
			value: `rId{${e.type === "svg" ? e.fallback.fileName : e.fileName}}`
		},
		cstate: {
			key: "cstate",
			value: "none"
		}
	},
	children: e.type === "svg" ? [er(e)] : []
}), nr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			left: "l",
			top: "t",
			right: "r",
			bottom: "b"
		});
	}
}, rr = (e, t) => {
	if (e !== void 0) {
		if (!(e >= 0 && e <= 100)) throw Error(`Invalid crop ${t} ${e}. Expected a number from 0 to 100`);
		return Math.round(e * 1e3);
	}
}, ir = class extends u {
	constructor(e) {
		super("a:srcRect"), e && this.root.push(new nr({
			left: rr(e.left, "left"),
			top: rr(e.top, "top"),
			right: rr(e.right, "right"),
			bottom: rr(e.bottom, "bottom")
		}));
	}
}, ar = class extends u {
	constructor() {
		super("a:fillRect");
	}
}, or = class extends u {
	constructor() {
		super("a:stretch"), this.root.push(new ar());
	}
}, sr = class extends u {
	constructor(e, t) {
		super("pic:blipFill"), this.root.push(tr(e)), this.root.push(new ir(t)), this.root.push(new or());
	}
}, cr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			noChangeAspect: "noChangeAspect",
			noChangeArrowheads: "noChangeArrowheads"
		});
	}
}, lr = class extends u {
	constructor() {
		super("a:picLocks"), this.root.push(new cr({
			noChangeAspect: 1,
			noChangeArrowheads: 1
		}));
	}
}, ur = class extends u {
	constructor() {
		super("pic:cNvPicPr"), this.root.push(new lr());
	}
}, dr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "id",
			name: "name",
			descr: "descr"
		});
	}
}, fr = class extends u {
	constructor() {
		super("pic:cNvPr"), this.root.push(new dr({
			id: 0,
			name: "",
			descr: ""
		}));
	}
	prepForXml(e) {
		for (let t = e.stack.length - 1; t >= 0; t--) {
			let n = e.stack[t];
			if (n instanceof eo) {
				this.root.push(n.createDrawingClick(e, !1));
				break;
			}
		}
		let t = super.prepForXml(e);
		return this.root.splice(1), t;
	}
}, pr = class extends u {
	constructor() {
		super("pic:nvPicPr"), this.root.push(new fr()), this.root.push(new ur());
	}
}, mr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { xmlns: "xmlns:pic" });
	}
}, hr = class extends u {
	constructor({ mediaData: e, transform: t, outline: n, solidFill: r, crop: i }) {
		super("pic:pic"), this.root.push(new mr({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" })), this.root.push(new pr()), this.root.push(new sr(e, i)), this.root.push(new Gn({
			element: "pic",
			transform: t,
			outline: n,
			solidFill: r
		}));
	}
}, gr = (e) => {
	var t, n;
	return new z({
		name: "a:xfrm",
		attributes: {
			flipVertical: {
				key: "flipV",
				value: e.flip?.vertical
			},
			flipHorizontal: {
				key: "flipH",
				value: e.flip?.horizontal
			},
			rotation: {
				key: "rot",
				value: e.rotation
			}
		},
		children: [
			new An((t = e.offset) == null || (t = t.emus) == null ? void 0 : t.x, (n = e.offset) == null || (n = n.emus) == null ? void 0 : n.y),
			new On(e.emus.x, e.emus.y),
			new z({
				name: "a:chOff",
				attributes: {
					x: {
						key: "x",
						value: 0
					},
					y: {
						key: "y",
						value: 0
					}
				}
			}),
			new z({
				name: "a:chExt",
				attributes: {
					x: {
						key: "cx",
						value: e.emus.x
					},
					y: {
						key: "cy",
						value: e.emus.y
					}
				}
			})
		]
	});
}, _r = () => new z({ name: "wpg:cNvGrpSpPr" }), vr = (e) => new z({
	name: "wpg:wgp",
	children: [
		_r(),
		new z({
			name: "wpg:grpSpPr",
			children: [gr(e.transformation)]
		}),
		...e.children
	]
}), yr = class extends u {
	constructor({ mediaData: e, transform: t, outline: n, solidFill: r, crop: i }) {
		if (super("a:graphicData"), e.type === "graphic") this.root.push(new Zn({ uri: e.uri })), this.root.push(e.content);
		else if (e.type === "wps") {
			this.root.push(new Zn({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
			let i = Xn(v(v({}, e.data), {}, {
				transformation: t,
				outline: n,
				solidFill: r
			}));
			this.root.push(i);
		} else if (e.type === "wpg") {
			this.root.push(new Zn({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
			let n = vr({
				children: e.children.map((e) => e.type === "wps" ? Xn(v(v({}, e.data), {}, {
					transformation: e.transformation,
					outline: e.outline,
					solidFill: e.solidFill
				})) : new hr({
					mediaData: e,
					transform: e.transformation,
					outline: e.outline,
					solidFill: e.solidFill
				})),
				transformation: t
			});
			this.root.push(n);
		} else {
			this.root.push(new Zn({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
			let a = new hr({
				mediaData: e,
				transform: t,
				outline: n,
				solidFill: r,
				crop: i
			});
			this.root.push(a);
		}
	}
}, br = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { a: "xmlns:a" });
	}
}, xr = class extends u {
	constructor({ mediaData: e, transform: t, outline: n, solidFill: r, crop: a }) {
		super("a:graphic"), i(this, "data", void 0), this.root.push(new br({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" })), this.data = new yr({
			mediaData: e,
			transform: t,
			outline: n,
			solidFill: r,
			crop: a
		}), this.root.push(this.data);
	}
}, Sr = {
	NONE: 0,
	SQUARE: 1,
	TIGHT: 2,
	TOP_AND_BOTTOM: 3,
	THROUGH: 4
}, Cr = {
	BOTH_SIDES: "bothSides",
	LEFT: "left",
	RIGHT: "right",
	LARGEST: "largest"
}, wr = () => new z({ name: "wp:wrapNone" }), Tr = (e, t = {
	top: 0,
	bottom: 0,
	left: 0,
	right: 0
}) => new z({
	name: "wp:wrapSquare",
	attributes: {
		wrapText: {
			key: "wrapText",
			value: e.side || Cr.BOTH_SIDES
		},
		distT: {
			key: "distT",
			value: t.top
		},
		distB: {
			key: "distB",
			value: t.bottom
		},
		distL: {
			key: "distL",
			value: t.left
		},
		distR: {
			key: "distR",
			value: t.right
		}
	}
}), Er = 21600, Dr = (e, { x: t, y: n }) => new z({
	name: e,
	attributes: {
		x: {
			key: "x",
			value: t
		},
		y: {
			key: "y",
			value: n
		}
	}
}), Or = () => new z({
	name: "wp:wrapPolygon",
	attributes: { edited: {
		key: "edited",
		value: !1
	} },
	children: [
		Dr("wp:start", {
			x: 0,
			y: 0
		}),
		Dr("wp:lineTo", {
			x: 0,
			y: Er
		}),
		Dr("wp:lineTo", {
			x: Er,
			y: Er
		}),
		Dr("wp:lineTo", {
			x: Er,
			y: 0
		}),
		Dr("wp:lineTo", {
			x: 0,
			y: 0
		})
	]
}), kr = (e, t = {}, n) => new z({
	name: e,
	attributes: {
		wrapText: {
			key: "wrapText",
			value: n?.side ?? Cr.BOTH_SIDES
		},
		distL: {
			key: "distL",
			value: t.left
		},
		distR: {
			key: "distR",
			value: t.right
		}
	},
	children: [Or()]
}), Ar = (e, t) => kr("wp:wrapTight", e, t), jr = (e, t) => kr("wp:wrapThrough", e, t), Mr = (e = {
	top: 0,
	bottom: 0
}) => new z({
	name: "wp:wrapTopAndBottom",
	attributes: {
		distT: {
			key: "distT",
			value: e.top
		},
		distB: {
			key: "distB",
			value: e.bottom
		}
	}
}), Nr = { EXTERNAL: "External" }, Pr = (e, t, n, r) => new z({
	name: "Relationship",
	attributes: {
		id: {
			key: "Id",
			value: e
		},
		type: {
			key: "Type",
			value: t
		},
		target: {
			key: "Target",
			value: n
		},
		targetMode: {
			key: "TargetMode",
			value: r
		}
	}
}), Fr = (e, t) => new z({
	name: "a:hlinkClick",
	attributes: v(v({}, t ? { xmlns: {
		key: "xmlns:a",
		value: "http://schemas.openxmlformats.org/drawingml/2006/main"
	} } : {}), {}, { id: {
		key: "r:id",
		value: `rId${e}`
	} })
}), Ir = "{C183D7F6-B498-43B3-948B-1728B52AA6E4}", Lr = (e) => new z({
	name: "a:extLst",
	attributes: { namespace: {
		key: "xmlns:a",
		value: e ? "http://schemas.openxmlformats.org/drawingml/2006/main" : void 0
	} },
	children: [new z({
		name: "a:ext",
		attributes: { uri: {
			key: "uri",
			value: Ir
		} },
		children: [new z({
			name: "adec:decorative",
			attributes: {
				namespace: {
					key: "xmlns:adec",
					value: "http://schemas.microsoft.com/office/drawing/2017/decorative"
				},
				value: {
					key: "val",
					value: 1
				}
			}
		})]
	})]
}), Rr = class {
	constructor(e) {
		i(this, "link", void 0), i(this, "linkId", Xt()), i(this, "addedTo", /* @__PURE__ */ new WeakSet()), this.link = e;
	}
	createClick(e) {
		return Fr(this.linkId, e);
	}
	addRelationship(e) {
		let t = e.viewWrapper.Relationships;
		this.addedTo.has(t) || (this.addedTo.add(t), t.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, Nr.EXTERNAL));
	}
}, zr = class extends u {
	constructor({ name: e = "", description: t, title: n, id: r } = {}, { link: a, decorative: o } = {}) {
		super("wp:docPr"), i(this, "link", void 0), i(this, "decorative", void 0);
		let s = {
			id: {
				key: "id",
				value: r ?? Kt()
			},
			name: {
				key: "name",
				value: e
			}
		};
		t && (s.description = {
			key: "descr",
			value: t
		}), n && (s.title = {
			key: "title",
			value: n
		}), this.root.push(new p(s)), this.link = a === void 0 ? void 0 : new Rr(a), this.decorative = o;
	}
	prepForXml(e) {
		if (this.link) this.link.addRelationship(e), this.root.push(this.link.createClick(!0));
		else for (let t = e.stack.length - 1; t >= 0; t--) {
			let n = e.stack[t];
			if (n instanceof eo) {
				this.root.push(n.createDrawingClick(e, !0));
				break;
			}
		}
		this.decorative && this.root.push(Lr(!0));
		let t = super.prepForXml(e);
		return this.root.splice(1), t;
	}
}, Br = ({ top: e, right: t, bottom: n, left: r }) => new z({
	name: "wp:effectExtent",
	attributes: {
		top: {
			key: "t",
			value: e
		},
		right: {
			key: "r",
			value: t
		},
		bottom: {
			key: "b",
			value: n
		},
		left: {
			key: "l",
			value: r
		}
	}
}), Vr = 0x7fffffff, Hr = 9525, Ur = (e, t) => {
	if (t !== void 0 && t > Vr) throw Error(`Invalid drawing ${e} ${t} EMUs (${Math.round(t / Hr)} pixels). Word won't open a drawing with a ${e} over ${Vr} EMUs (${Math.floor(Vr / Hr)} pixels). Sizes such as an ImageRun's transformation are in pixels, not EMUs`);
	return t;
}, Wr = ({ x: e, y: t }) => new z({
	name: "wp:extent",
	attributes: {
		x: {
			key: "cx",
			value: Ur("width", e)
		},
		y: {
			key: "cy",
			value: Ur("height", t)
		}
	}
}), Gr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			xmlns: "xmlns:a",
			noChangeAspect: "noChangeAspect"
		});
	}
}, Kr = class extends u {
	constructor() {
		super("a:graphicFrameLocks"), this.root.push(new Gr({
			xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
			noChangeAspect: 1
		}));
	}
}, qr = (e = !0) => new z({
	name: "wp:cNvGraphicFramePr",
	children: e ? [new Kr()] : []
}), Jr = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			distT: "distT",
			distB: "distB",
			distL: "distL",
			distR: "distR",
			allowOverlap: "allowOverlap",
			behindDoc: "behindDoc",
			layoutInCell: "layoutInCell",
			locked: "locked",
			relativeHeight: "relativeHeight",
			simplePos: "simplePos"
		});
	}
}, Yr = class extends u {
	constructor({ mediaData: e, transform: t, drawingOptions: n }) {
		super("wp:anchor");
		let r = v({
			allowOverlap: !0,
			behindDocument: !1,
			lockAnchor: !1,
			layoutInCell: !0,
			verticalPosition: {},
			horizontalPosition: {}
		}, n.floating);
		if (this.root.push(new Jr({
			distT: r.margins && r.margins.top || 0,
			distB: r.margins && r.margins.bottom || 0,
			distL: r.margins && r.margins.left || 0,
			distR: r.margins && r.margins.right || 0,
			simplePos: "0",
			allowOverlap: r.allowOverlap === !0 ? "1" : "0",
			behindDoc: r.behindDocument === !0 ? "1" : "0",
			locked: r.lockAnchor === !0 ? "1" : "0",
			layoutInCell: r.layoutInCell === !0 ? "1" : "0",
			relativeHeight: r.zIndex ? r.zIndex : t.emus.y
		})), this.root.push(Sn()), this.root.push(Tn(r.horizontalPosition)), this.root.push(En(r.verticalPosition)), this.root.push(Wr({
			x: t.emus.x,
			y: t.emus.y
		})), this.root.push(Br(n.effectExtent ?? {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0
		})), n.floating !== void 0 && n.floating.wrap !== void 0) switch (n.floating.wrap.type) {
			case Sr.SQUARE:
				this.root.push(Tr(n.floating.wrap, n.floating.margins));
				break;
			case Sr.TIGHT:
				this.root.push(Ar(n.floating.margins, n.floating.wrap));
				break;
			case Sr.THROUGH:
				this.root.push(jr(n.floating.margins, n.floating.wrap));
				break;
			case Sr.TOP_AND_BOTTOM:
				this.root.push(Mr(n.floating.margins));
				break;
			case Sr.NONE:
			default: this.root.push(wr());
		}
		else this.root.push(wr());
		this.root.push(new zr(n.docProperties, {
			link: n.link,
			decorative: n.decorative
		})), this.root.push(qr(e.type !== "graphic" || e.lockAspectRatio !== !1)), this.root.push(new xr({
			mediaData: e,
			transform: t,
			outline: n.outline,
			solidFill: n.solidFill,
			crop: n.crop
		}));
	}
}, Xr = ({ mediaData: e, transform: t, docProperties: n, outline: r, solidFill: i, crop: a, effectExtent: o, link: s, decorative: c }) => new z({
	name: "wp:inline",
	attributes: {
		distanceTop: {
			key: "distT",
			value: 0
		},
		distanceBottom: {
			key: "distB",
			value: 0
		},
		distanceLeft: {
			key: "distL",
			value: 0
		},
		distanceRight: {
			key: "distR",
			value: 0
		}
	},
	children: [
		Wr({
			x: t.emus.x,
			y: t.emus.y
		}),
		Br(o ?? (r ? {
			top: (r.width ?? 9525) * 2,
			right: (r.width ?? 9525) * 2,
			bottom: (r.width ?? 9525) * 2,
			left: (r.width ?? 9525) * 2
		} : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0
		})),
		new zr(n, {
			link: s,
			decorative: c
		}),
		qr(e.type !== "graphic" || e.lockAspectRatio !== !1),
		new xr({
			mediaData: e,
			transform: t,
			outline: r,
			solidFill: i,
			crop: a
		})
	]
}), Zr = class extends u {
	constructor(e, t = {}) {
		super("w:drawing"), t.floating ? this.root.push(new Yr({
			mediaData: e,
			transform: e.transformation,
			drawingOptions: t
		})) : this.root.push(Xr({
			mediaData: e,
			transform: e.transformation,
			docProperties: t.docProperties,
			outline: t.outline,
			solidFill: t.solidFill,
			crop: t.crop,
			effectExtent: t.effectExtent,
			link: t.link,
			decorative: t.decorative
		}));
	}
}, Qr = (e) => {
	let t = e.indexOf(";base64,"), n = t === -1 ? 0 : t + 8;
	return new Uint8Array(atob(e.substring(n)).split("").map((e) => e.charCodeAt(0)));
}, $r = (e) => typeof e == "string" ? Qr(e) : e, ei = [
	["png", [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	]],
	["jpg", [
		255,
		216,
		255
	]],
	["gif", [
		71,
		73,
		70,
		56,
		55,
		97
	]],
	["gif", [
		71,
		73,
		70,
		56,
		57,
		97
	]],
	["bmp", [66, 77]]
], ti = ({ type: e, data: t }, n) => {
	if (e !== void 0) return e;
	let r = $r(t), i = ArrayBuffer.isView(r) ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength) : new Uint8Array(r), a = ei.find(([, e]) => e.every((e, t) => i[t] === e));
	if (a === void 0) throw Error(`${n}: type isn't given, and data isn't a PNG, JPEG, GIF or BMP file to read it from. Give its type`);
	return a[0];
}, ni = (e, t) => ({
	data: $r(e.data),
	fileName: t,
	transformation: {
		pixels: {
			x: Math.round(e.transformation.width),
			y: Math.round(e.transformation.height)
		},
		emus: {
			x: Math.round(e.transformation.width * 9525),
			y: Math.round(e.transformation.height * 9525)
		},
		flip: e.transformation.flip,
		rotation: e.transformation.rotation ? e.transformation.rotation * 6e4 : void 0
	}
}), ri = (e, t, n) => {
	let r = ti(e, n);
	return v({ type: r }, ni(v(v({}, e), {}, { transformation: t }), `${Zt(e.data)}.${r}`));
}, ii = ({ id: e, author: t, date: n }, r) => new z({
	name: "w:del",
	attributes: {
		id: {
			key: "w:id",
			value: e
		},
		author: {
			key: "w:author",
			value: t
		},
		date: {
			key: "w:date",
			value: n
		}
	},
	children: [r]
}), ai = class extends u {
	constructor(e) {
		let t = e.type === "svg" ? v(v({ type: e.type }, ni(e, `${Zt(e.data)}.svg`)), {}, { fallback: ri(e.fallback, e.transformation, "ImageRun fallback") }) : ri(e, e.transformation, "ImageRun"), n = new Zr(t, {
			floating: e.floating,
			docProperties: e.altText,
			outline: e.outline,
			solidFill: e.solidFill,
			crop: e.crop,
			link: e.link,
			decorative: e.decorative
		}), r = new pn(e.run), a = e.insertion ?? e.deletion, o = e.insertion ? "w:ins" : e.deletion ? "w:del" : "w:r";
		if (super(o), i(this, "imageData", void 0), a) {
			this.root.push(new xt({
				id: a.id,
				author: a.author,
				date: a.date
			}));
			let t = new z({
				name: "w:r",
				children: [r, n]
			});
			this.addChildElement(e.insertion && e.deletion ? ii(e.deletion, t) : t);
		} else this.root.push(r), this.root.push(n);
		this.imageData = t;
	}
	prepForXml(e) {
		return e.file.Media.addImage(this.imageData.fileName, this.imageData), this.imageData.type === "svg" && e.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback), super.prepForXml(e);
	}
}, oi = 32767, si = 780, ci = [
	[1e3, "M"],
	[900, "CM"],
	[500, "D"],
	[400, "CD"],
	[100, "C"],
	[90, "XC"],
	[50, "L"],
	[40, "XL"],
	[10, "X"],
	[9, "IX"],
	[5, "V"],
	[4, "IV"],
	[1, "I"]
], li = (e) => e <= oi ? ci.reduce(({ rest: e, text: t }, [n, r]) => ({
	rest: e % n,
	text: t + r.repeat(Math.floor(e / n))
}), {
	rest: e,
	text: ""
}).text : void 0, ui = (e) => e === 0 ? "" : e <= si ? String.fromCharCode(65 + (e - 1) % 26).repeat(Math.ceil(e / 26)) : void 0, di = (e) => `${e}${e % 100 >= 11 && e % 100 <= 13 ? "th" : [
	"th",
	"st",
	"nd",
	"rd"
][e % 10] ?? "th"}`, fi = (e) => {
	let t = e.charAt(0) !== e.charAt(0).toUpperCase(), n = (e) => (n) => t ? e(n)?.toLowerCase() : e(n);
	switch (e.toLowerCase()) {
		case "arabic": return String;
		case "roman": return n(li);
		case "alphabetic": return n(ui);
		case "ordinal": return (e) => e > 0 ? di(e) : void 0;
		case "arabicdash": return (e) => `- ${e} -`;
		default: return;
	}
}, pi = /* @__PURE__ */ new Set([
	"mergeformat",
	"charformat",
	"mergeformatinet"
]), mi = /* @__PURE__ */ new Set([
	"upper",
	"lower",
	"firstcap",
	"caps"
]), hi = (e) => /^[#0,]*[#0][#0,]*$/.test(e), gi = (e, t) => {
	let n = [...t].filter((e) => e === "0").length, r = n + [...t].filter((e) => e === "#").length, i = String(e).padStart(n, "0");
	if (!(i.length < r || n === 0 && e === 0)) return t.includes(",") ? i.replace(/\B(?=(\d{3})+$)/g, ",") : i;
}, _i = (e, t) => {
	switch (t) {
		case "upper": return e.toUpperCase();
		case "lower": return e.toLowerCase();
		case "firstcap": return e.charAt(0).toUpperCase() + e.slice(1);
		default: return e;
	}
}, vi = (e) => {
	let t = (/* @__PURE__ */ RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is")).exec(e), n = t?.[1].toUpperCase() === "PAGEREF" ? (/* @__PURE__ */ RegExp("^\\s*(\"?)([^\\s\"\\\\]+)\\1(.*)$", "s")).exec(t[2]) : void 0;
	if (!t || t[1].toUpperCase() === "PAGEREF" && !n) return;
	let r = (n ? n[3] : t[2]).match(/"[^"]*"|\S+/g) ?? [], i, a, o = [], s = !1, c = !0;
	for (let e = 0; e < r.length; e++) {
		let t = r[e], n = () => (t.length > 2 ? t.slice(2) : r[++e] ?? "").replace(/^"(.*)"$/, "$1");
		if (/^\\p$/i.test(t)) s = !0;
		else if (t.startsWith("\\#")) {
			let e = n();
			c &&= a === void 0 && hi(e), a ??= e;
		} else if (t.startsWith("\\*")) {
			let e = n(), t = e.toLowerCase();
			mi.has(t) ? o.push(t) : e !== "" && !pi.has(t) && (c &&= i === void 0 && fi(e) !== void 0, i ??= e);
		}
	}
	let l = v(v(v(v({}, i === void 0 ? {} : { numberFormat: i }), a === void 0 ? {} : { picture: a }), o.length === 0 ? {} : { capitals: o[0] }), {}, { written: c && o.length <= 1 && o[0] !== "caps" && (i === void 0 || a === void 0) });
	return v(n ? {
		type: "pageReference",
		bookmark: n[2],
		relative: s
	} : {
		type: "pageCount",
		scope: t[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
	}, l);
}, yi = (e) => (/* @__PURE__ */ RegExp("^\\s*TOC\\b.*\\\\s\\b", "is")).test(e), bi = (e, { enclosing: t, within: n, inTextBox: r }, { estimate: i, sectionPageCount: a, blank: o, relativeTo: s }) => {
	let c = vi(e);
	if (c === void 0) return;
	let { bookmarks: l, pageCount: u, bookmarkPageNumbers: d } = i, { numberFormat: f, picture: p, capitals: m, written: h } = c, g = f !== void 0 || p !== void 0, _ = (e) => e === void 0 ? void 0 : p === void 0 ? fi(f ?? "arabic")(e) : gi(e, p), v = c.type === "pageReference" && c.relative && n === "counted" && !r ? s?.(c.bookmark) : void 0, y;
	return y = h ? c.type === "pageCount" ? _(c.scope === "document" ? u : a) : t.some(yi) ? void 0 : g ? _(d?.get(c.bookmark)) : c.relative ? v : l.get(c.bookmark) : void 0, y === void 0 ? o ? "" : void 0 : _i(y, m);
}, xi = (e, t) => e === "mc:Fallback" || t === "fallback" ? "fallback" : e === "w:del" || e === "w:moveFrom" ? "deleted" : t, Si = (e, t, n, r, i = "counted", a = !1) => {
	for (let s = 0; s < t.length; s++) {
		let c = t[s], l = e.nameOf(c);
		if (l === void 0) continue;
		let u = n[n.length - 1];
		if (l === "w:fldChar") {
			let o = e.attributeOf(c, "w:fldCharType");
			o === "begin" ? n.push({
				begin: c,
				instruction: "",
				inResult: !1
			}) : o === "separate" && u ? (e.writeClean(u.begin, u.instruction), u.inResult = !0, u.result = r.resultOf(u.instruction, {
				within: i,
				enclosing: n.slice(0, -1).map((e) => e.instruction),
				inTextBox: a
			}), u.result !== void 0 && (t.splice(s + 1, 0, e.textElement(u.result)), s++)) : o === "end" && n.pop();
		} else if (l === "w:instrText" && u && !u.inResult) u.instruction += e.textOf(c);
		else if ((l === "w:t" || l === "w:tab" || l === "w:br" || l === "w:cr") && u?.result !== void 0) t.splice(s, 1), s--;
		else if (l === "w:fldSimple") {
			let t = r.resultOf(String(e.attributeOf(c, "w:instr")), {
				within: i,
				enclosing: n.map((e) => e.instruction),
				inTextBox: a
			});
			t === void 0 ? Si(e, e.contentOf(c) ?? [], [], r, i, a) : e.setSimpleFieldResult(c, t);
		} else {
			if (l === "w:p") {
				var o;
				(o = r.beforeParagraph) == null || o.call(r, c);
			}
			Si(e, e.contentOf(c) ?? [], n, r, xi(l, i), a || l === "w:txbxContent"), l === "w:p" && r.afterParagraph(c);
		}
	}
}, Ci = (e, t) => t.flatMap((t) => {
	let n = e.nameOf(t);
	return n === void 0 ? [] : n === "w:sectPr" ? [t] : Ci(e, e.contentOf(t) ?? []);
}), wi = (e, t) => (e.contentOf(t) ?? []).some((t) => e.nameOf(t) === "w:pPr" && (e.contentOf(t) ?? []).some((t) => e.nameOf(t) === "w:sectPr")), Ti = (e, t, n) => {
	let r = Ci(e, [t]).reduce((t, n) => {
		let r = (e.contentOf(n) ?? []).flatMap((t) => {
			let n = e.nameOf(t);
			return n === "w:headerReference" || n === "w:footerReference" ? [[`${n} ${String(e.attributeOf(t, "w:type"))}`, String(e.attributeOf(t, "r:id"))]] : [];
		});
		return [...t, new Map([...t[t.length - 1] ?? [], ...r])];
	}, []).reduce((e, t, r) => {
		for (let i of t.values()) e.set(i, [...e.get(i) ?? [], n[r]]);
		return e;
	}, /* @__PURE__ */ new Map());
	return new Map([...r].flatMap(([e, [t, ...n]]) => t !== void 0 && n.every((e) => e === t) ? [[e, t]] : []));
}, Ei = (e, t, n, { blank: r }) => {
	let { sectionPageCounts: i = [], relativePositions: a } = n, o = 0, s = /* @__PURE__ */ new Map(), c = (e) => {
		var t;
		let n = s.get(e) ?? 0;
		return s.set(e, n + 1), a == null || (t = a.get(e)) == null ? void 0 : t[n];
	};
	return Si(e, [t], [], {
		resultOf: (e, t) => bi(e, t, {
			estimate: n,
			sectionPageCount: i[o],
			blank: r,
			relativeTo: c
		}),
		afterParagraph: (t) => {
			o += +!!wi(e, t);
		}
	}), Ti(e, t, i);
}, Di = (e, t, n, { blank: r, sectionPageCount: i, notes: a = !1 }) => {
	let o = (e) => {
		let t = n.bookmarks.get(e);
		return t === void 0 ? void 0 : `on page ${t}`;
	};
	Si(e, [t], [], {
		resultOf: (e, t) => bi(e, t, v({
			estimate: n,
			sectionPageCount: i,
			blank: r
		}, a ? { relativeTo: o } : {})),
		afterParagraph: () => void 0
	});
}, Oi = (e, t, { beforeParagraph: n, resultOf: r }) => Si(e, [t], [], {
	resultOf: (e, { within: t }) => r(e, t),
	beforeParagraph: n,
	afterParagraph: () => void 0
}), ki = class extends u {
	constructor(e = {}) {
		super("w:instrText"), i(this, "properties", void 0), this.properties = e, this.root.push(new mt({ space: pt.PRESERVE }));
		let t = "TOC";
		if (this.properties.captionLabel && (t = `${t} \\a "${this.properties.captionLabel}"`), this.properties.entriesFromBookmark && (t = `${t} \\b "${this.properties.entriesFromBookmark}"`), this.properties.captionLabelIncludingNumbers && (t = `${t} \\c "${this.properties.captionLabelIncludingNumbers}"`), this.properties.sequenceAndPageNumbersSeparator && (t = `${t} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`), this.properties.tcFieldIdentifier && (t = `${t} \\f "${this.properties.tcFieldIdentifier}"`), this.properties.hyperlink && (t = `${t} \\h`), this.properties.tcFieldLevelRange && (t = `${t} \\l "${this.properties.tcFieldLevelRange}"`), this.properties.pageNumbersEntryLevelsRange && (t = `${t} \\n "${this.properties.pageNumbersEntryLevelsRange}"`), this.properties.headingStyleRange && (t = `${t} \\o "${this.properties.headingStyleRange}"`), this.properties.entryAndPageNumberSeparator && (t = `${t} \\p "${this.properties.entryAndPageNumberSeparator}"`), this.properties.seqFieldIdentifierForPrefix && (t = `${t} \\s "${this.properties.seqFieldIdentifierForPrefix}"`), this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
			let e = this.properties.stylesWithLevels.map((e) => `${e.styleName},${e.level}`).join(",");
			t = `${t} \\t "${e}"`;
		}
		this.properties.useAppliedParagraphOutlineLevel && (t = `${t} \\u`), this.properties.preserveTabInEntries && (t = `${t} \\w`), this.properties.preserveNewLineInEntries && (t = `${t} \\x`), this.properties.hideTabAndPageNumbersInWebView && (t = `${t} \\z`), this.root.push(t);
	}
}, Ai = class extends u {
	constructor() {
		super("w:sdtContent");
	}
}, ji = (e) => e === void 0 ? ct() : at(e), Mi = /* @__PURE__ */ new WeakMap(), Ni = class {
	constructor() {
		i(this, "ids", []);
	}
	get(e) {
		var t;
		return (t = this.ids)[e] ?? (t[e] = qt()), this.ids[e];
	}
}, Pi = (e) => typeof e == "object" && e ? Object.keys(e)[0] : void 0, Fi = (e) => {
	let t = Pi(e), n = t === void 0 ? void 0 : e[t];
	return Array.isArray(n) ? n : n === void 0 ? [] : [n];
}, Ii = (e, t) => Fi(e).find((e) => Pi(e) === t), Li = (e, t) => {
	var n;
	return (n = Ii(e, "_attr")) == null || (n = n._attr) == null ? void 0 : n[t];
}, Ri = (e, t) => {
	let n = Li(e, t);
	return n === void 0 ? void 0 : Number(n);
}, zi = /* @__PURE__ */ new Set([
	"w:tbl",
	"w:tr",
	"w:tc",
	"w:sdt",
	"w:sdtContent",
	"w:customXml"
]), Bi = (e) => e.flatMap((e) => {
	let t = Pi(e);
	return t === "w:p" || Mi.has(e) ? [e] : t !== void 0 && zi.has(t) ? Bi(Fi(e)) : [];
}), Vi = /* @__PURE__ */ new Set([
	"w:r",
	"w:hyperlink",
	"w:ins",
	"w:moveTo",
	"w:smartTag",
	"w:customXml",
	"w:sdt",
	"w:sdtContent",
	"w:fldSimple",
	"w:dir",
	"w:bdo"
]), Hi = (e) => {
	switch (Pi(e)) {
		case "w:t": return Fi(e).filter((e) => typeof e == "string").join("");
		case "w:tab": return "	";
		case "w:br": return [void 0, "textWrapping"].includes(Li(e, "w:type")) ? "\n" : "";
		case "w:cr": return "\n";
		case "w:noBreakHyphen": return "-";
		default: return "";
	}
}, Ui = (e) => {
	let t = [], n = (e) => {
		let r = Pi(e);
		if (r !== void 0 && Vi.has(r)) return Fi(e).map(n).join("");
		if (r === "w:fldChar") {
			let n = Li(e, "w:fldCharType");
			return n === "begin" ? t.push(!1) : n === "separate" ? t[t.length - 1] = !0 : t.pop(), "";
		}
		return t.every(Boolean) ? Hi(e) : "";
	};
	return Fi(e).map(n).join("");
}, Wi = (e) => {
	let t = Pi(e);
	return t === "w:bookmarkStart" ? [{
		start: !0,
		id: Li(e, "w:id"),
		name: Li(e, "w:name")
	}] : t === "w:bookmarkEnd" ? [{
		start: !1,
		id: Li(e, "w:id")
	}] : t === void 0 || t === "_attr" ? [] : Fi(e).flatMap(Wi);
}, Gi = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.map((e) => {
		let n = Wi(e), r = /* @__PURE__ */ new Set([...t.values(), ...n.flatMap((e) => e.start ? [e.name] : [])]);
		for (let e of n) e.start ? t.set(e.id, e.name) : t.delete(e.id);
		return r;
	});
}, Ki = (e, t) => {
	let n = t ? Gi(e) : [];
	return e.map((e, t) => {
		let r = Ii(e, "w:pPr");
		return {
			element: e,
			styleId: Li(Ii(r, "w:pStyle"), "w:val"),
			outlineLevel: Ri(Ii(r, "w:outlineLvl"), "w:val"),
			text: Ui(e),
			bookmarks: n[t] ?? /* @__PURE__ */ new Set()
		};
	});
}, qi = (e) => {
	var t;
	let n = (t = e.file) == null || (t = t.Styles) == null ? void 0 : t.prepForXml(e);
	return new Map(Fi(n).filter((e) => Pi(e) === "w:style" && ["paragraph", void 0].includes(Li(e, "w:type"))).map((e) => [Li(e, "w:styleId"), {
		name: Li(Ii(e, "w:name"), "w:val"),
		basedOn: Li(Ii(e, "w:basedOn"), "w:val"),
		outlineLevel: Ri(Ii(Ii(e, "w:pPr"), "w:outlineLvl"), "w:val")
	}]));
}, Ji = (e) => {
	let t = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(e);
	return t ? [Number(t[1]), Number(t[2])] : void 0;
}, Yi = (e, [t, n]) => e >= t && e <= n, Xi = (e, t) => {
	if (e === void 0) return;
	let n = /^heading ?([1-9])$/i.exec(t.get(e)?.name ?? e);
	return n ? Number(n[1]) : void 0;
}, Zi = (e, t, n = 0) => {
	if (e === void 0 || n > t.size) return;
	let r = t.get(e), i = Xi(e, t);
	return r?.outlineLevel ?? (i === void 0 ? Zi(r?.basedOn, t, n + 1) : i - 1);
}, Qi = (e) => {
	let t = qi(e);
	return (e) => {
		let n = Ii(e, "w:pPr"), r = Li(Ii(n, "w:pStyle"), "w:val"), i = Xi(r, t), a = $i({
			styleId: r,
			outlineLevel: Ri(Ii(n, "w:outlineLvl"), "w:val")
		}, t), o = a === void 0 || a >= 9 ? void 0 : a + 1;
		return i !== void 0 && (o === void 0 || o === i) ? i : o === void 0 ? void 0 : "unclear";
	};
}, $i = (e, t) => e.outlineLevel ?? Zi(e.styleId, t), ea = (e, t, n) => {
	let { entriesFromBookmark: r, headingStyleRange: i, stylesWithLevels: a = [], useAppliedParagraphOutlineLevel: o } = e;
	if (t.text.trim() === "" || r && !t.bookmarks.has(r)) return;
	let s = [t.styleId, t.styleId === void 0 ? void 0 : n.get(t.styleId)?.name].filter((e) => e !== void 0).map((e) => e.toLowerCase()), c = a.find((e) => s.includes(e.styleName.toLowerCase()));
	if (c) return c.level;
	let l = !!i || a.length > 0 || !!o || !!e.tcFieldIdentifier || !!e.tcFieldLevelRange || !!e.captionLabel || !!e.captionLabelIncludingNumbers, u = i ? Ji(i) : l ? void 0 : [1, 9], d = Xi(t.styleId, n);
	if (u && d !== void 0 && Yi(d, u)) return d;
	let f = o ? $i(t, n) : void 0;
	return f !== void 0 && Yi(f + 1, u ?? [1, 9]) ? f + 1 : void 0;
}, ta = (e, t) => {
	let n = t.preserveTabInEntries ? e : e.replace(/\t/g, " ");
	return (t.preserveNewLineInEntries ? n.split("\n") : [n.replace(/\n/g, " ")]).map((e, t) => new H({
		break: t > 0 ? 1 : void 0,
		children: e.split("	").flatMap((e, t) => [...t > 0 ? [new La()] : [], ...e === "" ? [] : [e]])
	}));
}, na = ({ text: e, separator: t }) => t === "tab" ? [new H(e), new H({ children: [new La()] })] : [new H(`${e} `)], ra = (e, t) => {
	let n = 240 * (e - 1) + t + 240;
	return n <= 1920 ? Math.ceil(n / 240) * 240 : Math.round(n);
}, ia = (e, t) => [...t].find(([, t]) => t.name?.toLowerCase() === `toc ${e}`)?.[0] ?? `TOC${e}`, aa = ({ properties: e, beginDirty: t, textWidth: n, tabLeader: r }, i, a, o) => {
	let s = e.pageNumbersEntryLevelsRange ? Ji(e.pageNumbersEntryLevelsRange) ?? [1, 9] : void 0, c = new Ai();
	return i.forEach((i, o) => {
		let l = s === void 0 || !Yi(i.level, s), u = [
			...i.listNumber ? na(i.listNumber) : [],
			...ta(i.title, e),
			...l ? [new H({ children: [e.entryAndPageNumberSeparator || new La()] }), new uo(i.bookmark, { hyperlink: e.hyperlink })] : []
		];
		c.addChildElement(new Ao({
			style: ia(i.level, a),
			tabStops: [...i.listNumber?.separator === "tab" ? [{
				type: "left",
				position: ra(i.level, i.listNumber.width)
			}] : [], {
				type: "right",
				position: n,
				leader: r
			}],
			children: [...o === 0 ? [new yn({ children: [
				ji(t),
				new ki(e),
				ut()
			] })] : [], ...e.hyperlink ? [new to({
				anchor: i.bookmark,
				children: u
			})] : u]
		}));
	}), c.addChildElement(new Ao({ children: [new yn({ children: [dt()] })] })), c.prepForXml(o);
}, oa = (e, t, n, r) => {
	let i = Fi(e), a = i.findIndex((e) => Pi(e) === "w:pPr") + 1;
	e["w:p"] = [
		...i.slice(0, a),
		new oo(t, n).prepForXml(r),
		...i.slice(a),
		new so(n).prepForXml(r)
	];
}, sa = (e, t, n, r) => {
	let i = Bi(Fi(e)), a = i.flatMap((e) => {
		let t = Mi.get(e);
		return t ? [[e, t]] : [];
	});
	if (a.length === 0) return;
	let o = qi(t), s = a.some(([, { properties: e }]) => !!e.entriesFromBookmark), c = Ki(i.filter((e) => Pi(e) === "w:p"), s), l = new Set(Wi(e).flatMap((e) => e.start ? [e.name] : [])), u = 0, d = () => {
		do
			u++;
		while (l.has(`_Toc${u}`));
		return `_Toc${u}`;
	}, f = c.map((e) => ({
		paragraph: e,
		levels: a.map(([, { properties: t }]) => ea(t, e, o))
	})).filter(({ levels: e }) => e.some((e) => e !== void 0)).map((e, t) => v(v({}, e), {}, {
		id: n.get(t),
		name: d()
	}));
	for (let { paragraph: e, id: n, name: r } of f) oa(e.element, r, n, t);
	let p = f.length > 0 ? r?.(e) : void 0;
	a.forEach(([e, n], r) => {
		let i = f.flatMap(({ paragraph: e, levels: t, name: n }) => {
			let i = t[r], a = p?.get(n);
			return i === void 0 ? [] : [v({
				title: e.text,
				level: i,
				bookmark: n
			}, a ? { listNumber: a } : {})];
		});
		i.length !== 0 && (e["w:sdt"] = Fi(e).map((e) => Pi(e) === "w:sdtContent" ? aa(n, i, o, t) : e));
	});
}, ca = /* @__PURE__ */ RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u"), la = (e) => {
	let t, n = !1, r, i = !1, a = !1;
	for (let o = 0; o < e.length; o++) {
		let s = e[o], c = e[o + 1] ?? "", l;
		if (o === 0 && !s.startsWith("\\")) l = { type: "bookmark" };
		else if (s === "\\c" || s === "\\n") l = { type: s === "\\c" ? "repeat" : "next" };
		else if ((s === "\\r" || s === "\\s") && /^\d+$/.test(c)) o++, l = s === "\\r" ? {
			type: "reset",
			to: Number(c)
		} : {
			type: "heading",
			level: Number(c)
		};
		else if (s === "\\h") n = !0;
		else if (s === "\\#" && o + 1 < e.length) o++, a = !0;
		else if (s === "\\*" && o + 1 < e.length) {
			let t = e[++o];
			if (mi.has(t.toLowerCase())) i = !0;
			else if (!pi.has(t.toLowerCase())) {
				if (r !== void 0) return;
				r = t;
			}
		} else return;
		if (l && t) return;
		t = l ?? t;
	}
	if (t?.type === "bookmark" && e.length > 1) return;
	let o = !a && !(i && r !== void 0 && r.toLowerCase() !== "arabic");
	return {
		step: t ?? { type: "next" },
		hidden: n && r === void 0,
		format: o ? r ?? "ARABIC" : ""
	};
}, ua = (e) => {
	let t = (/* @__PURE__ */ RegExp("^\\s*SEQ\\b(.*)$", "is")).exec(e);
	if (!t) return;
	let [n, ...r] = t[1].match(/"[^"]*"|\S+/g) ?? [];
	if (n === void 0) return {};
	let i = n.replace(/^"(.*)"$/, "$1");
	return ca.test(i) ? {
		identifier: i,
		sequence: la(r)
	} : { identifier: i };
}, da = (e) => ua(e) !== void 0, fa = (e) => typeof e != "object" || !e ? [] : Array.isArray(e) ? e.flatMap(fa) : Object.entries(e).flatMap(([e, t]) => [...(e === "w:instrText" && Array.isArray(t) ? t : e === "_attr" ? [t["w:instr"]] : []).flatMap((e) => {
	let t = typeof e == "string" ? ua(e) : void 0;
	return t?.identifier === void 0 ? [] : [t.identifier.toLowerCase()];
}), ...fa(t)]), pa = (e) => {
	let t = e.file?.Comments;
	if (!t) return /* @__PURE__ */ new Set();
	let n = {
		View: t,
		Relationships: t.Relationships
	};
	return new Set(fa(t.prepForXml(v(v({}, e), {}, {
		viewWrapper: n,
		stack: []
	}))));
}, ma = (e) => {
	let t = Qi(e), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = [], a = -1, o = -1, s, c = (e, t) => {
		let n = Math.max(-1, ...i.slice(1, t + 1).filter((e) => e !== void 0)), o = (r.get(e) ?? []).filter((e) => e.paragraph >= n), s = o.every(({ step: e }) => e?.type === "next" || e?.type === "heading" && e.level === t);
		return a > n || !s ? void 0 : o.length + 1;
	};
	return {
		startParagraph: (e) => {
			o++;
			let n = t(e);
			n === "unclear" ? a = o : n !== void 0 && (i[n] = o);
		},
		numberOf: (t, i) => {
			let { identifier: a, sequence: l } = ua(t);
			if (a === void 0 || i === "fallback") return;
			s ??= pa(e);
			let u = a.toLowerCase();
			if (l?.step.type === "bookmark" && i === "counted" && !s.has(u)) return;
			let d = n.has(u) ? n.get(u) : 0, f = s.has(u) || i === "deleted" ? void 0 : l?.step, p = f?.type === "reset" ? f.to : f?.type === "repeat" ? d : f?.type === "heading" ? c(u, f.level) : f?.type === "next" && d !== void 0 ? d + 1 : void 0;
			return n.set(u, p), r.set(u, [...r.get(u) ?? [], v({ paragraph: o }, p === void 0 ? {} : { step: f })]), p === void 0 || l === void 0 ? void 0 : l.hidden ? "" : fi(l.format)?.(p);
		}
	};
}, ha = (e) => {
	let t = typeof e == "object" && e && !Array.isArray(e) ? Object.keys(e)[0] : void 0;
	return t === "_attr" ? void 0 : t;
}, ga = (e) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, e] }), _a = {
	nameOf: ha,
	contentOf: (e) => {
		let t = e[ha(e)];
		return Array.isArray(t) ? t : void 0;
	},
	attributeOf: (e, t) => {
		var n;
		let r = e[ha(e)], i = Array.isArray(r) ? r.find((e) => typeof e == "object" && !!e && "_attr" in e) : r;
		return i == null || (n = i._attr) == null ? void 0 : n[t];
	},
	textOf: (e) => _a.contentOf(e).filter((e) => typeof e == "string").join(""),
	textElement: ga,
	writeClean: (e) => {
		if (lt(e)) {
			let t = e["w:fldChar"]._attr;
			e["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(t).filter(([e]) => e !== "w:dirty")) };
		}
	},
	setSimpleFieldResult: (e, t) => {
		let n = e["w:fldSimple"];
		e["w:fldSimple"] = [...(Array.isArray(n) ? n : [n]).filter((e) => typeof e == "object" && !!e && "_attr" in e), { "w:r": [ga(t)] }];
	}
}, va = /* @__PURE__ */ new WeakMap(), ya = (e, t) => {
	let { startParagraph: n, numberOf: r } = ma(t);
	Oi(_a, e, {
		beforeParagraph: (e) => n(e),
		resultOf: (e, t) => da(e) ? r(e, t) : void 0
	});
}, ba = (e, t, n) => {
	let r = n(e, t), i = Ei(_a, e, r, { blank: !1 });
	t.file && va.set(t.file, {
		estimate: r,
		partPageCounts: i
	});
}, xa = (e, t, n) => {
	let r = t.file && va.get(t.file);
	if (!e || !r) return;
	let i = n === void 0 ? void 0 : r.partPageCounts.get(`rId${n}`), a = "w:footnotes" in e || "w:endnotes" in e;
	Di(_a, e, r.estimate, {
		blank: !1,
		sectionPageCount: i,
		notes: a
	});
}, Sa = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { xmlns: "xmlns" });
	}
}, U = class e extends u {
	constructor() {
		super("Relationships"), this.root.push(new Sa({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
	}
	addRelationship(e, t, n, r) {
		this.root.push(Pr(`rId${e}`, t, n, r));
	}
	static copy(t) {
		let n = new e();
		return n.root.push(...t.root.slice(1)), n;
	}
	get RelationshipCount() {
		return this.root.length - 1;
	}
}, Ca = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "w:id",
			initials: "w:initials",
			author: "w:author",
			date: "w:date"
		});
	}
}, wa = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			"xmlns:wpc": "xmlns:wpc",
			"xmlns:cx": "xmlns:cx",
			"xmlns:cx1": "xmlns:cx1",
			"xmlns:cx2": "xmlns:cx2",
			"xmlns:cx3": "xmlns:cx3",
			"xmlns:cx4": "xmlns:cx4",
			"xmlns:cx5": "xmlns:cx5",
			"xmlns:cx6": "xmlns:cx6",
			"xmlns:cx7": "xmlns:cx7",
			"xmlns:cx8": "xmlns:cx8",
			"xmlns:mc": "xmlns:mc",
			"xmlns:aink": "xmlns:aink",
			"xmlns:am3d": "xmlns:am3d",
			"xmlns:o": "xmlns:o",
			"xmlns:r": "xmlns:r",
			"xmlns:m": "xmlns:m",
			"xmlns:v": "xmlns:v",
			"xmlns:wp14": "xmlns:wp14",
			"xmlns:wp": "xmlns:wp",
			"xmlns:w10": "xmlns:w10",
			"xmlns:w": "xmlns:w",
			"xmlns:w14": "xmlns:w14",
			"xmlns:w15": "xmlns:w15",
			"xmlns:w16cex": "xmlns:w16cex",
			"xmlns:w16cid": "xmlns:w16cid",
			"xmlns:w16": "xmlns:w16",
			"xmlns:w16sdtdh": "xmlns:w16sdtdh",
			"xmlns:w16se": "xmlns:w16se",
			"xmlns:wpg": "xmlns:wpg",
			"xmlns:wpi": "xmlns:wpi",
			"xmlns:wne": "xmlns:wne",
			"xmlns:wps": "xmlns:wps",
			"mc:Ignorable": "mc:Ignorable"
		});
	}
}, Ta = class extends u {
	constructor({ id: e, initials: t, author: n, date: r = /* @__PURE__ */ new Date(), children: a }, o) {
		super("w:comment"), i(this, "paraId", void 0), this.paraId = o, this.root.push(new Ca({
			id: e,
			initials: t,
			author: n,
			date: r.toISOString()
		}));
		for (let e of a) this.root.push(e);
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		if (!t || !this.paraId) return t;
		let n = t["w:comment"];
		if (!Array.isArray(n)) return t;
		for (let e = n.length - 1; e >= 0; e--) {
			let t = n[e];
			if (t && typeof t == "object" && "w:p" in t) {
				let e = t["w:p"];
				Array.isArray(e) && e.unshift({ _attr: {
					"w14:paraId": this.paraId,
					"w14:textId": this.paraId
				} });
				break;
			}
		}
		return t;
	}
}, Ea = (e) => (e + 1).toString(16).toUpperCase().padStart(8, "0"), Da = class extends u {
	constructor({ children: e }) {
		super("w:comments"), i(this, "relationships", void 0), i(this, "threadData", void 0), i(this, "commentIdsData", void 0), i(this, "isEmpty", void 0), this.isEmpty = e.length === 0, this.root.push(new wa({
			"xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			"xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
			"xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
			"xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
			"xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
			"xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
			"xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
			"xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
			"xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
			"xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
			"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
			"xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
			"xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
			"xmlns:o": "urn:schemas-microsoft-com:office:office",
			"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			"xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
			"xmlns:v": "urn:schemas-microsoft-com:vml",
			"xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			"xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			"xmlns:w10": "urn:schemas-microsoft-com:office:word",
			"xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			"xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
			"xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
			"xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
			"xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
			"xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
			"xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
			"xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
			"xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			"xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			"xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
			"xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
			"mc:Ignorable": "w14 w15 wp14"
		}));
		let t = e.some((e) => e.parentId !== void 0), n = e.some((e) => e.durableId !== void 0);
		if (t || n) {
			let r = new Map(e.map((e) => [e.id, Ea(e.id)]));
			for (let t of e) this.root.push(new Ta(t, r.get(t.id)));
			t && (this.threadData = e.map((e) => ({
				paraId: r.get(e.id),
				parentParaId: e.parentId === void 0 ? void 0 : r.get(e.parentId),
				done: e.resolved
			}))), n && (this.commentIdsData = e.map((e) => ({
				paraId: r.get(e.id),
				durableId: e.durableId ?? r.get(e.id)
			})));
		} else for (let t of e) this.root.push(new Ta(t));
		this.relationships = new U();
	}
	get Relationships() {
		return this.relationships;
	}
	get ThreadData() {
		return this.threadData;
	}
	get CommentIdsData() {
		return this.commentIdsData;
	}
	get IsEmpty() {
		return this.isEmpty;
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return xa(t, e), t;
	}
}, Oa = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			"xmlns:wpc": "xmlns:wpc",
			"xmlns:mc": "xmlns:mc",
			"xmlns:w15": "xmlns:w15",
			"mc:Ignorable": "mc:Ignorable"
		});
	}
}, ka = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			paraId: "w15:paraId",
			paraIdParent: "w15:paraIdParent",
			done: "w15:done"
		});
	}
}, Aa = class extends u {
	constructor(e) {
		super("w15:commentEx"), this.root.push(new ka({
			paraId: e.paraId,
			paraIdParent: e.parentParaId,
			done: e.done === void 0 ? void 0 : e.done ? "1" : "0"
		}));
	}
}, ja = class extends u {
	constructor(e) {
		super("w15:commentsEx"), this.root.push(new Oa({
			"xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
			"xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
			"mc:Ignorable": "w15"
		}));
		for (let t of e) this.root.push(new Aa(t));
	}
}, Ma = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			paraId: "w16cid:paraId",
			durableId: "w16cid:durableId"
		});
	}
}, Na = class extends u {
	constructor(e) {
		super("w16cid:commentId"), this.root.push(new Ma({
			paraId: e.paraId,
			durableId: e.durableId
		}));
	}
}, Pa = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			"xmlns:w16cid": "xmlns:w16cid",
			"xmlns:mc": "xmlns:mc",
			"mc:Ignorable": "mc:Ignorable"
		});
	}
}, Fa = class extends u {
	constructor(e) {
		super("w16cid:commentsIds"), this.root.push(new Pa({
			"xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
			"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
			"mc:Ignorable": "w16cid"
		}));
		for (let t of e) this.root.push(new Na(t));
	}
}, Ia = class extends Ce {
	constructor() {
		super("w:endnoteRef");
	}
}, La = class extends Ce {
	constructor() {
		super("w:tab");
	}
}, Ra = {
	COLUMN: "column",
	PAGE: "page"
}, za = class extends u {
	constructor(e) {
		super("w:br"), this.root.push(new m({ type: e }));
	}
}, Ba = class extends yn {
	constructor() {
		super({}), this.root.push(new za(Ra.PAGE));
	}
}, Va = class extends u {
	constructor() {
		super("w:pageBreakBefore");
	}
}, Ha = {
	AT_LEAST: "atLeast",
	EXACTLY: "exactly",
	EXACT: "exact",
	AUTO: "auto"
}, Ua = ({ after: e, before: t, line: n, lineRule: r, beforeAutoSpacing: i, afterAutoSpacing: a }) => new z({
	name: "w:spacing",
	attributes: {
		after: {
			key: "w:after",
			value: e
		},
		before: {
			key: "w:before",
			value: t
		},
		line: {
			key: "w:line",
			value: n
		},
		lineRule: {
			key: "w:lineRule",
			value: r
		},
		beforeAutoSpacing: {
			key: "w:beforeAutospacing",
			value: i
		},
		afterAutoSpacing: {
			key: "w:afterAutospacing",
			value: a
		}
	}
}), Wa = {
	HEADING_1: "Heading1",
	HEADING_2: "Heading2",
	HEADING_3: "Heading3",
	HEADING_4: "Heading4",
	HEADING_5: "Heading5",
	HEADING_6: "Heading6",
	TITLE: "Title"
}, Ga = (e) => new z({
	name: "w:pStyle",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), Ka = {
	LEFT: "left",
	RIGHT: "right",
	CENTER: "center",
	BAR: "bar",
	CLEAR: "clear",
	DECIMAL: "decimal",
	END: "end",
	NUM: "num",
	START: "start"
}, qa = ({ type: e, position: t, leader: n }) => new z({
	name: "w:tab",
	attributes: {
		val: {
			key: "w:val",
			value: e
		},
		pos: {
			key: "w:pos",
			value: he(t)
		},
		leader: {
			key: "w:leader",
			value: n
		}
	}
}), Ja = (e) => new z({
	name: "w:tabs",
	children: e.map((e) => qa(e))
}), Ya = class extends u {
	constructor(e, t) {
		super("w:numPr"), this.root.push(new Xa(t)), this.root.push(new Za(e));
	}
}, Xa = class extends u {
	constructor(e) {
		if (super("w:ilvl"), e > 9) throw Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
		this.root.push(new m({ val: e }));
	}
}, Za = class extends u {
	constructor(e) {
		super("w:numId"), this.root.push(new m({ val: typeof e == "string" ? `{${e}}` : e }));
	}
}, Qa = class extends u {
	constructor(...e) {
		super(...e), i(this, "fileChild", Symbol());
	}
}, $a = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "r:id",
			history: "w:history",
			anchor: "w:anchor"
		});
	}
}, eo = class extends u {
	constructor(e, t, n, r) {
		super("w:hyperlink"), i(this, "linkId", void 0), i(this, "drawingLink", void 0), this.linkId = t, this.drawingLink = n && r !== void 0 ? new Rr(r) : void 0;
		let a = new $a({
			history: 1,
			anchor: n || void 0,
			id: !n || r !== void 0 ? `rId${this.linkId}` : void 0
		});
		this.root.push(a), e.forEach((e) => {
			this.root.push(e);
		});
	}
	createDrawingClick(e, t) {
		return this.drawingLink ? (this.drawingLink.addRelationship(e), this.drawingLink.createClick(t)) : Fr(this.linkId, t);
	}
}, to = class extends eo {
	constructor(e) {
		super(e.children, Xt(), e.anchor);
	}
}, no = class extends u {
	constructor(e) {
		super("w:externalHyperlink"), i(this, "options", void 0), this.options = e;
	}
}, ro = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "w:id",
			name: "w:name"
		});
	}
}, io = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { id: "w:id" });
	}
}, ao = class e {
	constructor(e) {
		i(this, "start", void 0), i(this, "children", void 0), i(this, "end", void 0);
		let t = qt();
		this.start = new oo(e.id, t), this.children = e.children, this.end = new so(t);
	}
	get writtenAs() {
		return [
			this.start,
			...this.children.flatMap((t) => t instanceof e ? t.writtenAs : [t]),
			this.end
		];
	}
}, oo = class extends u {
	constructor(e, t) {
		super("w:bookmarkStart");
		let n = new ro({
			name: e,
			id: t
		});
		this.root.push(n);
	}
}, so = class extends u {
	constructor(e) {
		super("w:bookmarkEnd");
		let t = new io({ id: e });
		this.root.push(t);
	}
}, co = (e) => new z({
	name: "w:outlineLvl",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), lo = class extends u {
	constructor(e, t = {}) {
		super("w:instrText"), this.root.push(new mt({ space: pt.PRESERVE }));
		let n = `PAGEREF ${e}`;
		t.hyperlink && (n = `${n} \\h`), t.useRelativePosition && (n = `${n} \\p`), this.root.push(n);
	}
}, uo = class extends yn {
	constructor(e, t = {}) {
		super({ children: [
			ct(),
			new lo(e, t),
			ut(),
			dt()
		] });
	}
}, fo = 255, po = (e) => {
	let t = e.indexOf("#"), n = e.length - t - 1;
	return t > 0 && n > 0 && n <= fo ? {
		target: e.slice(0, t),
		anchor: e.slice(t + 1)
	} : { target: e };
}, mo = (e, t, n) => n === void 0 ? `${e}-${t}` : `${e}-restart ${n}`, ho = ({ id: e, fontKey: t, subsetted: n }, r) => new z({
	name: r,
	attributes: v({ id: {
		key: "r:id",
		value: e
	} }, t ? { fontKey: {
		key: "w:fontKey",
		value: `{${t.toUpperCase()}}`
	} } : {}),
	children: [...n ? [new R("w:subsetted", n)] : []]
}), go = ({ name: e, altName: t, panose1: n, charset: r, family: i, notTrueType: a, pitch: o, sig: s, embedRegular: c, embedBold: l, embedItalic: u, embedBoldItalic: d }) => new z({
	name: "w:font",
	attributes: { name: {
		key: "w:name",
		value: e
	} },
	children: [
		...t ? [Te("w:altName", t)] : [],
		...n ? [Te("w:panose1", n)] : [],
		...r ? [Te("w:charset", r)] : [],
		...i ? [Te("w:family", i)] : [],
		...a ? [new R("w:notTrueType", a)] : [],
		...o ? [Te("w:pitch", o)] : [],
		...s ? [new z({
			name: "w:sig",
			attributes: {
				usb0: {
					key: "w:usb0",
					value: s.usb0
				},
				usb1: {
					key: "w:usb1",
					value: s.usb1
				},
				usb2: {
					key: "w:usb2",
					value: s.usb2
				},
				usb3: {
					key: "w:usb3",
					value: s.usb3
				},
				csb0: {
					key: "w:csb0",
					value: s.csb0
				},
				csb1: {
					key: "w:csb1",
					value: s.csb1
				}
			}
		})] : [],
		...c ? [ho(c, "w:embedRegular")] : [],
		...l ? [ho(l, "w:embedBold")] : [],
		...u ? [ho(u, "w:embedItalic")] : [],
		...d ? [ho(d, "w:embedBoldItalic")] : []
	]
}), _o = ({ name: e, characterSet: t, embedRegular: n, embedBold: r, embedItalic: i, embedBoldItalic: a }) => go({
	name: e,
	sig: {
		usb0: "E0002AFF",
		usb1: "C000247B",
		usb2: "00000009",
		usb3: "00000000",
		csb0: "000001FF",
		csb1: "00000000"
	},
	charset: t,
	family: "auto",
	pitch: "variable",
	embedRegular: n,
	embedBold: r,
	embedItalic: i,
	embedBoldItalic: a
}), vo = (e) => new z({
	name: "w:fonts",
	attributes: {
		mc: {
			key: "xmlns:mc",
			value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
		},
		r: {
			key: "xmlns:r",
			value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
		},
		w: {
			key: "xmlns:w",
			value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
		},
		w14: {
			key: "xmlns:w14",
			value: "http://schemas.microsoft.com/office/word/2010/wordml"
		},
		w15: {
			key: "xmlns:w15",
			value: "http://schemas.microsoft.com/office/word/2012/wordml"
		},
		w16cex: {
			key: "xmlns:w16cex",
			value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
		},
		w16cid: {
			key: "xmlns:w16cid",
			value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
		},
		w16: {
			key: "xmlns:w16",
			value: "http://schemas.microsoft.com/office/word/2018/wordml"
		},
		w16sdtdh: {
			key: "xmlns:w16sdtdh",
			value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
		},
		w16se: {
			key: "xmlns:w16se",
			value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
		},
		Ignorable: {
			key: "mc:Ignorable",
			value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
		}
	},
	children: e.map(_o)
}), yo = [
	{
		option: "data",
		element: "embedRegular",
		bold: !1,
		italic: !1
	},
	{
		option: "bold",
		element: "embedBold",
		bold: !0,
		italic: !1
	},
	{
		option: "italic",
		element: "embedItalic",
		bold: !1,
		italic: !0
	},
	{
		option: "boldItalic",
		element: "embedBoldItalic",
		bold: !0,
		italic: !0
	}
], bo = class {
	constructor(e) {
		i(this, "options", void 0), i(this, "fontTable", void 0), i(this, "relationships", void 0), i(this, "fontOptionsWithKey", []), i(this, "files", []), this.options = e;
		let t = e.map((e) => yo.flatMap(({ option: t, element: n, bold: r, italic: i }) => {
			let a = e[t];
			return a ? [{
				element: n,
				file: {
					name: e.name,
					data: a,
					bold: r,
					italic: i,
					fontKey: $t()
				}
			}] : [];
		}));
		this.files = t.flatMap((e) => e.map(({ file: e }) => e)), this.fontOptionsWithKey = e.map((e, n) => v(v({}, e), {}, { fontKey: t[n][0].file.fontKey })), this.fontTable = vo(e.map((e, n) => v({
			name: e.name,
			characterSet: e.characterSet
		}, Object.fromEntries(t[n].map(({ element: e, file: t }) => [e, {
			id: `rId${this.files.indexOf(t) + 1}`,
			fontKey: t.fontKey
		}]))))), this.relationships = new U();
		for (let e = 0; e < this.files.length; e++) this.relationships.addRelationship(e + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${e + 1}.odttf`);
	}
	get View() {
		return this.fontTable;
	}
	get Relationships() {
		return this.relationships;
	}
}, xo = () => new z({
	name: "w:wordWrap",
	attributes: { val: {
		key: "w:val",
		value: 0
	} }
}), So = {
	MARGIN: "margin",
	PAGE: "page",
	TEXT: "text"
}, Co = {
	AROUND: "around",
	AUTO: "auto",
	NONE: "none",
	NOT_BESIDE: "notBeside",
	THROUGH: "through",
	TIGHT: "tight"
}, wo = (e) => new z({
	name: "w:framePr",
	attributes: {
		anchorLock: {
			key: "w:anchorLock",
			value: e.anchorLock
		},
		dropCap: {
			key: "w:dropCap",
			value: e.dropCap
		},
		width: {
			key: "w:w",
			value: e.width
		},
		height: {
			key: "w:h",
			value: e.height
		},
		x: {
			key: "w:x",
			value: e.position ? e.position.x : void 0
		},
		y: {
			key: "w:y",
			value: e.position ? e.position.y : void 0
		},
		anchorHorizontal: {
			key: "w:hAnchor",
			value: e.anchor.horizontal
		},
		anchorVertical: {
			key: "w:vAnchor",
			value: e.anchor.vertical
		},
		spaceHorizontal: {
			key: "w:hSpace",
			value: e.space?.horizontal
		},
		spaceVertical: {
			key: "w:vSpace",
			value: e.space?.vertical
		},
		rule: {
			key: "w:hRule",
			value: e.rule
		},
		alignmentX: {
			key: "w:xAlign",
			value: e.alignment ? e.alignment.x : void 0
		},
		alignmentY: {
			key: "w:yAlign",
			value: e.alignment ? e.alignment.y : void 0
		},
		lines: {
			key: "w:lines",
			value: e.lines
		},
		wrap: {
			key: "w:wrap",
			value: e.wrap
		}
	}
}), To = /* @__PURE__ */ new WeakMap(), Eo = Ut(), Do = {
	left: "right",
	right: "left"
}, Oo = class extends d {
	constructor(e, { implicitListParagraphStyle: t = !0, inListOrder: n = !0 } = {}) {
		if (super("w:pPr", e?.includeIfEmpty), i(this, "numbering", void 0), i(this, "numberProperties", void 0), !e) return this;
		if (e.style ? this.push(Ga(e.style)) : e.heading ? this.push(Ga(e.heading)) : t && (e.bullet || e.numbering && !e.numbering.custom) && this.push(Ga("ListParagraph")), e.keepNext !== void 0 && this.push(new R("w:keepNext", e.keepNext)), e.keepLines !== void 0 && this.push(new R("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new Va()), e.frame && this.push(wo(e.frame)), e.widowControl !== void 0 && this.push(new R("w:widowControl", e.widowControl)), e.bullet && this.push(new Ya(1, e.bullet.level)), e.numbering) {
			let { reference: t, instance: r, level: i, restart: a } = e.numbering, o = typeof t == "string" ? t : t.reference, s = new Ya(mo(o, r ?? 0), i);
			this.numbering = {
				reference: o,
				level: i,
				instance: r,
				restartedListId: a && n && r === void 0 ? Eo() : void 0,
				definition: typeof t == "string" ? void 0 : t
			}, this.numberProperties = s, this.push(s);
		} else e.numbering === !1 && this.push(new Ya(0, 0));
		e.suppressLineNumbers !== void 0 && this.push(new R("w:suppressLineNumbers", e.suppressLineNumbers)), e.thematicBreak ? this.push(new et(e.border)) : e.border && this.push(new $e(e.border)), e.shading && this.push(yt(e.shading));
		let r = [
			...e.rightTabStop === void 0 ? [] : [{
				type: Ka.RIGHT,
				position: e.rightTabStop
			}],
			...e.tabStops ? e.tabStops : [],
			...e.leftTabStop === void 0 ? [] : [{
				type: Ka.LEFT,
				position: e.leftTabStop
			}]
		];
		r.length > 0 && this.push(Ja(r)), e.wordWrap && this.push(xo()), e.overflowPunctuation && this.push(new R("w:overflowPunct", e.overflowPunctuation)), e.autoSpaceLatinAndEastAsianText !== void 0 && this.push(new R("w:autoSpaceDE", e.autoSpaceLatinAndEastAsianText)), e.autoSpaceEastAsianText !== void 0 && this.push(new R("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.bidirectional !== void 0 && this.push(new R("w:bidi", e.bidirectional)), e.spacing && this.push(Ua(e.spacing)), e.indent && this.push(tt(e.indent)), e.contextualSpacing !== void 0 && this.push(new R("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(Oe(e.bidirectional && Do[e.alignment] || e.alignment)), e.outlineLevel !== void 0 && this.push(co(e.outlineLevel)), e.run && this.push(new mn(e.run)), e.revision && this.push(new ko(e.revision));
	}
	push(e) {
		this.root.push(e);
	}
	addSectionProperties(e) {
		let t = this.root.findIndex((e) => e instanceof ko);
		t === -1 ? this.root.push(e) : this.root.splice(t, 0, e);
	}
	removeSectionProperties(e) {
		let t = this.root.indexOf(e);
		t !== -1 && this.root.splice(t, 1);
	}
	prepForXml(e) {
		if (this.numbering) {
			let { reference: t, level: n, instance: r = 0, definition: i } = this.numbering, a = this.numbering.instance === void 0 ? this.numbering.restartedListId ?? To.get(e)?.get(t) : void 0;
			e.viewWrapper instanceof bo || e.file.Numbering.createConcreteNumberingInstance(t, r, i, a);
			let o = new Ya(mo(t, r, a), n);
			this.root.splice(this.root.indexOf(this.numberProperties), 1, o), this.numberProperties = o;
		}
		let t = super.prepForXml(e);
		return this.numbering?.restartedListId !== void 0 && To.set(e, new Map([...To.get(e) ?? [], [this.numbering.reference, this.numbering.restartedListId]])), t;
	}
}, ko = class extends u {
	constructor(e) {
		super("w:pPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.root.push(new Oo(v(v({}, e), {}, {
			run: void 0,
			includeIfEmpty: !0
		}), { inListOrder: !1 }));
	}
}, Ao = class e extends Qa {
	constructor(e) {
		if (super("w:p"), i(this, "options", void 0), i(this, "properties", void 0), i(this, "alignment", void 0), this.options = typeof e == "string" ? { text: e } : e, typeof e == "string") return this.alignment = {}, this.properties = new Oo({}), this.root.push(this.properties), this.root.push(new H(e)), this;
		if (this.alignment = {
			alignment: e.alignment,
			bidirectional: e.bidirectional
		}, this.properties = new Oo(e), this.root.push(this.properties), e.text && this.root.push(new H(e.text)), e.children) for (let t of e.children) t instanceof ao ? this.root.push(...t.writtenAs) : this.root.push(t);
	}
	prepForXml(e) {
		for (let t of this.root) if (s(t) === "w:externalHyperlink") {
			let n = this.root.indexOf(t), { options: r } = t, { target: i, anchor: a } = po(r.link), o = new eo(r.children, Xt(), a, r.link);
			e.viewWrapper.Relationships.addRelationship(o.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", i, Nr.EXTERNAL), this.root[n] = o;
		}
		return super.prepForXml(e);
	}
	addSectionProperties(e) {
		this.properties.addSectionProperties(e);
	}
	removeSectionProperties(e) {
		this.properties.removeSectionProperties(e);
	}
	get Alignment() {
		return this.alignment;
	}
	with(t) {
		return new e(v(v({}, this.options), t));
	}
	addRunToFront(e) {
		return this.root.splice(1, 0, e), this;
	}
}, jo = {
	TOP: "top",
	CENTER: "center",
	BOTTOM: "bottom"
};
v(v({}, jo), {}, { BOTH: "both" });
var Mo = (e) => new z({
	name: "w:vAlign",
	attributes: { verticalAlign: {
		key: "w:val",
		value: e
	} }
}), No = ({ space: e, count: t, separate: n, equalWidth: r, children: i }) => new z({
	name: "w:cols",
	attributes: {
		space: {
			key: "w:space",
			value: e === void 0 ? void 0 : L(e)
		},
		count: {
			key: "w:num",
			value: t === void 0 ? void 0 : I(t)
		},
		separate: {
			key: "w:sep",
			value: n
		},
		equalWidth: {
			key: "w:equalWidth",
			value: r
		}
	},
	children: !r && i ? i : void 0
}), Po = ({ type: e, linePitch: t, charSpace: n }) => new z({
	name: "w:docGrid",
	attributes: {
		type: {
			key: "w:type",
			value: e
		},
		linePitch: {
			key: "w:linePitch",
			value: I(t)
		},
		charSpace: {
			key: "w:charSpace",
			value: n ? I(n) : void 0
		}
	}
}), Fo = {
	DEFAULT: "default",
	FIRST: "first",
	EVEN: "even"
}, Io = {
	HEADER: "w:headerReference",
	FOOTER: "w:footerReference"
}, Lo = (e, t) => new z({
	name: e,
	attributes: {
		type: {
			key: "w:type",
			value: t.type || Fo.DEFAULT
		},
		id: {
			key: "r:id",
			value: `rId${t.id}`
		}
	}
}), Ro = ({ countBy: e, start: t, restart: n, distance: r }) => new z({
	name: "w:lnNumType",
	attributes: {
		countBy: {
			key: "w:countBy",
			value: e === void 0 ? void 0 : I(e)
		},
		start: {
			key: "w:start",
			value: t === void 0 ? void 0 : I(t)
		},
		restart: {
			key: "w:restart",
			value: n
		},
		distance: {
			key: "w:distance",
			value: r === void 0 ? void 0 : L(r)
		}
	}
}), zo = ({ name: e, position: t, numberFormat: n, start: r, restart: i }) => new z({
	name: e,
	children: [
		...t === void 0 ? [] : [new z({
			name: "w:pos",
			attributes: { val: {
				key: "w:val",
				value: t
			} }
		})],
		...n ? [new z({
			name: "w:numFmt",
			attributes: {
				val: {
					key: "w:val",
					value: n.type
				},
				format: {
					key: "w:format",
					value: n.format
				}
			}
		})] : [],
		...r === void 0 ? [] : [new z({
			name: "w:numStart",
			attributes: { val: {
				key: "w:val",
				value: I(r)
			} }
		})],
		...i === void 0 ? [] : [new z({
			name: "w:numRestart",
			attributes: { val: {
				key: "w:val",
				value: i
			} }
		})]
	]
}), Bo = (e) => zo(v({ name: "w:footnotePr" }, e)), Vo = (e) => zo(v({ name: "w:endnotePr" }, e)), Ho = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			display: "w:display",
			offsetFrom: "w:offsetFrom",
			zOrder: "w:zOrder"
		});
	}
}, Uo = class extends d {
	constructor(e) {
		if (super("w:pgBorders"), !e) return this;
		e.pageBorders ? this.root.push(new Ho({
			display: e.pageBorders.display,
			offsetFrom: e.pageBorders.offsetFrom,
			zOrder: e.pageBorders.zOrder
		})) : this.root.push(new Ho({})), e.pageBorderTop && this.root.push(V("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(V("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(V("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(V("w:right", e.pageBorderRight));
	}
}, Wo = (e, t, n, r, i, a, o) => new z({
	name: "w:pgMar",
	attributes: {
		top: {
			key: "w:top",
			value: he(e)
		},
		right: {
			key: "w:right",
			value: L(t)
		},
		bottom: {
			key: "w:bottom",
			value: he(n)
		},
		left: {
			key: "w:left",
			value: L(r)
		},
		header: {
			key: "w:header",
			value: L(i)
		},
		footer: {
			key: "w:footer",
			value: L(a)
		},
		gutter: {
			key: "w:gutter",
			value: L(o)
		}
	}
}), Go = {
	HYPHEN: "hyphen",
	PERIOD: "period",
	COLON: "colon",
	EM_DASH: "emDash",
	EN_DASH: "endash"
}, Ko = ({ start: e, formatType: t, separator: n, chapterHeadingLevel: r }) => new z({
	name: "w:pgNumType",
	attributes: {
		start: {
			key: "w:start",
			value: e === void 0 ? void 0 : I(e)
		},
		formatType: {
			key: "w:fmt",
			value: t
		},
		separator: {
			key: "w:chapSep",
			value: n === Go.EN_DASH ? "enDash" : n
		},
		chapterHeadingLevel: {
			key: "w:chapStyle",
			value: r === void 0 ? void 0 : I(r)
		}
	}
}), qo = {
	PORTRAIT: "portrait",
	LANDSCAPE: "landscape"
}, Jo = ({ width: e, height: t, orientation: n, code: r }) => {
	let i = L(e), a = L(t);
	return new z({
		name: "w:pgSz",
		attributes: {
			width: {
				key: "w:w",
				value: n === qo.LANDSCAPE ? a : i
			},
			height: {
				key: "w:h",
				value: n === qo.LANDSCAPE ? i : a
			},
			orientation: {
				key: "w:orient",
				value: n
			},
			code: {
				key: "w:code",
				value: r
			}
		}
	});
}, Yo = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, Xo = class extends u {
	constructor(e) {
		super("w:textDirection"), this.root.push(new Yo({ val: e }));
	}
}, Zo = (e) => new z({
	name: "w:type",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), Qo = {
	TOP: 1440,
	RIGHT: 1440,
	BOTTOM: 1440,
	LEFT: 1440,
	HEADER: 708,
	FOOTER: 708,
	GUTTER: 0
}, $o = {
	WIDTH: 11906,
	HEIGHT: 16838,
	ORIENTATION: qo.PORTRAIT
}, es = class e extends u {
	constructor({ page: { size: { width: t = $o.WIDTH, height: n = $o.HEIGHT, orientation: r = $o.ORIENTATION, code: a } = {}, margin: { top: o = Qo.TOP, right: s = Qo.RIGHT, bottom: c = Qo.BOTTOM, left: l = Qo.LEFT, header: u = Qo.HEADER, footer: d = Qo.FOOTER, gutter: f = Qo.GUTTER } = {}, pageNumbers: p = {}, borders: m, textDirection: h } = {}, grid: { linePitch: g = 360, charSpace: _, type: v } = {}, headerWrapperGroup: y = {}, footerWrapperGroup: b = {}, lineNumbers: x, titlePage: S, verticalAlign: C, column: w, type: T, footnoteProperties: E, endnoteProperties: D, revision: O } = {}) {
		super("w:sectPr"), i(this, "availableTextWidth", void 0), this.availableTextWidth = e.calculateAvailableTextWidth({
			pageWidth: r === qo.LANDSCAPE ? n : t,
			left: l,
			right: s,
			gutter: f,
			column: w
		}), this.addHeaderFooterGroup(Io.HEADER, y), this.addHeaderFooterGroup(Io.FOOTER, b), E && this.root.push(Bo(E)), D && this.root.push(Vo(D)), T && this.root.push(Zo(T)), this.root.push(Jo({
			width: t,
			height: n,
			orientation: r,
			code: a
		})), this.root.push(Wo(o, s, c, l, u, d, f)), m && this.root.push(new Uo(m)), x && this.root.push(Ro(x)), this.root.push(Ko(p)), w && this.root.push(No(w)), C && this.root.push(Mo(C)), S !== void 0 && this.root.push(new R("w:titlePg", S)), h && this.root.push(new Xo(h)), this.root.push(Po({
			linePitch: g,
			charSpace: _,
			type: v
		})), O && this.root.push(new ts(O));
	}
	get AvailableTextWidth() {
		return this.availableTextWidth;
	}
	static calculateAvailableTextWidth({ pageWidth: e, left: t, right: n, gutter: r, column: i }) {
		let a = fe(e) - fe(t) - fe(n) - fe(r), o = i?.count ?? 1;
		return o <= 1 ? a : (a - fe(i?.space ?? 720) * (o - 1)) / o;
	}
	addHeaderFooterGroup(e, t) {
		t.default && this.root.push(Lo(e, {
			type: Fo.DEFAULT,
			id: t.default.View.ReferenceId
		})), t.first && this.root.push(Lo(e, {
			type: Fo.FIRST,
			id: t.first.View.ReferenceId
		})), t.even && this.root.push(Lo(e, {
			type: Fo.EVEN,
			id: t.even.View.ReferenceId
		}));
	}
}, ts = class extends u {
	constructor(e) {
		super("w:sectPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.root.push(new es(e));
	}
}, ns = class extends u {
	constructor({ pageNumbers: e } = {}) {
		super("w:body"), i(this, "sections", []), i(this, "sectionParagraphs", /* @__PURE__ */ new Map()), i(this, "headingBookmarkIds", new Ni()), i(this, "pageNumbers", void 0), this.pageNumbers = e;
	}
	getSectionPropertiesFor(e) {
		let t = e ? Math.max(this.root.indexOf(e), 0) : 0;
		for (let e = t; e < this.root.length; e++) {
			let t = this.root[e];
			if (t instanceof es) return t;
			let n = this.sectionParagraphs.get(t);
			if (n) return n;
		}
		return this.sections[this.sections.length - 1];
	}
	addSection(e) {
		let t = this.sections.pop(), n = this.lastParagraphOfSection();
		if (t && n) this.sectionParagraphs.set(n, t);
		else {
			let e = this.createSectionParagraph();
			this.root.push(e), t && this.sectionParagraphs.set(e, t);
		}
		this.sections.push(new es(e));
	}
	prepForXml(e) {
		this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop()));
		for (let [e, t] of this.sectionParagraphs) e.addSectionProperties(t);
		let t;
		try {
			t = super.prepForXml(e);
		} finally {
			for (let [e, t] of this.sectionParagraphs) e.removeSectionProperties(t);
		}
		let n = this.pageNumbers?.listNumbers;
		return sa(t, e, this.headingBookmarkIds, n && ((t) => n(t, e))), this.pageNumbers && (ya(t, e), ba(t, e, this.pageNumbers)), t;
	}
	push(e) {
		let t = e instanceof Ao ? this.sectionParagraphs.get(e) : void 0;
		if (t) {
			let n = this.createSectionParagraph();
			this.root.splice(this.root.indexOf(e) + 1, 0, n), this.sectionParagraphs.delete(e), this.sectionParagraphs.set(n, t);
		}
		this.root.push(e);
	}
	lastParagraphOfSection() {
		let e = this.root[this.root.length - 1];
		return e instanceof Ao && e !== this.root[0] && !this.sectionParagraphs.has(e) && this.root.indexOf(e) === this.root.length - 1 ? e : void 0;
	}
	createSectionParagraph() {
		return new Ao({});
	}
}, W = {
	AUTO: "auto",
	DXA: "dxa",
	NIL: "nil",
	PERCENTAGE: "pct"
}, rs = (e, { type: t = W.AUTO, size: n }) => {
	let r = n;
	return t === W.PERCENTAGE && typeof n == "number" && (r = Math.round(n * 50)), new z({
		name: e,
		attributes: {
			type: {
				key: "w:type",
				value: t
			},
			size: {
				key: "w:w",
				value: ve(r)
			}
		}
	});
}, is = $o.WIDTH - Qo.LEFT - Qo.RIGHT - Qo.GUTTER, as = (e) => e.options.columnSpan || 1, os = (e, t) => {
	if (!e) return;
	let { type: n = W.AUTO, size: r } = e;
	if (n !== W.PERCENTAGE && n !== W.DXA) return;
	let i = typeof r == "number" ? n === W.PERCENTAGE ? r / 100 * t : r : r.endsWith("%") ? Number(r.slice(0, -1)) / 100 * t : fe(r);
	return i > 0 ? i : void 0;
}, ss = (e, t) => os(e, t) ?? t, cs = (e) => Math.max(0, ...e.map((e) => e.cells.reduce((e, t) => e + as(t), 0))), ls = ({ rows: e, width: t, availableWidth: n }) => {
	let r = cs(e);
	if (r === 0) return [];
	let i = ss(t, n), a = Array.from({ length: r }, () => void 0), o = [];
	for (let t of e) {
		let e = 0;
		for (let n of t.cells) {
			let t = as(n), r = os(n.options.width, i);
			if (r !== void 0) {
				if (t === 1) {
					var s;
					a[s = e] ?? (a[s] = r);
				} else o.push({
					start: e,
					span: t,
					width: r
				});
			}
			e += t;
		}
	}
	for (let { start: e, span: t, width: n } of o) {
		let i = Array.from({ length: t }, (t, n) => e + n).filter((e) => e < r), o = i.filter((e) => a[e] === void 0), s = n - i.reduce((e, t) => e + (a[t] ?? 0), 0);
		if (o.length > 0 && s > 0) for (let e of o) a[e] = s / o.length;
	}
	let c = a.flatMap((e, t) => e === void 0 ? [t] : []);
	if (c.length > 0) {
		let e = i - a.reduce((e, t) => e + (t ?? 0), 0), t = e > 0 ? e / c.length : i / r;
		for (let e of c) a[e] = t;
	}
	return a.map((e) => Math.round(e));
}, us = (e) => new z({
	name: "w:gridCol",
	attributes: e === void 0 ? void 0 : { width: {
		key: "w:w",
		value: L(e)
	} }
}), ds = class extends u {
	constructor(e, t) {
		super("w:tblGrid");
		for (let t of e) this.root.push(us(t));
		t && this.root.push(new ps(t));
	}
}, fs = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { id: "w:id" });
	}
}, ps = class extends u {
	constructor(e) {
		super("w:tblGridChange"), this.root.push(new fs({ id: e.id })), this.root.push(new ds(e.columnWidths));
	}
}, ms = class extends u {
	constructor(e) {
		super("w:ins"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, hs = class extends u {
	constructor(e) {
		super("w:del"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, gs = class extends u {
	constructor(e) {
		super("w:cellIns"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, _s = class extends u {
	constructor(e) {
		super("w:cellDel"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		}));
	}
}, vs = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			id: "w:id",
			author: "w:author",
			date: "w:date",
			verticalMerge: "w:vMerge",
			verticalMergeOriginal: "w:vMergeOrig"
		});
	}
}, ys = class extends u {
	constructor(e) {
		super("w:cellMerge"), this.root.push(new vs(e));
	}
}, bs = ({ marginUnitType: e = W.DXA, top: t, left: n, bottom: r, right: i }) => [
	{
		name: "w:top",
		size: t
	},
	{
		name: "w:left",
		size: n
	},
	{
		name: "w:bottom",
		size: r
	},
	{
		name: "w:right",
		size: i
	}
].filter((e) => e.size !== void 0).map(({ name: t, size: n }) => rs(t, {
	type: e,
	size: n
})), xs = (e) => {
	let t = bs(e);
	if (t.length !== 0) return new z({
		name: "w:tblCellMar",
		children: t
	});
}, Ss = (e) => {
	let t = bs(e);
	if (t.length !== 0) return new z({
		name: "w:tcMar",
		children: t
	});
}, Cs = class extends d {
	constructor(e) {
		super("w:tcBorders"), e.top && this.root.push(V("w:top", e.top)), e.start && this.root.push(V("w:start", e.start)), e.left && this.root.push(V("w:left", e.left)), e.bottom && this.root.push(V("w:bottom", e.bottom)), e.end && this.root.push(V("w:end", e.end)), e.right && this.root.push(V("w:right", e.right)), e.diagonalDown && this.root.push(V("w:tl2br", e.diagonalDown)), e.diagonalUp && this.root.push(V("w:tr2bl", e.diagonalUp));
	}
}, ws = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, Ts = class extends u {
	constructor(e) {
		super("w:gridSpan"), this.root.push(new ws({ val: I(e) }));
	}
}, Es = {
	CONTINUE: "continue",
	RESTART: "restart"
}, Ds = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, Os = class extends u {
	constructor(e) {
		super("w:vMerge"), this.root.push(new Ds({ val: e }));
	}
}, ks = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, As = class extends u {
	constructor(e) {
		super("w:textDirection"), this.root.push(new ks({ val: e }));
	}
}, js = class extends d {
	constructor(e) {
		if (super("w:tcPr", e.includeIfEmpty), i(this, "hasWidth", void 0), i(this, "hasColumnWidth", !1), this.hasWidth = e.width !== void 0, e.width && this.root.push(rs("w:tcW", e.width)), e.columnSpan && this.root.push(new Ts(e.columnSpan)), e.verticalMerge ? this.root.push(new Os(e.verticalMerge)) : e.rowSpan && e.rowSpan > 1 && this.root.push(new Os(Es.RESTART)), e.borders && this.root.push(new Cs(e.borders)), e.shading && this.root.push(yt(e.shading)), e.margins) {
			let t = Ss(e.margins);
			t && this.root.push(t);
		}
		e.textDirection && this.root.push(new As(e.textDirection)), e.verticalAlign && this.root.push(Mo(e.verticalAlign)), e.insertion && this.root.push(new gs(e.insertion)), e.deletion && this.root.push(new _s(e.deletion)), e.cellMerge && this.root.push(new ys(e.cellMerge)), e.revision && this.root.push(new Ms(e.revision));
	}
	setColumnWidth(e) {
		this.hasWidth || (this.root.splice(0, +!!this.hasColumnWidth, rs("w:tcW", {
			size: e,
			type: W.DXA
		})), this.hasColumnWidth = !0);
	}
}, Ms = class extends u {
	constructor(e) {
		super("w:tcPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.root.push(new js(v(v({}, e), {}, { includeIfEmpty: !0 })));
	}
}, Ns = class extends u {
	constructor(e) {
		super("w:tc"), i(this, "options", void 0), i(this, "properties", void 0), this.options = e, this.properties = new js(e), this.root.push(this.properties);
		for (let t of e.children) this.root.push(t);
	}
	setColumnWidth(e) {
		this.properties.setColumnWidth(e);
	}
	prepForXml(e) {
		return s(this.root[this.root.length - 1]) !== "w:p" && this.root.push(new Ao({})), super.prepForXml(e);
	}
}, Ps = (e, t) => t ? new R(e) : new we(e, "off"), Fs = {
	DXA: "dxa",
	NIL: "nil"
}, Is = ({ type: e = Fs.DXA, value: t }) => new z({
	name: "w:tblCellSpacing",
	attributes: {
		type: {
			key: "w:type",
			value: e
		},
		value: {
			key: "w:w",
			value: ve(t)
		}
	}
}), Ls = {
	style: Qe.NONE,
	size: 0,
	color: "auto"
}, Rs = {
	style: Qe.SINGLE,
	size: 4,
	color: "auto"
}, zs = class extends d {
	constructor(e, { fillMissingSides: t = !0 } = {}) {
		super("w:tblBorders");
		let n = [
			["w:top", e.top],
			["w:left", e.left],
			["w:bottom", e.bottom],
			["w:right", e.right],
			["w:insideH", e.insideHorizontal],
			["w:insideV", e.insideVertical]
		];
		for (let [e, r] of n) {
			let n = r ?? (t ? Rs : void 0);
			n && this.root.push(V(e, n));
		}
	}
};
i(zs, "NONE", {
	top: Ls,
	bottom: Ls,
	left: Ls,
	right: Ls,
	insideHorizontal: Ls,
	insideVertical: Ls
});
var Bs = {
	CENTER: "center",
	INSIDE: "inside",
	LEFT: "left",
	OUTSIDE: "outside",
	RIGHT: "right"
}, Vs = {
	CENTER: "center",
	INSIDE: "inside",
	BOTTOM: "bottom",
	OUTSIDE: "outside",
	INLINE: "inline",
	TOP: "top"
}, Hs = ({ horizontalAnchor: e, verticalAnchor: t, absoluteHorizontalPosition: n, relativeHorizontalPosition: r, absoluteVerticalPosition: i, relativeVerticalPosition: a, bottomFromText: o, topFromText: s, leftFromText: c, rightFromText: l }) => new z({
	name: "w:tblpPr",
	attributes: {
		leftFromText: {
			key: "w:leftFromText",
			value: c === void 0 ? void 0 : L(c)
		},
		rightFromText: {
			key: "w:rightFromText",
			value: l === void 0 ? void 0 : L(l)
		},
		topFromText: {
			key: "w:topFromText",
			value: s === void 0 ? void 0 : L(s)
		},
		bottomFromText: {
			key: "w:bottomFromText",
			value: o === void 0 ? void 0 : L(o)
		},
		absoluteHorizontalPosition: {
			key: "w:tblpX",
			value: n === void 0 ? void 0 : he(n)
		},
		absoluteVerticalPosition: {
			key: "w:tblpY",
			value: i === void 0 ? void 0 : he(i)
		},
		horizontalAnchor: {
			key: "w:horzAnchor",
			value: e
		},
		relativeHorizontalPosition: {
			key: "w:tblpXSpec",
			value: r
		},
		relativeVerticalPosition: {
			key: "w:tblpYSpec",
			value: a
		},
		verticalAnchor: {
			key: "w:vertAnchor",
			value: t
		}
	}
}), Us = {
	AUTOFIT: "autofit",
	FIXED: "fixed"
}, Ws = (e) => new z({
	name: "w:tblLayout",
	attributes: { type: {
		key: "w:type",
		value: e
	} }
}), Gs = ({ firstRow: e, lastRow: t, firstColumn: n, lastColumn: r, noHBand: i, noVBand: a }) => new z({
	name: "w:tblLook",
	attributes: {
		firstRow: {
			key: "w:firstRow",
			value: e
		},
		lastRow: {
			key: "w:lastRow",
			value: t
		},
		firstColumn: {
			key: "w:firstColumn",
			value: n
		},
		lastColumn: {
			key: "w:lastColumn",
			value: r
		},
		noHBand: {
			key: "w:noHBand",
			value: i
		},
		noVBand: {
			key: "w:noVBand",
			value: a
		}
	}
}), Ks = (e) => new z({
	name: "w:tblOverlap",
	attributes: { val: {
		key: "w:val",
		value: e
	} }
}), qs = {
	[Bs.LEFT]: B.LEFT,
	[Bs.CENTER]: B.CENTER,
	[Bs.RIGHT]: B.RIGHT
}, Js = class extends d {
	constructor(e) {
		super("w:tblPr", e.includeIfEmpty), e.style && this.root.push(new we("w:tblStyle", e.style));
		let t = e.float?.relativeVerticalPosition === Vs.INLINE, n = t ? void 0 : e.float;
		n && this.root.push(Hs(n)), n?.overlap && this.root.push(Ks(n.overlap)), e.visuallyRightToLeft !== void 0 && this.root.push(Ps("w:bidiVisual", e.visuallyRightToLeft)), e.width && this.root.push(rs("w:tblW", e.width));
		let r = e.alignment ?? (t && e.float?.relativeHorizontalPosition ? qs[e.float.relativeHorizontalPosition] : void 0);
		if (r && this.root.push(Oe(r)), e.cellSpacing && this.root.push(Is(e.cellSpacing)), e.indent && this.root.push(rs("w:tblInd", e.indent)), e.borders && this.root.push(new zs(e.borders, { fillMissingSides: !e.style })), e.shading && this.root.push(yt(e.shading)), e.layout && this.root.push(Ws(e.layout)), e.cellMargin) {
			let t = xs(e.cellMargin);
			t && this.root.push(t);
		}
		e.tableLook && this.root.push(Gs(e.tableLook)), e.revision && this.root.push(new Ys(e.revision));
	}
}, Ys = class extends u {
	constructor(e) {
		super("w:tblPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.root.push(new Js(v(v({}, e), {}, { includeIfEmpty: !0 })));
	}
}, Xs = {
	AUTO: "auto",
	ATLEAST: "atLeast",
	EXACT: "exact"
}, Zs = (e, t) => new z({
	name: "w:trHeight",
	attributes: {
		value: {
			key: "w:val",
			value: L(e)
		},
		rule: {
			key: "w:hRule",
			value: t
		}
	}
}), Qs = class extends d {
	constructor(e) {
		super("w:trPr", e.includeIfEmpty), e.cantSplit !== void 0 && this.root.push(Ps("w:cantSplit", e.cantSplit)), e.tableHeader !== void 0 && this.root.push(Ps("w:tblHeader", e.tableHeader)), e.height && this.root.push(Zs(e.height.value, e.height.rule)), e.cellSpacing && this.root.push(Is(e.cellSpacing)), e.insertion && this.root.push(new ms(e.insertion)), e.deletion && this.root.push(new hs(e.deletion)), e.revision && this.root.push(new $s(e.revision));
	}
}, $s = class extends u {
	constructor(e) {
		super("w:trPrChange"), this.root.push(new xt({
			id: e.id,
			author: e.author,
			date: e.date
		})), this.root.push(new Qs(v(v({}, e), {}, { includeIfEmpty: !0 })));
	}
}, ec = (e, t) => {
	let n = e[t];
	return Array.isArray(n) ? n : [];
}, tc = (e) => Object.keys(e)[0], nc = (e, t) => {
	let n = ec(e, "w:p"), r = n.find((e) => tc(e) === "w:pPr");
	if (!r) return { "w:p": [{ "w:pPr": [t] }, ...n] };
	let i = ec(r, "w:pPr");
	if (i.some((e) => tc(e) === "w:keepNext")) return e;
	let a = i.filter((e) => tc(e) === "w:pStyle").length, o = { "w:pPr": [
		...i.slice(0, a),
		t,
		...i.slice(a)
	] };
	return { "w:p": n.map((e) => e === r ? o : e) };
}, rc = class extends u {
	constructor(e) {
		super("w:tr"), i(this, "options", void 0), this.options = e, this.root.push(new Qs(e));
		for (let t of e.children) this.root.push(t);
	}
	prepForXml(e) {
		if (this.cells.length === 0) return;
		let t = super.prepForXml(e);
		if (!t || this.options.keepNext === void 0) return t;
		let n = new R("w:keepNext", this.options.keepNext).prepForXml(e);
		return { "w:tr": ec(t, "w:tr").map((e) => tc(e) === "w:tc" ? { "w:tc": ec(e, "w:tc").map((e) => tc(e) === "w:p" ? nc(e, n) : e) } : e) };
	}
	get CellCount() {
		return this.options.children.length;
	}
	get cells() {
		return this.root.filter((e) => s(e) === "w:tc");
	}
	addCellToIndex(e, t) {
		this.root.splice(t + 1, 0, e);
	}
	addCellToColumnIndex(e, t) {
		let n = this.columnIndexToRootIndex(t, !0);
		this.addCellToIndex(e, n - 1);
	}
	rootIndexToColumnIndex(e) {
		if (e < 1 || e >= this.root.length) throw Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
		let t = 0;
		for (let n = 1; n < e; n++) {
			let e = this.root[n];
			t += e.options.columnSpan || 1;
		}
		return t;
	}
	columnIndexToRootIndex(e, t = !1) {
		if (e < 0) throw Error("cell 'columnIndex' should not less than zero");
		let n = 0, r = 1;
		for (; n <= e;) {
			if (r >= this.root.length) {
				if (t) return this.root.length;
				throw Error(`cell 'columnIndex' should not great than ${n - 1}`);
			}
			let e = this.root[r];
			r += 1, n += e && e.options.columnSpan || 1;
		}
		return r - 1;
	}
}, ic = class e extends Qa {
	constructor({ rows: e, width: t, columnWidths: n, columnWidthsRevision: r, margins: a, indent: o, float: s, layout: c, style: l, borders: u, alignment: d, visuallyRightToLeft: f, tableLook: p, cellSpacing: m, revision: h }) {
		super("w:tbl"), i(this, "rows", void 0), i(this, "width", void 0), i(this, "columnWidths", void 0), i(this, "columnWidthsRevision", void 0), i(this, "resolvedColumnWidths", void 0), this.rows = e, this.width = t ?? { size: 100 }, this.columnWidths = n, this.columnWidthsRevision = r, e.forEach((t, n) => {
			if (n === e.length - 1) return;
			let r = 0;
			t.cells.forEach((t) => {
				if (t.options.rowSpan && t.options.rowSpan > 1) {
					let i = t.options.children[t.options.children.length - 1], a = new Ns({
						rowSpan: t.options.rowSpan - 1,
						columnSpan: t.options.columnSpan,
						width: t.options.width,
						borders: t.options.borders,
						shading: t.options.shading,
						margins: t.options.margins,
						textDirection: t.options.textDirection,
						verticalAlign: t.options.verticalAlign,
						children: i instanceof Ao ? [new Ao(i.Alignment)] : [],
						verticalMerge: Es.CONTINUE
					});
					e[n + 1].addCellToColumnIndex(a, r);
				}
				r += t.options.columnSpan || 1;
			});
		}), this.setCellWidths(is), this.resolvedColumnWidths = n ?? ls({
			rows: e,
			width: this.width,
			availableWidth: is
		}), this.root.push(new Js({
			borders: l ? u : u ?? {},
			width: this.width,
			indent: o,
			float: s,
			layout: c,
			style: l,
			alignment: d,
			cellMargin: a,
			visuallyRightToLeft: f,
			tableLook: p,
			cellSpacing: m,
			revision: h
		})), this.root.push(new ds(this.resolvedColumnWidths, r));
		for (let t of e) this.root.push(t);
	}
	get ColumnWidths() {
		return this.resolvedColumnWidths;
	}
	getCellWidth(e, t) {
		let { cells: n } = e, r = n.indexOf(t);
		if (r === -1) return;
		let i = n.slice(0, r).reduce((e, t) => e + (t.options.columnSpan || 1), 0), a = this.resolvedColumnWidths.slice(i, i + (t.options.columnSpan || 1));
		return a.length === 0 ? void 0 : a.reduce((e, t) => e + t, 0);
	}
	prepForXml(e) {
		if (this.setCellWidths(this.resolveAvailableWidth(e)), this.columnWidths === void 0) {
			this.resolvedColumnWidths = ls({
				rows: this.rows,
				width: this.width,
				availableWidth: this.resolveAvailableWidth(e)
			});
			let t = this.root.findIndex((e) => e instanceof ds);
			this.root[t] = new ds(this.resolvedColumnWidths, this.columnWidthsRevision);
		}
		return super.prepForXml(e);
	}
	setCellWidths(e) {
		if (this.columnWidths === void 0) return;
		let t = this.columnWidths.reduce((e, t) => e + t, 0), n = os(this.width, e) ?? 0, r = t > 0 && n > t ? n / t : 1;
		for (let e of this.rows) {
			let t = 0;
			for (let n of e.cells) {
				let e = n.options.columnSpan || 1, i = this.columnWidths.slice(t, t + e), a = Math.round(i.reduce((e, t) => e + t, 0) * r);
				i.length === e && a > 0 && n.setColumnWidth(a), t += e;
			}
		}
	}
	resolveAvailableWidth(t) {
		var n;
		let { stack: r } = t, i = r[r.length - 1], a = r[r.length - 2], o = r[r.length - 3];
		if (i instanceof Ns && a instanceof rc && o instanceof e) {
			let e = o.getCellWidth(a, i);
			if (e !== void 0) return e;
		}
		let s = r.findIndex((e) => e instanceof ns), c = (n = t.file) == null || (n = n.Document) == null ? void 0 : n.View.Body;
		return (s >= 0 ? r[s].getSectionPropertiesFor(r[s + 1] ?? this) : c?.getSectionPropertiesFor())?.AvailableTextWidth ?? is;
	}
}, ac = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			xmlns: "xmlns",
			vt: "xmlns:vt"
		});
	}
}, oc = class extends u {
	constructor() {
		super("Properties"), this.root.push(new ac({
			xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
			vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
		}));
	}
}, sc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { xmlns: "xmlns" });
	}
}, cc = (e, t) => new z({
	name: "Default",
	attributes: {
		contentType: {
			key: "ContentType",
			value: e
		},
		extension: {
			key: "Extension",
			value: t
		}
	}
}), G = (e, t) => new z({
	name: "Override",
	attributes: {
		contentType: {
			key: "ContentType",
			value: e
		},
		partName: {
			key: "PartName",
			value: t
		}
	}
}), lc = class extends u {
	constructor({ macros: e = !1 } = {}) {
		super("Types"), this.root.push(new sc({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(cc("image/png", "png")), this.root.push(cc("image/jpeg", "jpeg")), this.root.push(cc("image/jpeg", "jpg")), this.root.push(cc("image/bmp", "bmp")), this.root.push(cc("image/gif", "gif")), this.root.push(cc("image/svg+xml", "svg")), this.root.push(cc("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(cc("application/xml", "xml")), this.root.push(cc("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(G(e ? "application/vnd.ms-word.document.macroEnabled.main+xml" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(G("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml")), this.root.push(G("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml")), e && this.root.push(G("application/vnd.ms-office.vbaProject", "/word/vbaProject.bin"));
	}
	addComments() {
		this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
	}
	addCommentsExtended() {
		this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
	}
	addCommentsIds() {
		this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
	}
	addFooter(e) {
		this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`));
	}
	addOverride(e, t) {
		this.root.push(G(e, t));
	}
	addHeader(e) {
		this.root.push(G("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`));
	}
}, uc = {
	wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
	mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
	o: "urn:schemas-microsoft-com:office:office",
	r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
	m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
	v: "urn:schemas-microsoft-com:vml",
	wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
	wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
	w10: "urn:schemas-microsoft-com:office:word",
	w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
	w14: "http://schemas.microsoft.com/office/word/2010/wordml",
	w15: "http://schemas.microsoft.com/office/word/2012/wordml",
	wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
	wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
	wne: "http://schemas.microsoft.com/office/word/2006/wordml",
	wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
	cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
	dc: "http://purl.org/dc/elements/1.1/",
	dcterms: "http://purl.org/dc/terms/",
	dcmitype: "http://purl.org/dc/dcmitype/",
	xsi: "http://www.w3.org/2001/XMLSchema-instance",
	cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
	cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
	cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
	cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
	cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
	cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
	cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
	cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
	cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
	aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
	am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
	w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
	w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
	w16: "http://schemas.microsoft.com/office/word/2018/wordml",
	w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
	w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
}, dc = class extends f {
	constructor(e, t) {
		super(v({ Ignorable: t }, Object.fromEntries(e.map((e) => [e, uc[e]])))), i(this, "xmlKeys", v({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(uc).map((e) => [e, `xmlns:${e}`]))));
	}
}, fc = class extends u {
	constructor(e) {
		super("cp:coreProperties"), this.root.push(new dc([
			"cp",
			"dc",
			"dcterms",
			"dcmitype",
			"xsi"
		])), e.title && this.root.push(new De("dc:title", e.title)), e.subject && this.root.push(new De("dc:subject", e.subject)), e.creator && this.root.push(new De("dc:creator", e.creator)), e.keywords && this.root.push(new De("cp:keywords", e.keywords)), e.description && this.root.push(new De("dc:description", e.description)), e.lastModifiedBy && this.root.push(new De("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new De("cp:revision", String(e.revision))), this.root.push(new mc("dcterms:created")), this.root.push(new mc("dcterms:modified"));
	}
}, pc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { type: "xsi:type" });
	}
}, mc = class extends u {
	constructor(e) {
		super(e), this.root.push(new pc({ type: "dcterms:W3CDTF" })), this.root.push(xe(/* @__PURE__ */ new Date()));
	}
}, hc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			xmlns: "xmlns",
			vt: "xmlns:vt"
		});
	}
}, gc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			formatId: "fmtid",
			pid: "pid",
			name: "name"
		});
	}
}, _c = class extends u {
	constructor(e, t) {
		super("property"), this.root.push(new gc({
			formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
			pid: e.toString(),
			name: t.name
		})), this.root.push(new vc(t.value));
	}
}, vc = class extends u {
	constructor(e) {
		super("vt:lpwstr"), this.root.push(e);
	}
}, yc = class extends u {
	constructor(e) {
		super("Properties"), i(this, "nextId", void 0), i(this, "properties", []), this.root.push(new hc({
			xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
			vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
		})), this.nextId = 2;
		for (let t of e) this.addCustomProperty(t);
	}
	prepForXml(e) {
		return this.root.splice(1, this.root.length - 1, ...this.properties), super.prepForXml(e);
	}
	addCustomProperty(e) {
		this.properties.push(new _c(this.nextId++, e));
	}
}, bc = (e) => new z({
	name: "ds:datastoreItem",
	attributes: {
		itemId: {
			key: "ds:itemID",
			value: e
		},
		namespace: {
			key: "xmlns:ds",
			value: "http://schemas.openxmlformats.org/officeDocument/2006/customXml"
		}
	},
	children: [new z({
		name: "ds:schemaRefs",
		children: [new z({
			name: "ds:schemaRef",
			attributes: { uri: {
				key: "ds:uri",
				value: "http://schemas.openxmlformats.org/officeDocument/2006/bibliography"
			} }
		})]
	})]
}), xc = {
	new: "wne:eventDocNew",
	open: "wne:eventDocOpen",
	close: "wne:eventDocClose",
	sync: "wne:eventDocSync",
	xmlAfterInsert: "wne:eventDocXmlAfterInsert",
	xmlBeforeDelete: "wne:eventDocXmlBeforeDelete",
	contentControlAfterAdd: "wne:eventDocContentControlAfterInsert",
	contentControlBeforeDelete: "wne:eventDocContentControlBeforeDelete",
	contentControlOnExit: "wne:eventDocContentControlOnExit",
	contentControlOnEnter: "wne:eventDocContentControlOnEnter",
	contentControlBeforeStoreUpdate: "wne:eventDocStoreUpdate",
	contentControlBeforeContentUpdate: "wne:eventDocContentControlContentUpdate",
	buildingBlockInsert: "wne:eventDocBuildingBlockAfterInsert"
}, Sc = (e) => new z({
	name: "wne:vbaSuppData",
	attributes: { namespace: {
		key: "xmlns:wne",
		value: "http://schemas.microsoft.com/office/word/2006/wordml"
	} },
	children: [new z({
		name: "wne:docEvents",
		children: Object.entries(xc).filter(([t]) => e.includes(t)).map(([, e]) => new z({ name: e }))
	})]
}), Cc = class extends u {
	constructor({ color: e, themeColor: t, themeShade: n, themeTint: r }) {
		if (super("w:background"), typeof e == "object" && (t !== void 0 || n !== void 0 || r !== void 0)) throw Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
		this.root.push(new Je([
			{
				keys: Ze,
				color: e
			},
			{
				key: "w:themeColor",
				value: t
			},
			{
				key: "w:themeShade",
				value: n === void 0 ? void 0 : le(n)
			},
			{
				key: "w:themeTint",
				value: r === void 0 ? void 0 : le(r)
			}
		]));
	}
}, wc = class extends u {
	constructor(e) {
		super("w:document"), i(this, "body", void 0), this.root.push(new dc(/* @__PURE__ */ "wpc.mc.o.r.m.v.wp14.wp.w10.w.w14.w15.wpg.wpi.wne.wps.cx.cx1.cx2.cx3.cx4.cx5.cx6.cx7.cx8.aink.am3d.w16cex.w16cid.w16.w16sdtdh.w16se".split("."), "w14 w15 wp14")), this.body = new ns({ pageNumbers: e.pageNumbers }), e.background && this.root.push(new Cc(e.background)), this.root.push(this.body);
	}
	add(e) {
		return this.body.push(e), this;
	}
	get Body() {
		return this.body;
	}
}, Tc = class {
	constructor(e) {
		i(this, "document", void 0), i(this, "relationships", void 0), this.document = new wc(e), this.relationships = new U();
	}
	get View() {
		return this.document;
	}
	get Relationships() {
		return this.relationships;
	}
}, Ec = class extends u {
	constructor() {
		super("w:continuationSeparator");
	}
}, Dc = class extends yn {
	constructor() {
		super({}), this.root.push(new Ec());
	}
}, Oc = class extends u {
	constructor() {
		super("w:separator");
	}
}, kc = class extends yn {
	constructor() {
		super({}), this.root.push(new Oc());
	}
}, Ac = class extends u {
	constructor(e, t) {
		super("w:p"), i(this, "paragraph", void 0), i(this, "mark", void 0), this.paragraph = e, this.mark = t;
	}
	prepForXml(e) {
		let t = this.paragraph.prepForXml(e)["w:p"], n = Array.isArray(t) ? t : [], r = +(n.length > 0 && "w:pPr" in n[0]);
		return { "w:p": [
			...n.slice(0, r),
			this.mark.prepForXml(e),
			...n.slice(r)
		] };
	}
}, jc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			type: "w:type",
			id: "w:id"
		});
	}
}, Mc = class extends yn {
	constructor() {
		super({ style: "EndnoteReference" }), this.root.push(new Ia());
	}
}, Nc = {
	SEPARATOR: "separator",
	CONTINUATION_SEPARATOR: "continuationSeparator"
}, Pc = class extends u {
	constructor(e) {
		super("w:endnote"), this.root.push(new jc({
			type: e.type,
			id: e.id
		}));
		for (let [t, n] of e.children.entries()) this.root.push(t === 0 ? new Ac(n, new Mc()) : n);
	}
}, Fc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			wpc: "xmlns:wpc",
			mc: "xmlns:mc",
			o: "xmlns:o",
			r: "xmlns:r",
			m: "xmlns:m",
			v: "xmlns:v",
			wp14: "xmlns:wp14",
			wp: "xmlns:wp",
			w10: "xmlns:w10",
			w: "xmlns:w",
			w14: "xmlns:w14",
			w15: "xmlns:w15",
			wpg: "xmlns:wpg",
			wpi: "xmlns:wpi",
			wne: "xmlns:wne",
			wps: "xmlns:wps",
			Ignorable: "mc:Ignorable"
		});
	}
}, Ic = class extends u {
	constructor() {
		super("w:endnotes"), i(this, "ownNotes", /* @__PURE__ */ new Map()), i(this, "highestId", 0), this.root.push(new Fc({
			wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
			o: "urn:schemas-microsoft-com:office:office",
			r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
			v: "urn:schemas-microsoft-com:vml",
			wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			w10: "urn:schemas-microsoft-com:office:word",
			w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			w14: "http://schemas.microsoft.com/office/word/2010/wordml",
			w15: "http://schemas.microsoft.com/office/word/2012/wordml",
			wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			wne: "http://schemas.microsoft.com/office/word/2006/wordml",
			wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
			Ignorable: "w14 w15 wp14"
		}));
		let e = new Pc({
			id: -1,
			type: Nc.SEPARATOR,
			children: [new Ao({
				spacing: {
					after: 0,
					line: 240,
					lineRule: Ha.AUTO
				},
				children: [new kc()]
			})]
		});
		this.root.push(e);
		let t = new Pc({
			id: 0,
			type: Nc.CONTINUATION_SEPARATOR,
			children: [new Ao({
				spacing: {
					after: 0,
					line: 240,
					lineRule: Ha.AUTO
				},
				children: [new Dc()]
			})]
		});
		this.root.push(t);
	}
	createEndnote(e, t) {
		let n = new Pc({
			id: e,
			children: t
		});
		this.root.push(n), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
	}
	idOf(e, t, n) {
		if (n.viewWrapper !== n.file.Document) return;
		let r = this.ownNotes.get(e);
		if (r !== void 0) return r;
		let i = this.highestId + 1;
		return this.createEndnote(i, t.children), this.ownNotes.set(e, i), i;
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return xa(t, e), t;
	}
}, Lc = class {
	constructor() {
		i(this, "endnotes", void 0), i(this, "relationships", void 0), this.endnotes = new Ic(), this.relationships = new U();
	}
	get View() {
		return this.endnotes;
	}
	get Relationships() {
		return this.relationships;
	}
}, Rc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			wpc: "xmlns:wpc",
			mc: "xmlns:mc",
			o: "xmlns:o",
			r: "xmlns:r",
			m: "xmlns:m",
			v: "xmlns:v",
			wp14: "xmlns:wp14",
			wp: "xmlns:wp",
			w10: "xmlns:w10",
			w: "xmlns:w",
			w14: "xmlns:w14",
			w15: "xmlns:w15",
			wpg: "xmlns:wpg",
			wpi: "xmlns:wpi",
			wne: "xmlns:wne",
			wps: "xmlns:wps",
			cp: "xmlns:cp",
			dc: "xmlns:dc",
			dcterms: "xmlns:dcterms",
			dcmitype: "xmlns:dcmitype",
			xsi: "xmlns:xsi",
			type: "xsi:type"
		});
	}
}, zc = class extends oe {
	constructor(e, t) {
		super("w:ftr", t), i(this, "refId", void 0), this.refId = e, t || this.root.push(new Rc({
			wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
			o: "urn:schemas-microsoft-com:office:office",
			r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
			v: "urn:schemas-microsoft-com:vml",
			wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			w10: "urn:schemas-microsoft-com:office:word",
			w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			w14: "http://schemas.microsoft.com/office/word/2010/wordml",
			w15: "http://schemas.microsoft.com/office/word/2012/wordml",
			wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			wne: "http://schemas.microsoft.com/office/word/2006/wordml",
			wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
		}));
	}
	get ReferenceId() {
		return this.refId;
	}
	add(e) {
		this.root.push(e);
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return xa(t, e, this.refId), t;
	}
}, Bc = class {
	constructor(e, t, n) {
		i(this, "media", void 0), i(this, "footer", void 0), i(this, "relationships", void 0), this.media = e, this.footer = new zc(t, n), this.relationships = new U();
	}
	add(e) {
		this.footer.add(e);
	}
	addChildElement(e) {
		this.footer.addChildElement(e);
	}
	get View() {
		return this.footer;
	}
	get Relationships() {
		return this.relationships;
	}
	get Media() {
		return this.media;
	}
}, Vc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			type: "w:type",
			id: "w:id"
		});
	}
}, Hc = class extends u {
	constructor() {
		super("w:footnoteRef");
	}
}, Uc = class extends yn {
	constructor() {
		super({ style: "FootnoteReference" }), this.root.push(new Hc());
	}
}, Wc = {
	SEPERATOR: "separator",
	CONTINUATION_SEPERATOR: "continuationSeparator"
}, Gc = class extends u {
	constructor(e) {
		super("w:footnote"), this.root.push(new Vc({
			type: e.type,
			id: e.id
		}));
		for (let [t, n] of e.children.entries()) this.root.push(t === 0 ? new Ac(n, new Uc()) : n);
	}
}, Kc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			wpc: "xmlns:wpc",
			mc: "xmlns:mc",
			o: "xmlns:o",
			r: "xmlns:r",
			m: "xmlns:m",
			v: "xmlns:v",
			wp14: "xmlns:wp14",
			wp: "xmlns:wp",
			w10: "xmlns:w10",
			w: "xmlns:w",
			w14: "xmlns:w14",
			w15: "xmlns:w15",
			wpg: "xmlns:wpg",
			wpi: "xmlns:wpi",
			wne: "xmlns:wne",
			wps: "xmlns:wps",
			Ignorable: "mc:Ignorable"
		});
	}
}, qc = class extends u {
	constructor() {
		super("w:footnotes"), i(this, "ownNotes", /* @__PURE__ */ new Map()), i(this, "highestId", 0), this.root.push(new Kc({
			wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
			o: "urn:schemas-microsoft-com:office:office",
			r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
			v: "urn:schemas-microsoft-com:vml",
			wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			w10: "urn:schemas-microsoft-com:office:word",
			w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			w14: "http://schemas.microsoft.com/office/word/2010/wordml",
			w15: "http://schemas.microsoft.com/office/word/2012/wordml",
			wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			wne: "http://schemas.microsoft.com/office/word/2006/wordml",
			wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
			Ignorable: "w14 w15 wp14"
		}));
		let e = new Gc({
			id: -1,
			type: Wc.SEPERATOR,
			children: [new Ao({
				spacing: {
					after: 0,
					line: 240,
					lineRule: Ha.AUTO
				},
				children: [new kc()]
			})]
		});
		this.root.push(e);
		let t = new Gc({
			id: 0,
			type: Wc.CONTINUATION_SEPERATOR,
			children: [new Ao({
				spacing: {
					after: 0,
					line: 240,
					lineRule: Ha.AUTO
				},
				children: [new Dc()]
			})]
		});
		this.root.push(t);
	}
	createFootNote(e, t) {
		let n = new Gc({
			id: e,
			children: t
		});
		this.root.push(n), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
	}
	idOf(e, t, n) {
		if (n.viewWrapper !== n.file.Document) return;
		let r = this.ownNotes.get(e);
		if (r !== void 0) return r;
		let i = this.highestId + 1;
		return this.createFootNote(i, t.children), this.ownNotes.set(e, i), i;
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return xa(t, e), t;
	}
}, Jc = class {
	constructor() {
		i(this, "footnotess", void 0), i(this, "relationships", void 0), this.footnotess = new qc(), this.relationships = new U();
	}
	get View() {
		return this.footnotess;
	}
	get Relationships() {
		return this.relationships;
	}
}, Yc = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			wpc: "xmlns:wpc",
			mc: "xmlns:mc",
			o: "xmlns:o",
			r: "xmlns:r",
			m: "xmlns:m",
			v: "xmlns:v",
			wp14: "xmlns:wp14",
			wp: "xmlns:wp",
			w10: "xmlns:w10",
			w: "xmlns:w",
			w14: "xmlns:w14",
			w15: "xmlns:w15",
			wpg: "xmlns:wpg",
			wpi: "xmlns:wpi",
			wne: "xmlns:wne",
			wps: "xmlns:wps",
			cp: "xmlns:cp",
			dc: "xmlns:dc",
			dcterms: "xmlns:dcterms",
			dcmitype: "xmlns:dcmitype",
			xsi: "xmlns:xsi",
			type: "xsi:type",
			cx: "xmlns:cx",
			cx1: "xmlns:cx1",
			cx2: "xmlns:cx2",
			cx3: "xmlns:cx3",
			cx4: "xmlns:cx4",
			cx5: "xmlns:cx5",
			cx6: "xmlns:cx6",
			cx7: "xmlns:cx7",
			cx8: "xmlns:cx8",
			w16cid: "xmlns:w16cid",
			w16se: "xmlns:w16se"
		});
	}
}, Xc = class extends oe {
	constructor(e, t) {
		super("w:hdr", t), i(this, "refId", void 0), this.refId = e, t || this.root.push(new Yc({
			wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
			o: "urn:schemas-microsoft-com:office:office",
			r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
			v: "urn:schemas-microsoft-com:vml",
			wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			w10: "urn:schemas-microsoft-com:office:word",
			w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			w14: "http://schemas.microsoft.com/office/word/2010/wordml",
			w15: "http://schemas.microsoft.com/office/word/2012/wordml",
			wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			wne: "http://schemas.microsoft.com/office/word/2006/wordml",
			wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
			cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
			cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
			cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
			cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
			cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
			cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
			cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
			cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
			cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
			w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
			w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
		}));
	}
	get ReferenceId() {
		return this.refId;
	}
	add(e) {
		this.root.push(e);
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return xa(t, e, this.refId), t;
	}
}, Zc = class {
	constructor(e, t, n) {
		i(this, "media", void 0), i(this, "header", void 0), i(this, "relationships", void 0), this.media = e, this.header = new Xc(t, n), this.relationships = new U();
	}
	add(e) {
		return this.header.add(e), this;
	}
	addChildElement(e) {
		this.header.addChildElement(e);
	}
	get View() {
		return this.header;
	}
	get Relationships() {
		return this.relationships;
	}
	get Media() {
		return this.media;
	}
}, Qc = () => {
	let e = /* @__PURE__ */ new Map();
	return (t) => {
		let n = (e.get(t) ?? 0) + 1;
		return e.set(t, n), `media/image${n}.${t}`;
	};
}, $c = class {
	constructor(e = Qc()) {
		i(this, "map", /* @__PURE__ */ new Map()), i(this, "takePath", void 0), this.takePath = e;
	}
	addImage(e, t) {
		if (this.map.has(e)) return;
		let n = this.takePath(t.type);
		this.map.set(e, v(v({}, t), {}, { fileName: n.slice(n.lastIndexOf("/") + 1) }));
	}
	get Array() {
		return Array.from(this.map.values());
	}
	get Entries() {
		return Array.from(this.map.entries());
	}
}, K = {
	DECIMAL: "decimal",
	UPPER_ROMAN: "upperRoman",
	LOWER_ROMAN: "lowerRoman",
	UPPER_LETTER: "upperLetter",
	LOWER_LETTER: "lowerLetter",
	ORDINAL: "ordinal",
	CARDINAL_TEXT: "cardinalText",
	ORDINAL_TEXT: "ordinalText",
	HEX: "hex",
	CHICAGO: "chicago",
	IDEOGRAPH__DIGITAL: "ideographDigital",
	JAPANESE_COUNTING: "japaneseCounting",
	AIUEO: "aiueo",
	IROHA: "iroha",
	DECIMAL_FULL_WIDTH: "decimalFullWidth",
	DECIMAL_HALF_WIDTH: "decimalHalfWidth",
	JAPANESE_LEGAL: "japaneseLegal",
	JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
	DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
	DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
	AIUEO_FULL_WIDTH: "aiueoFullWidth",
	IROHA_FULL_WIDTH: "irohaFullWidth",
	DECIMAL_ZERO: "decimalZero",
	BULLET: "bullet",
	GANADA: "ganada",
	CHOSUNG: "chosung",
	DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
	DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
	DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
	IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
	IDEOGRAPH_TRADITIONAL: "ideographTraditional",
	IDEOGRAPH_ZODIAC: "ideographZodiac",
	IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
	TAIWANESE_COUNTING: "taiwaneseCounting",
	IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
	TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
	TAIWANESE_DIGITAL: "taiwaneseDigital",
	CHINESE_COUNTING: "chineseCounting",
	CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
	CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
	KOREAN_DIGITAL: "koreanDigital",
	KOREAN_COUNTING: "koreanCounting",
	KOREAN_LEGAL: "koreanLegal",
	KOREAN_DIGITAL2: "koreanDigital2",
	VIETNAMESE_COUNTING: "vietnameseCounting",
	RUSSIAN_LOWER: "russianLower",
	RUSSIAN_UPPER: "russianUpper",
	NONE: "none",
	NUMBER_IN_DASH: "numberInDash",
	HEBREW1: "hebrew1",
	HEBREW2: "hebrew2",
	ARABIC_ALPHA: "arabicAlpha",
	ARABIC_ABJAD: "arabicAbjad",
	HINDI_VOWELS: "hindiVowels",
	HINDI_CONSONANTS: "hindiConsonants",
	HINDI_NUMBERS: "hindiNumbers",
	HINDI_COUNTING: "hindiCounting",
	THAI_LETTERS: "thaiLetters",
	THAI_NUMBERS: "thaiNumbers",
	THAI_COUNTING: "thaiCounting",
	BAHT_TEXT: "bahtText",
	DOLLAR_TEXT: "dollarText",
	CUSTOM: "custom"
}, el = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			ilvl: "w:ilvl",
			tentative: "w:tentative"
		});
	}
}, tl = class extends u {
	constructor(e) {
		super("w:numFmt"), this.root.push(new m({ val: e }));
	}
}, nl = class extends u {
	constructor(e) {
		super("w:lvlText"), this.root.push(new m({ val: e }));
	}
}, rl = (e) => {
	switch (e) {
		case B.CENTER: return "center";
		case B.END:
		case B.RIGHT: return "right";
		default: return "left";
	}
}, il = class extends u {
	constructor(e) {
		super("w:lvlJc"), this.root.push(new m({ val: rl(e) }));
	}
}, al = class extends u {
	constructor(e) {
		super("w:suff"), this.root.push(new m({ val: e }));
	}
}, ol = class extends u {
	constructor() {
		super("w:isLgl");
	}
}, sl = class extends u {
	constructor({ level: e, format: t, text: n, alignment: r = B.START, start: a = 1, style: o, suffix: s, isLegalNumberingStyle: c }) {
		if (super("w:lvl"), i(this, "paragraphProperties", void 0), i(this, "runProperties", void 0), this.root.push(new Ee("w:start", I(a))), t && this.root.push(new tl(t)), o?.style && this.root.push(Ga(o.style)), c && this.root.push(new ol()), s && this.root.push(new al(s)), n && this.root.push(new nl(n)), this.root.push(new il(r)), this.paragraphProperties = new Oo(o && o.paragraph, {
			implicitListParagraphStyle: !1,
			inListOrder: !1
		}), this.runProperties = new pn(o?.run && v(v({}, o.run), {}, {
			highlight: void 0,
			math: void 0,
			revision: void 0
		})), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
		this.root.push(new el({
			ilvl: I(e),
			tentative: 1
		}));
	}
}, cl = class extends sl {}, ll = class extends u {
	constructor(e) {
		super("w:multiLevelType"), this.root.push(new m({ val: e }));
	}
}, ul = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			abstractNumId: "w:abstractNumId",
			restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
		});
	}
}, dl = class extends u {
	constructor(e, t) {
		super("w:abstractNum"), i(this, "id", void 0), this.root.push(new ul({
			abstractNumId: I(e),
			restartNumberingAfterBreak: 0
		})), this.root.push(new ll("hybridMultilevel")), this.id = e;
		for (let e of t) this.root.push(new cl(e));
	}
}, fl = class extends u {
	constructor(e) {
		super("w:abstractNumId"), this.root.push(new m({ val: e }));
	}
}, pl = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { numId: "w:numId" });
	}
}, ml = class extends u {
	constructor(e) {
		if (super("w:num"), i(this, "numId", void 0), i(this, "reference", void 0), i(this, "instance", void 0), i(this, "restartedListId", void 0), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.restartedListId = e.restartedListId, this.root.push(new pl({ numId: I(e.numId) })), this.root.push(new fl(I(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length) for (let t of e.overrideLevels) this.root.push(new gl(t.num, t.start));
	}
}, hl = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { ilvl: "w:ilvl" });
	}
}, gl = class extends u {
	constructor(e, t) {
		super("w:lvlOverride"), this.root.push(new hl({ ilvl: e })), t !== void 0 && this.root.push(new vl(t));
	}
}, _l = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, vl = class extends u {
	constructor(e) {
		super("w:startOverride"), this.root.push(new _l({ val: e }));
	}
}, yl = class extends u {
	constructor(e) {
		super("w:numbering"), i(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), i(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), i(this, "referenceConfigMap", /* @__PURE__ */ new Map()), i(this, "abstractNumUniqueNumericId", Wt()), i(this, "concreteNumUniqueNumericId", Gt()), this.root.push(new dc([
			"wpc",
			"mc",
			"o",
			"r",
			"m",
			"v",
			"wp14",
			"wp",
			"w10",
			"w",
			"w14",
			"w15",
			"wpg",
			"wpi",
			"wne",
			"wps"
		], "w14 w15 wp14"));
		let t = new dl(this.abstractNumUniqueNumericId(), [
			{
				level: 0,
				format: K.BULLET,
				text: "●",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: Ht(.5),
					hanging: Ht(.25)
				} } }
			},
			{
				level: 1,
				format: K.BULLET,
				text: "○",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: Ht(1),
					hanging: Ht(.25)
				} } }
			},
			{
				level: 2,
				format: K.BULLET,
				text: "■",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 2160,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 3,
				format: K.BULLET,
				text: "●",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 2880,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 4,
				format: K.BULLET,
				text: "○",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 3600,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 5,
				format: K.BULLET,
				text: "■",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 4320,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 6,
				format: K.BULLET,
				text: "●",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 5040,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 7,
				format: K.BULLET,
				text: "●",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 5760,
					hanging: Ht(.25)
				} } }
			},
			{
				level: 8,
				format: K.BULLET,
				text: "●",
				alignment: B.LEFT,
				style: { paragraph: { indent: {
					left: 6480,
					hanging: Ht(.25)
				} } }
			}
		]);
		this.concreteNumberingMap.set("default-bullet-numbering", new ml({
			numId: 1,
			abstractNumId: t.id,
			reference: "default-bullet-numbering",
			instance: 0,
			overrideLevels: [{
				num: 0,
				start: 1
			}]
		})), this.abstractNumberingMap.set("default-bullet-numbering", t);
		for (let t of e.config) this.abstractNumberingMap.set(t.reference, new dl(this.abstractNumUniqueNumericId(), t.levels)), this.referenceConfigMap.set(t.reference, t.levels);
	}
	prepForXml(e) {
		return this.root.splice(1, this.root.length - 1, ...this.abstractNumberingMap.values(), ...this.concreteNumberingMap.values()), super.prepForXml(e);
	}
	createConcreteNumberingInstance(e, t, n, r) {
		n && !this.abstractNumberingMap.has(n.reference) && (this.abstractNumberingMap.set(n.reference, new dl(this.abstractNumUniqueNumericId(), n.levels)), this.referenceConfigMap.set(n.reference, n.levels));
		let i = this.abstractNumberingMap.get(e);
		if (!i) return;
		let a = mo(e, t, r);
		if (this.concreteNumberingMap.has(a)) return;
		let o = this.referenceConfigMap.get(e) ?? [{ level: 0 }], s = {
			numId: this.concreteNumUniqueNumericId(),
			abstractNumId: i.id,
			reference: e,
			instance: t,
			restartedListId: r,
			overrideLevels: o.map(({ level: e, start: t = 1 }) => ({
				num: e,
				start: I(t)
			}))
		};
		this.concreteNumberingMap.set(a, new ml(s));
	}
	get ConcreteNumbering() {
		return Array.from(this.concreteNumberingMap.values());
	}
	get ReferenceConfig() {
		return Array.from(this.referenceConfigMap.values());
	}
}, bl = class {
	constructor(e, t = /* @__PURE__ */ new Set()) {
		i(this, "contentTypes", void 0), i(this, "paths", /* @__PURE__ */ new Map()), i(this, "taken", void 0), i(this, "folders", /* @__PURE__ */ new WeakMap()), this.contentTypes = e, this.taken = new Set(t);
	}
	add(e) {
		let t = this.paths.get(e);
		if (t !== void 0) return t;
		let { folder: n, name: r, extension: i, contentType: a } = e.options, o = this.takePath(n, r, i);
		return this.paths.set(e, o), this.contentTypes.addOverride(a, `/word/${o}`), o;
	}
	takePath(e, t, n) {
		let r = 1;
		for (; this.taken.has(`${e}/${t}${r}.${n}`);) r++;
		let i = `${e}/${t}${r}.${n}`;
		return this.taken.add(i), i;
	}
	get Array() {
		return [...this.paths].map(([e, t]) => ({
			part: e,
			path: t
		}));
	}
	createRelationships(e) {
		let t = new U();
		return this.folders.set(t, e.slice(0, e.indexOf("/"))), t;
	}
	getTarget(e, t) {
		let n = this.folders.get(e);
		return n === void 0 ? t : t.startsWith(`${n}/`) ? t.slice(n.length + 1) : `../${t}`;
	}
}, xl = (e) => new z({
	name: "w:compatSetting",
	attributes: {
		version: {
			key: "w:val",
			value: e
		},
		name: {
			key: "w:name",
			value: "compatibilityMode"
		},
		uri: {
			key: "w:uri",
			value: "http://schemas.microsoft.com/office/word"
		}
	}
}), Sl = class extends u {
	constructor(e) {
		super("w:compat"), e.useSingleBorderforContiguousCells && this.root.push(new R("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new R("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new R("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new R("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new R("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new R("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new R("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new R("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new R("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new R("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new R("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new R("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new R("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new R("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new R("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new R("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new R("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new R("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new R("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new R("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new R("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new R("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new R("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new R("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new R("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new R("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new R("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new R("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new R("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new R("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new R("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new R("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new R("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new R("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new R("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new R("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new R("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new R("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new R("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new R("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new R("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new R("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new R("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new R("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new R("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new R("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new R("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new R("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new R("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new R("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new R("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new R("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new R("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new R("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new R("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new R("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new R("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new R("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new R("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new R("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new R("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new R("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new R("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new R("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new R("w:cachedColBalance", e.cachedColumnBalance)), e.version && this.root.push(xl(e.version));
	}
}, Cl = 1e5, wl = 15, Tl = [
	57840,
	7439,
	52380,
	33984,
	4364,
	3600,
	61902,
	12606,
	6258,
	57657,
	54287,
	34041,
	10252,
	43370,
	20163
], El = [
	[
		44796,
		19929,
		39858,
		10053,
		20106,
		40212,
		10761
	],
	[
		31585,
		63170,
		64933,
		60267,
		50935,
		40399,
		11199
	],
	[
		17763,
		35526,
		1453,
		2906,
		5812,
		11624,
		23248
	],
	[
		885,
		1770,
		3540,
		7080,
		14160,
		28320,
		56640
	],
	[
		55369,
		41139,
		20807,
		41614,
		21821,
		43642,
		17621
	],
	[
		28485,
		56970,
		44341,
		19019,
		38038,
		14605,
		29210
	],
	[
		60195,
		50791,
		40175,
		10751,
		21502,
		43004,
		24537
	],
	[
		18387,
		36774,
		3949,
		7898,
		15796,
		31592,
		63184
	],
	[
		47201,
		24803,
		49606,
		37805,
		14203,
		28406,
		56812
	],
	[
		17824,
		35648,
		1697,
		3394,
		6788,
		13576,
		27152
	],
	[
		43601,
		17539,
		35078,
		557,
		1114,
		2228,
		4456
	],
	[
		30388,
		60776,
		51953,
		34243,
		7079,
		14158,
		28316
	],
	[
		14128,
		28256,
		56512,
		43425,
		17251,
		34502,
		7597
	],
	[
		13105,
		26210,
		52420,
		35241,
		883,
		1766,
		3532
	],
	[
		4129,
		8258,
		16516,
		33032,
		4657,
		9314,
		18628
	]
], Dl = (e) => e >> 14 & 1 | e << 1 & 32767, Ol = (e) => {
	let t = e.slice(0, wl).split("").map((e) => {
		let t = e.charCodeAt(0);
		return t & 255 ? t & 255 : t >> 8 & 255;
	}), n = t.reduce((e, n, r) => El[wl - t.length + r].reduce((e, t, r) => n >> r & 1 ? e ^ t : e, e), Tl[t.length - 1]), r = (Dl(t.reduceRight((e, t) => Dl(e) ^ t, 0)) ^ t.length ^ 52811) & 65535;
	return [
		r & 255,
		r >> 8,
		n & 255,
		n >> 8
	].map((e) => e.toString(16).toUpperCase().padStart(2, "0")).join("");
}, kl = (e, t, n) => {
	let r = [...Ol(e)].flatMap((e) => [e.charCodeAt(0), 0]), i = Vt(Uint8Array.from([...t, ...r])), a = new Uint8Array(i.length + 4), o = new DataView(a.buffer);
	for (let e = 0; e < n; e++) a.set(i), o.setUint32(i.length, e, !0), i = Vt(a);
	return Array.from(i);
}, Al = (e) => {
	let t = new Uint8Array(e);
	return typeof globalThis.crypto?.getRandomValues == "function" ? (globalThis.crypto.getRandomValues(t), [...t]) : [...t].map(() => Math.floor(Math.random() * 256));
}, jl = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			edit: "w:edit",
			enforcement: "w:enforcement",
			cryptProviderType: "w:cryptProviderType",
			cryptAlgorithmClass: "w:cryptAlgorithmClass",
			cryptAlgorithmType: "w:cryptAlgorithmType",
			cryptAlgorithmSid: "w:cryptAlgorithmSid",
			cryptSpinCount: "w:cryptSpinCount",
			hash: "w:hash",
			salt: "w:salt"
		});
	}
}, Ml = (e) => btoa(String.fromCharCode(...e)), Nl = class extends u {
	constructor({ type: e, password: t }) {
		if (super("w:documentProtection"), t === void 0 || t === "") {
			this.root.push(new jl({
				edit: e,
				enforcement: !0
			}));
			return;
		}
		let n = Al(16);
		this.root.push(new jl({
			edit: e,
			enforcement: !0,
			cryptProviderType: "rsaAES",
			cryptAlgorithmClass: "hash",
			cryptAlgorithmType: "typeAny",
			cryptAlgorithmSid: 12,
			cryptSpinCount: Cl,
			hash: Ml(kl(t, n, Cl)),
			salt: Ml(n)
		}));
	}
}, Pl = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			wpc: "xmlns:wpc",
			mc: "xmlns:mc",
			o: "xmlns:o",
			r: "xmlns:r",
			m: "xmlns:m",
			v: "xmlns:v",
			wp14: "xmlns:wp14",
			wp: "xmlns:wp",
			w10: "xmlns:w10",
			w: "xmlns:w",
			w14: "xmlns:w14",
			w15: "xmlns:w15",
			wpg: "xmlns:wpg",
			wpi: "xmlns:wpi",
			wne: "xmlns:wne",
			wps: "xmlns:wps",
			Ignorable: "mc:Ignorable"
		});
	}
}, Fl = class extends u {
	constructor(e) {
		super("w:settings"), this.root.push(new Pl({
			wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
			mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
			o: "urn:schemas-microsoft-com:office:office",
			r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
			m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
			v: "urn:schemas-microsoft-com:vml",
			wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
			wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
			w10: "urn:schemas-microsoft-com:office:word",
			w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
			w14: "http://schemas.microsoft.com/office/word/2010/wordml",
			w15: "http://schemas.microsoft.com/office/word/2012/wordml",
			wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
			wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
			wne: "http://schemas.microsoft.com/office/word/2006/wordml",
			wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
			Ignorable: "w14 w15 wp14"
		})), this.root.push(new R("w:displayBackgroundShape", !0)), e.embedFonts !== void 0 && this.root.push(new R("w:embedTrueTypeFonts", e.embedFonts)), e.trackRevisions !== void 0 && this.root.push(new R("w:trackRevisions", e.trackRevisions)), e.protection !== void 0 && this.root.push(new Nl(e.protection)), this.root.push(new Ee("w:defaultTabStop", e.defaultTabStop ?? 720)), e.hyphenation?.autoHyphenation !== void 0 && this.root.push(new R("w:autoHyphenation", e.hyphenation.autoHyphenation)), e.hyphenation?.consecutiveHyphenLimit !== void 0 && this.root.push(new Ee("w:consecutiveHyphenLimit", e.hyphenation.consecutiveHyphenLimit)), e.hyphenation?.hyphenationZone !== void 0 && this.root.push(new Ee("w:hyphenationZone", e.hyphenation.hyphenationZone)), e.hyphenation?.doNotHyphenateCaps !== void 0 && this.root.push(new R("w:doNotHyphenateCaps", e.hyphenation.doNotHyphenateCaps)), e.evenAndOddHeaders !== void 0 && this.root.push(new R("w:evenAndOddHeaders", e.evenAndOddHeaders)), e.updateFields !== void 0 && this.root.push(new R("w:updateFields", e.updateFields)), this.root.push(new Sl(v(v({}, e.compatibility ?? {}), {}, { version: e.compatibility?.version ?? e.compatibilityModeVersion ?? 15 })));
	}
}, Il = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", { val: "w:val" });
	}
}, Ll = class extends u {
	constructor(e) {
		super("w:name"), this.root.push(new Il({ val: e }));
	}
}, Rl = class extends u {
	constructor(e) {
		super("w:uiPriority"), this.root.push(new Il({ val: I(e) }));
	}
}, zl = class extends f {
	constructor(...e) {
		super(...e), i(this, "xmlKeys", {
			type: "w:type",
			styleId: "w:styleId",
			default: "w:default",
			customStyle: "w:customStyle"
		});
	}
}, Bl = class extends u {
	constructor(e, t) {
		super("w:style"), this.root.push(new zl(e)), t.name && this.root.push(new Ll(t.name)), t.basedOn && t.basedOn !== e.styleId && this.root.push(new we("w:basedOn", t.basedOn)), t.next && this.root.push(new we("w:next", t.next)), t.link && this.root.push(new we("w:link", t.link)), t.uiPriority !== void 0 && this.root.push(new Rl(t.uiPriority)), t.semiHidden !== void 0 && this.root.push(new R("w:semiHidden", t.semiHidden)), t.unhideWhenUsed !== void 0 && this.root.push(new R("w:unhideWhenUsed", t.unhideWhenUsed)), t.quickFormat !== void 0 && this.root.push(new R("w:qFormat", t.quickFormat));
	}
}, Vl = class extends Bl {
	constructor(e) {
		super({
			type: "paragraph",
			styleId: e.id
		}, e), i(this, "paragraphProperties", void 0), i(this, "runProperties", void 0), this.paragraphProperties = new Oo(e.paragraph, {
			implicitListParagraphStyle: !1,
			inListOrder: !1
		}), this.runProperties = new pn(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
	}
}, Hl = class extends Bl {
	constructor(e) {
		super({
			type: "character",
			styleId: e.id
		}, v({
			uiPriority: 99,
			unhideWhenUsed: !0
		}, e)), i(this, "runProperties", void 0), this.runProperties = new pn(e.run), this.root.push(this.runProperties);
	}
}, Ul = class extends Vl {
	constructor(e) {
		super(v({
			basedOn: "Normal",
			next: "Normal",
			quickFormat: !0
		}, e));
	}
}, Wl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Title",
			name: "Title"
		}, e));
	}
}, Gl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading1",
			name: "Heading 1"
		}, e));
	}
}, Kl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading2",
			name: "Heading 2"
		}, e));
	}
}, ql = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading3",
			name: "Heading 3"
		}, e));
	}
}, Jl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading4",
			name: "Heading 4"
		}, e));
	}
}, Yl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading5",
			name: "Heading 5"
		}, e));
	}
}, Xl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Heading6",
			name: "Heading 6"
		}, e));
	}
}, Zl = class extends Ul {
	constructor(e) {
		super(v({
			id: "Strong",
			name: "Strong"
		}, e));
	}
}, Ql = class extends Vl {
	constructor(e) {
		super(v({
			id: "ListParagraph",
			name: "List Paragraph",
			basedOn: "Normal",
			quickFormat: !0
		}, e));
	}
}, $l = class extends Vl {
	constructor(e) {
		super(v({
			id: "Caption",
			name: "caption",
			basedOn: "Normal",
			next: "Normal",
			uiPriority: 35,
			semiHidden: !0,
			unhideWhenUsed: !0,
			quickFormat: !0,
			paragraph: { spacing: { after: 200 } },
			run: {
				italics: !0,
				color: { theme: "dark2" },
				size: 18
			}
		}, e));
	}
}, eu = class extends Vl {
	constructor(e) {
		super(v({
			id: "Bibliography",
			name: "Bibliography",
			basedOn: "Normal",
			next: "Normal",
			uiPriority: 37,
			unhideWhenUsed: !0
		}, e));
	}
}, tu = /* @__PURE__ */ new WeakSet(), nu = (e) => tu.has(e), ru = class extends Vl {
	constructor(e, t) {
		super({
			id: `TOC${e}`,
			name: `toc ${e}`,
			basedOn: "Normal",
			next: "Normal",
			uiPriority: 39,
			semiHidden: !0,
			unhideWhenUsed: !0,
			paragraph: v({ spacing: { after: 100 } }, e > 1 ? { indent: { left: (e - 1) * t } } : {})
		});
	}
	prepForXml(e) {
		let t = super.prepForXml(e);
		return tu.add(t), t;
	}
}, iu = class extends Vl {
	constructor(e) {
		super(v({
			id: "FootnoteText",
			name: "footnote text",
			link: "FootnoteTextChar",
			basedOn: "Normal",
			uiPriority: 99,
			semiHidden: !0,
			unhideWhenUsed: !0,
			paragraph: { spacing: {
				after: 0,
				line: 240,
				lineRule: Ha.AUTO
			} },
			run: { size: 20 }
		}, e));
	}
}, au = class extends Hl {
	constructor(e) {
		super(v({
			id: "FootnoteReference",
			name: "footnote reference",
			basedOn: "DefaultParagraphFont",
			semiHidden: !0,
			run: { superScript: !0 }
		}, e));
	}
}, ou = class extends Hl {
	constructor(e) {
		super(v({
			id: "FootnoteTextChar",
			name: "Footnote Text Char",
			basedOn: "DefaultParagraphFont",
			link: "FootnoteText",
			semiHidden: !0,
			run: { size: 20 }
		}, e));
	}
}, su = class extends Vl {
	constructor(e) {
		super(v({
			id: "EndnoteText",
			name: "endnote text",
			link: "EndnoteTextChar",
			basedOn: "Normal",
			uiPriority: 99,
			semiHidden: !0,
			unhideWhenUsed: !0,
			paragraph: { spacing: {
				after: 0,
				line: 240,
				lineRule: Ha.AUTO
			} },
			run: { size: 20 }
		}, e));
	}
}, cu = class extends Hl {
	constructor(e) {
		super(v({
			id: "EndnoteReference",
			name: "endnote reference",
			basedOn: "DefaultParagraphFont",
			semiHidden: !0,
			run: { superScript: !0 }
		}, e));
	}
}, lu = class extends Hl {
	constructor(e) {
		super(v({
			id: "EndnoteTextChar",
			name: "Endnote Text Char",
			basedOn: "DefaultParagraphFont",
			link: "EndnoteText",
			semiHidden: !0,
			run: { size: 20 }
		}, e));
	}
}, uu = class extends Hl {
	constructor(e) {
		super(v({
			id: "Hyperlink",
			name: "Hyperlink",
			basedOn: "DefaultParagraphFont",
			run: {
				color: "0563C1",
				underline: { type: dn.SINGLE }
			}
		}, e));
	}
}, du = class extends Hl {
	constructor(e) {
		super(v({
			id: "LineNumber",
			name: "line number",
			basedOn: "DefaultParagraphFont",
			semiHidden: !0
		}, e));
	}
}, fu = class extends Bl {
	constructor() {
		super({
			type: "table",
			styleId: "TableNormal",
			default: !0
		}, {
			name: "Normal Table",
			uiPriority: 99,
			semiHidden: !0,
			unhideWhenUsed: !0
		}), this.root.push(new Js({
			indent: {
				size: 0,
				type: W.DXA
			},
			cellMargin: {
				top: 0,
				left: 108,
				bottom: 0,
				right: 108
			}
		}));
	}
}, pu = (e) => typeof e == "object" ? Object.keys(e)[0] : void 0, mu = (e) => [e["w:style"]].flat().find((e) => e._attr)?._attr, hu = (e) => mu(e)?.["w:styleId"], gu = (e) => {
	var t;
	let n = (t = [e["w:style"]].flat().find((e) => pu(e) === "w:name")) == null || (t = t["w:name"]) == null || (t = t._attr) == null ? void 0 : t["w:val"];
	return n === void 0 ? void 0 : String(n).toLowerCase();
}, _u = (e) => pu(e) === "w:style" && (mu(e)?.["w:type"] ?? "paragraph") === "paragraph", vu = (e) => {
	let t = _u(e) ? mu(e) : void 0;
	return t?.["w:default"] !== void 0 && ![
		"0",
		"false",
		"off"
	].includes(String(t["w:default"]));
}, yu = (e) => ({ "w:style": [e["w:style"]].flat().map((e) => e._attr ? { _attr: v(v({}, e._attr), {}, { "w:default": "1" }) } : e) }), bu = class extends u {
	constructor(e) {
		if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles) for (let t of e.importedStyles) this.root.push(t);
		if (e.paragraphStyles) for (let t of e.paragraphStyles) this.root.push(new Vl(t));
		if (e.characterStyles) for (let t of e.characterStyles) this.root.push(new Hl(t));
	}
	prepForXml(e) {
		let t = super.prepForXml(e), n = t["w:styles"];
		if (!Array.isArray(n)) return t;
		let r = (e) => n.filter((t) => pu(t) === e), i = n.map((e) => pu(e) === "w:style" ? hu(e) : void 0), a = n.filter((e, t) => ![
			"_attr",
			"w:docDefaults",
			"w:latentStyles"
		].includes(pu(e)) && (i[t] === void 0 || i.lastIndexOf(i[t]) === t)), o = new Set(a.filter((e) => _u(e) && !nu(e)).map(gu)), s = a.filter((e) => !nu(e) || !o.has(gu(e))), c = s.some(vu) ? s : s.map((e) => _u(e) && hu(e) === "Normal" ? yu(e) : e);
		return { "w:styles": [
			...r("_attr"),
			...r("w:docDefaults").slice(-1),
			...r("w:latentStyles").slice(-1),
			...c
		] };
	}
}, xu = class extends u {
	constructor(e) {
		super("w:pPrDefault"), this.root.push(new Oo(e, {
			implicitListParagraphStyle: !1,
			inListOrder: !1
		}));
	}
}, Su = class extends u {
	constructor(e) {
		super("w:rPrDefault"), this.root.push(new pn(e));
	}
}, Cu = class extends u {
	constructor(e) {
		super("w:docDefaults"), i(this, "runPropertiesDefaults", void 0), i(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new Su(e.run), this.paragraphPropertiesDefaults = new xu(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
	}
}, wu = class {
	newInstance(e) {
		let t = E(e), n;
		for (let e of t.elements || []) e.name === "w:styles" && (n = e);
		if (n === void 0) throw Error("can not find styles element");
		let r = n.elements || [];
		return {
			initialStyles: new F(n.attributes),
			importedStyles: r.map((e) => re(e))
		};
	}
}, Tu = (e) => {
	var t;
	let n = (t = e.document) == null || (t = t.run) == null ? void 0 : t.size;
	return n === void 0 ? 200 : Math.round(typeof n == "number" ? n * 10 : fe(n));
}, Eu = (e) => ({
	tableOfContents1: new ru(1, e),
	tableOfContents2: new ru(2, e),
	tableOfContents3: new ru(3, e),
	tableOfContents4: new ru(4, e),
	tableOfContents5: new ru(5, e),
	tableOfContents6: new ru(6, e),
	tableOfContents7: new ru(7, e),
	tableOfContents8: new ru(8, e),
	tableOfContents9: new ru(9, e)
}), Du = (e = {}) => v(v({
	normal: new Vl({
		id: "Normal",
		name: "Normal",
		quickFormat: !0
	}),
	normalTable: new fu(),
	document: new Cu(e.document ?? {}),
	title: new Wl(v({ run: { size: 56 } }, e.title)),
	heading1: new Gl(v({ run: {
		color: "2E74B5",
		size: 32
	} }, e.heading1)),
	heading2: new Kl(v({ run: {
		color: "2E74B5",
		size: 26
	} }, e.heading2)),
	heading3: new ql(v({ run: {
		color: "1F4D78",
		size: 24
	} }, e.heading3)),
	heading4: new Jl(v({ run: {
		color: "2E74B5",
		italics: !0
	} }, e.heading4)),
	heading5: new Yl(v({ run: { color: "2E74B5" } }, e.heading5)),
	heading6: new Xl(v({ run: { color: "1F4D78" } }, e.heading6)),
	strong: new Zl(v({ run: { bold: !0 } }, e.strong)),
	listParagraph: new Ql(e.listParagraph || {}),
	caption: new $l(e.caption || {}),
	bibliography: new eu(e.bibliography || {})
}, Eu(Tu(e))), {}, {
	hyperlink: new uu(e.hyperlink || {}),
	footnoteReference: new au(e.footnoteReference || {}),
	footnoteText: new iu(e.footnoteText || {}),
	footnoteTextChar: new ou(e.footnoteTextChar || {}),
	endnoteReference: new cu(e.endnoteReference || {}),
	endnoteText: new su(e.endnoteText || {}),
	endnoteTextChar: new lu(e.endnoteTextChar || {}),
	lineNumber: new du(e.lineNumber || {})
}), Ou = class {
	newInstance(e = {}) {
		return {
			initialStyles: new dc([
				"mc",
				"r",
				"w",
				"w14",
				"w15"
			], "w14 w15"),
			importedStyles: Object.values(Du(e))
		};
	}
}, ku = {
	headings: {
		latin: "Calibri Light",
		panose: "020F0302020204030204"
	},
	body: {
		latin: "Calibri",
		panose: "020F0502020204030204"
	}
}, Au = [
	[
		"Jpan",
		"游ゴシック Light",
		"游明朝"
	],
	["Hang", "맑은 고딕"],
	[
		"Hans",
		"等线 Light",
		"等线"
	],
	["Hant", "新細明體"],
	[
		"Arab",
		"Times New Roman",
		"Arial"
	],
	[
		"Hebr",
		"Times New Roman",
		"Arial"
	],
	[
		"Thai",
		"Angsana New",
		"Cordia New"
	],
	["Ethi", "Nyala"],
	["Beng", "Vrinda"],
	["Gujr", "Shruti"],
	[
		"Khmr",
		"MoolBoran",
		"DaunPenh"
	],
	["Knda", "Tunga"],
	["Guru", "Raavi"],
	["Cans", "Euphemia"],
	["Cher", "Plantagenet Cherokee"],
	["Yiii", "Microsoft Yi Baiti"],
	["Tibt", "Microsoft Himalaya"],
	["Thaa", "MV Boli"],
	["Deva", "Mangal"],
	["Telu", "Gautami"],
	["Taml", "Latha"],
	["Syrc", "Estrangelo Edessa"],
	["Orya", "Kalinga"],
	["Mlym", "Kartika"],
	["Laoo", "DokChampa"],
	["Sinh", "Iskoola Pota"],
	["Mong", "Mongolian Baiti"],
	[
		"Viet",
		"Times New Roman",
		"Arial"
	],
	["Uigh", "Microsoft Uighur"],
	["Geor", "Sylfaen"],
	["Armn", "Arial"],
	["Bugi", "Leelawadee UI"],
	["Bopo", "Microsoft JhengHei"],
	["Java", "Javanese Text"],
	["Lisu", "Segoe UI"],
	["Mymr", "Myanmar Text"],
	["Nkoo", "Ebrima"],
	["Olck", "Nirmala UI"],
	["Osma", "Ebrima"],
	["Phag", "Phagspa"],
	["Syrn", "Estrangelo Edessa"],
	["Syrj", "Estrangelo Edessa"],
	["Syre", "Estrangelo Edessa"],
	["Sora", "Nirmala UI"],
	["Tale", "Microsoft Tai Le"],
	["Talu", "Microsoft New Tai Lue"],
	["Tfng", "Ebrima"]
], ju = (e, t, n) => new z({
	name: e,
	attributes: {
		typeface: {
			key: "typeface",
			value: t
		},
		panose: {
			key: "panose",
			value: n
		}
	}
}), Mu = (e, t) => {
	let n = t[e];
	return (typeof n == "string" ? n : n?.latin) ?? ku[e].latin;
}, Nu = (e, t = {}) => {
	let n = Au.map(([n, r, i = r]) => [n, t[n] ?? (e === "headings" ? r : i)]), r = new Set(n.map(([e]) => e));
	return [...n, ...Object.entries(t).filter(([e]) => !r.has(e))];
}, Pu = (e, t) => {
	let n = t[e], { eastAsia: r = "", complexScript: i = "", scripts: a } = typeof n == "object" ? n : {}, o = Mu(e, t), s = ku[e];
	return new z({
		name: e === "headings" ? "a:majorFont" : "a:minorFont",
		children: [
			ju("a:latin", o, o === s.latin ? s.panose : void 0),
			ju("a:ea", r),
			ju("a:cs", i),
			...Nu(e, a).map(([e, t]) => new z({
				name: "a:font",
				attributes: {
					script: {
						key: "script",
						value: e
					},
					typeface: {
						key: "typeface",
						value: t
					}
				}
			}))
		]
	});
}, Fu = (e, t = {}) => new z({
	name: "a:fontScheme",
	attributes: { name: {
		key: "name",
		value: e
	} },
	children: [Pu("headings", t), Pu("body", t)]
}), Iu = (e = []) => new z({
	name: "a:schemeClr",
	attributes: { value: {
		key: "val",
		value: "phClr"
	} },
	children: e.map(([e, t]) => new z({
		name: `a:${e}`,
		attributes: { value: {
			key: "val",
			value: t
		} }
	}))
}), Lu = (e) => new z({
	name: "a:solidFill",
	children: [Iu(e)]
}), Ru = (e) => new z({
	name: "a:gradFill",
	attributes: { rotateWithShape: {
		key: "rotWithShape",
		value: !0
	} },
	children: [new z({
		name: "a:gsLst",
		children: e.map((e, t) => new z({
			name: "a:gs",
			attributes: { position: {
				key: "pos",
				value: t * 5e4
			} },
			children: [Iu(e)]
		}))
	}), new z({
		name: "a:lin",
		attributes: {
			angle: {
				key: "ang",
				value: 54e5
			},
			scaled: {
				key: "scaled",
				value: !1
			}
		}
	})]
}), zu = (e) => new z({
	name: "a:ln",
	attributes: {
		width: {
			key: "w",
			value: e
		},
		cap: {
			key: "cap",
			value: "flat"
		},
		compound: {
			key: "cmpd",
			value: "sng"
		},
		alignment: {
			key: "algn",
			value: "ctr"
		}
	},
	children: [
		Lu(),
		new z({
			name: "a:prstDash",
			attributes: { value: {
				key: "val",
				value: "solid"
			} }
		}),
		new z({
			name: "a:miter",
			attributes: { limit: {
				key: "lim",
				value: 8e5
			} }
		})
	]
}), Bu = (e) => new z({
	name: "a:effectStyle",
	children: [new z({
		name: "a:effectLst",
		children: e
	})]
}), Vu = () => new z({
	name: "a:outerShdw",
	attributes: {
		blurRadius: {
			key: "blurRad",
			value: 57150
		},
		distance: {
			key: "dist",
			value: 19050
		},
		direction: {
			key: "dir",
			value: 54e5
		},
		alignment: {
			key: "algn",
			value: "ctr"
		},
		rotateWithShape: {
			key: "rotWithShape",
			value: !1
		}
	},
	children: [new z({
		name: "a:srgbClr",
		attributes: { value: {
			key: "val",
			value: "000000"
		} },
		children: [new z({
			name: "a:alpha",
			attributes: { value: {
				key: "val",
				value: 63e3
			} }
		})]
	})]
}), Hu = () => new z({
	name: "a:fmtScheme",
	attributes: { name: {
		key: "name",
		value: "Office"
	} },
	children: [
		new z({
			name: "a:fillStyleLst",
			children: [
				Lu(),
				Ru([
					[
						["lumMod", 11e4],
						["satMod", 105e3],
						["tint", 67e3]
					],
					[
						["lumMod", 105e3],
						["satMod", 103e3],
						["tint", 73e3]
					],
					[
						["lumMod", 105e3],
						["satMod", 109e3],
						["tint", 81e3]
					]
				]),
				Ru([
					[
						["satMod", 103e3],
						["lumMod", 102e3],
						["tint", 94e3]
					],
					[
						["satMod", 11e4],
						["lumMod", 1e5],
						["shade", 1e5]
					],
					[
						["lumMod", 99e3],
						["satMod", 12e4],
						["shade", 78e3]
					]
				])
			]
		}),
		new z({
			name: "a:lnStyleLst",
			children: [
				zu(6350),
				zu(12700),
				zu(19050)
			]
		}),
		new z({
			name: "a:effectStyleLst",
			children: [
				Bu([]),
				Bu([]),
				Bu([Vu()])
			]
		}),
		new z({
			name: "a:bgFillStyleLst",
			children: [
				Lu(),
				Lu([["tint", 95e3], ["satMod", 17e4]]),
				Ru([
					[
						["tint", 93e3],
						["satMod", 15e4],
						["shade", 98e3],
						["lumMod", 102e3]
					],
					[
						["tint", 98e3],
						["satMod", 13e4],
						["shade", 9e4],
						["lumMod", 103e3]
					],
					[["shade", 63e3], ["satMod", 12e4]]
				])
			]
		})
	]
}), Uu = class extends u {
	constructor({ name: e = "Office Theme", colors: t, fonts: n } = {}) {
		super("a:theme"), i(this, "colors", void 0), this.colors = Ne(t), this.root.push(new p({
			namespace: {
				key: "xmlns:a",
				value: "http://schemas.openxmlformats.org/drawingml/2006/main"
			},
			name: {
				key: "name",
				value: e
			}
		})), this.root.push(new z({
			name: "a:themeElements",
			children: [
				Ie(t ? e : "Office", t),
				Fu(n ? e : "Office", n),
				Hu()
			]
		})), this.root.push(new z({ name: "a:objectDefaults" })), this.root.push(new z({ name: "a:extraClrSchemeLst" }));
	}
	get Colors() {
		return this.colors;
	}
}, Wu = (e) => {
	let t = e.lastIndexOf("/");
	return `${e.slice(0, t + 1)}_rels/${e.slice(t + 1)}.rels`;
}, Gu = (e) => e.replace(/(^|\/)_rels\/([^/]*)\.rels$/, "$1$2"), Ku = (e) => e.slice(0, e.lastIndexOf("/") + 1), qu = (e, t) => {
	let n = t.replace(/\\/g, "/");
	return (n.startsWith("/") ? n : `${Ku(e)}${n}`).split("/").reduce((e, t) => t === "" || t === "." ? e : t === ".." ? e.slice(0, -1) : [...e, t], []).join("/");
}, Ju = (e, t) => {
	let n = Ku(e).split("/").filter(Boolean), r = t.split("/"), i = n.findIndex((e, t) => t >= r.length - 1 || r[t] !== e), a = i === -1 ? n.length : i;
	return [...n.slice(a).map(() => ".."), ...r.slice(a)].join("/");
}, Yu = (e, t) => e.toLowerCase() === t.toLowerCase(), q = Uint8Array, Xu = Uint16Array, Zu = Int32Array, Qu = new q([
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
]), $u = new q([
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
]), ed = new q([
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
]), td = function(e, t) {
	for (var n = new Xu(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new Zu(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, nd = td(Qu, 2), rd = nd.b, id = nd.r;
rd[28] = 258, id[258] = 28;
for (var ad = td($u, 0), od = ad.b, sd = ad.r, cd = new Xu(32768), J = 0; J < 32768; ++J) {
	var ld = (J & 43690) >> 1 | (J & 21845) << 1;
	ld = (ld & 52428) >> 2 | (ld & 13107) << 2, ld = (ld & 61680) >> 4 | (ld & 3855) << 4, cd[J] = ((ld & 65280) >> 8 | (ld & 255) << 8) >> 1;
}
for (var ud = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new Xu(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new Xu(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new Xu(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[cd[d] >> c] = l;
	} else for (s = new Xu(r), i = 0; i < r; ++i) e[i] && (s[i] = cd[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), dd = new q(288), J = 0; J < 144; ++J) dd[J] = 8;
for (var J = 144; J < 256; ++J) dd[J] = 9;
for (var J = 256; J < 280; ++J) dd[J] = 7;
for (var J = 280; J < 288; ++J) dd[J] = 8;
for (var fd = new q(32), J = 0; J < 32; ++J) fd[J] = 5;
var pd = /*#__PURE__*/ ud(dd, 9, 0), md = /*#__PURE__*/ ud(dd, 9, 1), hd = /*#__PURE__*/ ud(fd, 5, 0), gd = /*#__PURE__*/ ud(fd, 5, 1), _d = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, vd = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, yd = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, bd = function(e) {
	return (e + 7) / 8 | 0;
}, xd = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new q(e.subarray(t, n));
}, Sd = [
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
], Cd = function(e, t, n) {
	var r = Error(t || Sd[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, Cd), !n) throw r;
	return r;
}, wd = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new q(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new q(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new q(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, p = t.l, m = t.d, h = t.m, g = t.n, _ = i * 8;
	do {
		if (!p) {
			u = vd(e, d, 1);
			var v = vd(e, d + 1, 3);
			if (d += 3, !v) {
				var y = bd(d) + 4, b = e[y - 4] | e[y - 3] << 8, x = y + b;
				if (x > i) {
					c && Cd(0);
					break;
				}
				s && l(f + b), n.set(e.subarray(y, x), f), t.b = f += b, t.p = d = x * 8, t.f = u;
				continue;
			}
			if (v == 1) p = md, m = gd, h = 9, g = 5;
			else if (v == 2) {
				var S = vd(e, d, 31) + 257, C = vd(e, d + 10, 15) + 4, w = S + vd(e, d + 5, 31) + 1;
				d += 14;
				for (var T = new q(w), E = new q(19), D = 0; D < C; ++D) E[ed[D]] = vd(e, d + D * 3, 7);
				d += C * 3;
				for (var O = _d(E), ee = (1 << O) - 1, k = ud(E, O, 1), D = 0; D < w;) {
					var A = k[vd(e, d, ee)];
					d += A & 15;
					var y = A >> 4;
					if (y < 16) T[D++] = y;
					else {
						var j = 0, M = 0;
						for (y == 16 ? (M = 3 + vd(e, d, 3), d += 2, j = T[D - 1]) : y == 17 ? (M = 3 + vd(e, d, 7), d += 3) : y == 18 && (M = 11 + vd(e, d, 127), d += 7); M--;) T[D++] = j;
					}
				}
				var N = T.subarray(0, S), P = T.subarray(S);
				h = _d(N), g = _d(P), p = ud(N, h, 1), m = ud(P, g, 1);
			} else Cd(1);
			if (d > _) {
				c && Cd(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var te = (1 << h) - 1, ne = (1 << g) - 1, re = d;; re = d) {
			var j = p[yd(e, d) & te], ie = j >> 4;
			if (d += j & 15, d > _) {
				c && Cd(0);
				break;
			}
			if (j || Cd(2), ie < 256) n[f++] = ie;
			else if (ie == 256) {
				re = d, p = null;
				break;
			} else {
				var ae = ie - 254;
				if (ie > 264) {
					var D = ie - 257, F = Qu[D];
					ae = vd(e, d, (1 << F) - 1) + rd[D], d += F;
				}
				var oe = m[yd(e, d) & ne], I = oe >> 4;
				oe || Cd(3), d += oe & 15;
				var P = od[I];
				if (I > 3) {
					var F = $u[I];
					P += yd(e, d) & (1 << F) - 1, d += F;
				}
				if (d > _) {
					c && Cd(0);
					break;
				}
				s && l(f + 131072);
				var se = f + ae;
				if (f < P) {
					var ce = a - P, le = Math.min(P, se);
					for (ce + f < 0 && Cd(3); f < le; ++f) n[f] = r[ce + f];
				}
				for (; f < se; ++f) n[f] = n[f - P];
			}
		}
		t.l = p, t.p = re, t.b = f, t.f = u, p && (u = 1, t.m = h, t.d = m, t.n = g);
	} while (!u);
	return f != n.length && o ? xd(n, 0, f) : n.subarray(0, f);
}, Td = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, Ed = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, Dd = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return {
		t: Pd,
		l: 0
	};
	if (i == 1) {
		var o = new q(n[0].s + 1);
		return o[n[0].s] = 1, {
			t: o,
			l: 1
		};
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var s = n[0], c = n[1], l = 0, u = 1, d = 2;
	for (n[0] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	}; u != i - 1;) s = n[n[l].f < n[d].f ? l++ : d++], c = n[l != u && n[l].f < n[d].f ? l++ : d++], n[u++] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	};
	for (var f = a[0].s, r = 1; r < i; ++r) a[r].s > f && (f = a[r].s);
	var p = new Xu(f + 1), m = Od(n[u - 1], p, 0);
	if (m > t) {
		var r = 0, h = 0, g = m - t, _ = 1 << g;
		for (a.sort(function(e, t) {
			return p[t.s] - p[e.s] || e.f - t.f;
		}); r < i; ++r) {
			var v = a[r].s;
			if (p[v] > t) h += _ - (1 << m - p[v]), p[v] = t;
			else break;
		}
		for (h >>= g; h > 0;) {
			var y = a[r].s;
			p[y] < t ? h -= 1 << t - p[y]++ - 1 : ++r;
		}
		for (; r >= 0 && h; --r) {
			var b = a[r].s;
			p[b] == t && (--p[b], ++h);
		}
		m = t;
	}
	return {
		t: new q(p),
		l: m
	};
}, Od = function(e, t, n) {
	return e.s == -1 ? Math.max(Od(e.l, t, n + 1), Od(e.r, t, n + 1)) : t[e.s] = n;
}, kd = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new Xu(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; s <= t; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return {
		c: n.subarray(0, r),
		n: t
	};
}, Ad = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, jd = function(e, t, n) {
	var r = n.length, i = bd(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, Md = function(e, t, n, r, i, a, o, s, c, l, u) {
	Td(t, u++, n), ++i[256];
	for (var d = Dd(i, 15), f = d.t, p = d.l, m = Dd(a, 15), h = m.t, g = m.l, _ = kd(f), v = _.c, y = _.n, b = kd(h), x = b.c, S = b.n, C = new Xu(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = Dd(C, 7), E = T.t, D = T.l, O = 19; O > 4 && !E[ed[O - 1]]; --O);
	var ee = l + 5 << 3, k = Ad(i, dd) + Ad(a, fd) + o, A = Ad(i, f) + Ad(a, h) + o + 14 + 3 * O + Ad(C, E) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && ee <= k && ee <= A) return jd(t, u, e.subarray(c, c + l));
	var j, M, N, P;
	if (Td(t, u, 1 + (A < k)), u += 2, A < k) {
		j = ud(f, p, 0), M = f, N = ud(h, g, 0), P = h;
		var te = ud(E, D, 0);
		Td(t, u, y - 257), Td(t, u + 5, S - 1), Td(t, u + 10, O - 4), u += 14;
		for (var w = 0; w < O; ++w) Td(t, u + 3 * w, E[ed[w]]);
		u += 3 * O;
		for (var ne = [v, x], re = 0; re < 2; ++re) for (var ie = ne[re], w = 0; w < ie.length; ++w) {
			var ae = ie[w] & 31;
			Td(t, u, te[ae]), u += E[ae], ae > 15 && (Td(t, u, ie[w] >> 5 & 127), u += ie[w] >> 12);
		}
	} else j = pd, M = dd, N = hd, P = fd;
	for (var w = 0; w < s; ++w) {
		var F = r[w];
		if (F > 255) {
			var ae = F >> 18 & 31;
			Ed(t, u, j[ae + 257]), u += M[ae + 257], ae > 7 && (Td(t, u, F >> 23 & 31), u += Qu[ae]);
			var oe = F & 31;
			Ed(t, u, N[oe]), u += P[oe], oe > 3 && (Ed(t, u, F >> 5 & 8191), u += $u[oe]);
		} else Ed(t, u, j[F]), u += M[F];
	}
	return Ed(t, u, j[256]), u + M[256];
}, Nd = /*#__PURE__*/ new Zu([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), Pd = /*#__PURE__*/ new q(0), Fd = function(e, t, n, r, i, a) {
	var o = a.z || e.length, s = new q(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var d = Nd[t - 1], f = d >> 13, p = d & 8191, m = (1 << n) - 1, h = a.p || new Xu(32768), g = a.h || new Xu(m + 1), _ = Math.ceil(n / 3), v = 2 * _, y = function(t) {
			return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << v) & m;
		}, b = new Zu(25e3), x = new Xu(288), S = new Xu(32), C = 0, w = 0, T = a.i || 0, E = 0, D = a.w || 0, O = 0; T + 2 < o; ++T) {
			var ee = y(T), k = T & 32767, A = g[ee];
			if (h[k] = A, g[ee] = k, D <= T) {
				var j = o - T;
				if ((C > 7e3 || E > 24576) && (j > 423 || !l)) {
					u = Md(e, c, 0, b, x, S, w, E, O, T - O, u), E = C = w = 0, O = T;
					for (var M = 0; M < 286; ++M) x[M] = 0;
					for (var M = 0; M < 30; ++M) S[M] = 0;
				}
				var N = 2, P = 0, te = p, ne = k - A & 32767;
				if (j > 2 && ee == y(T - ne)) for (var re = Math.min(f, j) - 1, ie = Math.min(32767, T), ae = Math.min(258, j); ne <= ie && --te && k != A;) {
					if (e[T + N] == e[T + N - ne]) {
						for (var F = 0; F < ae && e[T + F] == e[T + F - ne]; ++F);
						if (F > N) {
							if (N = F, P = ne, F > re) break;
							for (var oe = Math.min(ne, F - 2), I = 0, M = 0; M < oe; ++M) {
								var se = T - ne + M & 32767, ce = se - h[se] & 32767;
								ce > I && (I = ce, A = se);
							}
						}
					}
					k = A, A = h[k], ne += k - A & 32767;
				}
				if (P) {
					b[E++] = 268435456 | id[N] << 18 | sd[P];
					var le = id[N] & 31, ue = sd[P] & 31;
					w += Qu[le] + $u[ue], ++x[257 + le], ++S[ue], D = T + N, ++C;
				} else b[E++] = e[T], ++x[e[T]];
			}
		}
		for (T = Math.max(T, D); T < o; ++T) b[E++] = e[T], ++x[e[T]];
		u = Md(e, c, l, b, x, S, w, E, O, T - O, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = g, a.p = h, a.i = T, a.w = D);
	} else {
		for (var T = a.w || 0; T < o + l; T += 65535) {
			var de = T + 65535;
			de >= o && (c[u / 8 | 0] = l, de = o), u = jd(c, u + 1, e.subarray(T, de));
		}
		a.i = o;
	}
	return xd(s, 0, r + bd(u) + i);
}, Id = /*#__PURE__*/ (function() {
	for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
		for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ n >>> 1;
		e[t] = n;
	}
	return e;
})(), Ld = function() {
	var e = -1;
	return {
		p: function(t) {
			for (var n = e, r = 0; r < t.length; ++r) n = Id[n & 255 ^ t[r]] ^ n >>> 8;
			e = n;
		},
		d: function() {
			return ~e;
		}
	};
}, Rd = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new q(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return Fd(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, zd = function(e, t) {
	var n = {};
	for (var r in e) n[r] = e[r];
	for (var r in t) n[r] = t[r];
	return n;
}, Bd = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, Vd = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Hd = function(e, t) {
	return Vd(e, t) + Vd(e, t + 4) * 4294967296;
}, Y = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function Ud(e, t) {
	return Rd(e, t || {}, 0, 0);
}
function Wd(e, t) {
	return wd(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Gd = function(e, t, n, r) {
	for (var i in e) {
		var a = e[i], o = t + i, s = r;
		Array.isArray(a) && (s = zd(r, a[1]), a = a[0]), ArrayBuffer.isView(a) ? n[o] = [a, s] : (n[o += "/"] = [new q(0), s], Gd(a, o, n, r));
	}
}, Kd = typeof TextEncoder < "u" && /*#__PURE__*/ new TextEncoder(), qd = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	qd.decode(Pd, { stream: !0 });
} catch {}
var Jd = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: xd(e, n - 1)
		};
		i ? i == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : i & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
	}
};
function Yd(e, t) {
	if (t) {
		for (var n = new q(e.length), r = 0; r < e.length; ++r) n[r] = e.charCodeAt(r);
		return n;
	}
	if (Kd) return Kd.encode(e);
	for (var i = e.length, a = new q(e.length + (e.length >> 1)), o = 0, s = function(e) {
		a[o++] = e;
	}, r = 0; r < i; ++r) {
		if (o + 5 > a.length) {
			var c = new q(o + 8 + (i - r << 1));
			c.set(a), a = c;
		}
		var l = e.charCodeAt(r);
		l < 128 || t ? s(l) : l < 2048 ? (s(192 | l >> 6), s(128 | l & 63)) : l > 55295 && l < 57344 ? (l = 65536 + (l & 0xffc00) | e.charCodeAt(++r) & 1023, s(240 | l >> 18), s(128 | l >> 12 & 63), s(128 | l >> 6 & 63), s(128 | l & 63)) : (s(224 | l >> 12), s(128 | l >> 6 & 63), s(128 | l & 63));
	}
	return xd(a, 0, o);
}
function Xd(e, t) {
	if (t) {
		for (var n = "", r = 0; r < e.length; r += 16384) n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
		return n;
	}
	if (qd) return qd.decode(e);
	var i = Jd(e), a = i.s, n = i.r;
	return n.length && Cd(8), a;
}
var Zd = function(e, t) {
	return t + 30 + Bd(e, t + 26) + Bd(e, t + 28);
}, Qd = function(e, t, n) {
	var r = Bd(e, t + 28), i = Bd(e, t + 30), a = Xd(e.subarray(t + 46, t + 46 + r), !(Bd(e, t + 8) & 2048)), o = t + 46 + r, s = $d(e, o, i, n, Vd(e, t + 20), Vd(e, t + 24), Vd(e, t + 42)), c = s[0], l = s[1], u = s[2];
	return [
		Bd(e, t + 10),
		c,
		l,
		a,
		o + i + Bd(e, t + 32),
		u
	];
}, $d = function(e, t, n, r, i, a, o) {
	var s = i == 0xffffffff, c = a == 0xffffffff, l = o == 0xffffffff, u = t + n, d = s + c + l;
	if (r && d) {
		for (; t + 4 < u; t += 4 + Bd(e, t + 2)) if (Bd(e, t) == 1) return [
			s ? Hd(e, t + 4 + 8 * c) : i,
			c ? Hd(e, t + 4) : a,
			l ? Hd(e, t + 4 + 8 * (c + s)) : o,
			1
		];
		r < 2 && Cd(13);
	}
	return [
		i,
		a,
		o,
		0
	];
}, ef = function(e) {
	var t = 0;
	if (e) for (var n in e) {
		var r = e[n].length;
		r > 65535 && Cd(9), t += r + 4;
	}
	return t;
}, tf = function(e, t, n, r, i, a, o, s) {
	var c = r.length, l = n.extra, u = s && s.length, d = ef(l);
	Y(e, t, o == null ? 67324752 : 33639248), t += 4, o != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (a < 0 && 8), e[t++] = i && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
	var f = new Date(n.mtime == null ? Date.now() : n.mtime), p = f.getFullYear() - 1980;
	if ((p < 0 || p > 119) && Cd(10), Y(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1), t += 4, a != -1 && (Y(e, t, n.crc), Y(e, t + 4, a < 0 ? -a - 2 : a), Y(e, t + 8, n.size)), Y(e, t + 12, c), Y(e, t + 14, d), t += 16, o != null && (Y(e, t, u), Y(e, t + 6, n.attrs), Y(e, t + 10, o), t += 14), e.set(r, t), t += c, d) for (var m in l) {
		var h = l[m], g = h.length;
		Y(e, t, +m), Y(e, t + 2, g), e.set(h, t + 4), t += 4 + g;
	}
	return u && (e.set(s, t), t += u), t;
}, nf = function(e, t, n, r, i) {
	Y(e, t, 0x6054b50), Y(e, t + 8, n), Y(e, t + 10, n), Y(e, t + 12, r), Y(e, t + 16, i);
};
function rf(e, t) {
	t ||= {};
	var n = {}, r = [];
	Gd(e, "", n, t);
	var i = 0, a = 0;
	for (var o in n) {
		var s = n[o], c = s[0], l = s[1], u = l.level == 0 ? 0 : 8, d = Yd(o), f = d.length, p = l.comment, m = p && Yd(p), h = m && m.length, g = ef(l.extra);
		f > 65535 && Cd(11);
		var _ = u ? Ud(c, l) : c, v = _.length, y = Ld();
		y.p(c), r.push(zd(l, {
			size: c.length,
			crc: y.d(),
			c: _,
			f: d,
			m,
			u: f != o.length || m && p.length != h,
			o: i,
			compression: u
		})), i += 30 + f + g + v, a += 76 + 2 * (f + g) + (h || 0) + v;
	}
	for (var b = new q(a + 22), x = i, S = a - i, C = 0; C < r.length; ++C) {
		var d = r[C];
		tf(b, d.o, d, d.f, d.u, d.c.length);
		var w = 30 + d.f.length + ef(d.extra);
		b.set(d.c, d.o + w), tf(b, i, d, d.f, d.u, d.c.length, d.o, d.m), i += 16 + w + (d.m ? d.m.length : 0);
	}
	return nf(b, i, r.length, S, x), b;
}
function af(e, t) {
	for (var n = {}, r = e.length - 22; Vd(e, r) != 0x6054b50; --r) (!r || e.length - r > 65558) && Cd(13);
	var i = Bd(e, r + 8);
	if (!i) return {};
	var a = Vd(e, r + 16), o = Vd(e, r - 20) == 0x7064b50;
	if (o) {
		var s = Vd(e, r - 12);
		o = Vd(e, s) == 0x6064b50, o && (i = Vd(e, s + 32), a = Vd(e, s + 48));
	}
	for (var c = t && t.filter, l = 0; l < i; ++l) {
		var u = Qd(e, a, o), d = u[0], f = u[1], p = u[2], m = u[3], h = u[4], g = Zd(e, u[5]);
		a = h, (!c || c({
			name: m,
			size: f,
			originalSize: p,
			compression: d
		})) && (d ? d == 8 ? n[m] = Wd(e.subarray(g, g + f), { out: new q(p) }) : Cd(14, "unknown compression type " + d) : n[m] = xd(e, g, g + f));
	}
	return n;
}
var of = (e) => typeof e == "string" ? en(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e), sf = (e) => rf(Object.fromEntries([...e].map(([e, t]) => [e, of(t)]))), cf = 1032, lf = (e) => /* @__PURE__ */ Error(`Corrupted zip: ${e} isn't the size the zip file gives it`), uf = (e, t = () => !0) => {
	let n = /* @__PURE__ */ new Map(), r = 0, i = af(e, { filter: ({ name: i, size: a, originalSize: o }) => {
		if (i.endsWith("/") || !t(i)) return !1;
		if (r += a, r > e.length || o > a * cf) throw lf(i);
		return n.set(i, o), !0;
	} }), a = Object.entries(i).find(([e, t]) => t.length !== n.get(e));
	if (a !== void 0) throw lf(a[0]);
	return new Map(Object.entries(i));
}, df = (e) => {
	let t = "";
	for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
	return t;
}, ff = (e) => /* @__PURE__ */ Error(`${e} is not supported by this platform`), pf = {
	uint8array: (e) => e,
	arraybuffer: (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
	array: (e) => Array.from(e),
	string: df,
	binarystring: df,
	base64: (e) => btoa(df(e)),
	blob: (e, t) => {
		if (typeof Blob > "u") throw ff("blob");
		return new Blob([e], { type: t });
	},
	nodebuffer: (e) => {
		if (typeof Buffer > "u") throw ff("nodebuffer");
		return Buffer.from(e.buffer, e.byteOffset, e.byteLength);
	},
	text: () => {
		throw ff("text");
	}
}, mf = (e, t, n) => {
	let r = Object.prototype.hasOwnProperty.call(pf, t.toLowerCase()) ? pf[t.toLowerCase()] : void 0;
	if (r === void 0) throw ff(t);
	return r(e, n);
}, hf = /* @__PURE__ */ new Map([
	["dk1", "dark1"],
	["lt1", "light1"],
	["dk2", "dark2"],
	["lt2", "light2"],
	["accent1", "accent1"],
	["accent2", "accent2"],
	["accent3", "accent3"],
	["accent4", "accent4"],
	["accent5", "accent5"],
	["accent6", "accent6"],
	["hlink", "hyperlink"],
	["folHlink", "followedHyperlink"]
]), gf = /* @__PURE__ */ new Map([["dark1", "windowText"], ["light1", "window"]]), _f = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "http://purl.oclc.org/ooxml/officeDocument/relationships/theme"]), vf = (e) => {
	var t;
	return (e == null || (t = e.name) == null ? void 0 : t.slice(e.name.indexOf(":") + 1)) ?? "";
}, yf = (e) => {
	var t;
	return (e == null || (t = e.elements) == null ? void 0 : t.filter((e) => e.type === "element")) ?? [];
}, bf = (e, t) => yf(e).find((e) => vf(e) === t), xf = (e, t) => {
	var n;
	let r = e == null || (n = e.attributes) == null ? void 0 : n[t];
	return r === void 0 ? void 0 : String(r);
}, Sf = (e) => new TextDecoder(e[0] === 255 && e[1] === 254 ? "utf-16le" : e[0] === 254 && e[1] === 255 ? "utf-16be" : "utf-8").decode(e), Cf = (e, t, n) => {
	let r = e.get(Wu(t)), i = xf(r && yf(bf(E(Sf(r)), "Relationships")).find((e) => n.has(xf(e, "Type") ?? "")), "Target");
	return i === void 0 ? void 0 : qu(t, i);
}, wf = (e, t) => Cf(e, t, _f), Tf = (e, t, n) => {
	let [r] = yf(t), i = vf(r) === "srgbClr" ? xf(r, "val") : vf(r) === "sysClr" && (n || xf(r, "val") !== gf.get(e)) ? xf(r, "lastClr") : void 0;
	return i !== void 0 && /^[0-9A-Fa-f]{6}$/.test(i) ? i.toUpperCase() : void 0;
}, Ef = (e, t = !1) => Object.fromEntries(yf(e).flatMap((e) => {
	let n = hf.get(vf(e)), r = n && Tf(n, e, t);
	return n && r ? [[n, r]] : [];
})), Df = (e) => {
	let [t] = yf(E(e)), n = vf(t) === "theme" ? bf(bf(t, "themeElements"), "clrScheme") : void 0;
	return n ? Ef(n, !0) : {};
}, Of = [
	208,
	207,
	17,
	224,
	161,
	177,
	26,
	225
], kf = class {
	constructor(e) {
		if (i(this, "currentRelationshipId", 1), i(this, "documentWrapper", void 0), i(this, "headers", []), i(this, "footers", []), i(this, "coreProperties", void 0), i(this, "numbering", void 0), i(this, "media", void 0), i(this, "fileRelationships", void 0), i(this, "footnotesWrapper", void 0), i(this, "endnotesWrapper", void 0), i(this, "settings", void 0), i(this, "contentTypes", void 0), i(this, "customProperties", void 0), i(this, "appProperties", void 0), i(this, "styles", void 0), i(this, "comments", void 0), i(this, "commentsExtended", void 0), i(this, "commentsIds", void 0), i(this, "fontWrapper", void 0), i(this, "theme", void 0), i(this, "packageParts", void 0), i(this, "macros", void 0), i(this, "bibliography", void 0), e.macros !== void 0) {
			let { project: t, events: n = [] } = e.macros, r = t instanceof Uint8Array ? t : new Uint8Array(t);
			if (!Of.every((e, t) => r[t] === e)) throw Error("macros.project isn't a VBA project. Use createMacros from docx/macros, or the word/vbaProject.bin in a .docm rather than the .docm itself");
			let i = new U();
			n.length > 0 && i.addRelationship(1, "http://schemas.microsoft.com/office/2006/relationships/wordVbaData", "vbaData.xml"), this.macros = {
				project: r,
				events: n.length > 0 ? Sc(n) : void 0,
				relationships: i
			};
		}
		if (this.coreProperties = new fc(v(v({}, e), {}, {
			creator: e.creator ?? "Un-named",
			revision: e.revision ?? 1,
			lastModifiedBy: e.lastModifiedBy ?? "Un-named"
		})), this.numbering = new yl(e.numbering ? e.numbering : { config: [] }), this.comments = new Da(e.comments ?? { children: [] }), this.comments.ThreadData && (this.commentsExtended = new ja(this.comments.ThreadData)), this.comments.CommentIdsData && (this.commentsIds = new Fa(this.comments.CommentIdsData)), this.fileRelationships = new U(), this.customProperties = new yc(e.customProperties ?? []), this.appProperties = new oc(), this.footnotesWrapper = new Jc(), this.endnotesWrapper = new Lc(), this.contentTypes = new lc({ macros: this.macros !== void 0 }), this.macros?.events !== void 0 && this.contentTypes.addOverride("application/vnd.ms-word.vbaData+xml", "/word/vbaData.xml"), e.bibliography !== void 0) {
			let t = new U();
			t.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps", "itemProps1.xml"), this.bibliography = {
				sources: e.bibliography.sources,
				properties: bc(`{${$t().toUpperCase()}}`),
				relationships: t
			}, this.contentTypes.addOverride("application/vnd.openxmlformats-officedocument.customXmlProperties+xml", "/customXml/itemProps1.xml");
		}
		if (this.packageParts = new bl(this.contentTypes), this.documentWrapper = new Tc({
			background: e.background,
			pageNumbers: e.pageNumbers
		}), this.settings = new Fl({
			compatibilityModeVersion: e.compatabilityModeVersion,
			compatibility: e.compatibility,
			evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
			trackRevisions: e.features?.trackRevisions,
			updateFields: e.features?.updateFields,
			embedFonts: e.fonts?.length ? !0 : void 0,
			defaultTabStop: e.defaultTabStop,
			protection: e.protection,
			hyphenation: {
				autoHyphenation: e.hyphenation?.autoHyphenation,
				hyphenationZone: e.hyphenation?.hyphenationZone,
				consecutiveHyphenLimit: e.hyphenation?.consecutiveHyphenLimit,
				doNotHyphenateCaps: e.hyphenation?.doNotHyphenateCaps
			}
		}), this.media = new $c((e) => this.packageParts.takePath("media", "image", e)), e.externalStyles !== void 0) {
			let t = e.styles?.default ?? {}, n = Object.entries(Du(t)), r = ([e]) => t[e] !== void 0, i = new wu().newInstance(e.externalStyles);
			this.styles = new bu(v(v({}, i), {}, {
				paragraphStyles: e.styles?.paragraphStyles,
				characterStyles: e.styles?.characterStyles,
				importedStyles: [
					...n.filter((e) => !r(e)).map(([, e]) => e),
					...i.importedStyles,
					...n.filter(r).map(([, e]) => e)
				]
			}));
		} else if (e.styles) {
			let t = new Ou().newInstance(e.styles.default);
			this.styles = new bu(v(v({}, t), e.styles));
		} else {
			let e = new Ou();
			this.styles = new bu(e.newInstance());
		}
		this.addDefaultRelationships();
		for (let t of e.sections) this.addSection(t);
		if (e.footnotes) for (let t in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(t), e.footnotes[t].children);
		if (e.endnotes) for (let t in e.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(t), e.endnotes[t].children);
		this.fontWrapper = new bo(e.fonts ?? []), this.theme = new Uu(e.theme), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml"), this.macros !== void 0 && this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2006/relationships/vbaProject", "vbaProject.bin"), this.bibliography !== void 0 && this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml", "../customXml/item1.xml");
	}
	addSection({ headers: e = {}, footers: t = {}, children: n, properties: r }) {
		this.documentWrapper.View.Body.addSection(v(v({}, r), {}, {
			headerWrapperGroup: {
				default: e.default ? this.createHeader(e.default) : void 0,
				first: e.first ? this.createHeader(e.first) : void 0,
				even: e.even ? this.createHeader(e.even) : void 0
			},
			footerWrapperGroup: {
				default: t.default ? this.createFooter(t.default) : void 0,
				first: t.first ? this.createFooter(t.first) : void 0,
				even: t.even ? this.createFooter(t.even) : void 0
			}
		}));
		for (let e of n) this.documentWrapper.View.add(e);
	}
	createHeader(e) {
		let t = new Zc(this.media, this.currentRelationshipId++);
		for (let n of e.options.children) t.add(n);
		return this.addHeaderToDocument(t), t;
	}
	createFooter(e) {
		let t = new Bc(this.media, this.currentRelationshipId++);
		for (let n of e.options.children) t.add(n);
		return this.addFooterToDocument(t), t;
	}
	addHeaderToDocument(e, t = Fo.DEFAULT) {
		this.headers.push({
			header: e,
			type: t
		}), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
	}
	addFooterToDocument(e, t = Fo.DEFAULT) {
		this.footers.push({
			footer: e,
			type: t
		}), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
	}
	addDefaultRelationships() {
		this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.comments.IsEmpty || (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml"), this.contentTypes.addComments()), this.commentsExtended && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml"), this.contentTypes.addCommentsExtended()), this.commentsIds && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml"), this.contentTypes.addCommentsIds());
	}
	get Document() {
		return this.documentWrapper;
	}
	get Styles() {
		return this.styles;
	}
	get CoreProperties() {
		return this.coreProperties;
	}
	get Numbering() {
		return this.numbering;
	}
	get Media() {
		return this.media;
	}
	get FileRelationships() {
		return this.fileRelationships;
	}
	get Headers() {
		return this.headers.map((e) => e.header);
	}
	get Footers() {
		return this.footers.map((e) => e.footer);
	}
	get ContentTypes() {
		return this.contentTypes;
	}
	get CustomProperties() {
		return this.customProperties;
	}
	get AppProperties() {
		return this.appProperties;
	}
	get FootNotes() {
		return this.footnotesWrapper;
	}
	get Endnotes() {
		return this.endnotesWrapper;
	}
	get Settings() {
		return this.settings;
	}
	get Comments() {
		return this.comments;
	}
	get CommentsExtended() {
		return this.commentsExtended;
	}
	get CommentsIds() {
		return this.commentsIds;
	}
	get FontTable() {
		return this.fontWrapper;
	}
	get Theme() {
		return this.theme;
	}
	get PackageParts() {
		return this.packageParts;
	}
	get Macros() {
		return this.macros;
	}
	get Bibliography() {
		return this.bibliography;
	}
}, Af = 0, jf = 32, Mf = 32, Nf = (e, t) => {
	let n = t.replace(/-/g, "");
	if (n.length !== Mf) throw Error(`Error: Cannot extract GUID from font filename: ${t}`);
	let r = n.replace(/(..)/g, "$1 ").trim().split(" ").map((e) => parseInt(e, 16));
	r.reverse();
	let i = e.slice(Af, jf).map((e, t) => e ^ r[t % r.length]), a = new Uint8Array(Af + i.length + Math.max(0, e.length - jf));
	return a.set(e.slice(0, Af)), a.set(i, Af), a.set(e.slice(jf), Af + i.length), a;
}, Pf = class {
	format(e, t = { stack: [] }) {
		let n = e.prepForXml(t);
		if (n) return n;
		throw Error("XMLComponent did not format correctly");
	}
}, Ff = /<(w:bookmarkStart|w:bookmarkEnd)(?=[\s/>])[^>]*>/g, If = /(\sw:id=")(-?\d+)(")/, Lf = () => {
	let e = 0, t = /* @__PURE__ */ new Map();
	return (n) => n.replace(Ff, (n, r) => {
		let i = If.exec(n);
		if (!i) return n;
		let a = Number(i[2]), o = t.get(a) ?? [];
		return r === "w:bookmarkEnd" && o.length > 0 ? (t.set(a, o.slice(0, -1)), n.replace(If, `$1${o[o.length - 1]}$3`)) : (e++, r === "w:bookmarkStart" && t.set(a, [...o, e]), n.replace(If, `$1${e}$3`));
	});
}, Rf = /<(\/?)(wp:inline|wp:anchor|wp:docPr|wps:cNvPr|wpg:cNvPr|pic:cNvPr|a:stCxn|a:endCxn)(?=[\s/>])[^>]*>/g, zf = /(\s)id="(\d+)"/, Bf = () => {
	let e = 0;
	return (t) => {
		let n = /* @__PURE__ */ new Map(), r = [], i = [];
		for (let { 0: a, 1: o, 2: s, index: c } of t.matchAll(Rf)) {
			if (s === "wp:inline" || s === "wp:anchor") {
				o ? r.pop() : r.push(/* @__PURE__ */ new Map());
				continue;
			}
			let t = r[r.length - 1], l = Number(zf.exec(a)?.[2]);
			o || !t || !Number.isInteger(l) || s === "pic:cNvPr" && l === 0 || (s === "a:stCxn" || s === "a:endCxn" ? i.push({
				offset: c,
				shapes: t,
				id: l
			}) : (e++, n.set(c, e), s !== "wp:docPr" && !t.has(l) && t.set(l, e)));
		}
		for (let { offset: e, shapes: t, id: r } of i) {
			let i = t.get(r);
			i !== void 0 && n.set(e, i);
		}
		return n.size === 0 ? t : t.replace(Rf, (e, t, r, i) => {
			let a = n.get(i);
			return a === void 0 ? e : e.replace(zf, `$1id="${a}"`);
		});
	};
}, Vf = /<w:fitText(?=[\s/>])[^>]*>/g, Hf = /(\sw:id=")(-\d+)(")/, Uf = () => {
	let e = /* @__PURE__ */ new Map();
	return (t) => t.replace(Vf, (t) => t.replace(Hf, (t, n, r, i) => {
		let a = e.get(Number(r)) ?? -(e.size + 1);
		return e.set(Number(r), a), `${n}${a}${i}`;
	}));
}, Wf = /\{([^{}]+)\}/g, Gf = (e, t) => t.size === 0 ? e : e.replace(Wf, (e, n) => t.get(n) ?? e), Kf = (e) => new Set(Array.from(e.matchAll(Wf), ([, e]) => e)), qf = class {
	replace(e, t, n) {
		return Gf(e, new Map(t.map((e, t) => [e.key, (n + t).toString()])));
	}
	getMediaData(e, t) {
		let n = Kf(e);
		return t.Entries.filter(([e]) => n.has(e)).map(([e, { fileName: t }]) => ({
			key: e,
			fileName: t
		}));
	}
}, Jf = class {
	replace(e, t) {
		return Gf(e, new Map(t.map(({ reference: e, instance: t, restartedListId: n, numId: r }) => [mo(e, t, n), r.toString()])));
	}
}, Yf = new Pf(), Xf = (e, t, n, r, i = !0) => N(Yf.format(t, {
	viewWrapper: {
		View: t,
		Relationships: r
	},
	file: e,
	stack: []
}), {
	indent: n,
	declaration: i ? {
		standalone: "yes",
		encoding: "UTF-8"
	} : { encoding: "UTF-8" }
}), Zf = (e, t, n, r) => {
	let { content: i } = t.options;
	if (i instanceof Uint8Array) return [{
		data: i,
		path: `word/${n}`
	}];
	if ("files" in i) return [{
		data: sf(i.files.map(({ path: t, content: n }) => [t, n instanceof Uint8Array ? n : Xf(e, n, r, new U())])),
		path: `word/${n}`
	}];
	let a = e.PackageParts.createRelationships(n), o = Xf(e, i, r, a), s = n.slice(0, n.lastIndexOf("/")), c = n.slice(n.lastIndexOf("/") + 1);
	return [{
		data: o,
		path: `word/${n}`
	}, ...a.RelationshipCount > 0 ? [{
		data: Xf(e, a, r, a, !1),
		path: `word/${s}/_rels/${c}.rels`
	}] : []];
}, Qf = (e, t, n = 0) => {
	let r = e.PackageParts.Array.slice(n);
	return r.length === 0 ? [] : [...r.flatMap(({ part: n, path: r }) => Zf(e, n, r, t)), ...Qf(e, t, n + r.length)];
}, $f = ["PackageParts"], ep = class {
	constructor() {
		i(this, "formatter", void 0), i(this, "imageReplacer", void 0), i(this, "numberingReplacer", void 0), this.formatter = new Pf(), this.imageReplacer = new qf(), this.numberingReplacer = new Jf();
	}
	compile(e, t, n = []) {
		let r = this.xmlifyFile(e, t), { PackageParts: i } = r, a = g(r, $f), o = Object.values(a).flatMap((e) => Array.isArray(e) ? e : [e]);
		return new Map([
			...o.map(({ path: e, data: t }) => [e, t]),
			...i.map(({ path: e, data: t }) => [e, t]),
			...n.map(({ path: e, data: t }) => [e, t]),
			...e.Macros === void 0 ? [] : [["word/vbaProject.bin", e.Macros.project]],
			...e.Media.Array.map((e) => [`word/media/${e.fileName}`, e.data]),
			...e.FontTable.files.map(({ data: e, fontKey: t }, n) => [`word/fonts/font${n + 1}.odttf`, Nf(e, t)])
		]);
	}
	xmlifyFile(e, t) {
		let n = N(this.formatter.format(e.Document.View, {
			viewWrapper: e.Document,
			file: e,
			stack: []
		}), {
			indent: t,
			declaration: {
				standalone: "yes",
				encoding: "UTF-8"
			}
		}), r = N(this.formatter.format(e.Comments, {
			viewWrapper: {
				View: e.Comments,
				Relationships: e.Comments.Relationships
			},
			file: e,
			stack: []
		}), {
			indent: t,
			declaration: {
				standalone: "yes",
				encoding: "UTF-8"
			}
		}), i = N(this.formatter.format(e.FootNotes.View, {
			viewWrapper: e.FootNotes,
			file: e,
			stack: []
		}), {
			indent: t,
			declaration: {
				standalone: "yes",
				encoding: "UTF-8"
			}
		}), a = N(this.formatter.format(e.Endnotes.View, {
			viewWrapper: e.Endnotes,
			file: e,
			stack: []
		}), {
			indent: t,
			declaration: { encoding: "UTF-8" }
		}), o = e.Document.Relationships.RelationshipCount + 1, s = e.Comments.Relationships.RelationshipCount + 1, c = e.FootNotes.Relationships.RelationshipCount + 1, l = e.Endnotes.Relationships.RelationshipCount + 1, u = Bf(), d = Lf(), f = Uf(), p = (e) => f(d(u(e))), m = this.imageReplacer.getMediaData(n, e.Media), h = this.imageReplacer.getMediaData(r, e.Media), g = this.imageReplacer.getMediaData(i, e.Media), _ = this.imageReplacer.getMediaData(a, e.Media);
		return v(v(v(v(v(v({
			Relationships: {
				data: (() => {
					let n = U.copy(e.Document.Relationships);
					return m.forEach((e, t) => {
						n.addRelationship(o + t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
					}), n.addRelationship(n.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), N(this.formatter.format(n, {
						viewWrapper: e.Document,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					});
				})(),
				path: "word/_rels/document.xml.rels"
			},
			Document: {
				data: (() => {
					let t = this.imageReplacer.replace(p(n), m, o);
					return this.numberingReplacer.replace(t, e.Numbering.ConcreteNumbering);
				})(),
				path: "word/document.xml"
			},
			Styles: {
				data: (() => {
					let n = N(this.formatter.format(e.Styles, {
						viewWrapper: e.Document,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: {
							standalone: "yes",
							encoding: "UTF-8"
						}
					});
					return this.numberingReplacer.replace(f(n), e.Numbering.ConcreteNumbering);
				})(),
				path: "word/styles.xml"
			},
			Properties: {
				data: N(this.formatter.format(e.CoreProperties, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "docProps/core.xml"
			},
			FileRelationships: {
				data: N(this.formatter.format(e.FileRelationships, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}),
				path: "_rels/.rels"
			},
			HeaderRelationships: e.Headers.map((n, r) => {
				let i = N(this.formatter.format(n.View, {
					viewWrapper: n,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}), a = this.imageReplacer.getMediaData(i, e.Media), o = U.copy(n.Relationships);
				return a.forEach((e, t) => {
					o.addRelationship(t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
				}), {
					data: N(this.formatter.format(o, {
						viewWrapper: n,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					}),
					path: `word/_rels/header${r + 1}.xml.rels`
				};
			}),
			FooterRelationships: e.Footers.map((n, r) => {
				let i = N(this.formatter.format(n.View, {
					viewWrapper: n,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}), a = this.imageReplacer.getMediaData(i, e.Media), o = U.copy(n.Relationships);
				return a.forEach((e, t) => {
					o.addRelationship(t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
				}), {
					data: N(this.formatter.format(o, {
						viewWrapper: n,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					}),
					path: `word/_rels/footer${r + 1}.xml.rels`
				};
			}),
			Headers: e.Headers.map((n, r) => {
				let i = N(this.formatter.format(n.View, {
					viewWrapper: n,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}), a = this.imageReplacer.getMediaData(i, e.Media), o = this.imageReplacer.replace(p(i), a, 0);
				return {
					data: this.numberingReplacer.replace(o, e.Numbering.ConcreteNumbering),
					path: `word/header${r + 1}.xml`
				};
			}),
			Footers: e.Footers.map((n, r) => {
				let i = N(this.formatter.format(n.View, {
					viewWrapper: n,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}), a = this.imageReplacer.getMediaData(i, e.Media), o = this.imageReplacer.replace(p(i), a, 0);
				return {
					data: this.numberingReplacer.replace(o, e.Numbering.ConcreteNumbering),
					path: `word/footer${r + 1}.xml`
				};
			}),
			CustomProperties: {
				data: N(this.formatter.format(e.CustomProperties, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "docProps/custom.xml"
			},
			AppProperties: {
				data: N(this.formatter.format(e.AppProperties, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "docProps/app.xml"
			},
			FootNotes: {
				data: (() => {
					let t = this.imageReplacer.replace(p(i), g, c);
					return this.numberingReplacer.replace(t, e.Numbering.ConcreteNumbering);
				})(),
				path: "word/footnotes.xml"
			},
			FootNotesRelationships: {
				data: (() => {
					let n = U.copy(e.FootNotes.Relationships);
					return g.forEach((e, t) => {
						n.addRelationship(c + t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
					}), N(this.formatter.format(n, {
						viewWrapper: e.FootNotes,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					});
				})(),
				path: "word/_rels/footnotes.xml.rels"
			},
			Endnotes: {
				data: (() => {
					let t = this.imageReplacer.replace(p(a), _, l);
					return this.numberingReplacer.replace(t, e.Numbering.ConcreteNumbering);
				})(),
				path: "word/endnotes.xml"
			},
			EndnotesRelationships: {
				data: (() => {
					let n = U.copy(e.Endnotes.Relationships);
					return _.forEach((e, t) => {
						n.addRelationship(l + t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
					}), N(this.formatter.format(n, {
						viewWrapper: e.Endnotes,
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					});
				})(),
				path: "word/_rels/endnotes.xml.rels"
			},
			Settings: {
				data: N(this.formatter.format(e.Settings, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "word/settings.xml"
			}
		}, e.Comments.IsEmpty ? {} : {
			Comments: {
				data: (() => {
					let t = this.imageReplacer.replace(p(r), h, s);
					return this.numberingReplacer.replace(t, e.Numbering.ConcreteNumbering);
				})(),
				path: "word/comments.xml"
			},
			CommentsRelationships: {
				data: (() => {
					let n = U.copy(e.Comments.Relationships);
					return h.forEach((e, t) => {
						n.addRelationship(s + t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`);
					}), N(this.formatter.format(n, {
						viewWrapper: {
							View: e.Comments,
							Relationships: e.Comments.Relationships
						},
						file: e,
						stack: []
					}), {
						indent: t,
						declaration: { encoding: "UTF-8" }
					});
				})(),
				path: "word/_rels/comments.xml.rels"
			}
		}), e.CommentsExtended ? { CommentsExtended: {
			data: N(this.formatter.format(e.CommentsExtended, {
				viewWrapper: {
					View: e.CommentsExtended,
					Relationships: e.Comments.Relationships
				},
				file: e,
				stack: []
			}), {
				indent: t,
				declaration: {
					standalone: "yes",
					encoding: "UTF-8"
				}
			}),
			path: "word/commentsExtended.xml"
		} } : {}), e.CommentsIds ? { CommentsIds: {
			data: N(this.formatter.format(e.CommentsIds, {
				viewWrapper: {
					View: e.CommentsIds,
					Relationships: e.Comments.Relationships
				},
				file: e,
				stack: []
			}), {
				indent: t,
				declaration: {
					standalone: "yes",
					encoding: "UTF-8"
				}
			}),
			path: "word/commentsIds.xml"
		} } : {}), {}, {
			FontTable: {
				data: N(this.formatter.format(e.FontTable.View, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "word/fontTable.xml"
			},
			FontTableRelationships: {
				data: N(this.formatter.format(e.FontTable.Relationships, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}),
				path: "word/_rels/fontTable.xml.rels"
			},
			Theme: {
				data: N(this.formatter.format(e.Theme, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "word/theme/theme1.xml"
			}
		}, e.Macros?.events ? {
			MacroEvents: {
				data: N(this.formatter.format(e.Macros.events, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "word/vbaData.xml"
			},
			MacroRelationships: {
				data: N(this.formatter.format(e.Macros.relationships, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}),
				path: "word/_rels/vbaProject.bin.rels"
			}
		} : {}), e.Bibliography ? {
			BibliographySources: {
				data: N(this.formatter.format(e.Bibliography.sources, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "customXml/item1.xml"
			},
			BibliographySourcesProperties: {
				data: N(this.formatter.format(e.Bibliography.properties, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "no",
						encoding: "UTF-8"
					}
				}),
				path: "customXml/itemProps1.xml"
			},
			BibliographySourcesRelationships: {
				data: N(this.formatter.format(e.Bibliography.relationships, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				}),
				path: "customXml/_rels/item1.xml.rels"
			}
		} : {}), {}, {
			PackageParts: Qf(e, t),
			Numbering: {
				data: f(N(this.formatter.format(e.Numbering, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: {
						standalone: "yes",
						encoding: "UTF-8"
					}
				})),
				path: "word/numbering.xml"
			},
			ContentTypes: {
				data: N(this.formatter.format(e.ContentTypes, {
					viewWrapper: e.Document,
					file: e,
					stack: []
				}), {
					indent: t,
					declaration: { encoding: "UTF-8" }
				}),
				path: "[Content_Types].xml"
			}
		});
	}
}, tp = (/* @__PURE__ */ e(((e, t) => {
	var n = typeof Reflect == "object" ? Reflect : null, r = n && typeof n.apply == "function" ? n.apply : function(e, t, n) {
		return Function.prototype.apply.call(e, t, n);
	}, i = n && typeof n.ownKeys == "function" ? n.ownKeys : Object.getOwnPropertySymbols ? function(e) {
		return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
	} : function(e) {
		return Object.getOwnPropertyNames(e);
	};
	function a(e) {
		console && console.warn && console.warn(e);
	}
	var o = Number.isNaN || function(e) {
		return e !== e;
	};
	function s() {
		s.init.call(this);
	}
	t.exports = s, t.exports.once = y, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
	var c = 10;
	function l(e) {
		if (typeof e != "function") throw TypeError("The \"listener\" argument must be of type Function. Received type " + typeof e);
	}
	Object.defineProperty(s, "defaultMaxListeners", {
		enumerable: !0,
		get: function() {
			return c;
		},
		set: function(e) {
			if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"defaultMaxListeners\" is out of range. It must be a non-negative number. Received " + e + ".");
			c = e;
		}
	}), s.init = function() {
		(this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
	}, s.prototype.setMaxListeners = function(e) {
		if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"n\" is out of range. It must be a non-negative number. Received " + e + ".");
		return this._maxListeners = e, this;
	};
	function u(e) {
		return e._maxListeners === void 0 ? s.defaultMaxListeners : e._maxListeners;
	}
	s.prototype.getMaxListeners = function() {
		return u(this);
	}, s.prototype.emit = function(e) {
		for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
		var i = e === "error", a = this._events;
		if (a !== void 0) i &&= a.error === void 0;
		else if (!i) return !1;
		if (i) {
			var o;
			if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
			var s = /* @__PURE__ */ Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
			throw s.context = o, s;
		}
		var c = a[e];
		if (c === void 0) return !1;
		if (typeof c == "function") r(c, this, t);
		else for (var l = c.length, u = g(c, l), n = 0; n < l; ++n) r(u[n], this, t);
		return !0;
	};
	function d(e, t, n, r) {
		var i, o, s;
		if (l(n), o = e._events, o === void 0 ? (o = e._events = Object.create(null), e._eventsCount = 0) : (o.newListener !== void 0 && (e.emit("newListener", t, n.listener ? n.listener : n), o = e._events), s = o[t]), s === void 0) s = o[t] = n, ++e._eventsCount;
		else if (typeof s == "function" ? s = o[t] = r ? [n, s] : [s, n] : r ? s.unshift(n) : s.push(n), i = u(e), i > 0 && s.length > i && !s.warned) {
			s.warned = !0;
			var c = /* @__PURE__ */ Error("Possible EventEmitter memory leak detected. " + s.length + " " + String(t) + " listeners added. Use emitter.setMaxListeners() to increase limit");
			c.name = "MaxListenersExceededWarning", c.emitter = e, c.type = t, c.count = s.length, a(c);
		}
		return e;
	}
	s.prototype.addListener = function(e, t) {
		return d(this, e, t, !1);
	}, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(e, t) {
		return d(this, e, t, !0);
	};
	function f() {
		if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
	}
	function p(e, t, n) {
		var r = {
			fired: !1,
			wrapFn: void 0,
			target: e,
			type: t,
			listener: n
		}, i = f.bind(r);
		return i.listener = n, r.wrapFn = i, i;
	}
	s.prototype.once = function(e, t) {
		return l(t), this.on(e, p(this, e, t)), this;
	}, s.prototype.prependOnceListener = function(e, t) {
		return l(t), this.prependListener(e, p(this, e, t)), this;
	}, s.prototype.removeListener = function(e, t) {
		var n, r, i, a, o;
		if (l(t), r = this._events, r === void 0 || (n = r[e], n === void 0)) return this;
		if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = Object.create(null) : (delete r[e], r.removeListener && this.emit("removeListener", e, n.listener || t));
		else if (typeof n != "function") {
			for (i = -1, a = n.length - 1; a >= 0; a--) if (n[a] === t || n[a].listener === t) {
				o = n[a].listener, i = a;
				break;
			}
			if (i < 0) return this;
			i === 0 ? n.shift() : _(n, i), n.length === 1 && (r[e] = n[0]), r.removeListener !== void 0 && this.emit("removeListener", e, o || t);
		}
		return this;
	}, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(e) {
		var t, n = this._events, r;
		if (n === void 0) return this;
		if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = Object.create(null) : delete n[e]), this;
		if (arguments.length === 0) {
			var i = Object.keys(n), a;
			for (r = 0; r < i.length; ++r) a = i[r], a !== "removeListener" && this.removeAllListeners(a);
			return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this;
		}
		if (t = n[e], typeof t == "function") this.removeListener(e, t);
		else if (t !== void 0) for (r = t.length - 1; r >= 0; r--) this.removeListener(e, t[r]);
		return this;
	};
	function m(e, t, n) {
		var r = e._events;
		if (r === void 0) return [];
		var i = r[t];
		return i === void 0 ? [] : typeof i == "function" ? n ? [i.listener || i] : [i] : n ? v(i) : g(i, i.length);
	}
	s.prototype.listeners = function(e) {
		return m(this, e, !0);
	}, s.prototype.rawListeners = function(e) {
		return m(this, e, !1);
	}, s.listenerCount = function(e, t) {
		return typeof e.listenerCount == "function" ? e.listenerCount(t) : h.call(e, t);
	}, s.prototype.listenerCount = h;
	function h(e) {
		var t = this._events;
		if (t !== void 0) {
			var n = t[e];
			if (typeof n == "function") return 1;
			if (n !== void 0) return n.length;
		}
		return 0;
	}
	s.prototype.eventNames = function() {
		return this._eventsCount > 0 ? i(this._events) : [];
	};
	function g(e, t) {
		for (var n = Array(t), r = 0; r < t; ++r) n[r] = e[r];
		return n;
	}
	function _(e, t) {
		for (; t + 1 < e.length; t++) e[t] = e[t + 1];
		e.pop();
	}
	function v(e) {
		for (var t = Array(e.length), n = 0; n < t.length; ++n) t[n] = e[n].listener || e[n];
		return t;
	}
	function y(e, t) {
		return new Promise(function(n, r) {
			function i(n) {
				e.removeListener(t, a), r(n);
			}
			function a() {
				typeof e.removeListener == "function" && e.removeListener("error", i), n([].slice.call(arguments));
			}
			x(e, t, a, { once: !0 }), t !== "error" && b(e, i, { once: !0 });
		});
	}
	function b(e, t, n) {
		typeof e.on == "function" && x(e, "error", t, n);
	}
	function x(e, t, n, r) {
		if (typeof e.on == "function") r.once ? e.once(t, n) : e.on(t, n);
		else if (typeof e.addEventListener == "function") e.addEventListener(t, function i(a) {
			r.once && e.removeEventListener(t, i), n(a);
		});
		else throw TypeError("The \"emitter\" argument must be of type EventEmitter. Received type " + typeof e);
	}
})))(), np = class extends tp.EventEmitter {
	pipe(e, t) {
		let n = this, r = e, i = (e) => {
			r.writable && !1 === r.write(e) && n.pause && n.pause();
		};
		n.on("data", i);
		let a = () => {
			n.readable && n.resume && n.resume();
		};
		r.on("drain", a), r._isStdio || t && t.end === !1 || (n.on("end", s), n.on("close", c));
		let o = !1;
		function s() {
			o || (o = !0, r.end());
		}
		function c() {
			o || (o = !0, typeof r.destroy == "function" && r.destroy());
		}
		function l(e) {
			if (u(), tp.EventEmitter.listenerCount(this, "error") === 0) throw e;
		}
		n.on("error", l), r.on("error", l);
		function u() {
			n.removeListener("data", i), r.removeListener("drain", a), n.removeListener("end", s), n.removeListener("close", c), n.removeListener("error", l), r.removeListener("error", l), n.removeListener("end", u), n.removeListener("close", u), r.removeListener("close", u);
		}
		return n.on("end", u), n.on("close", u), r.on("close", u), r.emit("pipe", n), r;
	}
};
function rp(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function ip(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				rp(a, r, i, o, s, "next", e);
			}
			function s(e) {
				rp(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
var ap = {
	NONE: "",
	WITH_2_BLANKS: "  ",
	WITH_4_BLANKS: "    ",
	WITH_TAB: "	"
}, op = (e) => e === !0 ? ap.WITH_2_BLANKS : e === !1 ? void 0 : e, sp = (e) => e.Macros === void 0 ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/vnd.ms-word.document.macroEnabled.12", cp = class e {
	static pack(e, t, n) {
		var r = this;
		return ip(function* (e, t, n, i = []) {
			return mf(sf(r.compiler.compile(e, op(n), i)), t, sp(e));
		}).apply(this, arguments);
	}
	static toString(t, n, r = []) {
		return e.pack(t, "string", n, r);
	}
	static toBuffer(t, n, r = []) {
		return e.pack(t, "nodebuffer", n, r);
	}
	static toBase64String(t, n, r = []) {
		return e.pack(t, "base64", n, r);
	}
	static toBlob(t, n, r = []) {
		return e.pack(t, "blob", n, r);
	}
	static toArrayBuffer(t, n, r = []) {
		return e.pack(t, "arraybuffer", n, r);
	}
	static toStream(e, t, n = []) {
		let r = new np(), i = this.compiler.compile(e, op(t), n);
		return new Promise((e) => setTimeout(e)).then(() => mf(sf(i), "nodebuffer", sp(e))).then((e) => {
			r.emit("data", e), r.emit("end");
		}, (e) => r.emit("error", e)), r;
	}
};
i(cp, "compiler", new ep());
var lp = (e) => {
	if (e.name !== "w:bookmarkStart" && e.name !== "w:bookmarkEnd") return;
	let t = Number(e.attributes?.["w:id"]);
	return Number.isInteger(t) ? t : void 0;
}, up = (e) => {
	let t = lp(e);
	return [...t === void 0 ? [] : [t], ...(e.elements ?? []).flatMap(up)];
}, dp = (e) => {
	let t = /* @__PURE__ */ new Map(), n = e.reduce((e, t) => Math.max(e, t), 0), r = (e) => {
		let r = t.get(e);
		return r === void 0 ? (n++, t.set(e, n), n) : r;
	}, i = (e) => {
		let t = lp(e);
		return v(v(v({}, e), t === void 0 ? {} : { attributes: v(v({}, e.attributes), {}, { "w:id": String(r(t)) }) }), e.elements === void 0 ? {} : { elements: e.elements.map(i) });
	};
	return (e) => e.map(i);
}, fp = new Pf(), pp = (e) => new TextDecoder("utf-8", { ignoreBOM: !0 }).decode(e), mp = (e) => E(e, { keepWhitespaceText: !0 }), hp = (e) => mp(N(fp.format(new gn({ text: e })))).elements[0].elements ?? [], gp = (e) => v(v({}, e), {}, { attributes: { "xml:space": "preserve" } }), X = (e, t) => {
	let n = e.elements?.find((e) => e.name === t);
	return n === void 0 ? [] : (n.elements ??= [], n.elements);
}, _p = (e) => {
	if (!e?.start.trim() || !e?.end.trim()) throw Error("Both start and end delimiters must be non-empty strings.");
}, vp = (e, t, n) => {
	let r = X(e, "Types");
	r.some((e) => {
		var r, i;
		return e.type === "element" && e.name === "Default" && (e == null || (r = e.attributes) == null ? void 0 : r.ContentType) === t && (e == null || (i = e.attributes) == null ? void 0 : i.Extension) === n;
	}) || r.push({
		attributes: {
			ContentType: t,
			Extension: n
		},
		name: "Default",
		type: "element"
	});
}, yp = (e, t, n) => {
	let r = X(e, "Types");
	r.some((e) => e.type === "element" && e.name === "Override" && e.attributes?.PartName === n) || r.push({
		attributes: {
			ContentType: t,
			PartName: n
		},
		name: "Override",
		type: "element"
	});
}, bp = (e, t) => {
	let n = e.elements?.find((e) => e.name === "Types");
	n?.elements !== void 0 && (n.elements = n.elements.filter((e) => e.name !== "Override" || String(e.attributes?.PartName ?? "").toLowerCase() !== t.toLowerCase()));
}, xp = (e) => {
	let t = parseInt(e.substring(3), 10);
	return isNaN(t) ? 0 : t;
}, Sp = (e) => X(e, "Relationships").map((e) => {
	var t;
	return xp(((t = e.attributes) == null || (t = t.Id) == null ? void 0 : t.toString()) ?? "");
}).reduce((e, t) => Math.max(e, t), 0) + 1, Cp = (e, t, n, r, i) => {
	let a = X(e, "Relationships");
	return a.push({
		attributes: {
			Id: `rId${t}`,
			Type: n,
			Target: r,
			TargetMode: i
		},
		name: "Relationship",
		type: "element"
	}), a;
}, wp = () => ({
	declaration: { attributes: {
		version: "1.0",
		encoding: "UTF-8",
		standalone: "yes"
	} },
	elements: [{
		type: "element",
		name: "Relationships",
		attributes: { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
		elements: []
	}]
}), Tp = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", Ep = "application/vnd.openxmlformats-package.core-properties+xml", Dp = "_rels/.rels", Op = "docProps/core.xml", kp = {
	cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
	dc: "http://purl.org/dc/elements/1.1/"
}, Ap = {
	title: {
		namespace: "dc",
		name: "title"
	},
	subject: {
		namespace: "dc",
		name: "subject"
	},
	creator: {
		namespace: "dc",
		name: "creator"
	},
	keywords: {
		namespace: "cp",
		name: "keywords"
	},
	description: {
		namespace: "dc",
		name: "description"
	},
	lastModifiedBy: {
		namespace: "cp",
		name: "lastModifiedBy"
	},
	revision: {
		namespace: "cp",
		name: "revision"
	}
}, jp = (e) => e === "" ? [] : [{
	type: "text",
	text: String(e)
}], Mp = (e) => e.name?.slice(e.name.indexOf(":") + 1), Np = (e, t) => {
	let n = Object.entries(v({}, e.attributes)).find(([e, n]) => (e === "xmlns" || e.startsWith("xmlns:")) && n === kp[t])?.[0];
	return n === void 0 ? (e.attributes = v(v({}, e.attributes), {}, { [`xmlns:${t}`]: kp[t] }), `${t}:`) : n === "xmlns" ? "" : `${n.slice(6)}:`;
}, Pp = (e) => {
	let t = e[0] === 255 && e[1] === 254 ? "utf-16le" : e[0] === 254 && e[1] === 255 ? "utf-16be" : "utf-8";
	return new TextDecoder(t).decode(e);
}, Fp = (e, t, n) => {
	let r = t.get(n);
	if (r === void 0) return e.get(n);
	let i = mp(Pp(r));
	return i.declaration?.attributes && (i.declaration.attributes.encoding = "UTF-8"), t.delete(n), e.set(n, i), i;
}, Ip = (e) => {
	var t;
	let n = e.get(Dp) ?? wp(), r = (t = X(n, "Relationships").find((e) => e.attributes?.Type === Tp)) == null || (t = t.attributes) == null ? void 0 : t.Target;
	return typeof r == "string" ? qu("", r) : (Cp(n, Sp(n), Tp, Op), e.set(Dp, n), Op);
}, Lp = (e, t, n, { addContentTypeOverride: r }) => {
	let i = Ip(e), a = Fp(e, t, i), o = a ?? {
		declaration: { attributes: {
			version: "1.0",
			encoding: "UTF-8",
			standalone: "yes"
		} },
		elements: [{
			type: "element",
			name: "cp:coreProperties",
			attributes: { "xmlns:cp": kp.cp },
			elements: []
		}]
	};
	a === void 0 && (e.set(i, o), r(Ep, `/${i}`));
	let s = o.elements?.find((e) => Mp(e) === "coreProperties");
	if (s === void 0) throw Error(`Could not find the core properties in ${i}`);
	s.elements ??= [];
	for (let [e, { namespace: t, name: r }] of Object.entries(Ap)) {
		let i = n[e];
		if (i === void 0) continue;
		let a = s.elements.find((e) => Mp(e) === r);
		a ? a.elements = jp(i) : s.elements.push({
			type: "element",
			name: `${Np(s, t)}${r}`,
			elements: jp(i)
		});
	}
}, Rp = /* @__PURE__ */ new Set(["wp:inline", "wp:anchor"]), zp = /* @__PURE__ */ new Set([
	"wp:docPr",
	"wps:cNvPr",
	"wpg:cNvPr",
	"pic:cNvPr"
]), Bp = /* @__PURE__ */ new Set(["a:stCxn", "a:endCxn"]), Vp = (e, t) => {
	if (!t.has(e.name ?? "")) return;
	let n = Number(e.attributes?.id);
	return Number.isInteger(n) && (e.name !== "pic:cNvPr" || n !== 0) ? n : void 0;
}, Hp = (e) => {
	let t = Vp(e, zp);
	return [...t === void 0 ? [] : [t], ...(e.elements ?? []).flatMap(Hp)];
}, Up = (e) => {
	let t = (e) => {
		let n = Vp(e, zp);
		return [...n === void 0 ? [] : [n], ...(e.elements ?? []).flatMap((e) => Rp.has(e.name ?? "") ? [] : t(e))];
	};
	return t(e);
}, Wp = (e) => {
	let t = e.reduce((e, t) => Math.max(e, t), 0), n = (e) => {
		let r = new Map([...new Set(Up(e))].map((e) => [e, ++t])), i = (t) => {
			if (t !== e && Rp.has(t.name ?? "")) return n(t);
			let a = Vp(t, zp) ?? Vp(t, Bp), o = a === void 0 ? void 0 : r.get(a);
			return v(v(v({}, t), o === void 0 ? {} : { attributes: v(v({}, t.attributes), {}, { id: String(o) }) }), t.elements === void 0 ? {} : { elements: t.elements.map(i) });
		};
		return i(e);
	}, r = (e) => Rp.has(e.name ?? "") ? n(e) : v(v({}, e), e.elements === void 0 ? {} : { elements: e.elements.map(r) });
	return (e) => e.map(r);
}, Gp = {
	DOCUMENT: "file",
	PARAGRAPH: "paragraph",
	TABLE_ROWS: "tableRows",
	DRAWING: "drawing"
}, Kp = /* @__PURE__ */ new Map([
	["wp:inline", "wp:docPr"],
	["wp:anchor", "wp:docPr"],
	["wpg:graphicFrame", "wpg:cNvPr"],
	["wpc:graphicFrame", "wpg:cNvPr"]
]), qp = (e) => (e.elements ?? []).flatMap((e) => {
	let t = e.name === void 0 ? void 0 : Kp.get(e.name), n = t === void 0 ? void 0 : e.elements?.find((e) => e.name === t);
	return [...n ? [{
		element: e,
		properties: n
	}] : [], ...qp(e)];
}), Jp = (e) => [e.attributes?.descr, e.attributes?.title].flatMap((e) => e === void 0 ? [] : [String(e)]), Yp = "[Content_Types].xml", Xp = (e) => (e.elements?.some((e) => e.name === "Relationships") || (e.elements = [...e.elements ?? [], ...wp().elements]), X(e, "Relationships")), Zp = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", Qp = (e) => /* @__PURE__ */ new Set([
	"r",
	...Object.entries(e.attributes ?? {}).flatMap(([e, t]) => e.startsWith("xmlns:") && t === Zp ? [e.slice(6)] : []),
	...(e.elements ?? []).flatMap((e) => [...Qp(e)])
]), $p = (e, t) => /* @__PURE__ */ new Set([...Object.entries(e.attributes ?? {}).flatMap(([e, n]) => e.includes(":") && t.has(e.slice(0, e.indexOf(":"))) ? [String(n)] : []), ...(e.elements ?? []).flatMap((e) => [...$p(e, t)])]), em = (e, t) => {
	let n = (n) => e.has(n) || t.has(n), r = (r) => {
		if (n(r)) return r;
		let i = (() => {
			try {
				return decodeURI(r);
			} catch {
				return;
			}
		})();
		if (i !== void 0 && n(i)) return i;
		let a = r.toLowerCase();
		return [...e.keys(), ...t.keys()].find((e) => e.toLowerCase() === a);
	}, i = (t, n) => {
		let r = e.get(Wu(t));
		return r === void 0 ? void 0 : X(r, "Relationships").find((e) => e.name === "Relationship" && e.attributes?.Id === n);
	}, a = (e, t) => {
		let n = t.attributes?.Target;
		return t.attributes?.TargetMode === "External" || n === void 0 ? void 0 : r(qu(e, String(n)));
	}, o = (t) => [...e].some(([e, n]) => e.endsWith(".rels") && X(n, "Relationships").some((n) => a(Gu(e), n) === t)), s = (n, r) => {
		if (r === void 0 || r === n || r === Yp || r.endsWith(".rels") || o(r)) return;
		let i = e.get(Wu(r));
		e.delete(r), t.delete(r), e.delete(Wu(r));
		let c = e.get(Yp);
		c !== void 0 && bp(c, `/${r}`);
		for (let e of i === void 0 ? [] : X(i, "Relationships")) s(r, a(r, e));
	};
	return {
		findRelationship: i,
		pathOf: a,
		removeIfUnreferenced: s,
		removeRelationships: (t, n) => {
			var r;
			let i = (r = e.get(Wu(t))) == null || (r = r.elements) == null ? void 0 : r.find((e) => e.name === "Relationships"), o = (i?.elements ?? []).filter((e) => e.name === "Relationship" && n.has(String(e.attributes?.Id)));
			if (i !== void 0 && o.length !== 0) {
				i.elements = i.elements.filter((e) => !o.includes(e));
				for (let e of o) s(t, a(t, e));
			}
		}
	};
}, tm = (e, { findRelationship: t, pathOf: n, removeIfUnreferenced: r }, i, a) => {
	let o = new Pf();
	return {
		getRelatedPart: (r, i) => {
			let a = t(r.path, i), o = a === void 0 ? void 0 : n(r.path, a);
			return o === void 0 ? void 0 : {
				path: o,
				xml: e.get(o)
			};
		},
		replaceRelatedPart: (a, o, s) => {
			let c = `word/${i.PackageParts.add(s)}`, { relationshipType: l } = s.options, u = Ju(a.path, c), d = o === void 0 ? void 0 : t(a.path, o);
			if (d === void 0) {
				let t = Wu(a.path), n = e.get(t) ?? wp();
				e.set(t, n);
				let r = o ?? `rId${Sp(n)}`;
				return Xp(n).push({
					type: "element",
					name: "Relationship",
					attributes: {
						Id: r,
						Type: l,
						Target: u
					}
				}), r;
			}
			let f = n(a.path, d);
			return d.attributes = v(v({}, Object.fromEntries(Object.entries(d.attributes).filter(([e]) => e !== "TargetMode"))), {}, {
				Type: l,
				Target: u
			}), r(a.path, f), String(d.attributes.Id);
		},
		format: (e) => mp(N(o.format(e, a))).elements[0]
	};
}, nm = ({ parts: e, binaryParts: t, file: n, patches: r, delimiters: i }, a) => {
	let o = r.map(([e, t]) => ({
		placeholder: `${i.start}${e}${i.end}`,
		patch: t
	})), s = [...e].filter(([e]) => e.startsWith("word/") && !e.endsWith(".rels")).flatMap(([e, t]) => qp(t).flatMap((n) => {
		let r = Jp(n.properties), i = o.filter(({ placeholder: e }) => r.some((t) => t.includes(e)));
		if (i.length > 1) throw Error(`The drawing "${n.properties.attributes?.name ?? ""}" in ${e} has the placeholders ${i.map(({ placeholder: e }) => e).join(" and ")} in its alt text. A drawing can only be patched once`);
		return i.map(({ placeholder: r, patch: i }) => ({
			drawing: v(v({ placeholder: r }, n), {}, { part: {
				path: e,
				xml: t
			} }),
			patch: i
		}));
	})), c = em(e, t);
	for (let { drawing: t, patch: r } of s) {
		let i = $p(t.element, Qp(t.part.xml));
		r.patch(t, tm(e, c, n, a(t.part.path)));
		let o = $p(t.part.xml, Qp(t.part.xml));
		c.removeRelationships(t.part.path, new Set([...i].filter((e) => !o.has(e))));
	}
}, rm = (e) => {
	if (e.name !== "w:fitText") return;
	let t = Number(e.attributes?.["w:id"]);
	return Number.isInteger(t) && t < 0 ? t : void 0;
}, im = (e) => {
	let t = rm(e);
	return [...t === void 0 ? [] : [t], ...(e.elements ?? []).flatMap(im)];
}, am = (e) => {
	let t = /* @__PURE__ */ new Map(), n = e.reduce((e, t) => Math.min(e, t), 0), r = (e) => {
		let r = t.get(e);
		return r === void 0 ? (n--, t.set(e, n), n) : r;
	}, i = (e) => {
		let t = rm(e);
		return v(v(v({}, e), t === void 0 ? {} : { attributes: v(v({}, e.attributes), {}, { "w:id": String(r(t)) }) }), e.elements === void 0 ? {} : { elements: e.elements.map(i) });
	};
	return (e) => e.map(i);
}, om = (e) => typeof e == "object" && !!e && "on" in e && typeof e.on == "function", sm = (e) => typeof e == "object" && !!e && "generateAsync" in e && typeof e.generateAsync == "function", cm = (e) => ["[object Blob]", "[object File]"].includes(Object.prototype.toString.call(e)), lm = (e) => new Promise((t, n) => {
	let r = [];
	e.on("data", (e) => {
		ArrayBuffer.isView(e) ? r.push(new Uint8Array(e.buffer, e.byteOffset, e.byteLength)) : typeof e == "number" ? r.push(e) : n(/* @__PURE__ */ TypeError(`A template stream must give bytes, but it gave a ${typeof e}. A stream with an encoding set gives text, so do not set one.`));
	}), e.on("error", n), e.on("end", () => {
		let e = new Uint8Array(r.reduce((e, t) => e + (typeof t == "number" ? 1 : t.length), 0));
		r.reduce((t, n) => typeof n == "number" ? (e[t] = n, t + 1) : (e.set(n, t), t + n.length), 0), t(e);
	});
}), um = function() {
	var e = ip(function* (e) {
		return sm(e) ? e.generateAsync({ type: "uint8array" }) : om(e) ? lm(e) : cm(e) ? new Uint8Array(yield e.arrayBuffer()) : typeof e == "string" ? Uint8Array.from({ length: e.length }, (t, n) => e.charCodeAt(n)) : Array.isArray(e) ? Uint8Array.from(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e);
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), dm = function() {
	var e = ip(function* (e, t) {
		return uf(yield um(e), t);
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}(), fm = new Pf(), pm = "word/document.xml", mm = {
	path: "word/footnotes.xml",
	rootName: "w:footnotes",
	noteName: "w:footnote",
	referenceName: "w:footnoteReference",
	contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml",
	relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes",
	create: {
		part: () => new qc(),
		mark: () => new Uc(),
		styles: () => [
			new iu({}),
			new ou({}),
			new au({})
		]
	}
}, hm = {
	path: "word/endnotes.xml",
	rootName: "w:endnotes",
	noteName: "w:endnote",
	referenceName: "w:endnoteReference",
	contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml",
	relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes",
	create: {
		part: () => new Ic(),
		mark: () => new Mc(),
		styles: () => [
			new su({}),
			new lu({}),
			new cu({})
		]
	}
}, gm = (e, t) => mp(N(fm.format(e, t))).elements[0], _m = (e, t) => {
	let n = t.includes(e.name ?? "") ? Number(e.attributes?.["w:id"]) : NaN;
	return [...Number.isInteger(n) ? [n] : [], ...(e.elements ?? []).flatMap((e) => _m(e, t))];
}, vm = (e, t) => {
	let n = e.elements ?? [], r = +(n[0]?.name === "w:pPr");
	return v(v({}, e), {}, { elements: [
		...n.slice(0, r),
		t,
		...n.slice(r)
	] });
}, ym = (e, t, n, { createContext: r, addContentTypeOverride: i, renumberBookmarks: a, renumberDrawings: o, renumberFitText: s, renumberLists: c, useStyles: l }) => {
	let u = new Map(Object.entries(t).map(([e, t]) => [Number(e), t])), d = /* @__PURE__ */ new Map(), f = [...u.keys()].filter(Number.isFinite).reduce((e, t) => Math.max(e, Math.floor(t)), 0), p = /* @__PURE__ */ new Map(), m, h = (t) => {
		let r = t.name === e.referenceName ? u.get(Number(t.attributes?.["w:id"])) : void 0;
		return r === void 0 ? t.elements === void 0 ? t : v(v({}, t), {}, { elements: t.elements.map(h) }) : (m = (m ?? [...n.values()].flatMap((t) => _m(t, [e.noteName, e.referenceName])).reduce((e, t) => Math.max(e, t), 0)) + 1, p.set(m, r), v(v({}, t), {}, { attributes: v(v({}, t.attributes), {}, { "w:id": String(m) }) }));
	}, g = () => {
		let t = X(n.get(Wu(pm)) ?? {}, "Relationships").find((t) => t.attributes?.Type === e.relationshipType), a = t ? qu(pm, String(t.attributes.Target)) : e.path;
		return n.has(a) || (n.set(a, {
			declaration: { attributes: {
				version: "1.0",
				encoding: "UTF-8",
				standalone: "yes"
			} },
			elements: [gm(e.create.part(), r(a))]
		}), i(e.contentType, `/${a}`)), t || r(pm).viewWrapper.Relationships.addRelationship(Xt(), e.relationshipType, Ju(pm, a)), a;
	};
	return {
		renumber: (e) => e.map(h),
		write: () => {
			if (p.size === 0) return;
			let t = g(), i = r(t), u = new Map([...new Set(p.values())].map((t) => {
				let n = gm(e.create.mark(), i);
				return [t, l(c(s(a(t.children.map((e) => gm(e, i)).map((e, t) => t === 0 ? vm(e, n) : e)))))];
			}));
			X(n.get(t), e.rootName).push(...[...p].map(([t, n]) => ({
				type: "element",
				name: e.noteName,
				attributes: { "w:id": String(t) },
				elements: [...o(u.get(n))]
			})));
			let d = n.get("word/styles.xml");
			if (d) {
				let t = X(d, "w:styles"), n = new Set(t.map((e) => e.attributes?.["w:styleId"]));
				t.push(...e.create.styles().map((e) => gm(e, i)).filter((e) => !n.has(e.attributes?.["w:styleId"])));
			}
		},
		carry: (e, t) => {
			let n = d.get(e);
			return n === void 0 ? (f++, u.set(f, t), d.set(e, f), f) : n;
		}
	};
}, bm = ({ footnotes: e = {}, endnotes: t = {} }, n, r) => {
	let i = {
		footnotes: ym(mm, e, n, r),
		endnotes: ym(hm, t, n, r)
	};
	return {
		carry: (e, t, n) => i[e].carry(t, n),
		renumber: (e) => Object.values(i).reduce((e, t) => t.renumber(e), e),
		write: () => {
			for (let e of Object.values(i)) e.write();
		}
	};
}, xm = new Pf(), Sm = "word/document.xml", Cm = "word/numbering.xml", wm = "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", Tm = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", Em = "default-bullet-numbering", Dm = "1", Om = (e, t) => mp(N(xm.format(e, t))).elements[0], km = (e) => e.reduce((e, t) => Math.max(e, t), 0), Am = (e, t, { createContext: n, addContentTypeOverride: r }) => {
	let i = /* @__PURE__ */ new Map(), a, o = () => X(t.get(Wu(Sm)) ?? {}, "Relationships").find((e) => e.attributes?.Type === Tm), s = (e = o()) => e ? qu(Sm, String(e.attributes.Target)) : Cm, c = (e, n) => X(t.get(s()) ?? {}, "w:numbering").filter((t) => t.name === e).map((e) => Number(e.attributes[n])), l = (t) => {
		if (t === Dm) return e.ConcreteNumbering.find(({ reference: e }) => e === Em);
		if (!t.startsWith("{")) return;
		let n = e.ConcreteNumbering.find(({ reference: e, instance: n }) => t === `{${e}-${n}}`);
		if (!n) {
			let e = t.slice(1, -1).replace(/-\d+$/, "");
			throw Error(`A paragraph in a patch uses the numbering "${e}", which isn't in the numbering option of patchDocument. Add it there with its levels, as in a Document`);
		}
		return n;
	}, u = (e) => {
		let t = i.get(e.numId);
		return t === void 0 ? (a = (a ?? km(c("w:num", "w:numId"))) + 1, i.set(e.numId, a), a) : t;
	}, d = (e) => {
		let t = e.name === "w:numId" ? l(String(e.attributes["w:val"])) : void 0;
		return t === void 0 ? e.elements === void 0 ? e : v(v({}, e), {}, { elements: e.elements.map(d) }) : v(v({}, e), {}, { attributes: v(v({}, e.attributes), {}, { "w:val": String(u(t)) }) });
	}, f = (e) => {
		let i = o(), a = s(i);
		return t.has(a) || (t.set(a, {
			declaration: { attributes: {
				version: "1.0",
				encoding: "UTF-8",
				standalone: "yes"
			} },
			elements: [v(v({}, e), {}, { elements: [] })]
		}), r(wm, `/${a}`)), i || n(Sm).viewWrapper.Relationships.addRelationship(Xt(), Tm, Ju(Sm, a)), a;
	};
	return {
		renumber: (e) => e.map(d),
		write: () => {
			if (i.size === 0) return;
			let r = Om(e, n(s())), a = (e) => Number(e.elements.find((e) => e.name === "w:abstractNumId").attributes["w:val"]), o = r.elements.filter((e) => e.name === "w:num" && i.has(Number(e.attributes["w:numId"]))), l = km(c("w:abstractNum", "w:abstractNumId")), u = new Map([...new Set(o.map(a))].map((e, t) => [e, l + t + 1])), d = r.elements.flatMap((e) => {
				let t = e.name === "w:abstractNum" ? u.get(Number(e.attributes["w:abstractNumId"])) : void 0;
				return t === void 0 ? [] : [v(v({}, e), {}, { attributes: v(v({}, e.attributes), {}, { "w:abstractNumId": String(t) }) })];
			}), p = f(r), m = t.get(p).elements.find((e) => e.name === "w:numbering");
			m.attributes = v(v(v({}, Object.fromEntries(Object.entries(r.attributes).filter(([e]) => e.startsWith("xmlns:")))), m.attributes), {}, { "mc:Ignorable": [.../* @__PURE__ */ new Set([...String(m.attributes?.["mc:Ignorable"] ?? "").split(" "), ...String(r.attributes["mc:Ignorable"]).split(" ")])].filter((e) => e !== "").join(" ") });
			let h = X(t.get(p), "w:numbering"), g = (e) => {
				let t = h.findIndex((t) => e.includes(t.name));
				return t === -1 ? h.length : t;
			};
			h.splice(g(["w:num", "w:numIdMacAtCleanup"]), 0, ...d), h.splice(g(["w:numIdMacAtCleanup"]), 0, ...o.map((e) => v(v({}, e), {}, {
				attributes: v(v({}, e.attributes), {}, { "w:numId": String(i.get(Number(e.attributes["w:numId"]))) }),
				elements: e.elements.map((t) => t.name === "w:abstractNumId" ? v(v({}, t), {}, { attributes: { "w:val": String(u.get(a(e))) } }) : t)
			})));
		}
	};
}, jm = {
	nameOf: (e) => e.type === "element" ? e.name : void 0,
	contentOf: (e) => e.elements,
	attributeOf: (e, t) => e.attributes?.[t],
	textOf: (e) => (e.elements ?? []).filter(({ type: e }) => e === "text").map(({ text: e }) => String(e)).join(""),
	textElement: (e) => ({
		type: "element",
		name: "w:t",
		attributes: { "xml:space": "preserve" },
		elements: [{
			type: "text",
			text: e
		}]
	}),
	writeClean: (e, t) => {
		/^\s*(PAGEREF|TOC)\b/i.test(t) && e.attributes?.["w:dirty"] !== void 0 && (e.attributes = Object.fromEntries(Object.entries(e.attributes).filter(([e]) => e !== "w:dirty")));
	},
	setSimpleFieldResult: (e, t) => {
		e.elements = [{
			type: "element",
			name: "w:r",
			elements: [jm.textElement(t)]
		}];
	}
}, Mm = "word/document.xml", Nm = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk", Pm = [
	80,
	75,
	3,
	4
], Fm = function() {
	var e = ip(function* (e) {
		if (Pm.every((t, n) => e[n] === t)) try {
			let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
			for (let [r, i] of uf(e)) /\.(xml|rels)$/.test(r) ? t.set(r, mp(pp(i))) : n.set(r, i);
			let r = yield Im(t, n);
			return v({
				parts: t,
				binaryParts: n
			}, r.size > 0 ? { importedDocuments: r } : {});
		} catch {
			return;
		}
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), Im = function() {
	var e = ip(function* (e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let [r, i] of e) if (r.endsWith(".rels")) for (let { attributes: e = {} } of Lm(i)?.elements ?? []) {
			let i = qu(Gu(r), String(e.Target)), a = t.get(i), o = e.Type === Nm && e.TargetMode !== "External" && a ? yield Fm(a) : void 0;
			o && n.set(i, o);
		}
		return n;
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}(), Lm = (e) => {
	var t;
	return e == null || (t = e.elements) == null ? void 0 : t.find(({ type: e }) => e === "element");
}, Rm = function() {
	var e = ip(function* (e, t, n = /* @__PURE__ */ new Map()) {
		let r = Lm(e.get(Mm));
		if (!r) return;
		let i = yield Im(e, n), a = t(v({
			parts: e,
			binaryParts: n
		}, i.size > 0 ? { importedDocuments: i } : {})), o = Ei(jm, r, a, { blank: !0 }), s = Lm(e.get(Wu(Mm)))?.elements ?? [];
		for (let { attributes: t = {} } of s) {
			let n = /\/(header|footer)$/.test(String(t.Type)) ? Lm(e.get(qu(Mm, String(t.Target)))) : void 0;
			n && Di(jm, n, a, {
				blank: !0,
				sectionPageCount: o.get(String(t.Id))
			});
		}
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}(), zm = /* @__PURE__ */ new Set([
	"w:hyperlink",
	"w:sdt",
	"w:sdtContent",
	"w:ins",
	"w:moveTo",
	"w:smartTag",
	"w:customXml",
	"w:fldSimple",
	"w:dir",
	"w:bdo"
]), Bm = (e, t) => (e.elements ?? []).flatMap((e, n) => e.name === "w:r" ? [{
	element: e,
	path: [...t, n]
}] : zm.has(e.name ?? "") ? Bm(e, [...t, n]) : []), Vm = (e, t) => t.reduce((e, t) => e.elements[t], e), Hm = (e) => {
	if (e.element.name !== "w:p") throw Error(`Invalid node type: ${e.element.name}`);
	if (!e.element.elements) return {
		text: "",
		runs: [],
		index: -1,
		pathToParagraph: []
	};
	let t = 0, n = Bm(e.element, []).map(({ element: e, path: n }) => {
		let r = Um(e, n, t);
		return t += r.text.length, r;
	});
	return {
		text: n.reduce((e, t) => e + t.text, ""),
		runs: n,
		index: e.index,
		pathToParagraph: Wm(e)
	};
}, Um = (e, t, n) => {
	if (!e.elements) return {
		text: "",
		parts: [],
		path: t,
		start: n,
		end: n
	};
	let r = n, i = e.elements.map((e, t) => {
		if (e.name !== "w:t" || !e.elements || e.elements.length === 0) return;
		let n = e.elements[0].text?.toString() ?? "", i = r;
		return r += n.length, {
			text: n,
			index: t,
			start: i,
			end: i + n.length - 1
		};
	}).filter((e) => !!e).map((e) => e);
	return {
		text: i.reduce((e, t) => e + t.text, ""),
		parts: i,
		path: t,
		start: n,
		end: i.length > 0 ? i[i.length - 1].end : n
	};
}, Wm = (e) => e.parent ? [...Wm(e.parent), e.index] : [e.index], Gm = class extends Error {
	constructor(e) {
		super(`Token ${e} not found`), this.name = "TokenNotFoundError";
	}
}, Km = (e, t) => {
	let n = Hm({
		element: e,
		index: 0,
		parent: void 0
	}).runs.find(({ parts: e }) => e.some(({ text: e }) => e.includes(t)));
	if (!n) throw new Gm(t);
	return n.path;
}, qm = (e, t) => {
	let n = -1, r = e.elements?.map((e, r) => {
		if (n !== -1) return e;
		if (e.type === "element" && e.name === "w:t") {
			var i;
			let a = (((i = e.elements) == null || (i = i[0]) == null ? void 0 : i.text) ?? "").split(t), o = a.map((t) => v(v(v({}, e), gp(e)), {}, { elements: hp(t) }));
			return a.length > 1 && (n = r), o;
		}
		return e;
	}).flat() ?? [];
	return {
		left: v(v({}, JSON.parse(JSON.stringify(e))), {}, { elements: r.slice(0, n + 1) }),
		right: v(v({}, JSON.parse(JSON.stringify(e))), {}, { elements: r.slice(n + 1) })
	};
}, Jm = {
	START: 0,
	MIDDLE: 1,
	END: 2
}, Ym = ({ paragraphElement: e, renderedParagraph: t, originalText: n, replacementText: r, fromIndex: i = 0 }) => {
	let a = t.text.indexOf(n, i), o = a + n.length - 1, s = Jm.START;
	for (let n of t.runs) {
		let t = Vm(e, n.path);
		for (let { text: e, index: i, start: c, end: l } of n.parts) switch (s) {
			case Jm.START:
				if (a >= c && a <= l) {
					let n = a - c, u = Math.min(o, l) - c;
					if (e.substring(n, u + 1) === "") continue;
					let d = e.substring(0, n) + r + e.substring(u + 1);
					Xm(t.elements[i], d), s = Jm.MIDDLE;
					continue;
				}
				break;
			case Jm.MIDDLE: if (o <= l) {
				let n = e.substring(o - c + 1);
				Xm(t.elements[i], n);
				let r = t.elements[i];
				t.elements[i] = gp(r), s = Jm.END;
			} else Xm(t.elements[i], "");
		}
	}
	return e;
}, Xm = (e, t) => (e.elements = hp(t), e), Zm = (e) => e.element.elements?.map((t, n) => ({
	element: t,
	index: n,
	parent: e
})) ?? [], Qm = (e) => {
	let t = [], n = [...Zm({
		element: e,
		index: 0,
		parent: void 0
	})];
	for (let e of n) {
		e.element.name === "w:p" && t.push(Hm(e));
		for (let t of Zm(e)) n.push(t);
	}
	return t;
}, $m = (e, t) => Qm(e).filter((e) => e.text.includes(t)), eh = "￿", th = ({ json: e, patch: t, patchText: n, context: r, keepOriginalStyles: i = !0, recursive: a = !0, renumberIds: o = (e) => e }) => {
	let s = $m(e, n);
	if (s.length === 0) return {
		element: e,
		didFindOccurrence: !1
	};
	let c = [...s].reverse(), l = t.type === Gp.DOCUMENT ? bh(c) : c, u, d = () => (u = (u ?? vh(e)) + 1, String(u));
	for (let s of l) switch (t.type) {
		case Gp.DOCUMENT: {
			let n = Sh(e, s.pathToParagraph), i = Ch(s.pathToParagraph), a = nh(t, r, o), c = n.name === "w:tc" && i === n.elements.length - 1 && a[a.length - 1]?.name !== "w:p" ? [{
				type: "element",
				name: "w:p"
			}] : [];
			n.elements.splice(i, 1, ...a, ...c);
			break;
		}
		case Gp.PARAGRAPH:
		default: {
			let c = xh(e, s.pathToParagraph), l = s, u = 0;
			do
				u = rh({
					paragraphElement: c,
					renderedParagraph: l,
					patchText: n,
					fromIndex: u,
					children: nh(t, r, o),
					keepOriginalStyles: i,
					newTrackedChangeId: d
				}), l = Hm({
					element: c,
					index: s.index,
					parent: void 0
				});
			while (a && l.text.includes(n, u));
			break;
		}
	}
	return {
		element: e,
		didFindOccurrence: !0
	};
}, nh = (e, t, n) => n(e.children.flatMap((e) => e.writtenAs ?? e).flatMap((e) => {
	let n = e.prepForXml(t);
	return n ? [mp(N(n)).elements[0]] : [];
})), rh = ({ paragraphElement: e, renderedParagraph: t, patchText: n, fromIndex: r, children: i, keepOriginalStyles: a, newTrackedChangeId: o }) => {
	let s = t.text.indexOf(n, r);
	Ym({
		paragraphElement: e,
		renderedParagraph: t,
		originalText: n,
		replacementText: eh,
		fromIndex: r
	});
	let c = Km(e, eh), l = c.slice(0, -1), u = Vm(e, l), d = c[c.length - 1], f = l.map((t, n) => Vm(e, l.slice(0, n + 1))).filter((e) => e.name === "w:sdt"), p = [...f].reverse().find(ah), m = u.elements[d], { left: h, right: g } = qm(m, eh), _ = m.elements.find((e) => e.type === "element" && e.name === "w:rPr"), y = p ? oh(p) : _, b = a && y ? i.map((e) => ph(e, y)) : i, x = _ ? v(v({}, g), {}, { elements: [_, ...g.elements] }) : g;
	return u.elements.splice(d, 1, h, ...b, x), f.forEach((e) => lh(e, b)), fh(e, l, o), s + Hm({
		element: {
			name: "w:p",
			elements: [...b]
		},
		index: 0,
		parent: void 0
	}).text.length;
}, ih = (e) => e.elements?.find((e) => e.name === "w:sdtPr"), ah = (e) => {
	var t;
	return !!((t = ih(e)) != null && (t = t.elements) != null && t.some((e) => e.name === "w:showingPlcHdr"));
}, oh = (e) => {
	var t;
	return (t = ih(e)) == null || (t = t.elements) == null ? void 0 : t.find((e) => e.name === "w:rPr");
}, sh = /* @__PURE__ */ new Set([
	"w:rPr",
	"w:t",
	"w:tab",
	"w:br"
]), ch = (e) => e.name === "w:bookmarkStart" || e.name === "w:bookmarkEnd" || e.name === "w:r" && _h(e).every((e) => sh.has(e.name)), lh = (e, t) => {
	let n = ih(e);
	if (!n?.elements) return;
	let r = n.elements.some((e) => e.name === "w:text") && !t.every(ch);
	n.elements = n.elements.filter((e) => e.name !== "w:showingPlcHdr" && e.name !== "w:dataBinding" && !(r && e.name === "w:text"));
}, uh = /* @__PURE__ */ new Set([
	"w:hyperlink",
	"w:fldSimple",
	"w:subDoc"
]), dh = /* @__PURE__ */ new Map([
	["w:ins", uh],
	["w:moveTo", uh],
	["w:hyperlink", /* @__PURE__ */ new Set(["w:hyperlink"])]
]), fh = (e, t, n) => {
	for (let r = t.length; r > 0; r--) {
		let i = Vm(e, t.slice(0, r - 1)), a = t[r - 1], o = i.elements[a], s = dh.get(o.name), c = (e) => !!s?.has(e.name);
		if (!o.elements?.some(c)) continue;
		let { elements: l } = o, u = l.flatMap((e, t) => t === 0 || c(e) || c(l[t - 1]) ? [t] : []), d = u.map((e, t) => l.slice(e, u[t + 1])), f = s === uh, p = !0, m = d.map((e) => {
			if (c(e[0])) return e[0];
			let t = f && !p ? v(v({}, o.attributes), {}, { "w:id": n() }) : o.attributes;
			return p = !1, v(v({}, o), {}, {
				attributes: t,
				elements: [...e]
			});
		});
		i.elements.splice(a, 1, ...m);
	}
}, ph = (e, t) => e.name === "w:r" ? mh(e, t) : e.elements ? v(v({}, e), {}, { elements: e.elements.map((e) => ph(e, t)) }) : e, mh = (e, t) => {
	let n = _h(e).find((e) => e.type === "element" && e.name === "w:rPr");
	if (!n) return v(v({}, e), {}, { elements: [t, ..._h(e)] });
	let r = new Set(_h(n).map((e) => e.name)), i = [..._h(t).filter((e) => !r.has(e.name)), ..._h(n)], a = v(v({}, n), {}, { elements: [...i].sort((e, t) => gh(e) - gh(t)) });
	return v(v({}, e), {}, { elements: _h(e).map((e) => e === n ? a : e) });
}, hh = /* @__PURE__ */ "w:rStyle.w:rFonts.w:b.w:bCs.w:i.w:iCs.w:caps.w:smallCaps.w:strike.w:dstrike.w:outline.w:shadow.w:emboss.w:imprint.w:noProof.w:snapToGrid.w:vanish.w:webHidden.w:color.w:spacing.w:w.w:kern.w:position.w:sz.w:szCs.w:highlight.w:u.w:effect.w:bdr.w:shd.w:fitText.w:vertAlign.w:rtl.w:cs.w:em.w:lang.w:eastAsianLayout.w:specVanish.w:oMath.w14:glow.w14:shadow.w14:reflection.w14:textOutline.w14:textFill.w14:scene3d.w14:props3d.w14:ligatures.w14:numForm.w14:numSpacing.w14:stylisticSets.w14:cntxtAlts".split("."), gh = (e) => {
	if (e.name === "w:rPrChange") return hh.length + 1;
	let t = hh.indexOf(e.name ?? "");
	return t === -1 ? hh.length : t;
}, _h = (e) => e.elements ?? [], vh = (e) => {
	let t = Number(e.attributes?.["w:id"]);
	return (e.elements ?? []).reduce((e, t) => Math.max(e, vh(t)), Number.isInteger(t) ? t : 0);
}, yh = (e, t) => e.length > t.length && t.every((t, n) => e[n] === t), bh = (e) => e.filter((t) => !e.some((e) => yh(t.pathToParagraph, e.pathToParagraph))), xh = (e, t) => {
	let n = e;
	for (let e = 1; e < t.length; e++) {
		let r = t[e];
		n = n.elements[r];
	}
	return n;
}, Sh = (e, t) => xh(e, t.slice(0, t.length - 1)), Ch = (e) => e[e.length - 1], wh = new Pf(), Th = "word/styles.xml", Eh = /* @__PURE__ */ new Set([
	"w:pStyle",
	"w:rStyle",
	"w:tblStyle",
	"w:basedOn",
	"w:next",
	"w:link"
]), Dh = (e) => String(e.attributes?.["w:styleId"]), Oh = (e) => {
	var t;
	let n = (t = e.elements) == null || (t = t.find((e) => e.name === "w:name")) == null || (t = t.attributes) == null ? void 0 : t["w:val"];
	return n === void 0 ? void 0 : String(n).toLowerCase();
}, kh = (e, t) => {
	var n;
	return e == null || (n = e.elements) == null ? void 0 : n.find((e) => e.name === t);
}, Ah = (e) => {
	var t;
	let n = Number((t = kh(e, "w:sz")) == null || (t = t.attributes) == null ? void 0 : t["w:val"]);
	return Number.isNaN(n) ? void 0 : n;
}, jh = (e) => {
	let t = e.filter((e) => e.name === "w:style"), n = t.find((e) => Dh(e) === "Normal") ?? t.find((e) => e.attributes?.["w:type"] === "paragraph" && Oh(e) === "normal"), r = e.find((e) => e.name === "w:docDefaults");
	return Ah(kh(n, "w:rPr")) ?? Ah(kh(kh(r, "w:rPrDefault"), "w:rPr"));
}, Mh = (e, t) => new Map(Object.values(Du({ document: { run: { size: t } } })).map((t) => mp(N(wh.format(t, e))).elements[0]).filter((e) => e.name === "w:style").map((e) => [Dh(e), e])), Nh = (e, t) => {
	let n = X(e.get(Th) ?? {}, "w:styles"), r = n.filter((e) => e.name === "w:style"), i = new Set(r.map(Dh)), a, o = (e) => (a ??= Mh(t(Th), jh(n)), a.get(e)), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = (e) => {
		let t = i.has(e) ? void 0 : o(e);
		if (t === void 0) return e;
		let n = r.find((e) => e.attributes?.["w:type"] === t.attributes?.["w:type"] && Oh(e) === Oh(t));
		return n === void 0 ? (s.add(e), e) : Dh(n);
	}, u = (e) => (c.has(e) || c.set(e, l(e)), c.get(e)), d = (e) => Eh.has(e.name ?? "") ? v(v({}, e), {}, { attributes: v(v({}, e.attributes), {}, { "w:val": u(String(e.attributes["w:val"])) }) }) : e.elements === void 0 ? e : v(v({}, e), {}, { elements: e.elements.map(d) });
	return {
		use: (e) => e.map(d),
		write: () => {
			let t = e.get(Th);
			if (!t) return;
			let n = X(t, "w:styles"), r = new Set(n.map(Dh));
			for (let e of s) r.has(e) || (r.add(e), n.push(d(o(e))));
		}
	};
}, Ph = {
	type: Gp.PARAGRAPH,
	children: []
}, Fh = ({ json: e, key: t, patch: n, delimiters: { start: r, end: i }, patchPlaceholder: a, renumberDrawings: o }) => {
	let s = `${r}${t}.`;
	for (let r of Ih(e, s)) {
		let e = Bh(r.elements, s, i), c = n.rows.flatMap((n, i) => {
			let s = {
				type: "element",
				name: "w:tbl",
				elements: [...i === 0 ? r.elements.map(Vh) : o(Wh(r.elements))]
			}, c = new Map(Object.entries(n).flatMap(([e, t]) => t === void 0 ? [] : [[e, t]]));
			for (let [e, n] of c) a(s, `${t}.${e}`, n);
			for (let n of e.filter((e) => !c.has(e))) a(s, `${t}.${n}`, Ph);
			return s.elements;
		});
		r.parent.elements.splice(r.parent.elements.indexOf(r.elements[0]), r.elements.length, ...c), r.table && !zh(r.table.element) && r.table.parent.elements.splice(r.table.parent.elements.indexOf(r.table.element), 1);
	}
}, Ih = (e, t) => {
	let n = $m(e, t).flatMap((t) => {
		let n = Lh(e, t.pathToParagraph);
		return n ? [n] : [];
	}), r = n.filter((e) => !n.some((t) => Rh(e.path, t.path))).filter((e, t, n) => n.findIndex((t) => t.row === e.row) === t);
	return [...new Set(r.map((e) => e.parent))].flatMap((e) => {
		let t = e.elements.filter((e) => e.name === "w:tr"), n = r.filter((t) => t.parent === e).map((e) => t.indexOf(e.row)).sort((e, t) => e - t), { table: i } = r.find((t) => t.parent === e);
		return n.reduce((e, t) => {
			let n = e[e.length - 1];
			return n?.[n.length - 1] === t - 1 ? [...e.slice(0, -1), [...n, t]] : [...e, [t]];
		}, []).map((n) => {
			let r = e.elements.indexOf(t[n[0]]), a = e.elements.indexOf(t[n[n.length - 1]]);
			return {
				parent: e,
				table: i,
				elements: e.elements.slice(r, a + 1)
			};
		});
	});
}, Lh = (e, t) => {
	let n = e, r, i;
	for (let e = 1; e < t.length; e++) {
		let a = n.elements[t[e]];
		a.name === "w:tbl" && (i = {
			element: a,
			parent: n
		}), a.name === "w:tr" && (r = {
			parent: n,
			table: i,
			row: a,
			path: t.slice(0, e + 1)
		}), n = a;
	}
	return r;
}, Rh = (e, t) => e.length > t.length && t.every((t, n) => e[n] === t), zh = (e) => (e.elements ?? []).some((e) => e.name === "w:tr" || e.name !== "w:tblPr" && e.name !== "w:tblGrid" && zh(e)), Bh = (e, t, n) => {
	let r = $m({ elements: [...e] }, t).flatMap(({ text: e }) => e.split(t).slice(1).flatMap((e) => {
		let t = e.indexOf(n);
		return t > 0 ? [e.slice(0, t)] : [];
	}));
	return [...new Set(r)];
}, Vh = (e) => JSON.parse(JSON.stringify(e)), Hh = ["w14:paraId", "w14:textId"], Uh = ["w:bookmarkStart", "w:bookmarkEnd"], Wh = (e, t) => e.filter((e) => !Uh.includes(e.name ?? "") && (t?.name !== "w:sdtPr" || e.name !== "w:id")).map((e) => v(v(v({}, e), e.attributes === void 0 ? {} : { attributes: Object.fromEntries(Object.entries(e.attributes).filter(([e]) => !Hh.includes(e))) }), e.elements === void 0 ? {} : { elements: [...Wh(e.elements, e)] })), Gh = (e) => e[0] === 255 && e[1] === 254 || e[0] === 254 && e[1] === 255, Kh = (e) => {
	let t = wf(e, "word/document.xml"), n = t === void 0 ? void 0 : [...e].find(([e]) => Yu(e, t))?.[1];
	return n === void 0 || Gh(n) ? void 0 : Ne(Df(pp(n)));
}, qh = (e, t, { start: n, end: r }, i) => {
	for (let a = e.indexOf(n, t); a !== -1; a = e.indexOf(n, a + 1)) {
		let t = e.indexOf(r, a + n.length);
		if (t === -1) return;
		let o = e.slice(a + n.length, t), s = o.trim();
		if (s !== o && i(s)) return {
			index: a,
			placeholder: e.slice(a, t + r.length),
			trimmed: `${n}${s}${r}`
		};
	}
}, Jh = (e, t, n) => {
	let r = e;
	for (let e = qh(r, 0, t, n); e !== void 0; e = qh(r, e.index + e.trimmed.length, t, n)) r = `${r.slice(0, e.index)}${e.trimmed}${r.slice(e.index + e.placeholder.length)}`;
	return r;
}, Yh = (e) => (e.elements ?? []).flatMap((e) => [...e.name === "w:p" ? [e] : [], ...Yh(e)]), Xh = (e, t, n) => {
	let r = () => Hm({
		element: e,
		index: 0,
		parent: void 0
	});
	for (let i = r(), a = qh(i.text, 0, t, n); a !== void 0; i = r(), a = qh(i.text, a.index + a.trimmed.length, t, n)) Ym({
		paragraphElement: e,
		renderedParagraph: i,
		originalText: a.placeholder,
		replacementText: a.trimmed,
		fromIndex: a.index
	});
}, Zh = (e, { delimiters: t, textKeys: n, tableRowsKeys: r, drawingKeys: i }) => {
	let a = (e) => n.has(e) || r.some((t) => e.startsWith(`${t}.`));
	for (let n of Yh(e)) Xh(n, t, a);
	let o = (e) => i.has(e);
	for (let { properties: n } of qp(e)) for (let e of ["descr", "title"]) {
		let r = n.attributes?.[e];
		r !== void 0 && (n.attributes[e] = Jh(String(r), t, o));
	}
}, Qh = (e) => e.name === "v:shapetype" && e.attributes?.id !== void 0 ? String(e.attributes.id) : void 0, $h = (e) => {
	let t = Qh(e);
	return [...t === void 0 ? [] : [t], ...(e.elements ?? []).flatMap($h)];
}, eg = (e) => {
	let t = new Set($h(e)), n = (e) => {
		let r = Qh(e);
		return r === void 0 ? [e.elements === void 0 ? e : v(v({}, e), {}, { elements: e.elements.flatMap(n) })] : t.has(r) ? [] : (t.add(r), [e]);
	};
	return (e) => e.flatMap(n);
}, tg = (e, t, { inTableRow: n }) => {
	if (t?.type === Gp.TABLE_ROWS && Array.isArray(t.rows)) for (let n of t.rows) {
		if (typeof n != "object" || !n) throw Error(`Invalid patch "${e}". Expected each of its rows to be an object of patches, by the name of their field`);
		for (let [t, r] of Object.entries(n)) r !== void 0 && tg(`${e}.${t}`, r, { inTableRow: !0 });
	}
	else if (!(t?.type === Gp.DRAWING ? !n && typeof t.patch == "function" : t?.type !== Gp.TABLE_ROWS && Array.isArray(t?.children))) throw Error(`Invalid patch "${e}". Expected { type: PatchType.PARAGRAPH or PatchType.DOCUMENT, children: [...] }, ${n ? "or { type: PatchType.TABLE_ROWS, rows: [...] }" : "{ type: PatchType.TABLE_ROWS, rows: [...] }, or a drawing patch such as ImagePatch, or ChartDataPatch from docx/charts"}`);
}, ng = new qf(), rg = new Uint8Array([255, 254]), ig = new Uint8Array([254, 255]), ag = /* @__PURE__ */ new Set([
	"w:document",
	"w:hdr",
	"w:ftr",
	"w:footnotes",
	"w:endnotes",
	"w:comments"
]), og = (e, t) => {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
};
(function() {
	var e = ip(function* ({ outputType: e, data: t, patches: n, keepOriginalStyles: r, placeholderDelimiters: i = {
		start: "{{",
		end: "}}"
	}, recursive: a = !0, trimPlaceholders: o = !1, footnotes: s, endnotes: c, numbering: l = { config: [] }, pageNumbers: u, properties: d }) {
		let f = yield dm(t), p = /* @__PURE__ */ new Map(), m = Kh(f), h = [], g = new bl({ addOverride: (e, t) => h.push({
			contentType: e,
			partName: t
		}) }, new Set([...f.keys()].filter((e) => e.startsWith("word/")).map((e) => e.slice(5)))), _ = {
			Media: new $c((e) => g.takePath("media", "image", e)),
			Numbering: new yl(l),
			Theme: m && { Colors: m },
			FootNotes: { View: { idOf: (e, t, n) => te("footnotes", e, t, n) } },
			Endnotes: { View: { idOf: (e, t, n) => te("endnotes", e, t, n) } },
			PackageParts: g
		}, y = /* @__PURE__ */ new Map(), b = [], x = [], S = !1, C = /* @__PURE__ */ new Map();
		_p(i);
		let { start: w, end: T } = i;
		for (let [e, t] of Object.entries(n)) tg(e, t, { inTableRow: !1 });
		for (let [e, t] of f) {
			let n = t.slice(0, 2);
			if (og(n, rg) || og(n, ig) || !e.endsWith(".xml") && !e.endsWith(".rels")) {
				C.set(e, t);
				continue;
			}
			let r = mp(pp(t)), i = r.elements?.find((e) => ag.has(e.name ?? ""));
			if (i && i.attributes) {
				for (let e of [
					"mc",
					"wp",
					"r",
					"w15",
					"m",
					"v",
					"o"
				]) i.attributes[`xmlns:${e}`] = uc[e];
				i.attributes["mc:Ignorable"] = `${i.attributes["mc:Ignorable"] || ""} w15`.trim();
			}
			y.set(e, r);
		}
		let E = dp([...y.values()].flatMap(up)), D = Wp([...y.values()].flatMap(Hp)), O = am([...y.values()].flatMap(im)), ee = /* @__PURE__ */ new Map(), k = (e) => {
			let t = ee.get(e);
			if (t) return t;
			let n = { Relationships: { addRelationship: (t, n, r, i) => {
				x.push({
					key: e,
					id: t,
					type: n,
					target: r,
					targetMode: i
				});
			} } };
			return ee.set(e, n), n;
		}, A = (e) => ({
			file: _,
			viewWrapper: k(e),
			stack: []
		}), j = (e, t) => {
			h.push({
				contentType: e,
				partName: t
			});
		}, M = Nh(y, A), N = Am(_.Numbering, y, {
			createContext: A,
			addContentTypeOverride: j
		}), P = bm({
			footnotes: s,
			endnotes: c
		}, y, {
			createContext: A,
			addContentTypeOverride: j,
			renumberBookmarks: E,
			renumberDrawings: D,
			renumberFitText: O,
			renumberLists: N.renumber,
			useStyles: M.use
		}), te = (e, t, n, r) => r.viewWrapper === k("word/document.xml") ? P.carry(e, t, n) : void 0;
		if (o) {
			let e = (e) => Object.entries(n).flatMap(([t, n]) => e(n.type) ? [t] : []), t = {
				delimiters: {
					start: w,
					end: T
				},
				textKeys: new Set(e((e) => e !== Gp.TABLE_ROWS && e !== Gp.DRAWING)),
				tableRowsKeys: e((e) => e === Gp.TABLE_ROWS),
				drawingKeys: new Set(e((e) => e === Gp.DRAWING))
			};
			for (let [e, n] of y) e.startsWith("word/") && !e.endsWith(".rels") && Zh(n, t);
		}
		nm({
			parts: y,
			binaryParts: C,
			file: _,
			patches: Object.entries(n).flatMap(([e, t]) => t.type === Gp.DRAWING ? [[e, t]] : []),
			delimiters: {
				start: w,
				end: T
			}
		}, A);
		let re = Object.entries(n).flatMap(([e, t]) => t.type === Gp.DRAWING ? [] : [[e, t]]), ie = [...re.filter(([, e]) => e.type === Gp.TABLE_ROWS), ...re.filter(([, e]) => e.type !== Gp.TABLE_ROWS)];
		for (let [e, t] of [...y]) {
			if (!e.startsWith("word/") || e.endsWith(".xml.rels")) continue;
			let n = A(e);
			p.set(e, n);
			let i = eg(t), o = (t, s, c) => {
				if (c.type === Gp.TABLE_ROWS) {
					Fh({
						json: t,
						key: s,
						patch: c,
						delimiters: {
							start: w,
							end: T
						},
						patchPlaceholder: o,
						renumberDrawings: D
					});
					return;
				}
				let l = [], { didFindOccurrence: u } = th({
					json: t,
					patch: v(v({}, c), {}, { children: c.children.flatMap((e) => e instanceof ao ? e.writtenAs : [e]).map((t) => {
						if (t instanceof no) {
							let { target: n, anchor: r } = po(t.options.link), i = new eo(t.options.children, Xt(), r, t.options.link);
							return l.push({
								key: e,
								id: i.linkId,
								type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
								target: n,
								targetMode: Nr.EXTERNAL
							}), i;
						}
						return t;
					}) }),
					patchText: `${w}${s}${T}`,
					context: n,
					keepOriginalStyles: r,
					recursive: a,
					renumberIds: (e) => M.use(N.renumber(P.renumber(O(E(D(i(e)))))))
				});
				u && x.push(...l);
			};
			for (let [e, n] of ie) o(t, e, n);
		}
		P.write(), N.write(), M.write();
		for (let [e, t] of y) {
			if (!e.startsWith("word/") || e.endsWith(".xml.rels")) continue;
			let n = ng.getMediaData(JSON.stringify(t), _.Media);
			n.length > 0 && (S = !0, b.push({
				key: e,
				mediaDatas: n
			}));
		}
		for (let { key: e, mediaDatas: t } of b) {
			let n = Wu(e), r = y.get(n) ?? wp();
			y.set(n, r);
			let i = Sp(r), a = ng.replace(JSON.stringify(y.get(e)), t, i);
			y.set(e, JSON.parse(a));
			for (let e = 0; e < t.length; e++) {
				let { fileName: n } = t[e];
				Cp(r, i + e, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${n}`);
			}
		}
		for (let { key: e, id: t, type: n, target: r, targetMode: i } of x) {
			let a = Wu(e), o = y.get(a) ?? wp();
			y.set(a, o), Cp(o, t, n, r, i);
		}
		u && (yield Rm(y, u, C)), d && Lp(y, C, d, { addContentTypeOverride: j });
		let ae = Qf(_, void 0);
		if (S || h.length > 0) {
			let e = y.get("[Content_Types].xml");
			if (!e) throw Error("Could not find content types file");
			S && (vp(e, "image/png", "png"), vp(e, "image/jpeg", "jpeg"), vp(e, "image/jpeg", "jpg"), vp(e, "image/bmp", "bmp"), vp(e, "image/gif", "gif"), vp(e, "image/svg+xml", "svg"));
			for (let { contentType: t, partName: n } of h) yp(e, t, n);
		}
		return mf(sf([
			...[...y].map(([e, t]) => [e, ne(t)]),
			...C,
			..._.Media.Array.map(({ data: e, fileName: t }) => [`word/media/${t}`, e]),
			...ae.map(({ path: e, data: t }) => [e, t])
		]), e, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
	});
	return function(t) {
		return e.apply(this, arguments);
	};
})();
var sg = (e) => e.startsWith("word/") && /\.(xml|rels)$/.test(e) && !e.endsWith(".xml.rels");
(function() {
	var e = ip(function* ({ data: e, placeholderDelimiters: t = {
		start: "{{",
		end: "}}"
	}, trimPlaceholders: n = !1 }) {
		_p(t);
		let r = lg(t), i = yield dm(e, sg), a = /* @__PURE__ */ new Set();
		for (let [, e] of i) {
			let t = mp(pp(e));
			[...Qm(t).map((e) => e.text), ...qp(t).flatMap(({ properties: e }) => Jp(e))].flatMap((e) => e.match(r) ?? []).map((e) => n ? e.trim() : e).filter((e) => e !== "").forEach((e) => a.add(e));
		}
		return Array.from(a);
	});
	return function(t) {
		return e.apply(this, arguments);
	};
})();
var cg = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), lg = ({ start: e, end: t }) => RegExp(`(?<=${cg(e)})(?:(?!${cg(e)}).)+?(?=${cg(t)})`, "gs"), ug = [
	"top",
	"right",
	"bottom",
	"left"
];
function dg(e) {
	let t = [], n = 0, r = "";
	for (let i of e.trim()) i === "(" && (n += 1), i === ")" && (n = Math.max(0, n - 1)), /\s/.test(i) && n === 0 ? (r && t.push(r), r = "") : r += i;
	return r && t.push(r), t;
}
function fg(e) {
	let t = [], n = 0, r = "", i = "";
	for (let a of e) r ? (a === r && (r = ""), i += a) : ((a === "\"" || a === "'") && (r = a), a === "(" && (n += 1), a === ")" && (n = Math.max(0, n - 1)), a === ";" && n === 0 ? (t.push(i), i = "") : i += a);
	return t.push(i), t;
}
function pg(e) {
	let t = /* @__PURE__ */ new Map();
	if (!e) return t;
	for (let n of fg(e)) {
		let e = n.indexOf(":");
		if (e < 0) continue;
		let r = n.slice(0, e).trim().toLowerCase(), i = n.slice(e + 1).replace(/!important\s*$/i, "").trim();
		if (r && i) {
			if (r === "margin" || r === "padding") {
				let e = dg(i);
				if (e.length < 1 || e.length > 4) continue;
				let [n, a = n, o = n, s = a] = e;
				t.set(`${r}-top`, n), t.set(`${r}-right`, a), t.set(`${r}-bottom`, o), t.set(`${r}-left`, s);
			} else if (r === "border") for (let e of ug) t.set(`border-${e}`, i);
			else t.set(r, i);
		}
	}
	return t;
}
function mg(e) {
	return pg(e.getAttribute("style"));
}
function hg(e) {
	return Math.max(0, Math.min(255, Math.round(e)));
}
function gg(e) {
	let t = e.trim();
	return t.endsWith("%") ? hg(parseFloat(t) / 100 * 255) : hg(parseFloat(t));
}
function _g(e) {
	if (e === void 0) return 1;
	let t = e.trim(), n = t.endsWith("%") ? parseFloat(t) / 100 : parseFloat(t);
	return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1;
}
function vg(e) {
	if (!e) return null;
	let t = e.trim().toLowerCase();
	if (t === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0
	};
	let n = /^#([0-9a-f]{3,8})$/.exec(t);
	if (n) {
		let e = n[1];
		if (e.length === 3 || e.length === 4) {
			let [t, n, r, i] = [...e].map((e) => parseInt(e + e, 16));
			return {
				r: t,
				g: n,
				b: r,
				a: i === void 0 ? 1 : i / 255
			};
		}
		return e.length === 6 || e.length === 8 ? {
			r: parseInt(e.slice(0, 2), 16),
			g: parseInt(e.slice(2, 4), 16),
			b: parseInt(e.slice(4, 6), 16),
			a: e.length === 8 ? parseInt(e.slice(6, 8), 16) / 255 : 1
		} : null;
	}
	let r = /^rgba?\(([^)]*)\)$/.exec(t);
	if (r) {
		let e = r[1].replace(/\//g, " ").split(/[\s,]+/).filter(Boolean);
		if (e.length < 3 || e.length > 4) return null;
		let [t, n, i] = e.slice(0, 3).map(gg);
		return [
			t,
			n,
			i
		].every((e) => Number.isFinite(e)) ? {
			r: t,
			g: n,
			b: i,
			a: _g(e[3])
		} : null;
	}
	return null;
}
function yg(e) {
	return hg(e).toString(16).padStart(2, "0").toUpperCase();
}
function bg(e, t = "FFFFFF") {
	let n = vg(e);
	if (!n || n.a === 0) return null;
	if (n.a >= 1) return yg(n.r) + yg(n.g) + yg(n.b);
	let r = vg(`#${t}`) ?? {
		r: 255,
		g: 255,
		b: 255,
		a: 1
	}, i = (e, t) => e * n.a + t * (1 - n.a);
	return yg(i(n.r, r.r)) + yg(i(n.g, r.g)) + yg(i(n.b, r.b));
}
function xg(e, t) {
	let n = vg(`#${e}`);
	if (!n) return e;
	let r = (e) => e * t + 255 * (1 - t);
	return yg(r(n.r)) + yg(r(n.g)) + yg(r(n.b));
}
var Sg = {
	px: 1,
	pt: 96 / 72,
	pc: 16,
	in: 96,
	cm: 96 / 2.54,
	mm: 96 / 25.4
};
function Cg(e, t) {
	if (!e) return null;
	let n = /^(-?(?:\d+\.?\d*|\.\d+))([a-z%]*)$/i.exec(e.trim());
	if (!n) return null;
	let r = parseFloat(n[1]);
	if (!Number.isFinite(r)) return null;
	let i = n[2].toLowerCase();
	return i === "" ? r === 0 ? 0 : null : i in Sg ? r * Sg[i] : i === "rem" ? r * t.remPx : i === "em" ? r * t.emPx : i === "%" ? t.percentOfPx === void 0 ? null : r / 100 * t.percentOfPx : null;
}
function wg(e) {
	if (!e) return null;
	let t = /^(-?(?:\d+\.?\d*|\.\d+))%$/.exec(e.trim());
	return t ? parseFloat(t[1]) : null;
}
var Tg = 96 / 72, Eg = (e) => e / Tg, Dg = (e) => e * Tg, Og = 31680, kg = (e) => Number.isFinite(e) ? Math.sign(e) * Math.min(Og, Math.round(Math.abs(e))) : 0, Z = (e) => kg(e * 15), Q = (e) => kg(e * 20), Ag = (e) => Number.isFinite(e) ? Math.min(3276, Math.max(2, Math.round(e * 2))) : 24, jg = (e) => Math.round(e * 9525);
function Mg(e, t) {
	if (!e) return null;
	let n = dg(e.toLowerCase());
	if (n.length === 0) return null;
	let r = null, i = null, a = null;
	for (let e of n) if (e === "none" || e === "hidden") i = "none";
	else if (e === "solid" || e === "dashed" || e === "dotted" || e === "double") i = e;
	else if (e === "thin") r = 1;
	else if (e === "medium") r = 3;
	else if (e === "thick") r = 5;
	else if (vg(e)) a = e;
	else {
		let n = Cg(e, t);
		if (n === null) return null;
		r = n;
	}
	if (i === "none" || r === 0) return "none";
	if (i === null) return null;
	let o = bg(a ?? "#000000");
	return o ? {
		widthPx: r ?? 3,
		style: i,
		color: `#${o.toLowerCase()}`
	} : "none";
}
var Ng = {
	serif: "Times New Roman",
	"sans-serif": "Arial",
	monospace: "Courier New",
	cursive: "Comic Sans MS",
	fantasy: "Impact"
}, Pg = /* @__PURE__ */ new Set([
	"system-ui",
	"-apple-system",
	"blinkmacsystemfont",
	"ui-sans-serif",
	"ui-serif",
	"ui-monospace",
	"ui-rounded",
	"emoji",
	"math",
	"fangsong",
	"inherit",
	"initial",
	"unset"
]);
function Fg(e) {
	if (!e) return null;
	let t = null;
	for (let n of e.split(",")) {
		let e = n.trim().replace(/^(['"])(.*)\1$/, "$2").trim();
		if (!e) continue;
		let r = e.toLowerCase();
		if (Pg.has(r)) t ??= r.includes("mono") ? "Courier New" : r.includes("serif") && !r.includes("sans") ? "Times New Roman" : "Arial";
		else if (r in Ng) t ??= Ng[r];
		else if (/^[\p{L}\p{N} _.-]+$/u.test(e)) return e.slice(0, 31);
	}
	return t;
}
function Ig(e) {
	if (typeof DOMParser > "u") throw Error("exportDocx needs a DOMParser (run it in a browser, or provide one globally).");
	let t = new DOMParser().parseFromString(`<!DOCTYPE html><html><head></head><body><template>${e}</template></body></html>`, "text/html"), n = t.body.firstElementChild;
	return n && n.content ? n.content : t.body;
}
function Lg(e) {
	return e.nodeType === 1;
}
function Rg(e) {
	return e.nodeType === 3;
}
function $(e) {
	return e.tagName.toLowerCase();
}
function zg(e) {
	let t = [];
	for (let n of Array.from(e.childNodes)) Lg(n) && t.push(n);
	return t;
}
function Bg(e, ...t) {
	for (let n of zg(e)) if (t.includes($(n))) return n;
	return null;
}
function Vg(e, t) {
	for (let n of zg(e)) {
		if (t(n)) return n;
		let e = Vg(n, t);
		if (e) return e;
	}
	return null;
}
function Hg(e, t, n = []) {
	for (let r of zg(e)) t(r) && n.push(r), Hg(r, t, n);
	return n;
}
// packages/docx/src/export/text.ts
function Ug(e) {
	return e.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "");
}
var Wg = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"tel:"
]);
function Gg(e) {
	return e.replace(/[^\x21-\x7e]+|[<>"{}|\\^`]/gu, (e) => encodeURIComponent(e));
}
function Kg(e, t) {
	let n = Ug(e).trim();
	if (!n) return null;
	let r = /^([a-z][a-z0-9+.-]*):/i.exec(n)?.[1]?.toLowerCase();
	if (r) {
		if (!Wg.has(`${r}:`)) return null;
		try {
			return {
				url: Gg(new URL(n).href),
				relative: !1
			};
		} catch {
			return null;
		}
	}
	if (t) try {
		let e = new URL(n, t);
		if (Wg.has(e.protocol)) return {
			url: Gg(e.href),
			relative: !1
		};
	} catch {}
	return {
		url: Gg(n),
		relative: !0
	};
}
// packages/docx/src/export/images.ts
var qg = (e) => Math.max(0, Math.min(1, e));
function Jg(e) {
	if (!e) return null;
	let t = e.trim().split(/\s+/).map(Number);
	if (t.length !== 4 || t.some((e) => !Number.isFinite(e))) return null;
	let n = qg(t[0]), r = qg(t[1]), i = Math.min(qg(t[2]), 1 - n), a = Math.min(qg(t[3]), 1 - r);
	return i <= 0 || a <= 0 || n === 0 && r === 0 && i === 1 && a === 1 ? null : {
		x: n,
		y: r,
		w: i,
		h: a
	};
}
function Yg(e) {
	let t = e ? parseFloat(e) : NaN;
	return Number.isFinite(t) && t > 0 ? t : 0;
}
function Xg(e) {
	return {
		src: e.getAttribute("src") ?? "",
		alt: Ug(e.getAttribute("alt") ?? ""),
		title: Ug(e.getAttribute("title") ?? ""),
		naturalWidth: Yg(e.getAttribute("width")),
		naturalHeight: Yg(e.getAttribute("height")),
		crop: Jg(e.getAttribute("data-crop"))
	};
}
async function Zg(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let t of Hg(e, (e) => $(e) === "img")) {
		let e = t.getAttribute("src");
		e && n.add(e);
	}
	await Promise.all([...n].map(async (e) => {
		let n = null;
		try {
			n = await t.options.resolveImage(e);
		} catch {
			n = null;
		}
		t.images.set(e, n && n.bytes && n.bytes.length > 0 ? n : null);
	}));
}
function Qg(e) {
	let t = e;
	return t.length >= 8 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71 ? "png" : t.length >= 3 && t[0] === 255 && t[1] === 216 && t[2] === 255 ? "jpg" : t.length >= 6 && t[0] === 71 && t[1] === 73 && t[2] === 70 && t[3] === 56 ? "gif" : t.length >= 2 && t[0] === 66 && t[1] === 77 ? "bmp" : null;
}
function $g(e, t) {
	let n = Xg(e);
	if (!n.src) return t.warnings.add("image-missing", "A picture has no source and was left out."), null;
	let r = t.images.get(n.src);
	if (!r) return t.warnings.add("image-unavailable", "A picture could not be fetched and was left out."), null;
	let i = Qg(r.bytes);
	if (!i) return t.warnings.add("image-unsupported-type", "A picture is in a format Word cannot embed (only PNG, JPEG, GIF and BMP can be) and was left out."), null;
	let a = n.naturalWidth || r.width, o = n.naturalHeight || r.height;
	if (!(a > 0) || !(o > 0)) return t.warnings.add("image-unavailable", "A picture could not be fetched and was left out."), null;
	let s = n.crop;
	return {
		source: n,
		type: i,
		bytes: r.bytes,
		naturalWidth: a,
		naturalHeight: o,
		visibleWidth: s ? s.w * a : a,
		visibleHeight: s ? s.h * o : o
	};
}
var e_ = 1;
function t_(e) {
	return e.pictures.count += 1, e.pictures.count;
}
function n_(e, t, n, r = t_(n)) {
	let i = e.source.crop;
	return new ai({
		type: e.type,
		data: e.bytes,
		transformation: {
			width: Math.max(e_, Math.round(t.widthPx * 100) / 100),
			height: Math.max(e_, Math.round(t.heightPx * 100) / 100)
		},
		altText: {
			name: `Picture ${r}`,
			description: e.source.alt,
			...e.source.title ? { title: e.source.title } : {}
		},
		...i ? { crop: {
			left: i.x * 100,
			top: i.y * 100,
			right: (1 - i.x - i.w) * 100,
			bottom: (1 - i.y - i.h) * 100
		} } : {},
		...t.floating ? { floating: t.floating } : {},
		...t.link ? { link: t.link } : {},
		...t.outline ? { outline: {
			type: "solidFill",
			solidFillType: "rgb",
			value: t.outline.color,
			width: Math.round(t.outline.widthPx * 9525)
		} } : {}
	});
}
function r_(e, t) {
	return t * e.visibleHeight / e.visibleWidth;
}
// packages/docx/src/export/styles.ts
var i_ = {
	quote: "Quote",
	code: "Code",
	codeChar: "CodeChar",
	hyperlink: "Hyperlink",
	caption: "Caption",
	listParagraph: "ListParagraph"
}, a_ = [
	2,
	1.5,
	1.17,
	1,
	.83,
	.67
], o_ = [
	16,
	14,
	12,
	12,
	10,
	10
], s_ = [
	8,
	6,
	6,
	4,
	4,
	4
], c_ = (e) => Math.round(e * 10) / 10, l_ = (e) => typeof e == "number" && Number.isFinite(e) && e > 0, u_ = (e) => typeof e == "number" && Number.isFinite(e) && e >= 0;
function d_(e, t) {
	return t ? {
		font: Fg(t.fontFamily) ?? e.font,
		sizePt: l_(t.fontSizePt) ? t.fontSizePt : e.sizePt,
		color: bg(t.color) ?? e.color,
		lineHeight: l_(t.lineHeight) ? t.lineHeight : e.lineHeight,
		bold: t.bold ?? e.bold,
		italic: t.italic ?? e.italic,
		beforePt: u_(t.spaceBeforePt) ? t.spaceBeforePt : e.beforePt,
		afterPt: u_(t.spaceAfterPt) ? t.spaceAfterPt : e.afterPt
	} : { ...e };
}
function f_(e) {
	let t = l_(e?.remPx) ? e.remPx : 16, n = d_({
		font: "Calibri",
		sizePt: c_(Eg(l_(e?.bodyPx) ? e.bodyPx : 16)),
		bold: !1,
		italic: !1,
		beforePt: 0,
		afterPt: 10
	}, e?.body), r = n.sizePt * (96 / 72), i = {};
	for (let t of [
		1,
		2,
		3,
		4,
		5,
		6
	]) i[t] = d_({
		...n,
		sizePt: c_(n.sizePt * a_[t - 1]),
		bold: !0,
		italic: !1,
		lineHeight: void 0,
		beforePt: o_[t - 1],
		afterPt: s_[t - 1]
	}, e?.headings?.[t]);
	let a = e?.blockquote?.indentPt, o = {
		...d_(n, e?.blockquote),
		indentPt: u_(a) ? a : 24
	}, s = e?.code?.fontSizePt, c = {
		font: Fg(e?.code?.fontFamily) ?? "Courier New",
		sizePt: l_(s) ? s : c_(n.sizePt * .9),
		explicitSize: l_(s)
	}, l = {
		...n,
		sizePt: c_(n.sizePt * .875),
		color: xg(n.color ?? "000000", .8),
		lineHeight: void 0,
		bold: !1,
		italic: !1,
		beforePt: c_(n.sizePt * .875 * .5),
		afterPt: n.afterPt
	};
	return {
		body: n,
		headings: i,
		link: {
			color: bg(e?.link?.color) ?? "0563C1",
			underline: e?.link?.underline ?? !0
		},
		quote: o,
		code: c,
		caption: l,
		remPx: t,
		bodyPx: r
	};
}
function p_(e) {
	return Math.max(120, Math.round(e * 240));
}
function m_(e, t) {
	return {
		...!t || t.font !== e.font ? { font: e.font } : {},
		...!t || t.sizePt !== e.sizePt ? { size: Ag(e.sizePt) } : {},
		...e.color && (!t || t.color !== e.color) ? { color: e.color } : {},
		...e.bold === (t?.bold ?? !1) ? {} : { bold: e.bold },
		...e.italic === (t?.italic ?? !1) ? {} : { italics: e.italic }
	};
}
function h_(e) {
	return { spacing: {
		before: Q(e.beforePt),
		after: Q(e.afterPt),
		line: p_(e.lineHeight ?? 1),
		lineRule: Ha.AUTO
	} };
}
function g_(e) {
	let t = (t) => ({
		run: m_(e.headings[t], e.body),
		paragraph: {
			...h_(e.headings[t]),
			keepNext: !0,
			keepLines: !0,
			outlineLevel: t - 1
		}
	});
	return {
		default: {
			document: { run: {
				font: e.body.font,
				size: Ag(e.body.sizePt)
			} },
			heading1: t(1),
			heading2: t(2),
			heading3: t(3),
			heading4: t(4),
			heading5: t(5),
			heading6: t(6),
			listParagraph: { paragraph: { contextualSpacing: !0 } },
			hyperlink: { run: {
				color: e.link.color,
				underline: { type: e.link.underline ? dn.SINGLE : dn.NONE }
			} },
			caption: {
				run: m_(e.caption, e.body),
				paragraph: {
					...h_(e.caption),
					alignment: B.CENTER
				}
			}
		},
		paragraphStyles: [
			{
				id: "Normal",
				name: "Normal",
				quickFormat: !0,
				run: m_(e.body),
				paragraph: h_(e.body)
			},
			{
				id: i_.quote,
				name: "Quote",
				basedOn: "Normal",
				next: i_.quote,
				uiPriority: 29,
				quickFormat: !0,
				run: m_(e.quote, e.body),
				paragraph: {
					...h_(e.quote),
					indent: { left: Q(e.quote.indentPt) }
				}
			},
			{
				id: i_.code,
				name: "Code",
				basedOn: "Normal",
				next: i_.code,
				link: i_.codeChar,
				uiPriority: 30,
				quickFormat: !0,
				run: {
					font: e.code.font,
					size: Ag(e.code.sizePt),
					noProof: !0
				},
				paragraph: { spacing: {
					before: Q(e.body.beforePt),
					after: Q(e.body.afterPt),
					line: 240,
					lineRule: Ha.AUTO
				} }
			}
		],
		characterStyles: [{
			id: i_.codeChar,
			name: "Code Char",
			basedOn: "DefaultParagraphFont",
			link: i_.code,
			uiPriority: 30,
			run: {
				font: e.code.font,
				...e.code.explicitSize ? { size: Ag(e.code.sizePt) } : {},
				noProof: !0
			}
		}]
	};
}
// packages/docx/src/export/inline.ts
var __ = /[֐-ࣿיִ-﷿ﹰ-ﻼ]/;
function v_(e, t, n) {
	let r = mg(e);
	if (r.size === 0) return t;
	let i = { ...t }, a = {
		emPx: Dg(t.sizePt ?? n.blockSizePt),
		remPx: n.ctx.styles.remPx
	}, o = bg(r.get("color"));
	o && (i.color = o);
	let s = bg(r.get("background-color"));
	s && (i.highlight = s);
	let c = Fg(r.get("font-family"));
	c && (i.font = c);
	let l = r.get("font-size");
	if (l) {
		let e = Cg(l, {
			...a,
			percentOfPx: a.emPx
		});
		e !== null && e > 0 && (i.sizePt = Eg(e), a.emPx = e);
	}
	let u = r.get("letter-spacing");
	if (u && u !== "normal") {
		let e = Cg(u, a);
		e !== null && (i.spacingTw = Z(e));
	}
	let d = r.get("text-transform");
	d === "uppercase" ? (i.allCaps = !0, i.transform = void 0) : d === "lowercase" || d === "capitalize" ? (i.transform = d, i.allCaps = void 0) : d === "none" && (i.allCaps = void 0, i.transform = void 0), (r.get("font-variant") ?? r.get("font-variant-caps")) === "small-caps" && (i.smallCaps = !0);
	let f = r.get("font-weight");
	f && (i.bold = f === "bold" || f === "bolder" || parseInt(f, 10) >= 600);
	let p = r.get("font-style");
	p && (i.italic = p === "italic" || p === "oblique");
	let m = r.get("text-decoration") ?? r.get("text-decoration-line");
	return m && (m.includes("underline") && (i.underline = !0), m.includes("line-through") && (i.strike = !0)), i;
}
function y_(e, t) {
	let { ctx: n } = t;
	if (e.startsWith("#")) {
		let t = e.slice(1);
		try {
			t = decodeURIComponent(t);
		} catch {}
		let r = n.bookmarks.nameFor(t);
		return r ? { anchor: r } : (n.warnings.add("link-target-missing", "A link points to an anchor that is not in the document; its text was kept without the link."), null);
	}
	let r = Kg(e, n.options.baseUrl);
	return r ? (r.relative && n.warnings.add("link-relative", "A link has a relative address, which Word resolves against the folder the document is saved in. Pass baseUrl to make such links absolute."), { external: r.url }) : (n.warnings.add("link-unsupported", "A link with an unsupported address was exported as plain text."), null);
}
function b_(e, t, n) {
	let r = $g(e, n.ctx);
	if (!r) return null;
	let i = mg(t ?? e).get("width"), a = {
		emPx: Dg(n.blockSizePt),
		remPx: n.ctx.styles.remPx,
		percentOfPx: n.block.availPx
	}, o = (i ? Cg(i, a) : null) ?? r.visibleWidth;
	o = Math.min(Math.max(o, 1), n.block.availPx);
	let s = r_(r, o), c = n.ctx.pageHeightPx * .9;
	return s > c && (o *= c / s, s = c), n_(r, {
		widthPx: o,
		heightPx: s
	}, n.ctx);
}
var x_ = {
	strong: (e) => ({
		...e,
		bold: !0
	}),
	b: (e) => ({
		...e,
		bold: !0
	}),
	em: (e) => ({
		...e,
		italic: !0
	}),
	i: (e) => ({
		...e,
		italic: !0
	}),
	u: (e) => ({
		...e,
		underline: !0
	}),
	ins: (e) => ({
		...e,
		underline: !0
	}),
	s: (e) => ({
		...e,
		strike: !0
	}),
	strike: (e) => ({
		...e,
		strike: !0
	}),
	del: (e) => ({
		...e,
		strike: !0
	}),
	code: (e) => ({
		...e,
		code: !0
	}),
	kbd: (e) => ({
		...e,
		code: !0
	}),
	samp: (e) => ({
		...e,
		code: !0
	}),
	sub: (e) => ({
		...e,
		vertical: "sub"
	}),
	sup: (e) => ({
		...e,
		vertical: "super"
	}),
	mark: (e) => ({
		...e,
		highlight: e.highlight ?? "FFFF00"
	}),
	small: (e) => e,
	span: (e) => e,
	abbr: (e) => e,
	cite: (e) => ({
		...e,
		italic: !0
	}),
	q: (e) => e,
	time: (e) => e,
	label: (e) => e,
	font: (e) => e
}, S_ = /* @__PURE__ */ new Set([
	"script",
	"style",
	"template",
	"noscript",
	"head",
	"title",
	"meta",
	"link",
	"object",
	"embed",
	"svg",
	"math",
	"iframe",
	"select",
	"textarea",
	"button",
	"input"
]);
function C_(e, t, n, r) {
	if (Rg(e)) {
		let n = Ug(e.nodeValue ?? "");
		n && r.push({
			type: "text",
			text: n,
			format: t
		});
		return;
	}
	if (!Lg(e)) return;
	let i = $(e);
	if (i === "br") {
		r.push({
			type: "break",
			format: t
		});
		return;
	}
	if (i === "img") {
		let t = b_(e, null, n);
		t && r.push({
			type: "child",
			child: t
		});
		return;
	}
	if (i === "span" && (e.getAttribute("data-kodex") === "image-crop" || e.classList.contains("kodex-crop"))) {
		let t = Vg(e, (e) => $(e) === "img");
		if (t) {
			let i = b_(t, e, n);
			i && r.push({
				type: "child",
				child: i
			});
			return;
		}
	}
	if (i === "a") {
		let i = e.getAttribute("id");
		e.getAttribute("data-kodex") === "anchor" && i && r.push({
			type: "bookmark",
			id: i
		});
		let a = e.getAttribute("href"), o = a && !n.inLink ? y_(a.trim(), n) : null;
		if (o) {
			let i = [], a = {
				...n,
				inLink: !0
			};
			for (let r of Array.from(e.childNodes)) C_(r, {
				...v_(e, t, n),
				link: !0
			}, a, i);
			r.push({
				type: "link",
				target: o,
				items: i
			});
		} else for (let i of Array.from(e.childNodes)) C_(i, v_(e, t, n), n, r);
		return;
	}
	if (S_.has(i)) {
		n.ctx.warnings.add("unknown-element", "Content the exporter does not know was reduced to its text, or left out where it had none.");
		return;
	}
	let a = x_[i];
	a || n.ctx.warnings.add("unknown-element", "Content the exporter does not know was reduced to its text, or left out where it had none.");
	let o = v_(e, a ? a(t) : t, n);
	for (let t of Array.from(e.childNodes)) C_(t, o, n, r);
}
function w_(e) {
	let t = !0, n = null, r = () => {
		n && n.text.endsWith(" ") && (n.text = n.text.slice(0, -1)), n = null;
	}, i = (e) => {
		for (let a of e) if (a.type === "text") {
			let e = a.text.replace(/[ \t\r\n\f]+/g, " ");
			t && e.startsWith(" ") && (e = e.slice(1)), a.text = e, e && (t = e.endsWith(" "), n = a);
		} else a.type === "break" ? (r(), t = !0) : a.type === "child" || a.type === "tab" ? (t = !1, n = null) : a.type === "link" && i(a.items);
	};
	i(e), r();
	let a = (e) => e.filter((e) => e.type === "text" ? e.text !== "" : e.type !== "link" || (e.items = a(e.items), e.items.length > 0));
	return a(e);
}
function T_(e) {
	return e.replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (e, t, n) => t + n.toUpperCase());
}
function E_(e, t) {
	let n = t !== void 0 && __.test(t);
	return {
		...e.link ? { style: i_.hyperlink } : e.code ? { style: i_.codeChar } : {},
		...e.bold ? { bold: !0 } : {},
		...e.italic ? { italics: !0 } : {},
		...e.underline ? { underline: { type: dn.SINGLE } } : {},
		...e.strike ? { strike: !0 } : {},
		...e.vertical === "sub" ? { subScript: !0 } : {},
		...e.vertical === "super" ? { superScript: !0 } : {},
		...e.color ? { color: e.color } : {},
		...e.highlight ? { shading: {
			type: bt.CLEAR,
			fill: e.highlight,
			color: "auto"
		} } : {},
		...e.font ? { font: e.font } : {},
		...e.sizePt ? { size: Ag(e.sizePt) } : {},
		...e.spacingTw ? { characterSpacing: e.spacingTw } : {},
		...e.allCaps ? { allCaps: !0 } : e.smallCaps ? { smallCaps: !0 } : {},
		...n ? { rightToLeft: !0 } : {}
	};
}
function D_(e, t) {
	let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
	for (let r of n) if ((e[r] ?? void 0) !== (t[r] ?? void 0)) return !1;
	return !0;
}
function O_(e, t, n, r) {
	for (let i = 0; i < e.length; i += 1) {
		let a = e[i];
		if (a.type === "text") {
			let n = a.text;
			for (; i + 1 < e.length;) {
				let t = e[i + 1];
				if (t.type !== "text" || !D_(t.format, a.format)) break;
				n += t.text, i += 1;
			}
			a.format.transform === "lowercase" && (n = n.toLowerCase()), a.format.transform === "capitalize" && (n = T_(n));
			let o = a.format.link && a.format.code && !a.format.font ? {
				...a.format,
				font: t.ctx.styles.code.font
			} : a.format;
			r.push(new H({
				...E_(o, n),
				text: n
			}));
		} else if (a.type === "break") r.push(new H({
			...E_(a.format),
			break: 1
		}));
		else if (a.type === "tab") r.push(new H({
			...E_(a.format),
			children: [new La()]
		}));
		else if (a.type === "child") r.push(a.child);
		else if (a.type === "bookmark") {
			let e = t.ctx.bookmarks.nameFor(a.id);
			e && !t.ctx.writtenBookmarks.has(a.id) && (t.ctx.writtenBookmarks.add(a.id), r.push(new ao({
				id: e,
				children: []
			})));
		} else if (a.type === "link") {
			let e = [];
			if (O_(a.items, t, !0, e), e.length === 0) continue;
			n ? r.push(...e) : "anchor" in a.target ? r.push(new to({
				anchor: a.target.anchor,
				children: e
			})) : r.push(new no({
				link: a.target.external,
				children: e
			}));
		}
	}
}
function k_(e) {
	let t = [];
	for (let n of e) {
		if (n.type === "link") {
			let e = k_(n.items);
			t.push(...e.filter((e) => e.type === "bookmark")), n.items = e.filter((e) => e.type !== "bookmark");
		}
		t.push(n);
	}
	return t;
}
function A_(e, t, n, r) {
	let i = {
		ctx: t,
		block: n,
		blockSizePt: r.blockSizePt,
		inLink: !1
	}, a = [], o = { ...r.format };
	n.runDefaults.bold && (o.bold = !0), n.runDefaults.color && !o.color && (o.color = n.runDefaults.color);
	for (let t of e) C_(t, o, i, a);
	let s = [];
	return O_(k_(w_(a)), i, !1, s), s;
}
function j_(e) {
	let t = [], n = Ug(e).replace(/\r\n?/g, "\n").split("\n");
	return n.length > 1 && n[n.length - 1] === "" && n.pop(), n.forEach((e, n) => {
		let r = e.split("	"), i = [];
		r.forEach((e, t) => {
			t > 0 && i.push(new La()), e && i.push(e);
		}), n > 0 && t.push(new H({ break: 1 })), i.length > 0 && t.push(new H({ children: i }));
	}), t;
}
// packages/docx/src/export/figure.ts
function M_(e, t, n, r) {
	let i = mg(e), a = n.styles.bodyPx, o = Math.max(1, r.availPx - r.indentLeftTw / 15), s = {
		emPx: a,
		remPx: n.styles.remPx,
		percentOfPx: o
	}, c = (e) => Math.max(0, Cg(i.get(e), s) ?? 0), l = i.get("float"), u = e.getAttribute("data-wrap") ?? (l === "left" || l === "right" ? l : "none"), d = u === "left" || u === "right" ? u : "none", f = e.getAttribute("data-align"), p = f === "center" || f === "right" ? f : "left", m = Mg(i.get("border-top") ?? i.get("border-left"), s), h = m && m !== "none" ? m.widthPx : 0, g = c("padding-left") + c("padding-right") + 2 * h, _ = t ? t.visibleWidth + g : o, v = Cg(i.get("width"), s) ?? _;
	v = Math.max(1, Math.min(v, o));
	let y = Math.max(1, v - g), b = t ? r_(t, y) : 0, x = n.pageHeightPx * .9;
	b > x && (y *= x / b, v = y + g, b = x);
	let S = d === "left" ? [
		.25,
		1.25,
		.75,
		0
	] : d === "right" ? [
		.25,
		0,
		.75,
		1.25
	] : [
		0,
		0,
		0,
		0
	], C = (e, t) => {
		let n = i.get(e), r = n && n !== "auto" ? Cg(n, s) : null;
		return Math.max(0, r ?? t * a);
	}, w = m && m !== "none" ? bg(m.color) : null;
	return {
		wrap: d,
		align: p,
		boxWidthPx: v,
		widthPx: y,
		heightPx: b,
		margin: {
			top: C("margin-top", S[0]),
			right: C("margin-right", S[1]),
			bottom: C("margin-bottom", S[2]),
			left: C("margin-left", S[3])
		},
		...m && m !== "none" && w ? { outline: {
			widthPx: m.widthPx,
			color: w
		} } : {}
	};
}
function N_(e, t, n) {
	let r = Math.max(0, Z(n.availPx) - n.indentLeftTw - Z(e.boxWidthPx)), i = n.indentLeftTw + (t === "center" ? Math.round(r / 2) : t === "right" ? r : 0), a = t === "center" ? r - Math.round(r / 2) : t === "left" ? r : 0;
	return {
		...i ? { left: i } : {},
		...a ? { right: a } : {}
	};
}
var P_ = {
	left: B.LEFT,
	center: B.CENTER,
	right: B.RIGHT
}, F_ = {
	line: 240,
	lineRule: Ha.AUTO
};
function I_(e, t, n) {
	let r = Vg(e, (e) => $(e) === "img"), i = Bg(e, "figcaption"), a = r ? $g(r, t) : null;
	r || t.warnings.add("unknown-element", "Content the exporter does not know was reduced to its text, or left out where it had none.");
	let o = M_(e, a, t, n), s = !!i && (i.textContent ?? "").trim() !== "", c, l = (r ? Vg(e, (e) => $(e) === "a" && e.hasAttribute("href") && !!Vg(e, (e) => e === r)) : null)?.getAttribute("href")?.trim();
	if (l) {
		let e = l.startsWith("#") ? null : Kg(l, t.options.baseUrl);
		e && !e.relative ? c = e.url : t.warnings.add("figure-link-dropped", "A picture links to an address that cannot be attached to a picture in Word; the link was left out.");
	}
	let u = (e) => ({
		kind: "paragraph",
		options: {
			style: i_.caption,
			...e
		},
		children: A_(Array.from(i.childNodes), t, {
			...n,
			runDefaults: {}
		}, { blockSizePt: t.styles.caption.sizePt }),
		styleBeforeTw: Q(t.styles.caption.beforePt),
		styleAfterTw: Q(t.styles.caption.afterPt),
		hostsFloats: !1
	}), d = a ? t_(t) : 0, f = (e) => n_(a, {
		widthPx: o.widthPx,
		heightPx: o.heightPx,
		floating: e,
		link: c,
		outline: o.outline
	}, t, d), p = (e) => {
		let r = [];
		if (a && r.push({
			kind: "paragraph",
			options: {
				alignment: P_[e],
				spacing: {
					...F_,
					...s ? { after: 0 } : {}
				},
				...n.indentLeftTw ? { indent: { left: n.indentLeftTw } } : {},
				...s ? { keepNext: !0 } : {}
			},
			children: [f()],
			styleBeforeTw: Q(t.styles.body.beforePt),
			styleAfterTw: Q(t.styles.body.afterPt),
			hostsFloats: !1
		}), s) {
			let t = N_(o, e, n);
			r.push(u(Object.keys(t).length ? { indent: t } : {}));
		}
		return r;
	};
	if (o.wrap === "none" || !a) return p(o.align);
	let m = o.wrap;
	if (s) {
		if (n.tableDepth > 0) return p(m);
		let e = {
			type: "absolute",
			position: {
				x: m === "left" ? 0 : Math.max(0, Z(n.availPx) - Z(o.boxWidthPx)),
				y: Math.max(1, Z(o.margin.top))
			},
			width: Z(o.boxWidthPx),
			anchor: {
				horizontal: So.TEXT,
				vertical: So.TEXT
			},
			wrap: Co.AROUND,
			space: {
				horizontal: Z(m === "left" ? o.margin.right : o.margin.left),
				vertical: Z(o.margin.bottom)
			}
		};
		return [{
			kind: "paragraph",
			options: {
				frame: e,
				alignment: B.CENTER,
				spacing: {
					...F_,
					before: 0,
					after: 0
				},
				keepNext: !0
			},
			children: [f()],
			styleBeforeTw: 0,
			styleAfterTw: 0,
			hostsFloats: !1
		}, u({
			frame: e,
			spacing: { after: 0 }
		})];
	}
	let h = {
		horizontalPosition: {
			relative: bn.COLUMN,
			align: m === "left" ? ft.LEFT : ft.RIGHT
		},
		verticalPosition: {
			relative: xn.PARAGRAPH,
			offset: jg(o.margin.top)
		},
		wrap: {
			type: Sr.SQUARE,
			side: Cr.BOTH_SIDES
		},
		margins: {
			top: jg(o.margin.top),
			bottom: jg(o.margin.bottom),
			left: jg(o.margin.left),
			right: jg(o.margin.right)
		},
		allowOverlap: !1,
		zIndex: d
	};
	return [{
		kind: "float",
		anchored: () => f(h),
		inline: () => p(m)[0]
	}];
}
var L_ = {
	disc: "•",
	circle: "◦",
	square: "▪"
}, R_ = "Segoe UI Symbol", z_ = {
	decimal: K.DECIMAL,
	"lower-alpha": K.LOWER_LETTER,
	"lower-latin": K.LOWER_LETTER,
	"upper-alpha": K.UPPER_LETTER,
	"upper-latin": K.UPPER_LETTER,
	"lower-roman": K.LOWER_ROMAN,
	"upper-roman": K.UPPER_ROMAN
};
function B_(e) {
	return z_[e] ?? null;
}
function V_(e) {
	return e === 0 ? L_.disc : e === 1 ? L_.circle : L_.square;
}
function H_(e, t) {
	let n = { indent: {
		left: 720 * (t + 1),
		hanging: 360
	} };
	return e.kind === "ordered" ? {
		level: t,
		format: e.marker,
		text: `%${t + 1}.`,
		start: e.start,
		alignment: B.LEFT,
		style: { paragraph: n }
	} : {
		level: t,
		format: K.BULLET,
		text: e.marker,
		alignment: B.LEFT,
		style: e.kind === "task" ? {
			paragraph: n,
			run: { font: R_ }
		} : { paragraph: n }
	};
}
var U_ = class {
	byKey = /* @__PURE__ */ new Map();
	unique = 0;
	instanceFor(e, t = {}) {
		let n = W_(e), r = JSON.stringify(n.map((e) => [
			e.kind,
			e.marker,
			e.start
		]));
		t.unique && (r += `#${this.unique += 1}`);
		let i = this.byKey.get(r);
		if (i || (i = {
			reference: `kodex-list-${this.byKey.size + 1}`,
			levels: n,
			instances: 0
		}, this.byKey.set(r, i)), t.shared) return i.instances = 1, {
			reference: i.reference,
			instance: 0
		};
		let a = i.instances;
		return i.instances += 1, {
			reference: i.reference,
			instance: a
		};
	}
	get size() {
		return this.byKey.size;
	}
	toOptions() {
		return { config: [...this.byKey.values()].map((e) => ({
			reference: e.reference,
			levels: e.levels.map((e, t) => H_(e, t))
		})) };
	}
};
function W_(e) {
	let t = e.slice(0, 9);
	for (; t.length < 9;) {
		let e = t[t.length - 1] ?? {
			kind: "bullet",
			marker: L_.disc,
			start: 1
		};
		t.push(e.kind === "bullet" ? {
			...e,
			marker: V_(t.length)
		} : {
			...e,
			start: 1
		});
	}
	return t;
}
// packages/docx/src/export/table-style.ts
var G_ = (e, t) => ({
	widthPx: e,
	style: "solid",
	color: t
}), K_ = (e) => e.rowIndex === 0, q_ = (e) => e.rowIndex === e.rowCount - 1, J_ = (e) => e.rowIndex % 2 == 1, Y_ = (e) => e.rowIndex % 2 == 0 && e.rowIndex > 0, X_ = [
	{
		specificity: [2, 2],
		matches: (e) => e.style === "grid",
		set: { border: G_(1, "#b8bec9") }
	},
	{
		specificity: [2, 2],
		matches: (e) => e.style === "lines",
		set: { borderBottom: G_(1, "#c9ced8") }
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.style === "lines" && K_(t),
		set: { borderTop: G_(2, "#4b5565") }
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.style === "lines" && q_(t),
		set: { borderBottom: G_(2, "#4b5565") }
	},
	{
		specificity: [2, 2],
		matches: (e) => e.style === "minimal",
		set: { borderBottom: G_(1, "#dfe3ea") }
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.headerRow && K_(t),
		set: { bold: !0 }
	},
	{
		specificity: [4, 2],
		matches: (e, t) => (e.style === "grid" || e.style === "minimal") && e.headerRow && K_(t),
		set: { background: "#eef1f5" }
	},
	{
		specificity: [4, 2],
		matches: (e, t) => e.style === "lines" && e.headerRow && K_(t),
		set: { borderBottom: G_(1.5, "#4b5565") }
	},
	{
		specificity: [2, 2],
		matches: (e) => e.style === "accent",
		set: { border: G_(1, "#c3d0e6") }
	},
	{
		specificity: [4, 2],
		matches: (e, t) => e.style === "accent" && e.headerRow && K_(t),
		set: {
			background: "#1f4e8c",
			color: "#ffffff"
		}
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.bandedRows && J_(t),
		set: { background: "#f4f6f9" }
	},
	{
		specificity: [4, 2],
		matches: (e, t) => e.style === "accent" && e.bandedRows && J_(t),
		set: { background: "#e9eff8" }
	},
	{
		specificity: [4, 2],
		matches: (e, t) => e.headerRow && e.bandedRows && J_(t),
		set: { background: null }
	},
	{
		specificity: [5, 2],
		matches: (e, t) => e.headerRow && e.bandedRows && Y_(t),
		set: { background: "#f4f6f9" }
	},
	{
		specificity: [6, 2],
		matches: (e, t) => e.style === "accent" && e.headerRow && e.bandedRows && Y_(t),
		set: { background: "#e9eff8" }
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.firstColumn && t.firstInRow,
		set: { bold: !0 }
	},
	{
		specificity: [3, 2],
		matches: (e, t) => e.totalRow && q_(t),
		set: {
			bold: !0,
			borderTop: G_(2, "#4b5565")
		}
	}
];
function Z_(e) {
	let t = {};
	return e.border && (t["border-top"] = e.border, t["border-right"] = e.border, t["border-bottom"] = e.border, t["border-left"] = e.border), e.borderTop && (t["border-top"] = e.borderTop), e.borderBottom && (t["border-bottom"] = e.borderBottom), e.background !== void 0 && (t.background = e.background), e.color && (t.color = e.color), e.bold && (t.bold = !0), t;
}
function Q_(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of X_) if (r.matches(e, t)) for (let [e, t] of Object.entries(Z_(r.set))) {
		let i = n.get(e);
		(!i || r.specificity[0] > i.specificity[0] || r.specificity[0] === i.specificity[0] && r.specificity[1] >= i.specificity[1]) && n.set(e, {
			value: t,
			specificity: r.specificity
		});
	}
	let r = {
		borders: {},
		bold: n.has("bold")
	};
	for (let e of [
		"top",
		"right",
		"bottom",
		"left"
	]) {
		let t = n.get(`border-${e}`)?.value;
		t && typeof t == "object" && (r.borders[e] = { ...t });
	}
	let i = n.get("background")?.value;
	typeof i == "string" && (r.background = i);
	let a = n.get("color")?.value;
	return typeof a == "string" && (r.color = a), r;
}
function $_(e) {
	let t = e.getAttribute("data-table-style");
	return {
		style: t === "grid" || t === "lines" || t === "minimal" || t === "accent" ? t : null,
		headerRow: e.hasAttribute("data-header-row"),
		bandedRows: e.hasAttribute("data-banded-rows"),
		firstColumn: e.hasAttribute("data-first-column"),
		totalRow: e.hasAttribute("data-total-row")
	};
}
var e1 = {
	double: 4,
	solid: 3,
	dashed: 2,
	dotted: 1
};
function t1(e, t) {
	return e ? t ? t.widthPx > e.widthPx ? t : t.widthPx < e.widthPx ? e : e1[t.style] > e1[e.style] ? t : e : e : t;
}
// packages/docx/src/export/table.ts
var n1 = 63, r1 = [
	"top",
	"right",
	"bottom",
	"left"
];
function i1(e, t) {
	let n = parseInt(e.getAttribute(t) ?? "", 10);
	return Number.isFinite(n) && n > 1 ? n : 1;
}
function a1(e) {
	let t = [];
	for (let n of zg(e)) {
		let e = $(n);
		e === "tr" ? t.push(n) : (e === "tbody" || e === "thead" || e === "tfoot") && t.push(...zg(n).filter((e) => $(e) === "tr"));
	}
	return t;
}
function o1(e) {
	let t = $(e);
	return t === "td" || t === "th";
}
function s1(e) {
	let t = bg(e.color) ?? "auto", n = e.widthPx * 6;
	return e.style === "double" ? {
		style: Qe.DOUBLE,
		size: Math.min(96, Math.max(2, Math.round(n / 3))),
		color: t
	} : {
		style: e.style === "dashed" ? Qe.DASHED : e.style === "dotted" ? Qe.DOTTED : Qe.SINGLE,
		size: Math.min(96, Math.max(2, Math.round(n))),
		color: t
	};
}
var c1 = {
	style: Qe.NONE,
	size: 0,
	color: "auto"
};
function l1(e, t, n, r) {
	let i = a1(e), a = t.styles.bodyPx, o = {
		emPx: a,
		remPx: t.styles.remPx
	}, s = i.map(() => []), c = [], l = $_(e);
	i.forEach((e, n) => {
		let r = 0;
		zg(e).filter(o1).forEach((e, a) => {
			for (; s[n][r];) r += 1;
			if (r >= n1) {
				t.warnings.add("table-too-wide", "A table has more columns than Word allows (63); the extra cells were left out.");
				return;
			}
			let u = Math.min(i1(e, "colspan"), n1 - r), d = Math.min(i1(e, "rowspan"), i.length - n), f = mg(e), p = Q_(l, {
				rowIndex: n,
				rowCount: i.length,
				firstInRow: a === 0
			}), m = { ...p.borders };
			for (let e of r1) {
				let t = Mg(f.get(`border-${e}`), {
					...o,
					percentOfPx: void 0
				});
				t === "none" ? delete m[e] : t && (m[e] = t);
			}
			let h = p.background ? bg(p.background) ?? void 0 : void 0, g = f.get("background-color") ?? f.get("background");
			g && vg(g) && (h = bg(g) ?? void 0);
			let _ = {
				el: e,
				row: n,
				col: r,
				rowSpan: d,
				colSpan: u,
				style: f,
				borders: m,
				background: h,
				color: bg(f.get("color")) ?? (p.color ? bg(p.color) : null) ?? void 0,
				bold: p.bold || $(e) === "th"
			};
			c.push(_);
			for (let e = n; e < n + d; e += 1) for (let t = r; t < r + u; t += 1) s[e][t] ??= _;
			r += u;
		});
	});
	let u = Math.max(1, ...s.map((e) => e.length));
	if (i.length === 0) return [];
	let d = mg(e), f = Math.max(1, n.availPx - n.indentLeftTw / 15), p = Cg(d.get("width"), {
		...o,
		percentOfPx: f
	}), m = p !== null && p > 0 ? Math.min(p, f) : null, h = wg(d.get("width")), g = m !== null && h !== null && h > 0, _ = Bg(e, "colgroup"), v = _ ? zg(_).filter((e) => $(e) === "col") : [], y = null, b = !1;
	if (v.length === u) {
		let e = v.map((e) => mg(e).get("width")), t = e.map((e) => wg(e)), n = e.map((e) => Cg(e, o));
		t.every((e) => e !== null && e > 0) ? y = t : n.every((e) => e !== null && e > 0) && (y = n, b = !0);
	}
	if (!y) {
		let e = [];
		for (let t of c) {
			let n = (t.el.getAttribute("data-colwidth") ?? "").split(",").map((e) => parseFloat(e));
			n.length === t.colSpan && n.forEach((n, r) => {
				Number.isFinite(n) && n > 0 && (e[t.col + r] ??= n);
			});
		}
		e.length === u && Array.from(e).every((e) => e > 0) && (y = e, b = !0);
	}
	m === null && y && b && (m = Math.min(y.reduce((e, t) => e + t, 0), f));
	let x = m === null, S = m ?? f;
	y ??= Array(u).fill(1);
	let C = y.reduce((e, t) => e + t, 0), w = Z(S), T = 0, E = y.map((e) => Math.round((T += e) / C * w)), D = E.map((e, t) => e - (E[t - 1] ?? 0));
	D.some((e) => e < 20) && (D = D.map((e) => Math.max(20, e)));
	let O = D.reduce((e, t) => e + t, 0), ee = Z(n.tableDepth === 0 ? t.textWidthPx : n.availPx), k = (e, t) => Math.min(5e3, Math.max(0, Math.round(e / t * 5e3))), A = D.map((e, t) => D.slice(0, t).reduce((e, t) => e + t, 0)), j = x ? {
		size: 0,
		type: W.AUTO
	} : g ? {
		size: Math.max(1, k(O, ee)) / 50,
		type: W.PERCENTAGE
	} : {
		size: O,
		type: W.DXA
	}, M = (e, t) => {
		let n = A[e], r = D.slice(e, e + t).reduce((e, t) => e + t, 0);
		return x ? {
			size: 0,
			type: W.AUTO
		} : g ? {
			size: Math.max(1, k(n + r, O) - k(n, O)) / 50,
			type: W.PERCENTAGE
		} : {
			size: r,
			type: W.DXA
		};
	}, N = s.map((e, t) => Array.from({ length: u }, (n, r) => {
		let i = e[r];
		return i ? {
			...i.row === t ? { top: i.borders.top } : {},
			...i.row + i.rowSpan - 1 === t ? { bottom: i.borders.bottom } : {},
			...i.col === r ? { left: i.borders.left } : {},
			...i.col + i.colSpan - 1 === r ? { right: i.borders.right } : {}
		} : {};
	}));
	for (let e = 0; e < i.length; e += 1) for (let t = 0; t < u; t += 1) {
		if (e + 1 < i.length && s[e][t] !== s[e + 1][t]) {
			let n = t1(N[e][t].bottom, N[e + 1][t].top);
			N[e][t].bottom = n, N[e + 1][t].top = n;
		}
		if (t + 1 < u && s[e][t] !== s[e][t + 1]) {
			let n = t1(N[e][t].right, N[e][t + 1].left);
			N[e][t].right = n, N[e][t + 1].left = n;
		}
	}
	let P = {
		top: .4 * a,
		right: .6 * a,
		bottom: .4 * a,
		left: .6 * a
	}, te = (e, i) => {
		let a = e.row === i, s = N[i][e.col], c = N[i][e.col + e.colSpan - 1], l = {};
		s.top && (l.top = s1(s.top)), s.left && (l.left = s1(s.left)), s.bottom && (l.bottom = s1(s.bottom)), c.right && (l.right = s1(c.right));
		let u = {};
		for (let t of r1) {
			let n = Cg(e.style.get(`padding-${t}`), {
				...o,
				percentOfPx: void 0
			});
			n !== null && n >= 0 && (u[t] = n);
		}
		let d = D.slice(e.col, e.col + e.colSpan).reduce((e, t) => e + t, 0), f = Math.max(16, d / 15 - (u.left ?? P.left) - (u.right ?? P.right)), p;
		if (a) {
			let i = {
				availPx: f,
				indentLeftTw: 0,
				paragraphStyle: "Normal",
				listDepth: 0,
				runDefaults: {
					...e.bold ? { bold: !0 } : {},
					...e.color ? { color: e.color } : {}
				},
				tableDepth: n.tableDepth + 1
			};
			p = r.finalize(r.convertBlocks(Array.from(e.el.childNodes), t, i), t, { cell: !0 });
		} else p = r.finalize([], t, { cell: !0 });
		let m = e.style.get("vertical-align");
		return new Ns({
			children: p,
			width: M(e.col, e.colSpan),
			...e.colSpan > 1 ? { columnSpan: e.colSpan } : {},
			...e.rowSpan > 1 ? { verticalMerge: a ? Es.RESTART : Es.CONTINUE } : {},
			...Object.keys(l).length > 0 ? { borders: l } : {},
			...e.background ? { shading: {
				type: bt.CLEAR,
				fill: e.background,
				color: "auto"
			} } : {},
			...Object.keys(u).length > 0 ? { margins: {
				marginUnitType: W.DXA,
				...u.top === void 0 ? {} : { top: Z(u.top) },
				...u.bottom === void 0 ? {} : { bottom: Z(u.bottom) },
				...u.left === void 0 ? {} : { left: Z(u.left) },
				...u.right === void 0 ? {} : { right: Z(u.right) }
			} } : {},
			...m === "middle" ? { verticalAlign: jo.CENTER } : m === "bottom" ? { verticalAlign: jo.BOTTOM } : m === "top" ? { verticalAlign: jo.TOP } : {}
		});
	}, ne = zg(i[0]).filter(o1), re = i.length > 1 && ne.length > 0 && ne.every((e) => $(e) === "th" && i1(e, "rowspan") === 1), ie = i.map((e, n) => {
		let i = [];
		for (let e = 0; e < u;) {
			let a = s[n][e];
			a ? (i.push(te(a, n)), e = a.col + a.colSpan) : (i.push(new Ns({
				children: r.finalize([], t, { cell: !0 }),
				width: M(e, 1)
			})), e += 1);
		}
		let a = Cg(mg(e).get("height"), o);
		return new rc({
			children: i,
			...n === 0 && re ? { tableHeader: !0 } : {},
			...a !== null && a > 0 ? { height: {
				value: Z(a),
				rule: Xs.ATLEAST
			} } : {}
		});
	}), ae = e.getAttribute("data-align"), F = ae === "center" || ae === "right" ? ae : d.get("margin-left") === "auto" ? d.get("margin-right") === "auto" ? "center" : "right" : "left", oe = [{
		kind: "table",
		table: new ic({
			rows: ie,
			width: j,
			columnWidths: D,
			layout: x ? Us.AUTOFIT : Us.FIXED,
			...F === "center" ? { alignment: B.CENTER } : F === "right" ? { alignment: B.RIGHT } : {},
			...n.indentLeftTw > 0 && F === "left" ? { indent: {
				size: n.indentLeftTw,
				type: W.DXA
			} } : {},
			borders: {
				top: c1,
				bottom: c1,
				left: c1,
				right: c1,
				insideHorizontal: c1,
				insideVertical: c1
			},
			margins: {
				marginUnitType: W.DXA,
				top: Z(P.top),
				bottom: Z(P.bottom),
				left: Z(P.left),
				right: Z(P.right)
			}
		})
	}], I = Bg(e, "caption");
	if (I && (I.textContent ?? "").trim() !== "") {
		let e = {};
		if (!x) {
			let t = Math.max(0, Z(n.availPx) - n.indentLeftTw - O), r = n.indentLeftTw + (F === "center" ? Math.round(t / 2) : F === "right" ? t : 0), i = F === "center" ? t - Math.round(t / 2) : F === "left" ? t : 0;
			r && (e.left = r), i && (e.right = i);
		}
		let r = {
			kind: "paragraph",
			options: {
				style: i_.caption,
				...Object.keys(e).length > 0 ? { indent: e } : {}
			},
			children: A_(Array.from(I.childNodes), t, {
				...n,
				runDefaults: {}
			}, { blockSizePt: t.styles.caption.sizePt }),
			styleBeforeTw: Q(t.styles.caption.beforePt),
			styleAfterTw: Q(t.styles.caption.afterPt),
			hostsFloats: !1,
			caption: !0
		};
		oe.push(r);
	}
	return oe;
}
// packages/docx/src/export/blocks.ts
var u1 = {
	h1: 1,
	h2: 2,
	h3: 3,
	h4: 4,
	h5: 5,
	h6: 6
}, d1 = [
	Wa.HEADING_1,
	Wa.HEADING_2,
	Wa.HEADING_3,
	Wa.HEADING_4,
	Wa.HEADING_5,
	Wa.HEADING_6
], f1 = {
	left: B.LEFT,
	center: B.CENTER,
	right: B.RIGHT,
	justify: B.JUSTIFIED
}, p1 = /* @__PURE__ */ new Set([
	"div",
	"section",
	"article",
	"main",
	"header",
	"footer",
	"aside",
	"nav",
	"center",
	"tbody",
	"thead",
	"tfoot",
	"tr",
	"td",
	"th",
	"li",
	"dl",
	"dt",
	"dd",
	"figcaption",
	"summary",
	"address",
	"form",
	"fieldset"
]), m1 = /* @__PURE__ */ new Set([
	"script",
	"style",
	"template",
	"noscript",
	"head",
	"title",
	"meta",
	"link",
	"object",
	"embed",
	"svg",
	"math",
	"caption",
	"colgroup",
	"col"
]), h1 = /* @__PURE__ */ new Set(/* @__PURE__ */ "a.abbr.b.br.cite.code.del.em.font.i.img.ins.kbd.label.mark.q.s.samp.small.span.strike.strong.sub.sup.time.u".split(".")), g1 = "Content the exporter does not know was reduced to its text, or left out where it had none.";
function _1(e) {
	return {
		availPx: e.pageWidthPx,
		indentLeftTw: 0,
		paragraphStyle: "Normal",
		listDepth: 0,
		runDefaults: {},
		tableDepth: 0
	};
}
function v1(e, t, n) {
	return n ? e.styles.headings[n] : t.paragraphStyle === "Quote" ? e.styles.quote : e.styles.body;
}
function y1(e = {}, t = []) {
	return {
		kind: "paragraph",
		options: e,
		children: t,
		styleBeforeTw: 0,
		styleAfterTw: 0,
		hostsFloats: !1
	};
}
function b1(e, t, n, r = {}) {
	let i = v1(t, n, r.heading), a = e ? mg(e) : /* @__PURE__ */ new Map(), o = {
		emPx: Dg(i.sizePt),
		remPx: t.styles.remPx,
		percentOfPx: n.availPx
	}, s = {}, c = 0;
	r.heading ? s.heading = d1[r.heading - 1] : r.numbering || n.paragraphStyle === "ListParagraph" ? s.style = i_.listParagraph : n.paragraphStyle === "Quote" && (s.style = i_.quote, c = Q(t.styles.quote.indentPt));
	let l = e?.getAttribute("dir")?.toLowerCase() === "rtl";
	l && (s.bidirectional = !0);
	let u = a.get("text-align");
	u && f1[u] && (s.alignment = f1[u]);
	let d = (e) => Math.max(0, Cg(a.get(e), o) ?? 0), f = n.indentLeftTw + Z(d("margin-left")), p = Z(d("margin-right")), m = l ? p : f, h = l ? f : p, g = Z(Cg(a.get("text-indent"), o) ?? 0), _ = {};
	if (r.numbering) {
		let e = m + 720 * (r.numbering.level + 1);
		e !== r.numbering.providedLeftTw && (_.left = e, _.hanging = 360), s.numbering = {
			reference: r.numbering.reference,
			level: r.numbering.level,
			instance: r.numbering.instance
		};
	} else m !== c && (_.left = m), g > 0 && (_.firstLine = g), g < 0 && (_.hanging = -g);
	h !== 0 && (_.right = h), Object.keys(_).length > 0 && (s.indent = _);
	let v = {}, y = Cg(a.get("margin-top"), o);
	y !== null && y >= 0 && (v.before = Z(y));
	let b = Cg(a.get("margin-bottom"), o);
	b !== null && b >= 0 && (v.after = Z(b));
	let x = a.get("line-height");
	if (x && x !== "normal") {
		let e = /^(\d*\.?\d+)(%|em)?$/.exec(x);
		if (e) {
			let t = parseFloat(e[1]) / (e[2] === "%" ? 100 : 1);
			t > 0 && (v.line = p_(t), v.lineRule = Ha.AUTO);
		} else {
			let e = Cg(x, o);
			e !== null && e > 0 && (v.line = Z(e), v.lineRule = Ha.EXACT);
		}
	}
	Object.keys(v).length > 0 && (s.spacing = v);
	let S = bg(a.get("background-color"));
	return S && (s.shading = {
		type: bt.CLEAR,
		fill: S,
		color: "auto"
	}), {
		kind: "paragraph",
		options: s,
		children: A_(r.nodes ?? (e ? Array.from(e.childNodes) : []), t, n, {
			blockSizePt: i.sizePt,
			format: r.bold ? { bold: !0 } : void 0
		}),
		styleBeforeTw: Q(i.beforePt),
		styleAfterTw: Q(i.afterPt),
		hostsFloats: !0
	};
}
function x1(e) {
	return e.getAttribute("data-type") === "taskList" ? "task" : "normal";
}
var S1 = {
	a: "lower-alpha",
	A: "upper-alpha",
	i: "lower-roman",
	I: "upper-roman",
	1: "decimal"
};
function C1(e, t, n) {
	if (x1(e) === "task") return {
		kind: "task",
		marker: "☐",
		start: 1
	};
	let r = mg(e).get("list-style-type");
	if ($(e) === "ol") {
		let t = r ?? S1[e.getAttribute("type") ?? ""] ?? "decimal", i = B_(t);
		i ||= (n?.warnings.add("list-style-unsupported", "A list numbering style Word does not have was exported as a, b, c."), B_(t.startsWith("upper") ? "upper-alpha" : "lower-alpha"));
		let a = parseInt(e.getAttribute("start") ?? "", 10);
		return {
			kind: "ordered",
			marker: i,
			start: Number.isFinite(a) && a >= 0 ? a : 1
		};
	}
	return {
		kind: "bullet",
		marker: r && L_[r] || V_(t),
		start: 1
	};
}
function w1(e, t) {
	return !!e && e.kind === t.kind && e.marker === t.marker && e.start === t.start;
}
function T1(e) {
	let t = $(e);
	return t === "ul" || t === "ol";
}
function E1(e) {
	return zg(e).filter((e) => $(e) === "li");
}
function D1(e, t, n, r) {
	if (!(t >= 9)) {
		r[t] ??= C1(e, t, null);
		for (let i of E1(e)) for (let e of zg(i)) T1(e) && x1(e) === n && D1(e, t + 1, n, r);
	}
}
function O1(e, t, n, r) {
	let i = x1(e), a = C1(e, t, null), o = [];
	for (let e = 0; e < t; e += 1) o[e] = r.listTree?.levels[e] ?? a;
	D1(e, t, i, o);
	let s = o.map((e) => e ?? a), c = r.indentLeftTw - 720 * t;
	if (i === "task") {
		let e = s.map((e) => e.kind === "task" ? {
			...e,
			marker: "☑"
		} : e);
		return {
			family: i,
			levels: s,
			instance: n.numbering.instanceFor(s, { shared: !0 }),
			checkedInstance: n.numbering.instanceFor(e, { shared: !0 }),
			baseTw: c
		};
	}
	let l = s.slice(t).some((e) => e.kind === "ordered");
	return {
		family: i,
		levels: s,
		instance: n.numbering.instanceFor(s, l ? { unique: t > 0 } : { shared: !0 }),
		baseTw: c
	};
}
function k1(e, t, n) {
	let r = n.listDepth;
	r >= 9 && (t.warnings.add("list-too-deep", "Word lists have nine levels; deeper items were placed on the ninth."), r = 8);
	let i = C1(e, r, t), a = n.listTree, o = a && n.listDepth < 9 && a.family === x1(e) && w1(a.levels[r], i) ? a : O1(e, r, t, n), s = [], c = 720 * (r + 1), l = {
		...n,
		indentLeftTw: o.baseTw + c,
		paragraphStyle: "ListParagraph",
		listDepth: r + 1,
		listTree: o
	}, u = {
		...l,
		indentLeftTw: o.baseTw
	};
	for (let n of E1(e)) {
		let e = {
			...o.family === "task" && n.getAttribute("data-checked") === "true" && o.checkedInstance ? o.checkedInstance : o.instance,
			level: r,
			providedLeftTw: c
		}, i = Array.from(n.childNodes), a = i.findIndex((e) => Lg(e) && !h1.has($(e))), d = i.slice(0, a < 0 ? i.length : a), f = a < 0 ? null : i[a], p;
		d.some((e) => Lg(e) || (e.nodeValue ?? "").trim() !== "") ? (p = a < 0 ? [] : i.slice(a), s.push(b1(null, t, u, {
			numbering: e,
			nodes: d
		}))) : f && ($(f) === "p" || $(f) in u1) ? (p = i.slice(a + 1), s.push(b1(f, t, u, { numbering: e }))) : (p = a < 0 ? [] : i.slice(a), s.push(b1(null, t, u, {
			numbering: e,
			nodes: []
		}))), s.push(...R1(p, t, l));
	}
	if (n.listDepth === 0) {
		let e = s[s.length - 1];
		e?.kind === "paragraph" && e.options.style === i_.listParagraph && e.options.spacing?.after === void 0 && (e.options.spacing = {
			...e.options.spacing,
			after: e.styleAfterTw
		});
	}
	return s;
}
function A1(e, t, n) {
	let r = Bg(e, "code") ?? e, i = { style: i_.code };
	return n.indentLeftTw > 0 && (i.indent = { left: n.indentLeftTw }), {
		kind: "paragraph",
		options: i,
		children: j_(r.textContent ?? ""),
		styleBeforeTw: Q(t.styles.body.beforePt),
		styleAfterTw: Q(t.styles.body.afterPt),
		hostsFloats: !1
	};
}
function j1(e, t) {
	let n = y1({
		border: { bottom: {
			style: Qe.SINGLE,
			size: 6,
			color: "auto",
			space: 1
		} },
		spacing: {
			line: 80,
			lineRule: Ha.EXACT
		},
		...t.indentLeftTw > 0 ? { indent: { left: t.indentLeftTw } } : {}
	});
	return n.styleBeforeTw = Q(e.styles.body.beforePt), n.styleAfterTw = Q(e.styles.body.afterPt), n;
}
function M1() {
	return y1({ spacing: {
		before: 0,
		after: 0
	} }, [new Ba()]);
}
function N1(e) {
	let t = /^https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/i.exec(e);
	if (t) return `https://www.youtube.com/watch?v=${t[1]}`;
	let n = /^https?:\/\/player\.vimeo\.com\/video\/(\d+)/i.exec(e);
	return n ? `https://vimeo.com/${n[1]}` : e;
}
function P1(e, t, n) {
	let r = $(e), i = r === "video" || r === "audio" || r === "iframe" ? e : Vg(e, (e) => [
		"iframe",
		"video",
		"audio"
	].includes($(e))), a = i && $(i) === "audio" ? "audio" : "video";
	a === "audio" ? t.warnings.add("audio-as-link", "Audio is exported as a link.") : t.warnings.add("video-as-link", "Videos are exported as links.");
	let o = Kg(i?.getAttribute("src") ?? "", t.options.baseUrl);
	if (!o || !o.relative && !/^https?:/i.test(o.url)) return [];
	o.relative && t.warnings.add("link-relative", "A link has a relative address, which Word resolves against the folder the document is saved in. Pass baseUrl to make such links absolute.");
	let s = N1(o.url), c = Ug(i?.getAttribute("title") ?? "").trim(), l = a === "audio" ? "Audio" : "Video", u = b1(null, t, n, { nodes: [] }), d = e.getAttribute("data-align");
	return d && f1[d] && (u.options.alignment = f1[d]), u.children = [new H({ text: `${l}: ` }), new no({
		link: s,
		children: [new H({
			text: c || s,
			style: i_.hyperlink
		})]
	})], [u];
}
function F1(e, t, n) {
	let r = [], i = Bg(e, "summary");
	if (i) {
		let e = b1(i, t, n, { bold: !0 });
		e.options.keepNext = !0, r.push(e);
	}
	let a = Array.from(e.childNodes).filter((e) => e !== i);
	return r.push(...R1(a, t, n)), r;
}
var I1 = {
	convertBlocks: (e, t, n) => R1(e, t, n),
	finalize: (e, t, n) => V1(e, t, n)
};
function L1(e, t, n) {
	let r = $(e), i = e.getAttribute("data-kodex");
	if (r === "p") return [b1(e, t, n)];
	if (r in u1) return [b1(e, t, n, { heading: u1[r] })];
	if (r === "blockquote") return R1(Array.from(e.childNodes), t, {
		...n,
		paragraphStyle: "Quote",
		indentLeftTw: n.indentLeftTw + Q(t.styles.quote.indentPt),
		listTree: void 0
	});
	if (r === "pre") return [A1(e, t, n)];
	if (r === "hr") return [j1(t, n)];
	if (i === "page-break") return [M1()];
	if (T1(e)) return k1(e, t, n);
	if (r === "figure") return I_(e, t, n);
	if (r === "table") return l1(e, t, n, I1);
	if (i === "embed" || r === "video" || r === "audio" || r === "iframe") return P1(e, t, n);
	if (r === "details") return F1(e, t, n);
	if (m1.has(r)) return t.warnings.add("unknown-element", g1), [];
	if (p1.has(r)) return (r !== "div" || e.getAttribute("data-type") !== "detailsContent") && t.warnings.add("unknown-element", g1), R1(Array.from(e.childNodes), t, n);
	t.warnings.add("unknown-element", g1);
	let a = Ug(e.textContent ?? "").replace(/\s+/g, " ").trim();
	if (!a) return [];
	let o = b1(null, t, n, { nodes: [] });
	return o.children = [new H({ text: a })], [o];
}
function R1(e, t, n) {
	let r = [], i = [], a = () => {
		i.some((e) => Lg(e) || (e.nodeValue ?? "").trim() !== "") && r.push(b1(null, t, n, { nodes: i })), i = [];
	};
	for (let o of e) if (Rg(o)) i.push(o);
	else if (Lg(o)) {
		if (h1.has($(o))) {
			i.push(o);
			continue;
		}
		a();
		try {
			r.push(...L1(o, t, n));
		} catch {
			t.warnings.add("unknown-element", g1);
			let e = Ug(o.textContent ?? "").replace(/\s+/g, " ").trim();
			e && r.push(y1({}, [new H({ text: e })]));
		}
	}
	return a(), r;
}
function z1(e) {
	return e.options.spacing?.before ?? e.styleBeforeTw;
}
function B1(e) {
	return e.options.spacing?.after ?? e.styleAfterTw;
}
function V1(e, t, n) {
	let r = [];
	for (let t = 0; t < e.length; t += 1) {
		let n = e[t];
		if (n.kind !== "float") {
			r.push(n);
			continue;
		}
		let i = [n];
		for (; e[t + 1]?.kind === "float";) i.push(e[t += 1]);
		let a = e[t + 1];
		a?.kind === "paragraph" && a.hostsFloats ? a.children.unshift(...i.map((e) => e.anchored())) : r.push(...i.map((e) => e.inline()));
	}
	let i = Q(t.styles.body.sizePt), a = [];
	if (r.forEach((e, t) => {
		r[t - 1]?.kind === "table" && (e.kind === "table" ? a.push(y1({ spacing: {
			before: 0,
			after: 0
		} })) : !e.caption && z1(e) < i && (e.options.spacing = {
			...e.options.spacing,
			before: i
		})), a.push(e);
	}), (n.cell && a.length === 0 || a[a.length - 1]?.kind === "table") && a.push(y1({ spacing: {
		before: 0,
		after: 0
	} })), n.cell) {
		let e = a[0];
		e.kind === "paragraph" && z1(e) !== 0 && (e.options.spacing = {
			...e.options.spacing,
			before: 0
		});
		let t = a[a.length - 1];
		t.kind === "paragraph" && B1(t) !== 0 && (t.options.spacing = {
			...t.options.spacing,
			after: 0
		});
	}
	return a.map((e) => e.kind === "table" ? e.table : new Ao({
		...e.options,
		children: e.children
	}));
}
// packages/docx/src/export/context.ts
var H1 = class {
	byCode = /* @__PURE__ */ new Map();
	add(e, t) {
		let n = this.byCode.get(e);
		n ? n.count += 1 : this.byCode.set(e, {
			code: e,
			message: t,
			count: 1
		});
	}
	list() {
		return [...this.byCode.values()];
	}
}, U1 = class {
	nameById = /* @__PURE__ */ new Map();
	taken = /* @__PURE__ */ new Set();
	declare(e) {
		if (this.nameById.has(e)) return;
		let t = e.replace(/[^\p{L}\p{N}_]/gu, "_");
		/^\p{L}/u.test(t) || (t = `a_${t}`), t = t.slice(0, 40);
		let n = t;
		for (let e = 2; this.taken.has(n.toLowerCase()); e += 1) {
			let r = `_${e}`;
			n = t.slice(0, 40 - r.length) + r;
		}
		this.taken.add(n.toLowerCase()), this.nameById.set(e, n);
	}
	nameFor(e) {
		return this.nameById.get(e);
	}
}, W1 = "application/vnd.openxmlformats-officedocument.wordprocessingml.document", G1 = {
	Letter: {
		width: 12240,
		height: 15840
	},
	A4: {
		width: 11906,
		height: 16838
	}
};
async function K1(e, t) {
	let n = G1[t.page?.size === "A4" ? "A4" : "Letter"], r = t.page?.marginPt, i = Math.round((typeof r == "number" && r >= 0 && r < 280 ? r : 72) * 20), a = (n.width - 2 * i) / 15, o = (n.height - 2 * i) / 15, s = t.contentWidthPx, c = {
		options: t,
		styles: f_(t.styles),
		warnings: new H1(),
		bookmarks: new U1(),
		numbering: new U_(),
		images: /* @__PURE__ */ new Map(),
		pictures: { count: 0 },
		writtenBookmarks: /* @__PURE__ */ new Set(),
		pageWidthPx: typeof s == "number" && s > 0 ? Math.min(s, a) : a,
		pageHeightPx: o,
		textWidthPx: a
	}, l = Ig(typeof e == "string" ? e : "");
	for (let e of Hg(l, (e) => $(e) === "a" && e.getAttribute("data-kodex") === "anchor")) {
		let t = e.getAttribute("id");
		t && c.bookmarks.declare(t);
	}
	await Zg(l, c);
	let u = V1(R1(Array.from(l.childNodes), c, _1(c)), c, { cell: !1 });
	u.length === 0 && u.push(new Ao({}));
	let d = new kf({
		title: Ug(t.title ?? ""),
		creator: Ug(t.author ?? ""),
		lastModifiedBy: Ug(t.author ?? ""),
		styles: g_(c.styles),
		numbering: c.numbering.toOptions(),
		sections: [{
			properties: { page: {
				size: {
					width: n.width,
					height: n.height
				},
				margin: {
					top: i,
					right: i,
					bottom: i,
					left: i
				}
			} },
			children: u
		}]
	}), f = new Uint8Array(await cp.toArrayBuffer(d));
	return {
		blob: new Blob([f], { type: W1 }),
		bytes: f,
		warnings: c.warnings.list()
	};
}
export { W1 as DOCX_MIME_TYPE, K1 as exportDocx, Q_ as resolveTableStyle };

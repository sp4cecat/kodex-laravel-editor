import { forwardRef as e, useEffect as t, useImperativeHandle as n, useRef as r } from "react";
import { n as i, t as a } from "./chunks/src-yaDsZLyf.js";
import { jsx as o } from "react/jsx-runtime";
// packages/react/src/index.tsx
var s = e(function(e, s) {
	let c = r(null), l = r(null), u = r(e);
	u.current = e;
	let d = r(e.value ?? "");
	return t(() => {
		if (!c.current) return;
		let e = a(c.current, {
			...i(u.current.config),
			...u.current.options ?? {},
			content: u.current.value ?? "",
			readOnly: !!u.current.disabled,
			onChange: (e) => {
				d.current = e, u.current.onChange?.(e);
			},
			onFocus: () => u.current.onFocus?.(),
			onBlur: () => u.current.onBlur?.()
		});
		l.current = e;
		let t = !0;
		return e.ready.then(() => {
			t && u.current.onReady?.(e);
		}), () => {
			t = !1, e.destroy(), l.current = null;
		};
	}, []), t(() => {
		let t = e.value ?? "";
		t !== d.current && (d.current = t, l.current?.setHTML(t));
	}, [e.value]), t(() => {
		l.current?.ready.then((t) => t.setReadOnly(!!e.disabled));
	}, [e.disabled]), n(s, () => ({
		get editor() {
			return l.current;
		},
		flush: () => l.current?.flush(),
		focus: () => l.current?.focus()
	})), /* @__PURE__ */ o("div", {
		ref: c,
		className: e.className ? `kodex-host ${e.className}` : "kodex-host"
	});
});
export { s as KodexEditor, s as default };

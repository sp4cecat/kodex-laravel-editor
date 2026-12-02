import { defineComponent as e, h as t, markRaw as n, onBeforeUnmount as r, onMounted as i, ref as a, shallowRef as o, watch as s } from "vue";
import { n as c, t as l } from "./chunks/src-yaDsZLyf.js";
// packages/vue/src/index.ts
var u = e({
	name: "KodexEditor",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		config: {
			type: Object,
			default: null
		},
		options: {
			type: Object,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"ready",
		"focus",
		"blur"
	],
	setup(e, { emit: u, expose: d }) {
		let f = a(null), p = o(null), m = e.modelValue ?? "";
		return i(() => {
			if (!f.value) return;
			let t = l(f.value, {
				...c(e.config),
				...e.options ?? {},
				content: e.modelValue ?? "",
				readOnly: e.disabled,
				onChange: (e) => {
					m = e, u("update:modelValue", e);
				},
				onFocus: () => u("focus"),
				onBlur: () => u("blur")
			});
			p.value = n(t), t.ready.then(() => u("ready", t));
		}), s(() => e.modelValue, (e) => {
			let t = e ?? "";
			t !== m && (m = t, p.value?.setHTML(t));
		}), s(() => e.disabled, (e) => void p.value?.ready.then((t) => t.setReadOnly(e))), r(() => {
			p.value?.destroy(), p.value = null;
		}), d({
			editor: p,
			flush: () => p.value?.flush(),
			focus: () => p.value?.focus()
		}), () => t("div", {
			ref: f,
			class: "kodex-host"
		});
	}
});
export { u as KodexEditor, u as default };

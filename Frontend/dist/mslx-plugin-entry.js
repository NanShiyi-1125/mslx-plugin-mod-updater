(function(){"use strict";try{if(typeof document<"u"){var a=document.createElement("style");a.appendChild(document.createTextNode("@keyframes t-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.t-icon{display:inline-block;vertical-align:middle;width:1em;height:1em}.t-icon:before{font-family:unset}.t-icon-loading{animation:t-spin 1s linear infinite}.t-icon.t-size-s,i.t-size-s{font-size:14px}.t-icon.t-size-m,i.t-size-m{font-size:16px}.t-icon.t-size-l,i.t-size-l{font-size:18px}.mod-updater[data-v-3b54a70a]{width:100%}.grid[data-v-3b54a70a]{display:grid}.grid-cols-1[data-v-3b54a70a]{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2[data-v-3b54a70a]{grid-template-columns:repeat(2,minmax(0,1fr))}.mx-auto[data-v-3b54a70a]{margin-left:auto;margin-right:auto}.mb-1[data-v-3b54a70a]{margin-bottom:.25rem}.mb-3[data-v-3b54a70a]{margin-bottom:.75rem}.mb-4[data-v-3b54a70a]{margin-bottom:1rem}.mt-0\\.5[data-v-3b54a70a]{margin-top:.125rem}.mt-2[data-v-3b54a70a]{margin-top:.5rem}.w-full[data-v-3b54a70a]{width:100%}.flex[data-v-3b54a70a]{display:flex}.shrink-0[data-v-3b54a70a]{flex-shrink:0}.flex-col[data-v-3b54a70a]{flex-direction:column}.items-start[data-v-3b54a70a]{align-items:flex-start}.items-center[data-v-3b54a70a]{align-items:center}.justify-between[data-v-3b54a70a]{justify-content:space-between}.gap-1[data-v-3b54a70a]{gap:.25rem}.gap-2[data-v-3b54a70a]{gap:.5rem}.gap-3[data-v-3b54a70a]{gap:.75rem}.border[data-v-3b54a70a]{border-width:1px}.border-b[data-v-3b54a70a]{border-bottom-width:1px}.border-\\[var\\(--td-component-border\\)\\][data-v-3b54a70a]{border-color:var(--td-component-border)}.rounded-lg[data-v-3b54a70a]{border-radius:.5rem}.rounded-xl[data-v-3b54a70a]{border-radius:.75rem}.border-dashed[data-v-3b54a70a]{border-style:dashed}.bg-\\[var\\(--td-bg-color-secondarycontainer\\)\\][data-v-3b54a70a]{background-color:var(--td-bg-color-secondarycontainer)}.p-2[data-v-3b54a70a]{padding:.5rem}.p-3[data-v-3b54a70a]{padding:.75rem}.p-3\\.5[data-v-3b54a70a]{padding:.875rem}.pb-8[data-v-3b54a70a]{padding-bottom:2rem}.text-\\[11px\\][data-v-3b54a70a]{font-size:11px}.text-xs[data-v-3b54a70a]{font-size:.75rem;line-height:1rem}.text-\\[var\\(--td-text-color-primary\\)\\][data-v-3b54a70a]{color:var(--td-text-color-primary)}.text-\\[var\\(--td-text-color-secondary\\)\\][data-v-3b54a70a]{color:var(--td-text-color-secondary)}.text-blue-500[data-v-3b54a70a]{--un-text-opacity:1;color:rgb(59 130 246 / var(--un-text-opacity))}.leading-relaxed[data-v-3b54a70a]{line-height:1.625}.outline[data-v-3b54a70a]{outline-style:solid}@media(min-width:640px){.sm\\:text-sm[data-v-3b54a70a]{font-size:.875rem;line-height:1.25rem}}@media(min-width:768px){.md\\:grid-cols-2[data-v-3b54a70a]{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3[data-v-3b54a70a]{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-4[data-v-3b54a70a]{grid-template-columns:repeat(4,minmax(0,1fr))}}")),document.head.appendChild(a)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
function Q(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var j, W;
function J() {
  return W || (W = 1, j = Vue), j;
}
var t = J(), P, L;
function Y() {
  return L || (L = 1, P = TDesign), P;
}
var g = Y();
function V(e) {
  "@babel/helpers - typeof";
  return V = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, V(e);
}
function ee(e, r) {
  if (V(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var l = o.call(e, r);
    if (V(l) != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function te(e) {
  var r = ee(e, "string");
  return V(r) == "symbol" ? r : r + "";
}
function M(e, r, o) {
  return (r = te(r)) in e ? Object.defineProperty(e, r, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = o, e;
}
function D(e, r) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    r && (l = l.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), o.push.apply(o, l);
  }
  return o;
}
function $(e) {
  for (var r = 1; r < arguments.length; r++) {
    var o = arguments[r] != null ? arguments[r] : {};
    r % 2 ? D(Object(o), !0).forEach(function(l) {
      M(e, l, o[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : D(Object(o)).forEach(function(l) {
      Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(o, l));
    });
  }
  return e;
}
var q = (e) => {
  var r = ["clipRule", "fillRule", "maskType", "strokeLinecap", "strokeWidth"];
  return r.includes(e) ? e.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase() : e;
}, re = (e, r) => {
  var o = e.split(".")[1], l = /^overlapMask(Id|Url)_(.+)$/.exec(o);
  if (l) {
    var n = "".concat(r.overlapMaskPrefix, "-overlap-").concat(l[2]);
    return l[1] === "Url" ? "url(#".concat(n, ")") : n;
  }
  return r[o];
}, Z = (e, r) => {
  var o = {};
  if (e.attrs)
    for (var [l, n] of Object.entries(e.attrs))
      typeof n == "string" && n.startsWith("props.") ? o[q(l)] = re(n, r) : o[q(l)] = n;
  e.tag === "svg" && (o.class = r.class, o.style = r.style, o.onClick = r.onClick);
  var v = e.children ? e.children.map((f) => Z(f, r)) : [];
  return t.h(e.tag, o, v);
}, F = (e, r) => {
  var o = "t-icon-".concat(r.iconId, "-instance-").concat(r.overlapMaskInstanceId);
  return Z(e, $($({}, r), {}, {
    overlapMaskPrefix: o
  }));
}, oe = "t", le = {
  classPrefix: oe
};
function ae() {
  var {
    classPrefix: e
  } = le;
  return {
    SIZE: {
      default: "",
      xs: "".concat(e, "-size-xs"),
      small: "".concat(e, "-size-s"),
      medium: "".concat(e, "-size-m"),
      large: "".concat(e, "-size-l"),
      xl: "".concat(e, "-size-xl"),
      block: "".concat(e, "-size-full-width")
    },
    STATUS: {
      loading: "".concat(e, "-is-loading"),
      disabled: "".concat(e, "-is-disabled"),
      focused: "".concat(e, "-is-focused"),
      success: "".concat(e, "-is-success"),
      error: "".concat(e, "-is-error"),
      warning: "".concat(e, "-is-warning"),
      selected: "".concat(e, "-is-selected"),
      active: "".concat(e, "-is-active"),
      checked: "".concat(e, "-is-checked"),
      current: "".concat(e, "-is-current"),
      hidden: "".concat(e, "-is-hidden"),
      visible: "".concat(e, "-is-visible"),
      expanded: "".concat(e, "-is-expanded"),
      indeterminate: "".concat(e, "-is-indeterminate")
    }
  };
}
function K(e) {
  var r = ae().SIZE, o = t.computed(() => e.value in r ? r[e.value] : ""), l = t.computed(() => e.value === void 0 || e.value in r ? {} : {
    fontSize: e.value
  });
  return {
    style: l,
    className: o
  };
}
function U(e, r) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    r && (l = l.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), o.push.apply(o, l);
  }
  return o;
}
function B(e) {
  for (var r = 1; r < arguments.length; r++) {
    var o = arguments[r] != null ? arguments[r] : {};
    r % 2 ? U(Object(o), !0).forEach(function(l) {
      M(e, l, o[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : U(Object(o)).forEach(function(l) {
      Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(o, l));
    });
  }
  return e;
}
var ne = {
  tag: "svg",
  attrs: {
    fill: "none",
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em"
  },
  children: [{
    tag: "g",
    attrs: {
      id: "cloud-download"
    },
    children: [{
      tag: "path",
      attrs: {
        id: "stroke1",
        stroke: "props.strokeColor1",
        d: "M4 17.4003C2.21916 16.4899 1 14.6373 1 12.5C1 9.79943 2.94636 7.55346 5.51282 7.08835C5.72518 3.69029 8.54842 1 12 1C15.4516 1 18.2748 3.69029 18.4872 7.08835C21.0536 7.55346 23 9.79943 23 12.5C23 14.6373 21.7808 16.4899 20 17.4003",
        strokeLinecap: "square",
        strokeWidth: "props.strokeWidth"
      }
    }, {
      tag: "path",
      attrs: {
        id: "stroke2",
        stroke: "props.strokeColor2",
        d: "M8 18L12 22L16 18M12 20.75V11",
        strokeLinecap: "square",
        strokeWidth: "props.strokeWidth"
      }
    }]
  }]
}, X = t.defineComponent({
  name: "CloudDownloadIcon",
  props: {
    size: {
      type: String
    },
    onClick: {
      type: Function
    },
    fillColor: {
      type: [Array, String]
    },
    strokeColor: {
      type: [Array, String]
    },
    strokeWidth: {
      type: Number
    }
  },
  setup(e, r) {
    var o, l, {
      attrs: n
    } = r, v = t.useId, f = v ? v() : "".concat((o = (l = t.getCurrentInstance()) === null || l === void 0 ? void 0 : l.uid) !== null && o !== void 0 ? o : "unknown"), p = f.replace(/[^a-zA-Z0-9_]/g, ""), u = t.computed(() => e.size), a = t.computed(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), C = t.computed(() => {
      var s;
      return e.strokeColor ? Array.isArray(e.strokeColor) ? (s = e.strokeColor[1]) !== null && s !== void 0 ? s : e.strokeColor[0] : e.strokeColor : "currentColor";
    }), b = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), k = t.computed(() => {
      var s;
      return e.fillColor ? Array.isArray(e.fillColor) ? (s = e.fillColor[1]) !== null && s !== void 0 ? s : e.fillColor[0] : e.fillColor : "transparent";
    }), x = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), {
      className: h,
      style: d
    } = K(u), i = t.computed(() => ["t-icon", "t-icon-cloud-download", h.value]), y = t.computed(() => B(B({
      fill: "none"
    }, d.value), n.style)), w = t.computed(() => ({
      class: i.value,
      style: y.value,
      onClick: (s) => {
        var m;
        return (m = e.onClick) === null || m === void 0 ? void 0 : m.call(e, {
          e: s
        });
      },
      strokeColor1: a.value,
      strokeColor2: C.value,
      fillColor1: b.value,
      fillColor2: k.value,
      strokeWidth: e.strokeWidth || 2,
      filledColor: x.value,
      iconId: "cloud-download",
      overlapMaskInstanceId: p
    }));
    return () => F(ne, w.value);
  }
});
function z(e, r) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    r && (l = l.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), o.push.apply(o, l);
  }
  return o;
}
function T(e) {
  for (var r = 1; r < arguments.length; r++) {
    var o = arguments[r] != null ? arguments[r] : {};
    r % 2 ? z(Object(o), !0).forEach(function(l) {
      M(e, l, o[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : z(Object(o)).forEach(function(l) {
      Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(o, l));
    });
  }
  return e;
}
var se = {
  tag: "svg",
  attrs: {
    fill: "none",
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em"
  },
  children: [{
    tag: "defs",
    attrs: {},
    children: [{
      tag: "mask",
      attrs: {
        id: "props.overlapMaskId_fill1",
        maskUnits: "userSpaceOnUse",
        maskContentUnits: "userSpaceOnUse",
        "mask-type": "luminance",
        x: "0",
        y: "0",
        width: "24",
        height: "24"
      },
      children: [{
        tag: "rect",
        attrs: {
          x: "0",
          y: "0",
          width: "24",
          height: "24",
          fill: "#fff"
        }
      }, {
        tag: "path",
        attrs: {
          stroke: "#000",
          d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
          strokeLinecap: "square",
          strokeWidth: "props.strokeWidth",
          fill: "none"
        }
      }, {
        tag: "path",
        attrs: {
          stroke: "#000",
          d: "M12 16.5L12 11M12 7.5L11.9961 7.5L11.9961 7.49609L12 7.49609L12 7.5Z",
          strokeLinecap: "square",
          strokeWidth: "props.strokeWidth",
          fill: "none"
        }
      }]
    }]
  }, {
    tag: "g",
    attrs: {
      id: "info-circle"
    },
    children: [{
      tag: "path",
      attrs: {
        id: "fill1",
        fill: "props.fillColor1",
        d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
        mask: "props.overlapMaskUrl_fill1"
      }
    }, {
      tag: "path",
      attrs: {
        id: "stroke1",
        stroke: "props.strokeColor1",
        d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
        strokeLinecap: "square",
        strokeWidth: "props.strokeWidth"
      }
    }, {
      tag: "path",
      attrs: {
        id: "stroke2",
        stroke: "props.strokeColor2",
        d: "M12 16.5L12 11M12 7.5L11.9961 7.5L11.9961 7.49609L12 7.49609L12 7.5Z",
        strokeLinecap: "square",
        strokeWidth: "props.strokeWidth"
      }
    }]
  }]
}, ie = t.defineComponent({
  name: "InfoCircleIcon",
  props: {
    size: {
      type: String
    },
    onClick: {
      type: Function
    },
    fillColor: {
      type: [Array, String]
    },
    strokeColor: {
      type: [Array, String]
    },
    strokeWidth: {
      type: Number
    }
  },
  setup(e, r) {
    var o, l, {
      attrs: n
    } = r, v = t.useId, f = v ? v() : "".concat((o = (l = t.getCurrentInstance()) === null || l === void 0 ? void 0 : l.uid) !== null && o !== void 0 ? o : "unknown"), p = f.replace(/[^a-zA-Z0-9_]/g, ""), u = t.computed(() => e.size), a = t.computed(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), C = t.computed(() => {
      var s;
      return e.strokeColor ? Array.isArray(e.strokeColor) ? (s = e.strokeColor[1]) !== null && s !== void 0 ? s : e.strokeColor[0] : e.strokeColor : "currentColor";
    }), b = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), k = t.computed(() => {
      var s;
      return e.fillColor ? Array.isArray(e.fillColor) ? (s = e.fillColor[1]) !== null && s !== void 0 ? s : e.fillColor[0] : e.fillColor : "transparent";
    }), x = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), {
      className: h,
      style: d
    } = K(u), i = t.computed(() => ["t-icon", "t-icon-info-circle", h.value]), y = t.computed(() => T(T({
      fill: "none"
    }, d.value), n.style)), w = t.computed(() => ({
      class: i.value,
      style: y.value,
      onClick: (s) => {
        var m;
        return (m = e.onClick) === null || m === void 0 ? void 0 : m.call(e, {
          e: s
        });
      },
      strokeColor1: a.value,
      strokeColor2: C.value,
      fillColor1: b.value,
      fillColor2: k.value,
      strokeWidth: e.strokeWidth || 2,
      filledColor: x.value,
      iconId: "info-circle",
      overlapMaskInstanceId: p
    }));
    return () => F(se, w.value);
  }
}), E, R;
function ce() {
  return R || (R = 1, E = mslxRequest), E;
}
var ue = ce();
const N = /* @__PURE__ */ Q(ue), _ = "/api/plugin/mslx-plugin-mod-updater/updater";
async function de(e = N) {
  return await e.get({ url: `${_}/config` });
}
async function I(e, r = N) {
  return await r.post({ url: `${_}/config`, data: e });
}
async function ve(e = N) {
  return await e.post({ url: `${_}/scan` });
}
async function fe(e, r = N) {
  return await r.post({ url: `${_}/apply?copyWorlds=${e ? "true" : "false"}` });
}
const me = /* @__PURE__ */ t.defineComponent({
  __name: "ModUpdater",
  props: {
    serverId: {},
    instanceId: {}
  },
  setup(e) {
    const r = e, o = t.computed(() => r.serverId || r.instanceId || 0), n = window.MSLX_NodeContext?.use?.()?.request, v = t.ref(!1), f = t.ref(!1), p = t.ref(!1), u = t.ref(null), a = t.ref({
      sourceServerId: 0,
      targetServerId: 0,
      gameVersion: "26.4",
      loader: "fabric",
      copyWorlds: !0,
      overwriteWorld: !1,
      overwriteMods: !0
    }), C = async () => {
      v.value = !0;
      try {
        const d = await de(n);
        d && (a.value = { ...a.value, ...d }, !a.value.targetServerId && o.value && (a.value.targetServerId = o.value));
      } catch (d) {
        g.MessagePlugin.error(d?.message || "读取配置失败");
      } finally {
        v.value = !1;
      }
    };
    t.onMounted(C);
    const b = async () => {
      try {
        await I(a.value, n), g.MessagePlugin.success("配置已保存");
      } catch (d) {
        g.MessagePlugin.error(d?.message || "保存失败");
      }
    }, k = async () => {
      f.value = !0;
      try {
        await I(a.value, n), u.value = await ve(n), g.MessagePlugin.success("扫描完成");
      } catch (d) {
        g.MessagePlugin.error(d?.message || "扫描失败");
      } finally {
        f.value = !1;
      }
    }, x = async () => {
      p.value = !0;
      try {
        await I(a.value, n), u.value = await fe(a.value.copyWorlds, n), g.MessagePlugin.success("处理完成");
      } catch (d) {
        g.MessagePlugin.error(d?.message || "处理失败");
      } finally {
        p.value = !1;
      }
    }, h = [
      { colKey: "fileName", title: "旧文件", width: 240 },
      { colKey: "projectTitle", title: "项目", width: 180 },
      { colKey: "targetVersion", title: "新版本", width: 140 },
      { colKey: "state", title: "状态", width: 120 }
    ];
    return (d, i) => {
      const y = t.resolveComponent("t-input-number"), w = t.resolveComponent("t-input"), s = t.resolveComponent("t-option"), m = t.resolveComponent("t-select"), O = t.resolveComponent("t-switch"), S = t.resolveComponent("t-button"), A = t.resolveComponent("t-tag"), H = t.resolveComponent("t-table"), G = t.resolveComponent("t-loading");
      return t.openBlock(), t.createElementBlock("div", { class: "mod-updater flex flex-col mx-auto w-full pb-8 text-xs sm:text-sm text-[var(--td-text-color-primary)]" }, [
        t.createVNode(G, { loading: v.value }, {
          default: t.withCtx(() => [
            t.createElementVNode("div", { class: "p-3.5 mb-4 rounded-xl bg-[var(--td-bg-color-secondarycontainer)] border border-[var(--td-component-border)] flex items-start gap-2 text-xs leading-relaxed" }, [
              t.createVNode(t.unref(ie), { class: "text-blue-500 shrink-0 mt-0.5" }),
              t.createElementVNode("span", null, "扫描旧实例 mods 目录，用 SHA1 在 Modrinth 反查项目，再按目标游戏版本重新下载。CurseForge、GitHub 来源或改过的 jar 无法自动处理，会写进目标实例根目录的 mod-upgrade-unresolved.txt。")
            ]),
            t.createElementVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-3 p-3 border-b border-dashed border-[var(--td-component-border)]" }, [
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "旧实例 ID（26.3）"),
                t.createVNode(y, {
                  modelValue: a.value.sourceServerId,
                  "onUpdate:modelValue": i[0] || (i[0] = (c) => a.value.sourceServerId = c),
                  min: 0,
                  theme: "normal",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "新实例 ID（26.4）"),
                t.createVNode(y, {
                  modelValue: a.value.targetServerId,
                  "onUpdate:modelValue": i[1] || (i[1] = (c) => a.value.targetServerId = c),
                  min: 0,
                  theme: "normal",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "目标游戏版本"),
                t.createVNode(w, {
                  modelValue: a.value.gameVersion,
                  "onUpdate:modelValue": i[2] || (i[2] = (c) => a.value.gameVersion = c),
                  placeholder: "26.4",
                  clearable: ""
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "加载器"),
                t.createVNode(m, {
                  modelValue: a.value.loader,
                  "onUpdate:modelValue": i[3] || (i[3] = (c) => a.value.loader = c)
                }, {
                  default: t.withCtx(() => [
                    t.createVNode(s, {
                      value: "fabric",
                      label: "Fabric"
                    }),
                    t.createVNode(s, {
                      value: "neoforge",
                      label: "NeoForge"
                    }),
                    t.createVNode(s, {
                      value: "forge",
                      label: "Forge"
                    }),
                    t.createVNode(s, {
                      value: "quilt",
                      label: "Quilt"
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ]),
            t.createElementVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-3 p-3 border-b border-dashed border-[var(--td-component-border)]" }, [
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "复制存档到新实例"),
                t.createVNode(O, {
                  modelValue: a.value.copyWorlds,
                  "onUpdate:modelValue": i[4] || (i[4] = (c) => a.value.copyWorlds = c)
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "覆盖已有存档"),
                t.createVNode(O, {
                  modelValue: a.value.overwriteWorld,
                  "onUpdate:modelValue": i[5] || (i[5] = (c) => a.value.overwriteWorld = c),
                  disabled: !a.value.copyWorlds
                }, null, 8, ["modelValue", "disabled"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "覆盖同名 mod"),
                t.createVNode(O, {
                  modelValue: a.value.overwriteMods,
                  "onUpdate:modelValue": i[6] || (i[6] = (c) => a.value.overwriteMods = c)
                }, null, 8, ["modelValue"])
              ])
            ]),
            t.createElementVNode("div", { class: "flex items-center gap-3 p-3" }, [
              t.createVNode(S, {
                theme: "primary",
                variant: "outline",
                loading: f.value,
                onClick: k
              }, {
                default: t.withCtx(() => [
                  t.createTextVNode("只扫描")
                ]),
                _: 1
              }, 8, ["loading"]),
              t.createVNode(S, {
                theme: "primary",
                loading: p.value,
                onClick: x
              }, {
                icon: t.withCtx(() => [
                  t.createVNode(t.unref(X))
                ]),
                default: t.withCtx(() => [
                  t.createTextVNode(" 下载并复制存档 ")
                ]),
                _: 1
              }, 8, ["loading"]),
              t.createVNode(S, {
                theme: "default",
                variant: "text",
                onClick: b
              }, {
                default: t.withCtx(() => [
                  t.createTextVNode("保存配置")
                ]),
                _: 1
              })
            ]),
            u.value ? (t.openBlock(), t.createElementBlock("div", {
              key: 0,
              class: "p-3"
            }, [
              t.createElementVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-2 mb-3 text-xs" }, [
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "总数 " + t.toDisplayString(u.value.totalMods), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "可解析 " + t.toDisplayString(u.value.resolved), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "已下载 " + t.toDisplayString(u.value.downloaded), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "待处理 " + t.toDisplayString(u.value.unresolved.length), 1)
              ]),
              u.value.copiedWorlds.length ? (t.openBlock(), t.createElementBlock("div", {
                key: 0,
                class: "mb-3 text-xs text-[var(--td-text-color-secondary)]"
              }, " 已复制存档：" + t.toDisplayString(u.value.copiedWorlds.join("、")), 1)) : t.createCommentVNode("", !0),
              (t.openBlock(!0), t.createElementBlock(t.Fragment, null, t.renderList(u.value.messages, (c) => (t.openBlock(), t.createElementBlock("div", {
                key: c,
                class: "text-xs text-[var(--td-text-color-secondary)] mb-1"
              }, t.toDisplayString(c), 1))), 128)),
              t.createVNode(H, {
                "row-key": "fileName",
                data: u.value.items,
                columns: h,
                size: "small",
                "max-height": 360,
                class: "mt-2"
              }, {
                state: t.withCtx(({ row: c }) => [
                  c.resolved ? (t.openBlock(), t.createBlock(A, {
                    key: 0,
                    theme: "success",
                    variant: "light",
                    size: "small"
                  }, {
                    default: t.withCtx(() => [
                      t.createTextVNode("可升级")
                    ]),
                    _: 1
                  })) : (t.openBlock(), t.createBlock(A, {
                    key: 1,
                    theme: "warning",
                    variant: "light",
                    size: "small"
                  }, {
                    default: t.withCtx(() => [
                      t.createTextVNode("需手动")
                    ]),
                    _: 1
                  }))
                ]),
                _: 1
              }, 8, ["data"])
            ])) : t.createCommentVNode("", !0)
          ]),
          _: 1
        }, 8, ["loading"])
      ]);
    };
  }
}), pe = (e, r) => {
  const o = e.__vccOpts || e;
  for (const [l, n] of r)
    o[l] = n;
  return o;
}, ge = /* @__PURE__ */ pe(me, [["__scopeId", "data-v-3b54a70a"]]), ye = {
  name: "MSLX.Plugin.ModUpdater",
  version: "0.1.0",
  routes: [],
  extensions: [
    {
      slot: "instance-settings-tab",
      component: ge,
      label: "版本升级",
      icon: X
    }
  ]
};
export {
  ye as pluginConfig
};

(function(){"use strict";try{if(typeof document<"u"){var a=document.createElement("style");a.appendChild(document.createTextNode("@keyframes t-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.t-icon{display:inline-block;vertical-align:middle;width:1em;height:1em}.t-icon:before{font-family:unset}.t-icon-loading{animation:t-spin 1s linear infinite}.t-icon.t-size-s,i.t-size-s{font-size:14px}.t-icon.t-size-m,i.t-size-m{font-size:16px}.t-icon.t-size-l,i.t-size-l{font-size:18px}.mod-updater[data-v-a5ccaad9]{width:100%}.grid[data-v-a5ccaad9]{display:grid}.grid-cols-1[data-v-a5ccaad9]{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2[data-v-a5ccaad9]{grid-template-columns:repeat(2,minmax(0,1fr))}.mx-auto[data-v-a5ccaad9]{margin-left:auto;margin-right:auto}.mb-1[data-v-a5ccaad9]{margin-bottom:.25rem}.mb-3[data-v-a5ccaad9]{margin-bottom:.75rem}.mb-4[data-v-a5ccaad9]{margin-bottom:1rem}.mt-0\\.5[data-v-a5ccaad9]{margin-top:.125rem}.mt-2[data-v-a5ccaad9]{margin-top:.5rem}.w-full[data-v-a5ccaad9]{width:100%}.flex[data-v-a5ccaad9]{display:flex}.shrink-0[data-v-a5ccaad9]{flex-shrink:0}.flex-col[data-v-a5ccaad9]{flex-direction:column}.items-start[data-v-a5ccaad9]{align-items:flex-start}.items-center[data-v-a5ccaad9]{align-items:center}.justify-between[data-v-a5ccaad9]{justify-content:space-between}.gap-1[data-v-a5ccaad9]{gap:.25rem}.gap-2[data-v-a5ccaad9]{gap:.5rem}.gap-3[data-v-a5ccaad9]{gap:.75rem}.border[data-v-a5ccaad9]{border-width:1px}.border-b[data-v-a5ccaad9]{border-bottom-width:1px}.border-\\[var\\(--td-component-border\\)\\][data-v-a5ccaad9]{border-color:var(--td-component-border)}.rounded-lg[data-v-a5ccaad9]{border-radius:.5rem}.rounded-xl[data-v-a5ccaad9]{border-radius:.75rem}.border-dashed[data-v-a5ccaad9]{border-style:dashed}.bg-\\[var\\(--td-bg-color-secondarycontainer\\)\\][data-v-a5ccaad9]{background-color:var(--td-bg-color-secondarycontainer)}.p-2[data-v-a5ccaad9]{padding:.5rem}.p-3[data-v-a5ccaad9]{padding:.75rem}.p-3\\.5[data-v-a5ccaad9]{padding:.875rem}.pb-8[data-v-a5ccaad9]{padding-bottom:2rem}.text-\\[11px\\][data-v-a5ccaad9]{font-size:11px}.text-xs[data-v-a5ccaad9]{font-size:.75rem;line-height:1rem}.text-\\[var\\(--td-text-color-primary\\)\\][data-v-a5ccaad9]{color:var(--td-text-color-primary)}.text-\\[var\\(--td-text-color-secondary\\)\\][data-v-a5ccaad9]{color:var(--td-text-color-secondary)}.text-blue-500[data-v-a5ccaad9]{--un-text-opacity:1;color:rgb(59 130 246 / var(--un-text-opacity))}.leading-relaxed[data-v-a5ccaad9]{line-height:1.625}.outline[data-v-a5ccaad9]{outline-style:solid}@media(min-width:640px){.sm\\:text-sm[data-v-a5ccaad9]{font-size:.875rem;line-height:1.25rem}}@media(min-width:768px){.md\\:grid-cols-2[data-v-a5ccaad9]{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3[data-v-a5ccaad9]{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-4[data-v-a5ccaad9]{grid-template-columns:repeat(4,minmax(0,1fr))}}")),document.head.appendChild(a)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
function G(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var E, W;
function Q() {
  return W || (W = 1, E = Vue), E;
}
var t = Q(), j, L;
function Y() {
  return L || (L = 1, j = TDesign), j;
}
var g = Y();
function N(e) {
  "@babel/helpers - typeof";
  return N = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, N(e);
}
function ee(e, r) {
  if (N(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var l = o.call(e, r);
    if (N(l) != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function te(e) {
  var r = ee(e, "string");
  return N(r) == "symbol" ? r : r + "";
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
var U = (e) => {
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
      typeof n == "string" && n.startsWith("props.") ? o[U(l)] = re(n, r) : o[U(l)] = n;
  e.tag === "svg" && (o.class = r.class, o.style = r.style, o.onClick = r.onClick);
  var v = e.children ? e.children.map((m) => Z(m, r)) : [];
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
function q(e, r) {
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
    r % 2 ? q(Object(o), !0).forEach(function(l) {
      M(e, l, o[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : q(Object(o)).forEach(function(l) {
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
}, J = t.defineComponent({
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
    } = r, v = t.useId, m = v ? v() : "".concat((o = (l = t.getCurrentInstance()) === null || l === void 0 ? void 0 : l.uid) !== null && o !== void 0 ? o : "unknown"), p = m.replace(/[^a-zA-Z0-9_]/g, ""), d = t.computed(() => e.size), a = t.computed(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), b = t.computed(() => {
      var i;
      return e.strokeColor ? Array.isArray(e.strokeColor) ? (i = e.strokeColor[1]) !== null && i !== void 0 ? i : e.strokeColor[0] : e.strokeColor : "currentColor";
    }), k = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), x = t.computed(() => {
      var i;
      return e.fillColor ? Array.isArray(e.fillColor) ? (i = e.fillColor[1]) !== null && i !== void 0 ? i : e.fillColor[0] : e.fillColor : "transparent";
    }), V = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), {
      className: h,
      style: u
    } = K(d), s = t.computed(() => ["t-icon", "t-icon-cloud-download", h.value]), y = t.computed(() => B(B({
      fill: "none"
    }, u.value), n.style)), w = t.computed(() => ({
      class: s.value,
      style: y.value,
      onClick: (i) => {
        var f;
        return (f = e.onClick) === null || f === void 0 ? void 0 : f.call(e, {
          e: i
        });
      },
      strokeColor1: a.value,
      strokeColor2: b.value,
      fillColor1: k.value,
      fillColor2: x.value,
      strokeWidth: e.strokeWidth || 2,
      filledColor: V.value,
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
    } = r, v = t.useId, m = v ? v() : "".concat((o = (l = t.getCurrentInstance()) === null || l === void 0 ? void 0 : l.uid) !== null && o !== void 0 ? o : "unknown"), p = m.replace(/[^a-zA-Z0-9_]/g, ""), d = t.computed(() => e.size), a = t.computed(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), b = t.computed(() => {
      var i;
      return e.strokeColor ? Array.isArray(e.strokeColor) ? (i = e.strokeColor[1]) !== null && i !== void 0 ? i : e.strokeColor[0] : e.strokeColor : "currentColor";
    }), k = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), x = t.computed(() => {
      var i;
      return e.fillColor ? Array.isArray(e.fillColor) ? (i = e.fillColor[1]) !== null && i !== void 0 ? i : e.fillColor[0] : e.fillColor : "transparent";
    }), V = t.computed(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), {
      className: h,
      style: u
    } = K(d), s = t.computed(() => ["t-icon", "t-icon-info-circle", h.value]), y = t.computed(() => T(T({
      fill: "none"
    }, u.value), n.style)), w = t.computed(() => ({
      class: s.value,
      style: y.value,
      onClick: (i) => {
        var f;
        return (f = e.onClick) === null || f === void 0 ? void 0 : f.call(e, {
          e: i
        });
      },
      strokeColor1: a.value,
      strokeColor2: b.value,
      fillColor1: k.value,
      fillColor2: x.value,
      strokeWidth: e.strokeWidth || 2,
      filledColor: V.value,
      iconId: "info-circle",
      overlapMaskInstanceId: p
    }));
    return () => F(se, w.value);
  }
}), P, R;
function ce() {
  return R || (R = 1, P = mslxRequest), P;
}
var de = ce();
const S = /* @__PURE__ */ G(de), O = "/api/plugin/mslx-plugin-mod-updater/updater";
async function ue(e = S) {
  return await e.get({ url: `${O}/config` });
}
async function I(e, r = S) {
  return await r.post({ url: `${O}/config`, data: e });
}
async function ve(e = S) {
  return await e.post({ url: `${O}/scan` });
}
async function me(e, r = S) {
  return await r.post({ url: `${O}/apply?copyWorlds=${e ? "true" : "false"}` });
}
const fe = /* @__PURE__ */ t.defineComponent({
  __name: "ModUpdater",
  props: {
    serverId: {},
    instanceId: {}
  },
  setup(e) {
    const r = e, o = t.computed(() => r.serverId || r.instanceId || 0), n = window.MSLX_NodeContext?.use?.()?.request, v = t.ref(!1), m = t.ref(!1), p = t.ref(!1), d = t.ref(null), a = t.ref({
      sourceServerId: 0,
      targetServerId: 0,
      gameVersion: "26.4",
      loader: "fabric",
      copyWorlds: !0,
      overwriteWorld: !1,
      overwriteMods: !0,
      migrateWhitelist: !0,
      migrateBridge: !0,
      copyServerJson: !0
    }), b = async () => {
      v.value = !0;
      try {
        const u = await ue(n);
        u && (a.value = { ...a.value, ...u }, !a.value.targetServerId && o.value && (a.value.targetServerId = o.value));
      } catch (u) {
        g.MessagePlugin.error(u?.message || "读取配置失败");
      } finally {
        v.value = !1;
      }
    };
    t.onMounted(b);
    const k = async () => {
      try {
        await I(a.value, n), g.MessagePlugin.success("配置已保存");
      } catch (u) {
        g.MessagePlugin.error(u?.message || "保存失败");
      }
    }, x = async () => {
      m.value = !0;
      try {
        await I(a.value, n), d.value = await ve(n), g.MessagePlugin.success("扫描完成");
      } catch (u) {
        g.MessagePlugin.error(u?.message || "扫描失败");
      } finally {
        m.value = !1;
      }
    }, V = async () => {
      p.value = !0;
      try {
        await I(a.value, n), d.value = await me(a.value.copyWorlds, n), g.MessagePlugin.success("处理完成");
      } catch (u) {
        g.MessagePlugin.error(u?.message || "处理失败");
      } finally {
        p.value = !1;
      }
    }, h = [
      { colKey: "fileName", title: "旧文件", width: 240 },
      { colKey: "projectTitle", title: "项目", width: 180 },
      { colKey: "targetVersion", title: "新版本", width: 140 },
      { colKey: "state", title: "状态", width: 120 }
    ];
    return (u, s) => {
      const y = t.resolveComponent("t-input-number"), w = t.resolveComponent("t-input"), i = t.resolveComponent("t-option"), f = t.resolveComponent("t-select"), C = t.resolveComponent("t-switch"), _ = t.resolveComponent("t-button"), A = t.resolveComponent("t-tag"), X = t.resolveComponent("t-table"), H = t.resolveComponent("t-loading");
      return t.openBlock(), t.createElementBlock("div", { class: "mod-updater flex flex-col mx-auto w-full pb-8 text-xs sm:text-sm text-[var(--td-text-color-primary)]" }, [
        t.createVNode(H, { loading: v.value }, {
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
                  "onUpdate:modelValue": s[0] || (s[0] = (c) => a.value.sourceServerId = c),
                  min: 0,
                  theme: "normal",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "新实例 ID（26.4）"),
                t.createVNode(y, {
                  modelValue: a.value.targetServerId,
                  "onUpdate:modelValue": s[1] || (s[1] = (c) => a.value.targetServerId = c),
                  min: 0,
                  theme: "normal",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "目标游戏版本"),
                t.createVNode(w, {
                  modelValue: a.value.gameVersion,
                  "onUpdate:modelValue": s[2] || (s[2] = (c) => a.value.gameVersion = c),
                  placeholder: "26.4",
                  clearable: ""
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex flex-col gap-1" }, [
                t.createElementVNode("span", { class: "text-[11px] text-[var(--td-text-color-secondary)]" }, "加载器"),
                t.createVNode(f, {
                  modelValue: a.value.loader,
                  "onUpdate:modelValue": s[3] || (s[3] = (c) => a.value.loader = c)
                }, {
                  default: t.withCtx(() => [
                    t.createVNode(i, {
                      value: "fabric",
                      label: "Fabric"
                    }),
                    t.createVNode(i, {
                      value: "neoforge",
                      label: "NeoForge"
                    }),
                    t.createVNode(i, {
                      value: "forge",
                      label: "Forge"
                    }),
                    t.createVNode(i, {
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
                t.createVNode(C, {
                  modelValue: a.value.copyWorlds,
                  "onUpdate:modelValue": s[4] || (s[4] = (c) => a.value.copyWorlds = c)
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "覆盖已有存档"),
                t.createVNode(C, {
                  modelValue: a.value.overwriteWorld,
                  "onUpdate:modelValue": s[5] || (s[5] = (c) => a.value.overwriteWorld = c),
                  disabled: !a.value.copyWorlds
                }, null, 8, ["modelValue", "disabled"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "覆盖同名 mod"),
                t.createVNode(C, {
                  modelValue: a.value.overwriteMods,
                  "onUpdate:modelValue": s[6] || (s[6] = (c) => a.value.overwriteMods = c)
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "迁移白名单插件配置与记录"),
                t.createVNode(C, {
                  modelValue: a.value.migrateWhitelist,
                  "onUpdate:modelValue": s[7] || (s[7] = (c) => a.value.migrateWhitelist = c)
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "迁移群服互通配置"),
                t.createVNode(C, {
                  modelValue: a.value.migrateBridge,
                  "onUpdate:modelValue": s[8] || (s[8] = (c) => a.value.migrateBridge = c)
                }, null, 8, ["modelValue"])
              ]),
              t.createElementVNode("div", { class: "flex items-center justify-between" }, [
                t.createElementVNode("span", { class: "text-xs" }, "复制 white/ops/封禁 json"),
                t.createVNode(C, {
                  modelValue: a.value.copyServerJson,
                  "onUpdate:modelValue": s[9] || (s[9] = (c) => a.value.copyServerJson = c)
                }, null, 8, ["modelValue"])
              ])
            ]),
            t.createElementVNode("div", { class: "flex items-center gap-3 p-3" }, [
              t.createVNode(_, {
                theme: "primary",
                variant: "outline",
                loading: m.value,
                onClick: x
              }, {
                default: t.withCtx(() => [
                  t.createTextVNode("只扫描")
                ]),
                _: 1
              }, 8, ["loading"]),
              t.createVNode(_, {
                theme: "primary",
                loading: p.value,
                onClick: V
              }, {
                icon: t.withCtx(() => [
                  t.createVNode(t.unref(J))
                ]),
                default: t.withCtx(() => [
                  t.createTextVNode(" 下载并复制存档 ")
                ]),
                _: 1
              }, 8, ["loading"]),
              t.createVNode(_, {
                theme: "default",
                variant: "text",
                onClick: k
              }, {
                default: t.withCtx(() => [
                  t.createTextVNode("保存配置")
                ]),
                _: 1
              })
            ]),
            d.value ? (t.openBlock(), t.createElementBlock("div", {
              key: 0,
              class: "p-3"
            }, [
              t.createElementVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-2 mb-3 text-xs" }, [
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "总数 " + t.toDisplayString(d.value.totalMods), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "可解析 " + t.toDisplayString(d.value.resolved), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "已下载 " + t.toDisplayString(d.value.downloaded), 1),
                t.createElementVNode("div", { class: "p-2 rounded-lg bg-[var(--td-bg-color-secondarycontainer)]" }, "待处理 " + t.toDisplayString(d.value.unresolved.length), 1)
              ]),
              d.value.copiedWorlds.length ? (t.openBlock(), t.createElementBlock("div", {
                key: 0,
                class: "mb-3 text-xs text-[var(--td-text-color-secondary)]"
              }, " 已复制存档：" + t.toDisplayString(d.value.copiedWorlds.join("、")), 1)) : t.createCommentVNode("", !0),
              (t.openBlock(!0), t.createElementBlock(t.Fragment, null, t.renderList(d.value.messages, (c) => (t.openBlock(), t.createElementBlock("div", {
                key: c,
                class: "text-xs text-[var(--td-text-color-secondary)] mb-1"
              }, t.toDisplayString(c), 1))), 128)),
              t.createVNode(X, {
                "row-key": "fileName",
                data: d.value.items,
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
}, ge = /* @__PURE__ */ pe(fe, [["__scopeId", "data-v-a5ccaad9"]]), ye = {
  name: "MSLX.Plugin.ModUpdater",
  version: "0.1.0",
  routes: [],
  extensions: [
    {
      slot: "instance-settings-tab",
      component: ge,
      label: "版本升级",
      icon: J
    }
  ]
};
export {
  ye as pluginConfig
};

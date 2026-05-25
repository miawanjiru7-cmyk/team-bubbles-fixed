import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { a as PublicLayout, S as Section } from "./PublicLayout-hADt0nkP.js";
import { g as gallery1, p as project1, a as gallery3, b as project2 } from "./gallery3-BRuFdBpW.js";
import { g as gallery2 } from "./gallery2-CYr47ymK.js";
import { h as hero } from "./hero-BYdkaXLP.js";
import { X } from "./x-B3evdZqJ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-ArWpfR6i.js";
import "./map-pin-B78YAUB9.js";
import "./createLucideIcon-m9prL0lZ.js";
import "./mail-CZalpghq.js";
const items = [{
  img: gallery1,
  caption: "Member site visit — Nanyuki",
  tag: "Site Visits"
}, {
  img: project1,
  caption: "Phase 1 aerial — completed plots",
  tag: "Drone"
}, {
  img: gallery2,
  caption: "Committee planning meeting",
  tag: "Meetings"
}, {
  img: hero,
  caption: "Mount Kenya horizon",
  tag: "Drone"
}, {
  img: gallery3,
  caption: "Land survey in progress",
  tag: "Development"
}, {
  img: project2,
  caption: "Phase 2 road infrastructure",
  tag: "Development"
}, {
  img: gallery1,
  caption: "Community gathering",
  tag: "Meetings"
}, {
  img: project1,
  caption: "Plot demarcation complete",
  tag: "Milestones"
}];
function Gallery() {
  const [active, setActive] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "tb-gradient text-[color:var(--tb-ivory)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4", children: "Gallery" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl max-w-3xl", children: "Moments from the field." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg", children: "Site visits, community meetings, drone photography and development milestones — captured as our community grows." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]", children: items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActive(it.img), className: "group relative mb-5 block w-full overflow-hidden rounded-2xl tb-shadow break-inside-avoid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.img, alt: it.caption, loading: "lazy", className: "w-full h-auto group-hover:scale-105 transition-transform duration-700" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 inset-x-0 p-4 text-left text-[color:var(--tb-ivory)] opacity-0 group-hover:opacity-100 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-[0.25em] uppercase text-[color:var(--tb-gold)]", children: it.tag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: it.caption })
      ] })
    ] }, i)) }) }),
    active && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm grid place-items-center p-4", onClick: () => setActive(null), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "absolute top-5 right-5 text-white p-2 rounded-full bg-white/10 hover:bg-white/20", onClick: () => setActive(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: active, alt: "", className: "max-h-[90vh] max-w-[95vw] rounded-2xl tb-shadow" })
    ] })
  ] });
}
export {
  Gallery as component
};

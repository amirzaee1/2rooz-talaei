var Hill = (() => {
  var R0 = Object.defineProperty;
  var Oe = Object.getOwnPropertyDescriptor;
  var $e = Object.getOwnPropertyNames;
  var ze = Object.prototype.hasOwnProperty;
  var Ge = (e, n) => {
    for (var l in n) R0(e, l, { get: n[l], enumerable: true });
  }, Ze = (e, n, l, i) => {
    if (n && typeof n == "object" || typeof n == "function") for (let t of $e(n)) !ze.call(e, t) && t !== l && R0(e, t, { get: () => n[t], enumerable: !(i = Oe(n, t)) || i.enumerable });
    return e;
  };
  var Ne = (e) => Ze(R0({}, "__esModule", { value: true }), e);
  var _e = {};
  Ge(_e, { LENGTH: () => We, scene: () => Je, steepness: () => Qe });
  var m0 = Math.PI * 2, Q = (e, n = 0, l = 1) => Math.min(l, Math.max(n, e)), f = (e, n, l) => e + (n - e) * l, a0 = (e, n, l) => {
    let i = Q((e - n) / (l - n));
    return i * i * i * (i * (6 * i - 15) + 10);
  };
  var G = (e) => {
    let n = Math.sin(e * 127.1 + 311.7) * 43758.5453;
    return n - Math.floor(n);
  }, O0 = (e, n = 0) => {
    let l = Math.floor(e), i = e - l, t = i * i * (3 - 2 * i);
    return f(G(l + n * 57.3), G(l + 1 + n * 57.3), t) * 2 - 1;
  };
  var I0 = {}, y0 = (e) => {
    var n;
    return (n = I0[e]) != null ? n : I0[e] = [1, 3, 5].map((l) => parseInt(e.slice(l, l + 2), 16));
  }, n0 = (e, n, l) => {
    let i = y0(e), t = y0(n);
    return "#" + i.map((u, r) => Math.round(f(u, t[r], Q(l))).toString(16).padStart(2, "0")).join("");
  }, F = (e, n) => n >= 0 ? n0(e, "#EDF6F4", n) : n0(e, "#131E26", -n), x = (e, n) => {
    let [l, i, t] = y0(e);
    return "rgba(".concat(l, ",").concat(i, ",").concat(t, ",").concat(n, ")");
  }, N = (e, n, l, i, t, u, r) => {
    e.fillStyle = r, e.beginPath(), e.roundRect(n, l, i, t, u), e.fill();
  }, V = (e, n, l, i, t, u, r = 0) => {
    e.fillStyle = u, e.beginPath(), e.ellipse(n, l, Math.max(0, i), Math.max(0, t), r, 0, m0), e.fill();
  }, U = (e, n, l) => {
    e.fillStyle = l, e.beginPath(), n.forEach((i, t) => t ? e.lineTo(...i) : e.moveTo(...i)), e.closePath(), e.fill();
  }, y = (e, n, l, i, t = "round") => {
    e.strokeStyle = i, e.lineWidth = l, e.lineCap = t, e.lineJoin = "round", e.beginPath(), n.forEach((u, r) => r ? e.lineTo(...u) : e.moveTo(...u)), e.stroke();
  }, Y = (e, n, l, i, t, u) => {
    e.strokeStyle = u, e.lineWidth = t, e.lineCap = "round", e.beginPath(), e.moveTo(...n), e.quadraticCurveTo(...l, ...i), e.stroke();
  }, i0 = (e, n, l, i, t, ...u) => {
    let r = e.createLinearGradient(n, l, i, t);
    return u.forEach((h, a) => r.addColorStop(a / (u.length - 1), h)), r;
  }, b0 = (e, n, l, i, ...t) => {
    let u = e.createRadialGradient(n, l, 0, n, l, i);
    return t.forEach((r, h) => u.addColorStop(h / (t.length - 1), r)), u;
  }, T0 = (e, n, l, i, t, u = 0.34) => {
    e.save(), e.translate(n, l), e.scale(1, t / i), e.fillStyle = b0(e, 0, 0, i, "rgba(9,17,22,".concat(u, ")"), "rgba(9,17,22,".concat(u * 0.75, ")"), "rgba(9,17,22,0)"), e.fillRect(-i, -i, 2 * i, 2 * i), e.restore();
  }, v0 = (e, n, l, i, t = 1, u = 0, r = false) => {
    e.save(), e.translate(n, l), u && e.rotate(u), e.scale(r ? -t : t, t), i(), e.restore();
  }, C0 = (e, n) => {
    let l = document.createElement("canvas");
    return l.width = e, l.height = n, l;
  }, c0 = [];
  function pe(e, n, l, i, t, u, r, h, a = 0.5, d) {
    var P, z, J;
    (((P = c0[0]) == null ? void 0 : P.width) !== n || ((z = c0[0]) == null ? void 0 : z.height) !== l) && (c0 = [C0(n, l), C0(n, l), C0(n, l), C0(Math.round(n / 3), Math.round(l / 3)), C0(n, l)]);
    let [S, k, b] = c0, M = c0[3], m = c0[4], [c, C, T, v, L] = c0.map((o) => o.getContext("2d")), D = (o, s) => {
      o.setTransform(s * i.z, 0, 0, s * i.z, s * (n / 2 - i.x * i.z), s * (l / 2 - i.y * i.z));
    };
    c.setTransform(1, 0, 0, 1, 0, 0), c.clearRect(0, 0, n, l), C.setTransform(1, 0, 0, 1, 0, 0), C.fillStyle = "#0F1B22", C.fillRect(0, 0, n, l), L.setTransform(1, 0, 0, 1, 0, 0), L.clearRect(0, 0, n, l), D(c, 1), D(C, 1), D(L, 1), t(c, C, L), v.setTransform(1, 0, 0, 1, 0, 0), v.globalCompositeOperation = "source-over", v.fillStyle = "#FBFFFF", v.fillRect(0, 0, M.width, M.height), D(v, M.width / n);
    for (let o of u) v.fillStyle = o.c, v.fillRect(o.r[0], o.r[1], o.r[2], o.r[3]);
    v.globalCompositeOperation = "screen";
    for (let o of r) o.k > 4e-3 && (v.save(), o.clip && (v.beginPath(), v.rect(o.clip[0], o.clip[1], o.clip[2], o.clip[3]), v.clip()), o.poly && (v.beginPath(), o.poly.forEach((s, p) => p ? v.lineTo(...s) : v.moveTo(...s)), v.closePath(), v.clip()), v.translate(o.x, o.y), v.scale(1, (J = o.sy) != null ? J : 1), v.fillStyle = b0(v, 0, 0, o.r, x(o.c, o.k), x(o.c, o.k * 0.72), x(o.c, o.k * 0.38), x(o.c, o.k * 0.13), x(o.c, 0)), v.fillRect(-o.r, -o.r, 2 * o.r, 2 * o.r), v.restore());
    let R = (o) => {
      T.globalCompositeOperation = "copy", T.drawImage(o, 0, 0), T.globalCompositeOperation = "multiply", T.imageSmoothingQuality = "high", T.drawImage(M, 0, 0, n, l), T.globalCompositeOperation = "destination-in", T.drawImage(o, 0, 0), e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over", e.drawImage(b, 0, 0);
    };
    e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over", e.drawImage(k, 0, 0), R(S), d && (D(e, 1), d(e), R(m)), D(e, 1), h == null || h(e), e.globalCompositeOperation = "screen";
    for (let o of r) if (o.k > 0.05 && !o.poly) {
      let s = o.r * 0.34;
      e.fillStyle = b0(e, o.x, o.y, s, x(o.c, 0.34 * a * Math.min(1, o.k)), x(o.c, 0.1 * a * Math.min(1, o.k)), x(o.c, 0)), e.fillRect(o.x - s, o.y - s, 2 * s, 2 * s);
    }
    e.globalCompositeOperation = "source-over", e.setTransform(1, 0, 0, 1, 0, 0);
  }
  var l0 = { hero: { h: 330, sw: 41, hip: 27, skin: "#d9a27c", hair: "#2b211e", hairStyle: "short", beard: 0.85, top: "#548576", kind: "jacket", under: "#F2F6F7", legs: "#23343E", shoes: "#3B4E57" }, friend: { h: 376, sw: 35, hip: 22, skin: "#e2b08a", hair: "#4a2e1f", hairStyle: "curly", beard: 0.12, glasses: 1, top: "#B4E3CE", kind: "sweater", legs: "#3F5A66", shoes: "#E3EAEC" }, colleague: { h: 306, sw: 54, hip: 34, belly: 12, skin: "#cf9570", hair: "#2d2422", hairStyle: "bald", mous: 1, top: "#8FB0BF", kind: "shirt", tie: "#24505C", legs: "#2C3F4A", shoes: "#18242B" }, customer: { h: 292, sw: 43, hip: 46, belly: 12, skin: "#e6b594", hair: "#3b2620", hairStyle: "scarf", scarf: "#E6EEEF", top: "#3C7466", kind: "manteau", legs: "#2F424B", shoes: "#22323A" }, neighbour: { h: 288, sw: 36, hip: 26, belly: 7, lean: 0.2, skin: "#d8a683", hair: "#e8e1d5", hairStyle: "cap", cap: "#46606B", mous: 0.9, top: "#5F7F8B", kind: "vest", under: "#E9EFF0", legs: "#3D4F58", shoes: "#22313A" }, barber: { h: 338, sw: 39, hip: 25, skin: "#c98f68", hair: "#1f1a1b", hairStyle: "slick", mous: 1.5, top: "#E1EAEC", kind: "shirt", apron: "#1F3843", legs: "#33454E", shoes: "#17232A" }, gym: { h: 334, sw: 62, hip: 26, skin: "#c98d66", hair: "#241d1d", hairStyle: "short", beard: 0.3, top: "#2F7467", kind: "tee", legs: "#33454F", shoes: "#E3EAEC" }, baker: { h: 304, sw: 47, hip: 40, belly: 30, skin: "#d79c78", hair: "#33261f", hairStyle: "cap", cap: "#F2F6F7", mous: 1.1, top: "#BFCDD2", kind: "shirt", apron: "#F2F6F7", legs: "#566B74", shoes: "#2E3F48" }, classmate: { h: 312, sw: 33, hip: 29, skin: "#e8ba97", hair: "#3a2420", hairStyle: "scarf", scarf: "#92CDB6", top: "#2E5361", kind: "manteau", legs: "#202F38", shoes: "#E3EAEC", bag: "#548576" }, mentor: { h: 350, sw: 45, hip: 27, skin: "#d6a07b", hair: "#a9a39b", hairStyle: "grey", beard: 0.35, top: "#1F4152", kind: "blazer", under: "#EEF3F4", legs: "#3B4D56", shoes: "#263740" }, seller: { h: 344, sw: 47, hip: 24, lean: 0.16, skin: "#dba583", hair: "#17141a", hairStyle: "slick", top: "#7B8A92", kind: "suit", under: "#F2F6F7", tie: "#2F6F62", legs: "#69777F", shoes: "#141D23" }, mother: { h: 300, sw: 38, hip: 38, belly: 6, skin: "#dfae8b", hair: "#5a4a44", hairStyle: "scarf", scarf: "#9DB3BF", top: "#4A6965", kind: "manteau", legs: "#384850", shoes: "#2B3A42" }, girl: { h: 214, sw: 25, hip: 20, skin: "#ecc09e", hair: "#5a3421", hairStyle: "bun", top: "#92CDB6", kind: "sweater", legs: "#4E6872", shoes: "#3C7466", face: 1.12 } }, Ue = 0.62, Ce = (e, n, l, i, t) => {
    let u = n[0] - e[0], r = n[1] - e[1], h = Math.hypot(u, r) || 1, a = Math.min(h, l + i - 0.6), d = u / h, S = r / h, k = (l * l - i * i + a * a) / (2 * a), b = Math.sqrt(Math.max(0, l * l - k * k));
    return [[e[0] + d * k - S * b * t, e[1] + S * k + d * b * t], [e[0] + d * a, e[1] + S * a]];
  }, E0 = (e, n, l, i, t, u, r, h, a = 1) => {
    let d = [], S = [], b = (c) => {
      let C = [f(n[0], l[0], 0.62), f(n[1], l[1], 0.62)], T = [f(l[0], i[0], 0.38), f(l[1], i[1], 0.38)];
      if (c < 0.35) return [f(n[0], C[0], c / 0.35), f(n[1], C[1], c / 0.35)];
      if (c > 0.65) return [f(T[0], i[0], (c - 0.65) / 0.35), f(T[1], i[1], (c - 0.65) / 0.35)];
      let v = (c - 0.35) / 0.3, L = 1 - v;
      return [L * L * C[0] + 2 * L * v * l[0] + v * v * T[0], L * L * C[1] + 2 * L * v * l[1] + v * v * T[1]];
    };
    for (let c = 0; c <= 14; c++) {
      let C = c / 14 * a;
      d.push(b(C)), S.push(C < 0.5 ? f(t, u, C * 2) : f(u, r, C * 2 - 1));
    }
    let M = [], m = [];
    return d.forEach((c, C) => {
      let T = d[Math.max(0, C - 1)], v = d[Math.min(14, C + 1)], L = v[0] - T[0], D = v[1] - T[1], R = Math.hypot(L, D) || 1, P = S[C] / 2;
      M.push([c[0] - D / R * P, c[1] + L / R * P]), m.unshift([c[0] + D / R * P, c[1] - L / R * P]);
    }), U(e, [...M, ...m], h), V(e, n[0], n[1], t / 2, t / 2, h), V(e, ...d[14], S[14] / 2, S[14] / 2, h), d[14];
  }, je = (e, n, l, i) => {
    e.save(), e.translate(n[0], n[1]), e.rotate(l), e.fillStyle = i, e.beginPath(), e.moveTo(-11, -12), e.lineTo(8, -12), e.quadraticCurveTo(12, -5, 24, -3), e.quadraticCurveTo(29, -1, 28, 5), e.lineTo(-12, 5), e.quadraticCurveTo(-14, -4, -11, -12), e.fill(), N(e, -12.5, 3, 41, 3.6, 1.8, F(i, -0.4)), e.restore();
  };
  function Te(e, n, l, i, t) {
    if (!(!n || n === "none")) {
      if (e.save(), e.translate(l[0], l[1]), e.rotate(i), n === "phone" && (N(e, -7, -18, 14, 30, 3.5, "#151E21"), N(e, -5, -15.5, 10, 24, 2, "#92B0AD")), n === "cup") {
        N(e, -7, -15, 14, 19, [2, 2, 5, 5], "rgba(235,244,246,.5)"), N(e, -6, -9, 12, 12, [1, 1, 4, 4], "#5E9A87");
        for (let u = 0; u < 2; u++) {
          let r = (t * 0.45 + u * 0.5) % 1;
          Y(e, [-2 + u * 4, -18 - r * 16], [4 * Math.sin(t * 2 + u), -26 - r * 16], [-1 + u * 3, -33 - r * 18], 2, "rgba(245,250,251,".concat(0.28 * Math.sin(r * Math.PI), ")"));
        }
      }
      if (n === "card" && N(e, -4, -20, 26, 17, 2, "#EDF3F5"), n === "cane" && (y(e, [[0, -6], [6, 150]], 5, "#2C4750"), Y(e, [0, -6], [-2, -18], [-12, -12], 5, "#2C4750")), n === "bread") {
        e.rotate(0.2), N(e, -8, -34, 22, 62, 10, "#C6CDC6");
        for (let u = 0; u < 5; u++) y(e, [[-3, -26 + u * 11], [9, -29 + u * 11]], 2, "#8D9D99");
      }
      n === "pen" && y(e, [[-2, 4], [9, -13]], 3, "#252A2C"), n === "bag" && (Y(e, [-10, 14], [0, -10], [10, 14], 3, "#33505B"), N(e, -19, 12, 38, 40, 5, "#5B9382")), n === "scissors" && (y(e, [[0, 0], [16, -9]], 2.6, "#D3DADD"), y(e, [[0, -2], [16, -3 + 4 * Math.sin(t * 14)]], 2.6, "#B3BEC1")), n === "pan" && (y(e, [[0, 0], [26, 2]], 5, "#242D30"), N(e, 24, -4, 46, 11, [2, 2, 8, 8], "#313B3E")), n === "towel" && N(e, -8, -4, 16, 42, 4, "#E3E8E9"), n === "book" && (N(e, -6, -16, 34, 24, 2, "#3E7566"), N(e, -3, -14, 28, 20, 1, "#EEF3F4"), y(e, [[11, -14], [11, 6]], 1.4, "#ADB9BC")), n === "broom" && (y(e, [[-6, -70], [8, 92]], 5, "#506C76"), U(e, [[0, 88], [16, 86], [28, 128], [-10, 132]], "#A7C3BA")), e.restore();
    }
  }
  function Ke(e, n, l, i) {
    var o, s, p, I, B, O, W, s0, o0;
    let t = 30 * ((o = n.face) != null ? o : 1) * Math.sqrt(n.h / 330), u = Q((s = l.look) != null ? s : 0.55, -1, 1), r = u * 0.36 * t, h = n.skin, a = F(h, -0.2), d = n.hair, S = n.hairStyle === "scarf";
    if (S) {
      let E = n.scarf;
      e.fillStyle = F(E, -0.16), e.beginPath(), e.ellipse(-0.14 * t * u - 1, -0.02 * t, 1.2 * t, 1.22 * t, 0, 0, m0), e.fill(), U(e, [[-1.1 * t, 0], [-1.25 * t, 1.5 * t], [1 * t, 1.55 * t], [0.95 * t, 0.3 * t]], F(E, -0.12));
    }
    if (n.hairStyle === "curly") for (let E = 0; E < 9; E++) {
      let X = Math.PI * (0.92 + E * 0.145);
      V(e, Math.cos(X) * t * 0.86 - u * 3, Math.sin(X) * t * 0.86 - 2, t * 0.4, t * 0.4, F(d, -0.12));
    }
    n.hairStyle === "bun" && (V(e, -0.75 * t, -0.72 * t, 0.42 * t, 0.42 * t, d), V(e, -2, -3, 1.05 * t, 1.05 * t, d)), ["short", "slick", "grey", "bald", "cap"].includes(n.hairStyle) && V(e, -0.13 * t * u - 1, -0.08 * t, 0.99 * t, 0.98 * t, n.hairStyle === "bald" ? F(h, -0.06) : d), V(e, 0.05 * t * u, 0, 0.88 * t, 0.95 * t, h), V(e, r * 0.36, 0.42 * t, 0.7 * t, 0.62 * t, h), n.beard && (e.save(), e.globalAlpha = Q(n.beard, 0.25, 1), e.fillStyle = n0(d, h, 0.16), e.beginPath(), e.moveTo(r * 0.36 - 0.8 * t, 0.08 * t), e.quadraticCurveTo(r * 0.36 - 0.82 * t, 1.12 * t, r * 0.5, 1.12 * t), e.quadraticCurveTo(r * 0.36 + 0.78 * t, 1.08 * t, r * 0.36 + 0.74 * t, 0.12 * t), e.quadraticCurveTo(r + 0.5 * t, 0.36 * t, r + 0.34 * t, 0.32 * t), e.quadraticCurveTo(r, 0.26 * t, r - 0.34 * t, 0.33 * t), e.quadraticCurveTo(r - 0.56 * t, 0.36 * t, r * 0.36 - 0.8 * t, 0.08 * t), e.fill(), e.restore()), S || (V(e, -0.8 * t + u * -0.02 * t, 0.1 * t, 0.17 * t, 0.24 * t, a), V(e, -0.79 * t, 0.1 * t, 0.1 * t, 0.16 * t, F(h, -0.06)));
    let k = 0.35 * t, b = [r - k * (1 - 0.18 * Math.abs(u)), -0.02 * t], M = [r + k * (1 - 0.46 * Math.max(0, u)), -0.02 * t], m = "#241a1c", c = (I = l.shut) != null ? I : (i + ((p = l.seed) != null ? p : 0) * 1.37) % 3.7 < 0.13 ? 1 : 0, C = ((B = l.gaze) != null ? B : u * 0.5) * 1.6;
    for (let E of [b, M]) c > 0.5 ? y(e, [[E[0] - 3.4, E[1] + 1], [E[0] + 3.4, E[1] + 1]], 2.1, m) : (V(e, E[0] + C * 0.4, E[1], 0.098 * t, 0.135 * t, m), V(e, E[0] + C * 0.4 + 0.9, E[1] - 1.5, 0.95, 0.95, "rgba(255,250,240,.9)"));
    let T = (O = l.brow) != null ? O : 0, v = ((W = l.up) != null ? W : 0) * 0.16 * t, L = n.hairStyle === "scarf" ? n.hair : F(d, -0.1);
    Y(e, [b[0] - 0.17 * t, b[1] - 0.27 * t - v - T * -2.2], [b[0], b[1] - 0.36 * t - v], [b[0] + 0.17 * t, b[1] - 0.28 * t - v + T * 3.6], 3, L), Y(e, [M[0] - 0.15 * t, M[1] - 0.28 * t - v + T * 3.6], [M[0], M[1] - 0.36 * t - v], [M[0] + 0.15 * t, M[1] - 0.27 * t - v - T * -2.2], 3, L), Y(e, [r + 0.08 * t * u, 0.02 * t], [r + 0.24 * t * (u >= 0 ? 1 : -1), 0.22 * t], [r + 0.02 * t, 0.25 * t], 2.3, F(h, -0.3)), V(e, r - 0.42 * t, 0.24 * t, 0.17 * t, 0.12 * t, "rgba(214,96,70,.17)"), u < 0.85 && V(e, r + 0.42 * t, 0.24 * t, 0.13 * t, 0.11 * t, "rgba(214,96,70,.17)");
    let D = (s0 = l.smile) != null ? s0 : 0.25, R = l.talk ? Q(0.5 + 0.5 * O0(i * 9, 3 + ((o0 = l.seed) != null ? o0 : 0))) * l.talk : 0, P = 0.5 * t;
    if (R > 0.12 ? (V(e, r, P, 0.17 * t, 0.05 * t + 0.13 * t * R, "#6b2a24"), V(e, r, P + 0.08 * t * R, 0.1 * t, 0.05 * t * R, "#c0685a")) : Y(e, [r - 0.2 * t, P - D * 0.06 * t], [r, P + D * 0.2 * t], [r + 0.2 * t, P - D * 0.06 * t], 2.5, n.beard && n.beard > 0.5 ? "#7c4138" : "#7a3d35"), n.mous) {
      e.fillStyle = d;
      let E = n.mous;
      e.beginPath(), e.moveTo(r, 0.31 * t), e.quadraticCurveTo(r - 0.22 * t * E, 0.3 * t, r - 0.33 * t * E, 0.47 * t), e.quadraticCurveTo(r - 0.12 * t, 0.47 * t, r, 0.41 * t), e.quadraticCurveTo(r + 0.12 * t, 0.47 * t, r + 0.33 * t * E, 0.47 * t), e.quadraticCurveTo(r + 0.22 * t * E, 0.3 * t, r, 0.31 * t), e.fill();
    }
    if (n.glasses) {
      e.strokeStyle = "#3a2b26", e.lineWidth = 2;
      for (let E of [b, M]) e.beginPath(), e.ellipse(E[0], E[1] + 0.5, 0.25 * t, 0.23 * t, 0, 0, m0), e.stroke();
      y(e, [[b[0] + 0.25 * t, -1], [M[0] - 0.25 * t, -1]], 2, "#3a2b26"), y(e, [[b[0] - 0.25 * t, -1], [-0.78 * t, 1]], 2, "#3a2b26");
    }
    e.fillStyle = d;
    let z = (E) => {
      e.beginPath(), e.moveTo(E[0][0] * t, E[0][1] * t);
      for (let X = 1; X < E.length; X++) {
        let w = E[X];
        e.quadraticCurveTo(w[0] * t, w[1] * t, w[2] * t, w[3] * t);
      }
      e.closePath(), e.fill();
    }, J = (E, X, w, h0, P0, M0) => Y(e, [E * t, X * t], [w * t, h0 * t], [P0 * t, M0 * t], 1.6, F(d, 0.16));
    if ((n.hairStyle === "short" || n.hairStyle === "grey") && (z([[-0.72, 0.16], [-0.98, 0.1, -1.02, -0.3], [-1.08, -0.98, -0.42, -1.14], [0.1, -1.32, 0.62, -1.24], [1.06, -1.14, 0.98, -0.62], [0.82, -0.86, 0.5, -0.7], [0.06, -0.52, -0.36, -0.62], [-0.56, -0.5, -0.56, -0.2], [-0.6, 0, -0.72, 0.16]]), J(-0.34, -0.72, 0.1, -1.06, 0.72, -1.02), J(-0.6, -0.62, -0.3, -1, 0.2, -1.1)), n.hairStyle === "slick" && (z([[-0.74, 0.14], [-0.98, 0.1, -1.04, -0.34], [-1.06, -1, -0.4, -1.12], [0.3, -1.26, 0.72, -0.94], [0.92, -0.74, 0.88, -0.5], [0.7, -0.84, 0.3, -0.8], [-0.1, -0.76, -0.42, -0.5], [-0.62, -0.3, -0.6, -0.06], [-0.62, 0.04, -0.74, 0.14]]), J(0.62, -0.8, 0, -1.06, -0.7, -0.7), J(0.3, -0.84, -0.3, -0.9, -0.78, -0.46)), n.hairStyle === "curly") for (let E = 0; E < 7; E++) {
      let X = Math.PI * (1.02 + E * 0.155);
      V(e, Math.cos(X) * t * 0.76 + 2, Math.sin(X) * t * 0.82 - 3, t * 0.33, t * 0.31, E % 2 ? d : F(d, 0.08));
    }
    if (n.hairStyle === "bald" && (e.beginPath(), e.moveTo(-0.97 * t, 0.24 * t), e.quadraticCurveTo(-1.08 * t, -0.44 * t, -0.72 * t, -0.5 * t), e.quadraticCurveTo(-0.6 * t, -0.2 * t, -0.72 * t, 0.16 * t), e.closePath(), e.fill(), Y(e, [-0.3 * t, -0.76 * t], [0.05 * t, -0.86 * t], [0.38 * t, -0.72 * t], 2.4, F(h, 0.32))), n.hairStyle === "bun" && (e.beginPath(), e.moveTo(-0.92 * t, 0.1 * t), e.quadraticCurveTo(-1.02 * t, -1.1 * t, 0.05 * t, -1.08 * t), e.quadraticCurveTo(0.92 * t, -1.02 * t, 0.86 * t, -0.2 * t), e.quadraticCurveTo(0.3 * t, -0.42 * t, 0, -0.72 * t), e.quadraticCurveTo(-0.4 * t, -0.3 * t, -0.7 * t, 0.1 * t), e.closePath(), e.fill()), n.hairStyle === "cap") {
      let E = n.cap;
      N(e, -0.92 * t, -0.4 * t, 0.24 * t, 0.52 * t, 4, n.kind === "vest" ? d : F(d, 0.05)), e.fillStyle = E, e.beginPath(), e.moveTo(-1.02 * t, -0.34 * t), e.quadraticCurveTo(-1.08 * t, -1.2 * t, 0, -1.26 * t), e.quadraticCurveTo(0.98 * t, -1.2 * t, 0.96 * t, -0.44 * t), e.closePath(), e.fill(), n.kind === "vest" ? (e.fillStyle = F(E, -0.2), e.beginPath(), e.moveTo(0.1 * t, -0.5 * t), e.quadraticCurveTo(0.9 * t, -0.72 * t, 1.38 * t, -0.26 * t), e.quadraticCurveTo(0.8 * t, -0.36 * t, 0.1 * t, -0.34 * t), e.fill()) : N(e, -1.04 * t, -0.56 * t, 2.02 * t, 0.24 * t, 5, F(E, -0.1));
    }
    if (S) {
      let E = n.scarf;
      e.fillStyle = d, e.beginPath(), e.moveTo(-0.62 * t, -0.34 * t), e.quadraticCurveTo(0.1 * t, -1.06 * t, 0.84 * t, -0.34 * t), e.quadraticCurveTo(0.3 * t, -0.66 * t, -0.1 * t + r * 0.2, -0.52 * t), e.quadraticCurveTo(-0.44 * t, -0.4 * t, -0.62 * t, -0.34 * t), e.fill(), e.fillStyle = E, e.beginPath(), e.moveTo(0.86 * t, -0.42 * t), e.quadraticCurveTo(0.8 * t, -1.24 * t, -0.16 * t, -1.25 * t), e.quadraticCurveTo(-1.24 * t, -1.16 * t, -1.2 * t, 0.1 * t), e.quadraticCurveTo(-1.2 * t, 0.9 * t, -0.9 * t, 1.42 * t), e.lineTo(0.62 * t, 1.42 * t), e.quadraticCurveTo(0.96 * t, 0.96 * t, 0.8 * t, 0.62 * t), e.quadraticCurveTo(0.42 * t, 1.16 * t, 0.02 * t, 1.02 * t), e.quadraticCurveTo(-0.66 * t, 0.86 * t, -0.72 * t, -0.06 * t), e.quadraticCurveTo(-0.56 * t, -0.74 * t, 0.2 * t, -0.8 * t), e.quadraticCurveTo(0.62 * t, -0.76 * t, 0.86 * t, -0.42 * t), e.fill(), Y(e, [-0.84 * t, 0.5 * t], [-0.5 * t, 1.16 * t], [0.3 * t, 1.28 * t], 2.2, F(E, -0.2)), Y(e, [-1 * t, -0.3 * t], [-0.7 * t, -0.96 * t], [0, -1.08 * t], 2, F(E, 0.3));
    }
  }
  function k0(e, n, l) {
    var _0, H0, x0, w0, g0, ee, te, re, ne, oe, ae, ie, le, se, ue, ce;
    let i = typeof n == "string" ? l0[n] : n, t = (_0 = l.t) != null ? _0 : 0, u = i.h, r = u / 330, h = 0.47 * u, a = 0.305 * u, d = Q((H0 = l.v) != null ? H0 : 0), S = (x0 = l.seed) != null ? x0 : 0, k = Q((w0 = l.sit) != null ? w0 : 0), b = (g0 = l.seat) != null ? g0 : 92, M = (ee = l.front) != null ? ee : 0.5, m = Ue * u, c = (((te = l.s) != null ? te : 0) / m + 0.3) % 1, C = Math.sin(t * 1.7 + S * 2.1) * 1.1 * r, T = i.kind === "manteau", v = (re = l.dir) != null ? re : 1;
    l.k !== 0 && T0(e, l.x, l.y + 3, (k > 0.5 ? 60 : 46) * r + d * 10, 10 * r, 0.36), e.save(), e.translate(l.x, l.y), e.scale(v, 1);
    let L = d * (9 + 3.6 * Math.cos((c - 0.05) * 2 * m0)) * r, D = 0, R = -f(h * 1.02 + 13.5 * r, b + 13 * r, k) + L + ((ne = l.bob) != null ? ne : 0), P = ((oe = i.lean) != null ? oe : 0) + ((ae = l.lean) != null ? ae : 0) + d * 0.05, z = Math.sin(P), J = Math.cos(P), o = (q, $) => [D + q * J - $ * z, R + q * z + $ * J], s = f(24 * r, i.sw, M * 0.9 + 0.1), p = f(20 * r, i.hip, M * 0.8 + 0.2), I = (ie = i.belly) != null ? ie : 0, B = -a + 15 * r, O = (le = l.lit) != null ? le : 1, W = (q, $, Z) => {
      let j = e.createLinearGradient($, 0, Z, 0);
      return j.addColorStop(0, F(q, O > 0 ? -0.2 : 0.09)), j.addColorStop(0.55, q), j.addColorStop(1, F(q, O > 0 ? 0.09 : -0.2)), j;
    }, s0 = (q, $) => {
      let Z = (c + q) % 1, j = 0.6, e0, r0 = 0, H = 0;
      if (Z < j) e0 = m * (0.3 - Z), H = Z > 0.46 ? (Z - 0.46) / 0.14 * 0.5 : Z < 0.07 ? -0.28 * (1 - Z / 0.07) : 0, r0 = -Math.max(0, H) * 16 * r;
      else {
        let t0 = (Z - j) / (1 - j), p0 = t0 * t0 * (3 - 2 * t0);
        e0 = m * f(-0.3, 0.3, p0), r0 = -Math.sin(t0 * Math.PI) * 20 * r * d, H = f(0.55, -0.28, p0) * d;
      }
      let K = $ * 9 * r * (0.4 + M), _ = [f(e0, $ * (6 + 7 * M) * r, 1 - d), r0 * d];
      return [[f(_[0] + K * 0, 0.43 * h + 20 * r + $ * 9 * r, k), f(_[1], 0, k) - 6 * r], f(H * d, 0, k)];
    }, [o0, E] = s0(0, -1), [X, w] = s0(0.5, 1), h0 = h * 0.51, P0 = h * 0.51, M0 = i.legs, Z0 = (q, $, Z, j) => {
      let e0 = [$[0] - 1 * r, $[1] - 9 * r], r0 = k > 0.05 ? 1 : Math.min(1, 0.545 * Math.hypot(e0[0] - q[0], e0[1] - q[1]) / h0), [H, K] = Ce(q, e0, h0 * r0, P0 * r0, -1), _ = j ? F(M0, -0.26) : M0;
      je(e, [K[0] + 1, K[1] + 9 * r], Z, j ? F(i.shoes, -0.24) : i.shoes);
      let t0 = T && k < 0.05;
      t0 && (e.save(), e.beginPath(), e.rect(-900, -h * 0.38, 1800, 900), e.clip()), E0(e, q, H, K, 33 * r, 27 * r, 21 * r, _), t0 && e.restore();
    }, ke = [D - p * 0.38, R + 2], De = [D + p * 0.38, R + 2], d0 = o(0, -a), u0 = [d0[0] + (7 + ((se = l.nod) != null ? se : 0) * 7) * r + P * 12, d0[1] - 33 * r + Math.abs((ue = l.nod) != null ? ue : 0) * 4 + C * 0.4], N0 = o(-s + 9 * r, B + C * 0.5), U0 = o(s - 8 * r, B + C * 0.5), A0 = 0.166 * u, q0 = 0.158 * u, j0 = d * 0.62 * Math.sin((c + 0.2) * m0), K0 = (q, $) => [q[0] + Math.sin($ + 0.1) * (A0 + q0) * 0.96, q[1] + Math.cos($) * (A0 + q0) * 0.965], X0 = [u0[0] - 20 * r, u0[1] + 17 * r], S0 = l.nh ? o(l.nh[0] * r, l.nh[1] * r) : K0(N0, -j0), Be = l.fh ? o(l.fh[0] * r, l.fh[1] * r) : K0(U0, j0);
    l.ear && (S0 = [f(S0[0], X0[0], l.ear), f(S0[1], X0[1], l.ear)]);
    let Pe = i.kind === "tee", Y0 = i.kind === "vest" ? i.under : i.top, J0 = (q, $, Z, j) => {
      var fe, he, de;
      let [e0, r0] = Ce(q, $, A0, q0, 1), H = Z ? 0 : (fe = l.ear) != null ? fe : 0, K = [f(r0[0], $[0], H), f(r0[1], $[1], H)], _ = [f(e0[0], q[0] - 11 * r, H), f(e0[1], q[1] + 27 * r, H)], t0 = Z ? F(Y0, -0.24) : Y0, p0 = Z ? F(i.skin, -0.2) : i.skin, be = Math.atan2(K[1] - _[1], K[0] - _[0]), me = () => {
        V(e, K[0], K[1], 9.4 * r, 8.6 * r, p0, be);
      };
      j === "phone" && !Z && ((he = l.ear) != null ? he : 0) > 0.5 && Te(e, j, [K[0] + 1, K[1] - 9], -0.12, t), Pe ? (E0(e, q, _, K, 25 * r, 19 * r, 14 * r, p0), E0(e, q, _, K, 29 * r, 26 * r, 22 * r, t0, 0.36), me()) : (me(), E0(e, q, _, [f(K[0], _[0], 0.1), f(K[1], _[1], 0.1)], 25 * r, 21 * r, 17.5 * r, t0)), j && !(j === "phone" && !Z && ((de = l.ear) != null ? de : 0) > 0.5) && (Te(e, j, K, j === "phone" ? 0.35 : 0, t), V(e, K[0] + 1, K[1] + 2, 7.5 * r, 6.5 * r, p0, be));
    };
    if (i.bag) {
      let q = o(-s - 4 * r, -a * 0.62);
      N(e, q[0] - 15 * r, q[1] - 24 * r, 28 * r, 62 * r, 11, i.bag);
    }
    J0(U0, Be, true, l.fi), Z0(De, X, w, true), Z0(ke, o0, E, false);
    let Q0 = o(-s, B + 6 * r), Ae = o(-s * 0.62, -a + 2 * r), qe = o(s * 0.66, -a + 2 * r), Ve = o(s, B + 6 * r), g = i.kind === "sweater" || i.kind === "tee" || i.kind === "shirt" ? 5 * r : 17 * r, Le = o(-p - 3 * r, g), Re = o(p + 3 * r + I * 0.5, g), Ie = o(-p * 0.98, -a * 0.38), ye = o(p * 1 + I, -a * 0.34), W0 = () => {
      e.beginPath(), e.moveTo(...Q0), e.quadraticCurveTo(...o(-s * 0.98, -a + 1), ...Ae), e.lineTo(...qe), e.quadraticCurveTo(...o(s * 0.98, -a + 1), ...Ve), e.quadraticCurveTo(...ye, ...Re), e.lineTo(...Le), e.quadraticCurveTo(...Ie, ...Q0), e.closePath();
    }, V0 = D - s, L0 = D + s + I * 0.5;
    if (T) {
      let q = Math.min(o0[0], X[0]), $ = Math.max(o0[0], X[0]), Z = k > 0.5 ? R + 34 * r : -h * 0.36, j = k > 0.5 ? 0.46 * h : 0;
      e.fillStyle = W(i.top, V0, L0), e.beginPath(), e.moveTo(...o(-p * 1.02, -a * 0.3)), e.lineTo(...o(p * 1.02 + I, -a * 0.3)), k > 0.5 ? (e.quadraticCurveTo(D + p + 40 * r, R - 12 * r, D + j + 34 * r, R - 8 * r), e.lineTo(D + j + 30 * r, R + 36 * r), e.lineTo(D - p, R + 18 * r)) : (e.quadraticCurveTo(D + p + (9 + 0.16 * Math.max(0, $)) * r, R + 24 * r, D + p + 9 * r + Math.max(0, $) * 0.52, Z - Math.max(0, $) * 0.06), e.quadraticCurveTo(D, Z + 7 * r, D - p - 9 * r + Math.min(0, q) * 0.44, Z), e.quadraticCurveTo(D - p - 8 * r, R + 20 * r, ...o(-p * 1.02, -a * 0.3))), e.closePath(), e.fill(), k <= 0.5 && y(e, [o(p * 0.35, -a * 0.3), [D + p * 0.42 + ($ + q) * 0.1, Z]], 1.8, F(i.top, -0.26));
    }
    e.fillStyle = W(i.top, V0, L0), W0(), e.fill(), e.save(), W0(), e.clip();
    let A = s * 0.3;
    if (i.kind === "jacket" && (U(e, [o(-s * 0.1, -a - 4), o(s * 0.74, -a - 4), o(A + 11 * r, g + 6), o(A - 7 * r, g + 6)], i.under), U(e, [o(-s * 0.28, -a), o(s * 0.1, -a), o(A - 2 * r, -a * 0.52), o(A - 13 * r, -a * 0.66)], F(i.top, 0.12)), U(e, [o(s * 0.56, -a), o(s * 0.92, -a), o(A + 22 * r, -a * 0.62), o(A + 13 * r, -a * 0.52)], F(i.top, 0.06)), y(e, [o(A - 7 * r, -a * 0.5), o(A - 8 * r, g)], 2, F(i.top, -0.3)), y(e, [o(-s * 0.56, -a * 0.3), o(-s * 0.06, -a * 0.27)], 2.4, F(i.top, -0.28))), (i.kind === "blazer" || i.kind === "suit") && (U(e, [o(-s * 0.06, -a - 4), o(s * 0.72, -a - 4), o(A + 3 * r, -a * 0.36)], i.under), i.tie && U(e, [o(A - 4 * r, -a), o(A + 7 * r, -a), o(A + 9 * r, -a * 0.46), o(A + 3 * r, -a * 0.38), o(A - 3 * r, -a * 0.46)], i.tie), U(e, [o(-s * 0.3, -a), o(-s * 0.02, -a), o(A + 3 * r, -a * 0.34), o(A - 14 * r, -a * 0.6)], F(i.top, 0.13)), U(e, [o(s * 0.7, -a), o(s * 0.98, -a), o(A + 20 * r, -a * 0.58), o(A + 3 * r, -a * 0.34)], F(i.top, 0.07)), y(e, [o(A + 3 * r, -a * 0.34), o(A + 1 * r, g)], 2, F(i.top, -0.3)), V(e, ...o(A - 1, -a * 0.2), 2.3, 2.3, F(i.top, -0.4))), i.kind === "shirt" && (y(e, [o(A, -a), o(A + 2 + I * 0.3, g)], 1.8, F(i.top, -0.18)), i.tie && U(e, [o(A - 5 * r, -a + 3), o(A + 6 * r, -a + 3), o(A + 10 * r + I * 0.2, -a * 0.32), o(A + 3 * r + I * 0.2, -a * 0.22), o(A - 4 * r + I * 0.2, -a * 0.32)], i.tie), U(e, [o(-s * 0.08, -a - 2), o(A, -a + 9 * r), o(-s * 0.02, -a + 14 * r), o(-s * 0.3, -a + 5 * r)], F(i.top, 0.24)), U(e, [o(s * 0.66, -a - 2), o(A, -a + 9 * r), o(s * 0.62, -a + 14 * r), o(s * 0.86, -a + 5 * r)], F(i.top, 0.18))), i.kind === "sweater" && (N(e, D - s - 20, R + g - 11 * r, 2 * s + 60, 14 * r, 0, F(i.top, -0.16)), Y(e, o(-s * 0.3, -a + 2), o(A, -a + 12 * r), o(s * 0.8, -a + 2), 6, F(i.top, -0.16))), i.kind === "vest") {
      U(e, [o(-s * 0.02, -a - 4), o(s * 0.7, -a - 4), o(A + 2 * r, -a * 0.42)], i.under), y(e, [o(A + 2 * r, -a * 0.42), o(A + 2 * r, g)], 2, F(i.top, -0.3));
      for (let q = 0; q < 3; q++) V(e, ...o(A - 3 * r, -a * (0.34 - q * 0.14)), 2, 2, F(i.top, -0.45));
    }
    if (i.kind === "tee" && (Y(e, o(-s * 0.1, -a + 1), o(A, -a + 11 * r), o(s * 0.62, -a + 1), 3, F(i.top, -0.24)), Y(e, o(-s * 0.4, -a * 0.62), o(A * 0.4, -a * 0.5), o(A, -a * 0.64), 2, F(i.top, -0.16))), T && y(e, [o(p * 0.35, -a), o(p * 0.35 + I * 0.2, g)], 1.8, F(i.top, -0.24)), e.restore(), i.apron) {
      let q = i.apron, $ = k > 0.5 ? R + 8 * r : -h * 0.44;
      e.fillStyle = W(q, V0, L0), e.beginPath(), e.moveTo(...o(-s * 0.3, -a * 0.76)), e.lineTo(...o(s * 0.78, -a * 0.76)), e.quadraticCurveTo(...o(p + I * 1.1, -a * 0.3), D + p + I * 0.7 + 3 * r, R + 6 * r), e.lineTo(D + p + I * 0.5 + 5 * r, $), e.lineTo(D - p * 0.62, $), e.lineTo(...o(-p * 0.72, -a * 0.28)), e.closePath(), e.fill(), y(e, [o(-s * 0.3, -a * 0.76), o(-s * 0.16, -a)], 3.4, q), y(e, [o(s * 0.78, -a * 0.76), o(s * 0.56, -a)], 3.4, q), y(e, [o(-p * 0.7, -a * 0.3), o(p + I, -a * 0.28)], 2.6, F(q, -0.3));
    }
    E0(e, [d0[0] + 2 * r, d0[1] + 6 * r], [f(d0[0], u0[0], 0.5) + 1, f(d0[1], u0[1], 0.4)], [u0[0] - 1, u0[1] + 14 * r], 21 * r, 19 * r, 18 * r, F(i.skin, -0.16)), e.save(), e.translate(...u0), e.rotate(P * 0.35 + ((ce = l.nod) != null ? ce : 0) * 0.3), Ke(e, i, l, t), e.restore(), J0(N0, S0, false, l.ni), e.restore();
  }
  function ve(e, n, l, i, t, u, r, h = 0.5) {
    let a = { g: e, b: e, f: e, under: [], t, h: (u % 24 + 24) % 24, Z: [], L: [], glow: [], cam: i, vh: l };
    pe(e, n, l, i, (d, S, k) => {
      a.g = d, a.b = S, a.f = k, r(a);
    }, a.Z, a.L, (d) => a.glow.forEach((S) => S(d)), h, (d) => a.under.forEach((S) => S(d)));
  }
  var D0 = (e, n, l) => {
    let i = 0;
    for (; i < n.length - 2 && e >= n[i + 1][0]; ) i++;
    let t = n[i], u = n[i + 1];
    return n0(t[l], u[l], a0(e, t[0], u[0]));
  }, $0 = [[0, "#051B23", "#1D353F"], [5, "#122C35", "#445860"], [6.6, "#597681", "#BFDDD2"], [8.2, "#99B1BB", "#D8E2E5"], [13, "#9EB9C4", "#DDE9E7"], [16.4, "#9AACB2", "#D3E5E0"], [18.4, "#405E6A", "#8FC2B0"], [19.8, "#0E303C", "#40606C"], [21, "#051B23", "#1D353F"], [24, "#051B23", "#1D353F"]];
  var Xe = [[0, "#3F5C68"], [5.4, "#566E78"], [7, "#ACCAD6"], [9, "#F8FBFC"], [15, "#F5FAFB"], [17.6, "#CFE3DC"], [19.2, "#63757D"], [20.8, "#3F5E6A"], [24, "#3F5C68"]];
  var Ee = (e) => D0(e, Xe, 1), Ye = (e) => Q(1 - a0(e, 5.6, 7.6) + a0(e, 17.6, 19.6));
  function Fe(e, n, l, i, t, u = 1, r = 1, h) {
    let { b: a, t: d } = e, S = e.h, k = Ye(S);
    a.save(), a.beginPath(), a.rect(n, l, i, t), a.clip(), a.fillStyle = i0(a, 0, l, 0, l + t, D0(S, $0, 1), D0(S, $0, 2)), a.fillRect(n, l, i, t);
    for (let m = 0; m < i * t / 9e3; m++) {
      let c = k * (0.35 + 0.65 * G(m + u)) * (0.7 + 0.3 * Math.sin(d * (0.6 + G(m) * 1.4) + m));
      c > 0.02 && V(a, n + G(m * 3.1 + u) * i, l + G(m * 7.7 + u) * t * 0.62, 1.1 + G(m * 2) * 1.2, 1.1 + G(m * 2) * 1.2, "rgba(239,246,248,".concat(c, ")"));
    }
    let b = (S - 6.3) / 12.4;
    if (b > -0.06 && b < 1.06) {
      let m = n + i * (0.08 + 0.84 * b), c = l + t * (0.84 - 0.66 * Math.sin(Math.PI * Q(b)));
      a.fillStyle = b0(a, m, c, t * 0.4, "rgba(229,242,245,.6)", "rgba(215,232,237,.16)", "rgba(215,232,237,0)"), a.fillRect(n, l, i, t), V(a, m, c, t * 0.045, t * 0.045, "#F2F6F7");
    }
    let M = (S + 24 - 18.6) % 24 / 11.8;
    if (M < 1) {
      let m = h ? h[0] + 60 * M : n + i * (0.12 + 0.76 * M), c = h ? h[1] - 50 * M : l + t * (0.66 - 0.46 * Math.sin(Math.PI * M)), C = h ? h[2] : t * 0.034;
      a.fillStyle = b0(a, m, c, C * 6, "rgba(207,229,238,".concat(0.28 * k, ")"), "rgba(207,229,238,0)"), a.fillRect(n, l, i, t), a.globalAlpha = k, V(a, m, c, C, C, "#E8EEEF"), a.globalAlpha = 1;
    }
    if (r >= 0) for (let m = 0; m < 4; m++) {
      let c = i * (0.2 + 0.12 * G(m + u * 2)), C = n - c + (G(m * 5 + u) * (i + 2 * c) + d * (3 + 3 * G(m))) % (i + 2 * c), T = l + t * (0.13 + 0.12 * m), v = n0("#E6EDEF", "#2E4C57", k);
      a.globalAlpha = 0.5;
      for (let L = 0; L < 4; L++) V(a, C + (L - 1.5) * c * 0.22, T - L % 2 * c * 0.05, c * 0.2, c * 0.075, v);
      a.globalAlpha = 1;
    }
    if (r > 0) {
      let m = n0(D0(S, $0, 2), "#213841", 0.42 + 0.2 * k), c = l + t;
      a.fillStyle = m, a.beginPath(), a.moveTo(n, c);
      let C = 9;
      for (let T = 0; T <= C; T++) a.lineTo(n + i * T / C, c - t * (0.2 + 0.14 * G(T * 3 + u) + T % 2 * 0.07));
      a.lineTo(n + i, c), a.fill();
      for (let T = 0; T < 2; T++) {
        let v = n0(m, "#14262C", 0.34 + T * 0.32), L = n - 10;
        for (let D = 0; L < n + i; D++) {
          let R = Math.max(16, i * (0.05 + 0.05 * G(D * 9 + T * 40 + u))), P = t * (0.09 + 0.13 * G(D * 4 + T * 17 + u)) * (T ? 0.8 : 1.15);
          a.fillStyle = v, a.fillRect(L, c - P, R + 1, P);
          for (let z = 0; z < 6; z++) G(D * 31 + z * 7 + T * 3 + u) > 0.5 && (a.fillStyle = "rgba(180,227,206,".concat((0.12 + 0.75 * k) * (T ? 1 : 0.6), ")"), a.fillRect(L + R * (0.16 + 0.34 * (z % 2)), c - P + P * (0.12 + 0.24 * Math.floor(z / 2)), Math.max(2, R * 0.14), Math.max(2.4, P * 0.08)));
          L += R + 2;
        }
      }
    }
    a.restore();
  }
  var Me = (e, n, l, i, t, u = "hero", r = 1, h = 0) => {
    let { g: a, t: d } = e;
    v0(a, n, l, () => {
      T0(a, 0, 4, 340, 20, 0.42), a.beginPath(), a.moveTo(-318, -58), a.lineTo(-323, -128), a.quadraticCurveTo(-320, -168, -288, -178), a.quadraticCurveTo(-262, -240, -196, -246), a.lineTo(18, -252), a.quadraticCurveTo(92, -248, 152, -180), a.quadraticCurveTo(262, -172, 304, -140), a.quadraticCurveTo(326, -122, 322, -62), a.lineTo(316, -48), a.lineTo(-306, -48), a.closePath(), a.fillStyle = i0(a, 0, -252, 0, -48, "#86AE9D", "#5E8D7B", "#416B5E"), a.fill();
      let k = (m) => {
        a.beginPath(), m.forEach((c, C) => C ? a.lineTo(...c) : a.moveTo(...c)), a.closePath();
      }, b = [[-52, -178], [-52, -234], [16, -235], [58, -224], [116, -180]], M = [[-240, -178], [-204, -228], [-66, -234], [-66, -178]];
      for (let m of [b, M]) k(m), a.fillStyle = "#22383F", a.fill();
      a.save(), k(b), a.clip(), k0(a, u, { x: -8, y: 0, t: d, sit: 1, seat: 56, k: 0, nh: h > 0 ? [f(56, 34, h), f(-40, -150 - 8 * Math.sin(d * 9), h)] : [60, -48], smile: 0.95, seed: 1 }), a.restore(), a.save(), k(b), a.clip(), U(a, [[-40, -178], [10, -240], [40, -240], [-10, -178]], "rgba(235,246,248,.18)"), a.restore(), a.save(), k(M), a.clip(), U(a, [[-190, -178], [-140, -240], [-96, -240], [-146, -178]], "rgba(235,246,248,.14)"), a.restore(), y(a, [[-306, -128], [300, -124]], 3, "rgba(20,42,48,.35)"), y(a, [[-59, -176], [-59, -56]], 3, "rgba(20,42,48,.4)"), N(a, -40, -150, 34, 7, 3, "#35564D"), U(a, [[268, -150], [306, -136], [312, -118], [272, -128]], "#E8F3F0"), N(a, -322, -152, 20, 34, 4, "#8D5B56"), N(a, -300, -58, 604, 12, 3, "#22383F");
      for (let m of [-204, 206]) {
        V(a, m, -54, 68, 66, "#16262D"), V(a, m, -54, 56, 56, "#22333B"), V(a, m, -54, 38, 38, "#B5C4CB");
        for (let c = 0; c < 5; c++) {
          let C = i / 56 + c / 5 * Math.PI * 2;
          y(a, [[m, -54], [m + Math.cos(C) * 34, -54 + Math.sin(C) * 34]], 8, "#5F7F8B");
        }
        V(a, m, -54, 9, 9, "#2E4953");
      }
    }, r), t > 0 && (e.L.push({ x: n + 420 * r, y: l - 110 * r, r: 420 * r, c: "#E8F6EF", k: 0.75 * t }), e.glow.push((S) => {
      S.fillStyle = i0(S, n + 300 * r, 0, n + 760 * r, 0, "rgba(226,244,238,".concat(0.3 * t, ")"), "rgba(226,244,238,0)"), S.beginPath(), S.moveTo(n + 300 * r, l - 138 * r), S.lineTo(n + 760 * r, l - 190 * r), S.lineTo(n + 760 * r, l - 6), S.lineTo(n + 306 * r, l - 118 * r), S.fill(), V(S, n + 294 * r, l - 134 * r, 17 * r, 11 * r, x("#F4FBF8", t));
    }));
  };
  var F0 = 3e3, G0 = 640, f0 = (e) => {
    let n = Q(e / F0), l = n * n * (3 - 2 * n), i = Q((e - F0 - 260) / 2600), t = i * i * (3 - 2 * i);
    return -G0 * l + 0.72 * G0 * t;
  }, Se = (e) => Math.atan2(f0(e + 40) - f0(e - 40), 80), B0 = (e) => f(230, F0 + 60, e), z0 = [l0.hero, { ...l0.friend, h: 326, hairStyle: "short", glasses: void 0 }, { ...l0.classmate, bag: void 0 }, l0.colleague, { ...l0.customer }, l0.mentor];
  function Je(e, n) {
    let l = e.width, i = e.height, t = e.getContext("2d"), u = B0(n.d), r = Se(u), h = n.t, a = f(l / 1230, Math.min(l / 3900, i / 1500), n.wide), d = f(u - 90, F0 * 0.52, n.wide), S = f(f0(u) - 190, -G0 * 0.5 - 0.17 * (i / Math.min(l / 3900, i / 1500)), n.wide);
    ve(t, l, i, { x: d, y: S, z: a }, h, n.h, (k) => {
      let { g: b, b: M } = k, m = l / a + 200, c = i / a + 200, C = d - m / 2, T = S - c / 2;
      if (Fe(k, C, T, m, c, 5, -1), k.Z.push({ r: [C, T, m, c], c: Ee(k.h) }), n.dawn) {
        let o = d - m * 0.17, s = S + f(40, 330, n.wide) - f(330, 620, n.wide) + f(120, -430, n.dawn), p = 105, I = Math.min(1, n.dawn * 4);
        M.save(), M.globalAlpha = I;
        let B = M.createRadialGradient(o, s, p * 0.5, o, s, p * 11);
        B.addColorStop(0, "rgba(242,250,247,.85)"), B.addColorStop(0.25, "rgba(214,240,230,.34)"), B.addColorStop(1, "rgba(214,240,230,0)"), M.fillStyle = B, M.fillRect(C, T, m, c), V(M, o, s, p, p, "#F6FBFA"), M.restore();
      }
      for (let o = 0; o < 4; o++) {
        let s = S + f(40, 330, n.wide) - f(330, 620, n.wide) + o * f(105, 175, n.wide), p = (16e-4 + o * 5e-4) * f(1, 0.5, n.wide), I = f(1, 1.5, n.wide);
        M.fillStyle = i0(M, 0, s - 130 * I, 0, s + 260 * I, ["#86A4AA", "#6F939B", "#56808A", "#416873"][o], ["#9DB7BB", "#86A6AC", "#6B9099", "#4D7480"][o]), M.beginPath(), M.moveTo(C, T + c);
        for (let B = 0; B <= 60; B++) {
          let O = C + B * m / 60, W = (O - d * (0.92 - o * 0.13)) * p;
          M.lineTo(O, s - I * (74 * Math.sin(W + o * 1.9) + 30 * Math.sin(W * 2.7 + o) + 9 * Math.sin(W * 7.1 + o * 3)));
        }
        M.lineTo(C + m, T + c), M.fill();
      }
      let v = m / 70, L = [];
      for (let o = 0; o <= 70; o++) {
        let s = C + o * v;
        L.push([s, f0(s)]);
      }
      let D = Math.min(...L.map((o) => o[1]));
      U(b, [...L, [C + m, T + c], [C, T + c]], i0(b, 0, D, 0, D + f(620, 1e3, n.wide), "#5C8A78", "#2F5550", "#182C34")), y(b, L.map(([o, s]) => [o, s + 12]), f(26, 34, n.wide), "#8FA8A5");
      let R = f(44, 90, n.wide);
      for (let o = Math.floor(C / R); o < (C + m) / R; o++) {
        let s = o * R + 30 * G(o * 3.3), p = f0(s);
        if (G(o * 7.1) > 0.6) V(b, s, p + 16 + 8 * G(o), 6 + 8 * G(o * 2), 5, F("#5F7F8B", 0.1));
        else for (let I = 0; I < 3; I++) y(b, [[s + I * 6, p + 2], [s + I * 6 + 5 * Math.sin(h * 2 + o), p - 16 - 14 * G(o * 2 + I)]], 3.4, "#548576");
      }
      let P = F0 + 330, z = f0(P), J = 9 * Math.sin(h * 3);
      if (n.flag) {
        b.font = "700 190px Vazir, Tahoma, sans-serif";
        let o = Math.min(1150, b.measureText(n.flag).width), s = o + 200, p = z - 860, I = 34, B = (O) => I * O * Math.sin(h * 2.4 - O * 5);
        y(b, [[P, z + 6], [P, p - 30]], 18, "#DFE7E9"), b.fillStyle = "#B4E3CE", b.beginPath(), b.moveTo(P, p);
        for (let O = 1; O <= 16; O++) b.lineTo(P - s * O / 16, p + B(O / 16));
        for (let O = 16; O >= 0; O--) b.lineTo(P - s * O / 16, p + 310 + B(O / 16));
        b.fill(), b.fillStyle = "#101F27", b.textAlign = "center", b.textBaseline = "middle", b.direction = "rtl", b.save(), b.translate(P - s / 2, p + 160 + B(0.5)), b.rotate(0.03 * Math.sin(h * 2.4 - 2.5)), b.fillText(n.flag, 0, 0, 1150), b.restore();
      } else y(b, [[P, z + 6], [P, z - 330]], 10, "#DFE7E9");
      n.flag || (b.fillStyle = "#B4E3CE", b.beginPath(), b.moveTo(P, z - 326), b.quadraticCurveTo(P + 70, z - 346 + J, P + 172, z - 300 + J), b.quadraticCurveTo(P + 80, z - 250 - J, P, z - 226), b.fill()), v0(b, u, f0(u), () => {
        let o = Math.min(z0.length, Math.floor(n.hands)), s = n.hands - Math.floor(n.hands), p = n.d > 1, I = (B, O) => {
          let W = B % 2, s0 = -448 - 92 * Math.floor(B / 2) - W * -30 - (1 - O) * 420, o0 = W ? -14 : 6, E = Math.floor(B / 2) > 0, X = p ? 0 : O * (0.35 + 0.65 * n.effort), w = p ? B % 3 === 0 ? [66, -176 - 10 * Math.sin(h * 8 + B)] : [18, 40] : [f(20, E ? 92 : 104, O), f(40, -48, O)], h0 = p ? [-10, 44] : [f(-10, E ? 94 : 106, O), f(44, -64, O)];
          k0(b, z0[B], { t: h + B * 0.7, x: s0, y: o0, s: n.walked + B * 40 + (1 - O) * -300, v: O < 1 ? 0.8 : p ? 0 : 0.6 * n.effort, lean: 0.62 * X + 0.03 * Math.sin(h * 5 + B) * n.effort, nh: w, fh: h0, nod: 0.2 * X, brow: -0.5 * n.effort, smile: p ? 1 : 0.2 + 0.5 * (o > 1 ? 1 : 0), look: 1, seed: B + 1 });
        };
        s > 0.01 && o < z0.length && I(o, a0(s, 0, 1));
        for (let B = o - 1; B >= 0; B--) B % 2 && I(B, 1);
        Me(k, 0, 0, n.walked, a0(n.d, 0.9, 1.05), "mother", 1, a0(n.d, 1.02, 1.12));
        for (let B = o - 1; B >= 0; B--) B % 2 || I(B, 1);
      }, 1, r);
    }, 0.4);
  }
  var Qe = (e) => Math.abs(Se(B0(e))), We = B0(1) - B0(0);
  return Ne(_e);
})();

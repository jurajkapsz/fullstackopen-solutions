---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Frontend production build

So far we have been running React code in _development mode_. In development mode the application is configured to give clear error messages, immediately render code changes to the browser, and so on.

When the application is deployed, we must create a [production build](https://vitejs.dev/guide/build.html) or a version of the application that is optimized for production.

A production build for applications created with Vite can be created with the command [npm run build](https://vitejs.dev/guide/build.html).

Let's run this command from the _root of the notes frontend project_ that we developed in [Part 2](https://fullstackopen.com/en/part2).

This creates a directory called _dist_ which contains the only HTML file of our application (_index.html_) and the directory _assets_. [Minified](<https://en.wikipedia.org/wiki/Minification_(programming)>) version of our application's JavaScript code will be generated in the _dist_ directory. Even though the application code is in multiple files, all of the JavaScript will be minified into one file. All of the code from all of the application's dependencies will also be minified into this single file.

The minified code is not very readable. The beginning of the code looks like this:

```js
!(function (e) {
  function r(r) {
    for (
      var n, f, i = r[0], l = r[1], a = r[2], c = 0, s = [];
      c < i.length;
      c++
    )
      ((f = i[c]), o[f] && s.push(o[f][0]), (o[f] = 0));
    for (n in l) Object.prototype.hasOwnProperty.call(l, n) && (e[n] = l[n]);
    for (p && p(r); s.length; ) s.shift()();
    return (u.push.apply(u, a || []), t());
  }
  function t() {
    for (var e, r = 0; r < u.length; r++) {
      for (var t = u[r], n = !0, i = 1; i < t.length; i++) {
        var l = t[i];
        0 !== o[l] && (n = !1);
      }
      n && (u.splice(r--, 1), (e = f((f.s = t[0]))));
    }
    return e;
  }
  var n = {},
    o = { 1: 0 },
    u = [];
  function f(r) {
    if (n[r]) return n[r].exports;
    var t = (n[r] = { i: r, l: !1, exports: {} });
    return (e[r].call(t.exports, t, t.exports, f), (t.l = !0), t.exports);
  }
  ((f.m = e),
    (f.c = n),
    (f.d = function (e, r, t) {
      f.o(e, r) || Object.defineProperty(e, r, { enumerable: !0, get: t });
    }),
    (f.r = function (e) {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (f.t = function (e, r) {
      if ((1 & r && (e = f(e)), 8 & r)) return e;
      if (4 & r && "object" == typeof e && e && e.__esModule) return e;
      var t = Object.create(null);
      if (
        (f.r(t),
        Object.defineProperty(t, "default", { enumerable: !0, value: e }),
        2 & r && "string" != typeof e)
      )
        for (var n in e)
          f.d(
            t,
            n,
            function (r) {
              return e[r];
            }.bind(null, n),
          );
      return t;
    }),
    (f.n = function (e) {
      var r =
        e && e.__esModule
          ? function () {
              return e.default;
            }
          : function () {
              return e;
            };
      return (f.d(r, "a", r), r);
    }),
    (f.o = function (e, r) {
      return Object.prototype.hasOwnProperty.call(e, r);
    }),
    (f.p = "/"));
  var i = (window.webpackJsonp = window.webpackJsonp || []),
    l = i.push.bind(i);
  ((i.push = r), (i = i.slice()));
  for (var a = 0; a < i.length; a++) r(i[a]);
  var p = l;
  t();
})([]);
```

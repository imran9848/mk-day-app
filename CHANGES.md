# mkc-v91 (on top of v90, GitHub main = mkc-v89)
Upload index.html and sw.js to main, then reload the app twice.

- আয় form: the separate "আয়ের ধরন" (সাধারণ/ব্যবসা) box is gone.
- Box 1 = আয়ের উৎস, ব্যবসা listed first, সাধারণ and the rest below. Box 2 = ধরন of that উৎস (expense form keeps "পণ্য"). Box 3 (পণ্য / ব্র্যান্ড) appears only for ব্যবসা.
- The hidden transaction kind is now set from the উৎস (ব্যবসা -> ব্যবসা, else সাধারণ), so saving works without the old box and business stock/sales keep working.
- ★ next to each item in the list popup = default (source and ধরন). Form opens with the default selected. Tap ★ again to clear.
- v90 features unchanged (contact edit/delete, monthly report, hide/unhide, colours).
Tests: 17 new + 28 earlier checks passed (jsdom).

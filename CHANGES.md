# mkc-v92 (on top of v91 and v90; GitHub main = mkc-v89)
Upload index.html and sw.js to main, then reload the app twice. This file contains everything from v90, v91 and v92.

v92:
- ব্যবসা form: top row = আয়ের উৎস | ধরন | পণ্য বাছো (new box, only for ব্যবসা).
- পণ্য বাছো popup: default product list for the chosen ব্যবসার ধরন (9 to 20 products per type, from the existing ব্যবসার বিস্তারিত lists, "অন্যান্য" left out), plus products already in the central list, search, tick, "＋ যোগ" for a new name.
- Only ticked products show as rows (no more চাল/ডিম under every type). Switching ধরন clears the ticks.
- Rows: কেজি / গ্রাম / টাকা tags (লিটার / মিলি / টাকা for liquids, পিস / টাকা for pieces) instead of একক; tap a tag and type inside the row.
- Existing product with the same name is reused; if its unit is একক, stock 0 and no sales/purchases, the unit is set from the name (কেজি/লিটার/পিস).
- New products get price 0 and stock 0 (selling needs stock first, as before).
Tests: 19 + 17 + 28 jsdom checks passed.

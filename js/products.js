const PRODUCTS=[
  {
    "id": 1,
    "name": "תיק כתף גדול בגוון בורדו",
    "cat": "shoulder",
    "price": 103,
    "old": 127,
    "colors": [
      "Burgundy"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F02720s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su609011/f02720",
    "brand": "Next",
    "dimensions": [
      35,
      58,
      18
    ],
    "materials": "חוץ: 100% פוליאוריתן; בטנה: 100% פוליאסטר ממוחזר.",
    "description": "תיק כתף גדול עם רצועות נשיאה.",
    "sku": "F02720"
  },
  {
    "id": 2,
    "name": "תיק צד מובנה עם אבזם זהוב",
    "cat": "crossbody",
    "price": 72,
    "old": 120,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F36712s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su793809/f36712",
    "brand": "Next",
    "dimensions": [
      19,
      26.5,
      7
    ],
    "materials": "חוץ: פוליאסטר בציפוי PU; בטנה: פוליאסטר ממוחזר.",
    "description": "תיק צד במבנה קשיח עם דש ואבזם.",
    "sku": "F36712"
  },
  {
    "id": 3,
    "name": "תיק טוט מניילון שחור",
    "cat": "tote",
    "price": 119,
    "old": null,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H85944s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su819758/h85944",
    "brand": "Next",
    "dimensions": [
      32,
      53,
      17.5
    ],
    "materials": "גוף: 100% ניילון; בטנה: פוליאסטר ממוחזר; עיטור: פוליאוריתן.",
    "description": "תיק נשיאה רחב בסגנון טוט.",
    "sku": "H85944"
  },
  {
    "id": 4,
    "name": "תיק צד עם שני רוכסנים",
    "cat": "crossbody",
    "price": 91,
    "old": null,
    "colors": [
      "Brown"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AP2516s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su518857/ap2516",
    "brand": "Next",
    "dimensions": [
      13,
      20,
      5.5
    ],
    "materials": "פוליאסטר בציפוי דמוי עור; בטנה: פוליאסטר ממוחזר.",
    "description": "רצועה מתכווננת ושני רוכסנים, עם כיסים פנימיים וחיצוניים.",
    "sku": "AP2516"
  },
  {
    "id": 5,
    "name": "תיק כתף עם אבזם שחור",
    "cat": "shoulder",
    "price": 107,
    "old": 130,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H13505s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su697319/h13505",
    "brand": "Next",
    "dimensions": [
      29.5,
      40.5,
      12.5
    ],
    "materials": "חוץ: 100% PU; בטנה: פוליאסטר ממוחזר.",
    "description": "ידיות עליונות, רצועת כתף נשלפת וסגירה מגנטית.",
    "sku": "H13505"
  },
  {
    "id": 6,
    "name": "תיק כתף רך דמוי זמש",
    "cat": "shoulder",
    "price": 112,
    "old": null,
    "colors": [
      "Camel"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Y95469s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/sv008803/y95469",
    "brand": "Next",
    "dimensions": [
      42,
      38,
      4
    ],
    "materials": "100% פוליאסטר.",
    "description": "תיק רך בגוון חום בהיר ובמראה זמש.",
    "sku": "Y95469"
  },
  {
    "id": 7,
    "name": "תיק טוט עם חגורה וצ׳ארם",
    "cat": "tote",
    "price": 182,
    "old": null,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/G89365s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/sv010118/g89365",
    "brand": "Next",
    "dimensions": [
      29,
      36,
      16
    ],
    "materials": "חוץ: פוליאוריתן; בטנה: פוליאסטר ממוחזר; עיטור: פוליאסטר.",
    "description": "תיק סל שחור עם חגורה ועיטור.",
    "sku": "G89365"
  },
  {
    "id": 8,
    "name": "תיק צד מעור עם קשרים",
    "cat": "crossbody",
    "price": 91,
    "old": null,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/767397s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su055051/767397",
    "brand": "Next",
    "dimensions": [
      17,
      23,
      5.5
    ],
    "materials": "גוף: 100% עור; בטנה: פוליאסטר ממוחזר.",
    "description": "רצועה דקה עם קשר וציצית ותא מרכזי עם רוכסן.",
    "sku": "767397"
  },
  {
    "id": 9,
    "name": "תיק שליחים מעור בגוון חום",
    "cat": "crossbody",
    "price": 133,
    "old": null,
    "colors": [
      "Brown"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AN2084s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su690988/an2084",
    "brand": "Next",
    "dimensions": [
      25,
      25,
      7
    ],
    "materials": "גוף: 100% עור; בטנה: פוליאסטר ממוחזר.",
    "description": "שילוב עור וזמש, רצועה מתכווננת, דש וכיס פנימי עם רוכסן.",
    "sku": "AN2084"
  },
  {
    "id": 10,
    "name": "תיק טוט קשיח שחור",
    "cat": "tote",
    "price": 123,
    "old": null,
    "colors": [
      "Black"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/G89364s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/sv010117/g89364",
    "brand": "Next",
    "dimensions": [
      28,
      45.5,
      15.5
    ],
    "materials": "חוץ: 100% PU; בטנה: פוליאסטר ממוחזר.",
    "description": "תיק טוט במבנה קשיח עם ידיות.",
    "sku": "G89364"
  },
  {
    "id": 11,
    "name": "Sabine – תיק עור מבית Reiss",
    "cat": "tote",
    "price": 669.1,
    "old": null,
    "colors": [
      "Chocolate"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/G28659s2.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/sv081107/g28659",
    "brand": "Reiss",
    "dimensions": [
      32,
      39,
      8
    ],
    "materials": "100% עור.",
    "description": "תיק עור בגוון שוקולד עם עיטור מתכת.",
    "sku": "G28659"
  },
  {
    "id": 12,
    "name": "Tarn – תיק עור מבית Lakeland Leather",
    "cat": "tote",
    "price": 396,
    "old": null,
    "colors": [
      "White"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/330359s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su214103/330359",
    "brand": "Lakeland Leather",
    "dimensions": [
      33,
      37,
      14
    ],
    "materials": "100% עור.",
    "description": "תיק נשיאה יומיומי בצבע לבן.",
    "sku": "330359"
  },
  {
    "id": 13,
    "name": "תיק יד חום עם אבזמים",
    "cat": "tote",
    "price": 119,
    "old": null,
    "colors": [
      "Brown"
    ],
    "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AU0081s.jpg?im=Resize%2Cwidth%3D750",
    "source": "https://www.next.co.il/he/style/su519084/au0081",
    "brand": "Next",
    "dimensions": [
      27.5,
      36,
      9.5
    ],
    "materials": "חוץ ועיטור: פוליאוריתן; בטנה: פוליאסטר ממוחזר.",
    "description": "תיק יד עם אבזמים בגוון חום בהיר.",
    "sku": "AU0081"
  }
];
const COLORS={"Black": ["שחור", "#242124"], "Burgundy": ["בורדו", "#7c263f"], "Brown": ["חום", "#94624c"], "Camel": ["חום בהיר", "#bc9163"], "Chocolate": ["חום שוקולד", "#48322a"], "White": ["לבן", "#fff"]};
const CATEGORIES={shop:['כל התיקים','shop.html'],shoulder:['תיקי כתף','shoulder.html'],tote:['תיקי טוט','tote.html'],crossbody:['תיקי צד','crossbody.html'],sale:['מבצעים','sale.html'],favorites:['המועדפים שלי','favorites.html']};

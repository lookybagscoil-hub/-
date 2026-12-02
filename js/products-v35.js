// The catalog is loaded exclusively from Supabase. No embedded sample products.
const PRODUCTS=[];
const COLORS={"Black": ["שחור", "#171717"], "White": ["לבן", "#FFFFFF"], "Beige": ["בז׳", "#E4D2B8"], "Brown": ["חום", "#75462E"], "Camel": ["קאמל", "#BD905E"], "Gray": ["אפור", "#929292"], "Red": ["אדום", "#C62828"], "Burgundy": ["בורדו", "#721C36"], "Pink": ["ורוד", "#EFA4BD"], "Fuchsia": ["פוקסיה", "#CF2478"], "Blue": ["כחול", "#3478D1"], "Navy": ["כחול כהה", "#192C50"], "Green": ["ירוק", "#32804B"], "Olive": ["זית", "#74774A"], "Yellow": ["צהוב", "#F2CE43"], "Orange": ["כתום", "#ED8A36"], "Purple": ["סגול", "#864BB0"], "Cream": ["שמנת", "#FFF0D5"], "Gold": ["זהב", "#C7A34E"], "Silver": ["כסף", "#C4C8CE"], "Chocolate": ["חום שוקולד", "#48322A"]};
const CATEGORY_KEYS=['large','medium','crossbody','small','shoulder','wallets','tote'];
const CATEGORIES={shop:['כל התיקים','shop.html'],large:['תיקים גדולים','large.html'],medium:['תיקים בינוניים','medium.html'],crossbody:['תיקי קרוסבודי','crossbody.html'],small:['תיקים קטנים','small.html'],shoulder:['תיקי כתף','shoulder.html'],wallets:['ארנקים','wallets.html'],tote:['תיקי טוט','tote.html'],sale:['מבצעים','sale.html'],favorites:['המועדפים שלי','favorites.html']};
function productCategories(p){const vals=Array.isArray(p.categories)?p.categories:[];return [...new Set([p.cat,...vals].filter(k=>CATEGORY_KEYS.includes(k)))];}
function inCategory(p,k){return productCategories(p).includes(k);}
function sharesCategory(a,b){return productCategories(a).some(k=>inCategory(b,k));}

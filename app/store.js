export function readCart(){try{return JSON.parse(localStorage.getItem('lv-cart')||'[]')}catch{return []}}
export function saveCart(items){localStorage.setItem('lv-cart',JSON.stringify(items));window.dispatchEvent(new Event('lv-cart'))}
export function addItem(id,size=''){const items=readCart(),item=items.find(x=>x.id===id&&x.size===size);if(item)item.qty++;else items.push({id,size,qty:1});saveCart(items)}
export function readWish(){try{return JSON.parse(localStorage.getItem('lv-wish')||'[]')}catch{return []}}
export function saveWish(x){localStorage.setItem('lv-wish',JSON.stringify(x))}

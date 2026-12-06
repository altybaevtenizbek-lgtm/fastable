import React,{useState,useEffect,useMemo,Component,createContext,useContext} from "react";
import "./App.css";

const L=(k,v)=>{try{const x=localStorage.getItem('fb_'+k);return x?JSON.parse(x):v}catch(e){return v}};
const S=(k,v)=>{try{localStorage.setItem('fb_'+k,JSON.stringify(v))}catch(e){}};
const TR=`home|Башкы|Главная|Home
menu|Меню|Меню|Menu
book|Бронь|Бронь|Booking
about|Биз жөнүндө|О нас|About
cart|Себет|Корзина|Cart
orders|Заказдар|Заказы|Orders
admin|Админ|Админ|Admin
login|Кирүү|Войти|Login
reg|Катталуу|Регистрация|Register
out|Чыгуу|Выйти|Logout
search|Аты боюнча издөө...|Поиск по имени...|Search by name...
all|Баары|Все|All
add|Себетке|В корзину|Add
total|Жалпы|Итого|Total
buy|Заказ берүү|Заказать|Order now
fav|Тандалган|Избранное|Favorites
rev|Пикирлер|Отзывы|Reviews
send|Жөнөтүү|Отправить|Send
empty|Бош|Пусто|Empty
pay|Төлөө (демо)|Оплатить (демо)|Pay (demo)
name|Аты|Имя|Name
addr|Дарек|Адрес|Address
add2|Кошуу|Добавить|Add
price|Баасы|Цена|Price
stats|Статистика|Статистика|Stats
sort|Баасы боюнча|По цене|By price
hero|Ысык Fast Food — 30 мүнөттө!|Горячий Fast Food — за 30 минут!|Hot Fast Food in 30 minutes!
hero2|Бургер, пицца, шаурма жана башка 120 даамдуу тамак. Жеткирүү 30 мүнөттө.|120 вкусных блюд: бургеры, пицца, шаурма и многое другое. Доставка за 30 минут.|120 tasty dishes: burgers, pizza, shawarma and more. Delivery in 30 minutes.
desc|Жаңы ингредиенттерден даярдалат. Рейтинг:|Готовим из свежих продуктов. Рейтинг:|Made from fresh ingredients. Rating:
noacc|Адегенде кириңиз|Сначала войдите|Please login first
done|Даяр!|Готово!|Done!
card|Карта номери|Номер карты|Card number
txt|Пикир жазыңыз|Ваш отзыв|Your review
f1|🚚 Тез жеткирүү|🚚 Быстрая доставка|🚚 Fast delivery
f1d|30 мүнөттө эшигиңизге|К двери за 30 минут|To your door in 30 min
f2|🥗 Жаңы продукт|🥗 Свежие продукты|🥗 Fresh food
f2d|Күн сайын жаңы даярдалат|Готовим каждый день|Cooked fresh daily
f3|💳 Оңой төлөм|💳 Удобная оплата|💳 Easy payment
f3d|Карта же накталай|Картой или наличными|Card or cash
pop|Популярдуу тамактар|Популярные блюда|Popular dishes
cats|Категориялар|Категории|Categories
faq|Суроолор жана жооптор|Вопросы и ответы|FAQ
q1|Жеткирүү канча турат?|Сколько стоит доставка?|How much is delivery?
a1|500 сомдон жогору заказга акысыз.|Бесплатно при заказе от 500 сом.|Free for orders over 500 som.
q2|Иштөө убактысы?|Часы работы?|Opening hours?
a2|Күн сайын 09:00–23:00.|Ежедневно 09:00–23:00.|Daily 09:00–23:00.
q3|Столду кантип брондойм?|Как забронировать стол?|How to book a table?
a3|«Бронь» барагына өтүп, күн жана убакытты тандаңыз.|Откройте «Бронь» и выберите дату и время.|Open Booking and pick date and time.
story|FastBite — ар күнү жаңы продуктыдан даамдуу fast food даярдаган кафе. Биздин максат: тез, даамдуу жана арзан.|FastBite — кафе, где каждый день готовят вкусный fast food из свежих продуктов. Наша цель: быстро, вкусно и недорого.|FastBite is a cafe that cooks tasty fast food from fresh ingredients every day. Our goal: fast, tasty and affordable.
contact|Байланыш|Контакты|Contacts
last|Акыркы пикирлер|Последние отзывы|Latest reviews
dishes|тамак|блюд|dishes
mins|мүнөт|минут|minutes
date|Күнү|Дата|Date`;
const I={};TR.split('\n').forEach(l=>{const[k,...a]=l.split('|');I[k]=a});
const D=[['burger','🍔',150,'Бургер|Бургер|Burger','Классик,Чизбургер,Дабл,Бекон,BBQ,Острый,Грибной,Куриный,Рыбный,Веган'],
['pizza','🍕',350,'Пицца|Пицца|Pizza','Маргарита,Пепперони,4 сыра,Гавайская,Мясная,Грибная,Диабло,Овощная,BBQ,Морская'],
['shawarma','🌯',180,'Шаурма|Шаурма|Shawarma','Классик,Сырная,Острая,Мини,Большая,Говяжья,Грибная,С картошкой,Лаваш-ролл,Веган'],
['hotdog','🌭',90,'Хот-дог|Хот-дог|Hot dog','Классик,Датский,Чили,Сырный,Мини,Двойной,Немецкий,BBQ,Горчичный,Луковый'],
['chicken','🍗',200,'Тавук|Курица|Chicken','Крылышки,Ножки,Наггетсы,Стрипсы,Попкорн,Хрустящая,Острая,BBQ крылья,Тендер,Бакет'],
['snack','🍟',70,'Закуска|Закуски|Snacks','Фри,Деревенская,Сырные палочки,Луковые кольца,Начос,Хашбраун,Креветки,Моцарелла,Сыр фри,Картошка со сметаной'],
['taco','🌮',130,'Тако|Тако|Tacos','Говяжье,Куриное,Острое,Рыбное,Сырное,Буррито,Кесадилья,Фахита,Чимичанга,Веган'],
['sandwich','🥪',120,'Сэндвич|Сэндвич|Sandwich','Клаб,Ветчина-сыр,Тунец,Курица гриль,BBQ,Индейка,Овощной,Багет,Панини,Стейк'],
['pasta','🍝',220,'Паста|Паста|Pasta','Болоньезе,Карбонара,Альфредо,Песто,Арабьята,Лазанья,Вок лапша,Рамен,Удон,Мак-н-чиз'],
['drink','🥤',60,'Суусундук|Напитки|Drinks','Кола,Фанта,Спрайт,Лимонад,Айс-ти,Милкшейк ваниль,Милкшейк шоколад,Кофе латте,Капучино,Сок'],
['dessert','🍰',100,'Десерт|Десерты|Desserts','Чизкейк,Брауни,Мороженое,Пончик,Вафли,Маффин,Эклер,Тирамису,Медовик,Пирожное'],
['breakfast','🥞',140,'Эртең мененки|Завтраки|Breakfast','Блины,Панкейки,Омлет,Яичница,Тост,Гранола,Сырники,Круассан,Шакшука,Овсянка']];
const KW={burger:'burger',pizza:'pizza',shawarma:'shawarma',hotdog:'hotdog',chicken:'fried,chicken',snack:'french,fries',taco:'tacos',sandwich:'sandwich',pasta:'pasta',drink:'soda,drink',dessert:'cake,dessert',breakfast:'pancakes'};
const CAT={};D.forEach(d=>CAT[d[0]]=d[3].split('|'));
const SEED=D.flatMap((d,ci)=>d[4].split(',').map((n,i)=>({id:d[0]+i,cat:d[0],e:d[1],n:d[3].split('|')[1]+' '+n,p:d[2]+i*12,h:(ci*30+i*7)%360})));
const wait=v=>new Promise(r=>setTimeout(()=>r(v),600));
const api={products:()=>wait(L('prods2',SEED))};
const mkToken=u=>btoa(unescape(encodeURIComponent(JSON.stringify({e:u.email,r:u.role,exp:Date.now()+864e5}))));
const valid=u=>{try{return u&&JSON.parse(decodeURIComponent(escape(atob(u.token)))).exp>Date.now()}catch(e){return false}};
const Ctx=createContext(null);
class EB extends Component{state={e:0};static getDerivedStateFromError(){return{e:1}}render(){return this.state.e?<div className="box">⚠️ Error <button className="btn" onClick={()=>location.reload()}>Reload</button></div>:this.props.children}}


const MDB='https://www.themealdb.com/api/json/v1/1/';
const CDB='https://www.thecocktaildb.com/api/json/v1/1/';
const WM='https://commons.wikimedia.org/wiki/Special:FilePath/';
const SRC={
chicken:[MDB+'filter.php?c=Chicken'],
snack:[MDB+'filter.php?c=Side',MDB+'filter.php?c=Starter'],
breakfast:[MDB+'filter.php?c=Breakfast'],
pasta:[MDB+'filter.php?c=Pasta'],
dessert:[MDB+'filter.php?c=Dessert'],
taco:[MDB+'search.php?s=taco'],
sandwich:[MDB+'search.php?s=sandwich'],
shawarma:[MDB+'search.php?s=shawarma',MDB+'search.php?s=kebab'],
burger:[MDB+'search.php?s=burger'],
pizza:[MDB+'search.php?s=pizza'],
drink:['lemonade','coffee','milk','tea','cola','juice','punch','soda'].map(s=>CDB+'search.php?s='+s)};
const STATIC={hotdog:[WM+'Hot_dog_with_mustard.png?width=500',WM+'Hotdog_-_Evan_Swigart.jpg?width=500']};
const wcache={};
const getWeb=cat=>{
  if(STATIC[cat])return Promise.resolve(STATIC[cat]);
  const us=SRC[cat];if(!us)return Promise.resolve([]);
  if(!wcache[cat])wcache[cat]=Promise.all(us.map(u=>fetch(u).then(r=>r.json()).then(j=>(j.meals||j.drinks||[]).map(m=>m.strMealThumb||m.strDrinkThumb).filter(Boolean)).catch(()=>[]))).then(a=>a.flat());
  return wcache[cat];
};

function Pic({p,h=120}){
const k=parseInt(p.id.replace(/\D/g,''))||0;
const[web,setWeb]=useState([]);
useEffect(()=>{getWeb(p.cat).then(a=>{if(!a.length)return setWeb([]);const s=k%a.length;setWeb([...a.slice(s),...a.slice(0,s)])})},[p.cat,k]);
const list=[p.img,`/img/${p.id}.jpg`,`/img/${p.cat}.jpg`,...web].filter(Boolean);
const[i,setI]=useState(0);
return i>=list.length
?<div className="img" style={{height:h,lineHeight:h+'px',background:`hsl(${p.h} 80% 60% / .25)`}}>{p.e}</div>
:<img key={list[i]} className="img" style={{height:h,width:'100%',objectFit:'cover'}} src={list[i]} alt={p.n} loading="lazy" onError={()=>setI(i+1)}/>}


/* ===== 1. HOME ===== */
function Home(){
const{t,LI,go,prods,setMf,setM,add}=useContext(Ctx);
const pop=(prods||[]).filter(p=>p.id.endsWith('0')).slice(0,8);
return <div className="w">
<section className="hero big"><div><h1>{t('hero')}</h1><p>{t('hero2')}</p>
<div className="row"><button className="btn" onClick={()=>go('menu')}>{t('buy')}</button><button className="ghost" onClick={()=>go('book')}>{t('book')}</button></div></div><div className="bigE">🍔🍕🍟</div></section>
<div className="feat">{[1,2,3].map(n=><div key={n} className="box"><h3>{t('f'+n)}</h3><p className="m">{t('f'+n+'d')}</p></div>)}</div>
<h2 className="h2">{t('cats')}</h2>
<div className="cats">{D.map(d=><div key={d[0]} className="box cat" onClick={()=>{setMf({cat:d[0],pg:1,q:''});go('menu')}}><span>{d[1]}</span>{CAT[d[0]][LI]}</div>)}</div>
<h2 className="h2">{t('pop')}</h2>
<div className="grid">{prods&&pop.map(p=><div key={p.id} className="card" onClick={()=>setM(p)}><Pic p={p}/><b>{p.n}</b>
<div className="row" style={{margin:'6px 0 0',alignItems:'center'}}><span className="pr">{p.p} сом</span><button className="btn" onClick={e=>{e.stopPropagation();add(p)}}>＋</button></div></div>)}</div>
<h2 className="h2">📊</h2>
<div className="stats">{[[prods?.length||120,t('dishes')],[12,t('cats')],[30,t('mins')],['5⭐','Rating']].map(([a,b],i)=><div key={i} className="box"><b>{a}</b>{b}</div>)}</div>
</div>}

/* ===== 2. MENU ===== */
function Menu(){
const{t,LI,prods,favs,setFavs,add,setM,avg,mf,setMf}=useContext(Ctx);const{cat,q,sort,fo,pg}=mf;
const list=useMemo(()=>{let a=(prods||[]).filter(p=>(cat==='all'||p.cat===cat)&&p.n.toLowerCase().includes(q.toLowerCase())&&(!fo||favs.includes(p.id)));if(sort)a=[...a].sort((x,y)=>sort==='a'?x.p-y.p:y.p-x.p);return a},[cat,q,sort,fo,prods,favs]);
const pages=Math.ceil(list.length/12);const view=list.slice((pg-1)*12,pg*12);
return <div className="w"><h2>🍽 {t('menu')}</h2>
<input placeholder={t('search')} value={q} onChange={e=>setMf({q:e.target.value,pg:1})}/>
<div className="row"><select value={sort} onChange={e=>setMf({sort:e.target.value})}><option value="">{t('sort')}</option><option value="a">↑</option><option value="d">↓</option></select>
<button className={'ghost'+(fo?' on':'')} onClick={()=>setMf({fo:!fo,pg:1})}>♥ {t('fav')}</button></div>
<div className="chips"><button className={'ghost'+(cat==='all'?' on':'')} onClick={()=>setMf({cat:'all',pg:1})}>{t('all')}</button>
{D.map(d=><button key={d[0]} className={'ghost'+(cat===d[0]?' on':'')} onClick={()=>setMf({cat:d[0],pg:1})}>{d[1]} {CAT[d[0]][LI]}</button>)}</div>
<div className="grid" style={{marginTop:10}}>
{!prods?Array.from({length:12}).map((_,i)=><div key={i} className="sk"/>):view.map(p=><div key={p.id} className="card" onClick={()=>setM(p)}>
<button className="heart" onClick={e=>{e.stopPropagation();setFavs(f=>f.includes(p.id)?f.filter(x=>x!==p.id):[...f,p.id])}}>{favs.includes(p.id)?'❤️':'🤍'}</button>
<Pic p={p}/><b>{p.n}</b><div className="m">⭐ {avg(p.id)}</div>
<div className="row" style={{margin:'6px 0 0',alignItems:'center'}}><span className="pr">{p.p} сом</span><button className="btn" onClick={e=>{e.stopPropagation();add(p)}}>＋</button></div></div>)}</div>
{prods&&!list.length&&<p className="m">{t('empty')}</p>}
<div className="pg">{Array.from({length:pages},(_,i)=><button key={i} className={'ghost'+(pg===i+1?' on':'')} onClick={()=>setMf({pg:i+1})}>{i+1}</button>)}</div></div>}

function Detail(){
const{t,m:p,setM,add,ok,user,say,revs,setRevs,avg}=useContext(Ctx);
const[s,setS]=useState(5);const[tx,setTx]=useState('');const a=revs[p.id]||[];
const post=()=>{if(!ok)return say(t('noacc'));if(!tx.trim())return;const n={...revs,[p.id]:[...a,{u:user.name,s,tx,pn:p.n}]};setRevs(n);S('revs',n);setTx('')};
return <div className="ov" onClick={()=>setM(null)}><div className="md" onClick={e=>e.stopPropagation()}>
<Pic p={p} h={170}/><h3 style={{margin:'4px 0'}}>{p.n}</h3><p className="m">{t('desc')} ⭐ {avg(p.id)}</p>
<div className="row" style={{alignItems:'center'}}><span className="pr" style={{fontSize:20}}>{p.p} сом</span><button className="btn" onClick={()=>add(p)}>{t('add')}</button></div>
<h4>{t('rev')} ({a.length})</h4>{a.map((x,i)=><div key={i} className="li"><b>{x.u} {'⭐'.repeat(x.s)}</b><span>{x.tx}</span></div>)}
<div className="row"><select value={s} onChange={e=>setS(+e.target.value)}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{'⭐'.repeat(n)}</option>)}</select></div>
<input placeholder={t('txt')} value={tx} onChange={e=>setTx(e.target.value)}/>
<div className="row"><button className="btn" onClick={post}>{t('send')}</button><button className="ghost" onClick={()=>setM(null)}>✕</button></div></div></div>}

/* ===== 3. BOOK ===== */
function Book(){
const{t,user,isAdmin,books,setBooks,say}=useContext(Ctx);
const[f,setF]=useState({d:'',t:'',g:2});
const sub=()=>{if(!f.d||!f.t)return;const n=[{id:Date.now(),u:user.email,...f},...books];setBooks(n);S('books',n);say('✅ '+t('done'))};
const mine=books.filter(b=>b.u===user.email||isAdmin);
return <div className="w"><h2>📅 {t('book')}</h2><div className="box"><div className="row"><input type="date" value={f.d} onChange={e=>setF({...f,d:e.target.value})}/><input type="time" value={f.t} onChange={e=>setF({...f,t:e.target.value})}/><input type="number" min="1" max="20" value={f.g} onChange={e=>setF({...f,g:e.target.value})}/></div>
<button className="btn" onClick={sub}>{t('book')}</button></div>
{mine.map(b=><div key={b.id} className="li"><b>{b.d} {b.t}</b><span>👥 {b.g}</span><span className="m">{b.u}</span></div>)}</div>}

/* ===== 4. ABOUT ===== */
function About(){
const{t,revs}=useContext(Ctx);
const all=Object.values(revs).flat().slice(-4).reverse();
return <div className="w"><h2>ℹ️ {t('about')}</h2>
<div className="hero big"><div><h1>FastBite 🍔</h1><p>{t('story')}</p></div></div>
<h2 className="h2">{t('faq')}</h2>{[1,2,3].map(n=><details key={n}><summary>{t('q'+n)}</summary><p>{t('a'+n)}</p></details>)}
<h2 className="h2">{t('last')}</h2>{!all.length&&<p className="m">{t('empty')}</p>}
{all.map((x,i)=><div key={i} className="li"><b>{x.u} {'⭐'.repeat(x.s)}</b><span>{x.tx}</span></div>)}
<h2 className="h2">{t('contact')}</h2>
<div className="box"><p>📞 +996 700 000 000</p><p>📍 {t('addr')}: Бишкек</p><p>🕘 09:00–23:00</p><p>✉️ info@fastbite.kg</p></div></div>}

/* ===== 5. CART ===== */
function Cart(){
const{t,user,ok,go,say,items,total,cart,add,setCart,orders,setOrders}=useContext(Ctx);
const[f,setF]=useState({n:user?.name||'',a:'',c:''});
const pay=()=>{if(!ok)return go('login');if(!items.length||f.c.replace(/\s/g,'').length<12||!f.a)return say('Card / '+t('addr')+'?');
const o={id:Date.now(),u:user.email,name:f.n,addr:f.a,items:items.map(p=>({id:p.id,cat:p.cat,n:p.n,p:p.p,q:cart[p.id]})),total,st:'new',date:new Date().toLocaleString()};
const n=[o,...orders];setOrders(n);S('orders',n);setCart({});console.log('Telegram bot notify (demo):',o);say('✅ '+t('done')+' Telegram/Email (demo)');go('orders')};
return <div className="w"><h2>🛒 {t('cart')}</h2>{!items.length&&<p className="m">{t('empty')}</p>}
{items.map(p=><div key={p.id} className="li"><span style={{fontSize:28}}>{p.e}</span><b>{p.n}</b><button className="ghost" onClick={()=>add(p,-1)}>−</button>{cart[p.id]}<button className="ghost" onClick={()=>add(p,1)}>＋</button><span className="pr">{p.p*cart[p.id]}</span></div>)}
{!!items.length&&<div className="box" style={{marginTop:12}}><h3>{t('total')}: {total} сом</h3>
<div className="row"><input placeholder={t('name')} value={f.n} onChange={e=>setF({...f,n:e.target.value})}/><input placeholder={t('addr')} value={f.a} onChange={e=>setF({...f,a:e.target.value})}/><input placeholder={t('card')+' 4242 4242 4242'} inputMode="numeric" value={f.c} onChange={e=>setF({...f,c:e.target.value})}/></div>
<button className="btn" onClick={pay}>{ok?t('pay'):t('login')} · {total}</button></div>}</div>}

/* ===== extra pages ===== */
function Orders(){
const{t,user,isAdmin,orders,setOrders}=useContext(Ctx);
const my=orders.filter(o=>o.u===user.email||isAdmin);
const st=(id,v)=>{const n=orders.map(o=>o.id===id?{...o,st:v}:o);setOrders(n);S('orders',n)};
return <div className="w"><h2>📦 {t('orders')}</h2>{!my.length&&<p className="m">{t('empty')}</p>}
{my.map(o=><div key={o.id} className="box" style={{marginBottom:8}}><b>#{String(o.id).slice(-6)}</b> <span className="m">{o.date} · {o.u}</span><div>{o.items.map(i=>i.n+' ×'+i.q).join(', ')}</div><b className="pr">{o.total} сом</b>
{isAdmin?<select value={o.st} onChange={e=>st(o.id,e.target.value)}>{['new','cooking','delivery','done'].map(s=><option key={s}>{s}</option>)}</select>:<span> · {o.st}</span>}</div>)}</div>}

function Auth(){
const{t,setUser,go,say}=useContext(Ctx);
const[reg,setReg]=useState(false);const[f,setF]=useState({name:'',email:'',pw:''});
const fin=u=>{const x={...u,token:mkToken(u)};setUser(x);S('user',x);go('menu')};
const sub=()=>{const us=L('users',[{email:'admin@fast.kg',pw:'admin123',name:'Admin',role:'admin'}]);
if(reg){if(!f.email||f.pw.length<4||us.find(u=>u.email===f.email))return say('Error');const u={...f,role:'user',name:f.name||f.email};S('users',[...us,u]);fin(u)}
else{const u=us.find(u=>u.email===f.email&&u.pw===f.pw);if(!u)return say('Error');fin(u)}};
const oauth=n=>fin({email:n.toLowerCase()+'@demo.com',name:n+' user',role:'user'});
return <div className="w" style={{maxWidth:400}}><div className="box"><h2>{reg?t('reg'):t('login')}</h2>
{reg&&<input placeholder={t('name')} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>}
<div className="row"><input placeholder="Email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/><input type="password" placeholder="Password" value={f.pw} onChange={e=>setF({...f,pw:e.target.value})}/></div>
<button className="btn" onClick={sub}>{reg?t('reg'):t('login')}</button> <button className="ghost" onClick={()=>setReg(!reg)}>{reg?t('login'):t('reg')}</button>
<div className="row"><button className="ghost" onClick={()=>oauth('Google')}>Google (demo)</button><button className="ghost" onClick={()=>oauth('GitHub')}>GitHub (demo)</button></div>
<p className="m">Admin: admin@fast.kg / admin123</p></div></div>}

function Admin(){
const{t,LI,prods,savP,say,orders}=useContext(Ctx);
const[tab,setTab]=useState('p');const[q,setQ]=useState('');const[nf,setNf]=useState({n:'',p:'',cat:'burger',img:''});
const upd=(id,k,v)=>savP(prods.map(p=>p.id===id?{...p,[k]:v}:p));
const up=e=>{const fl=e.target.files[0];if(!fl)return;const fr=new FileReader();fr.onload=()=>setNf(x=>({...x,img:fr.result}));fr.readAsDataURL(fl)};
const create=()=>{if(!nf.n||!nf.p)return;const d=D.find(x=>x[0]===nf.cat);savP([{id:'n'+Date.now(),cat:nf.cat,e:d[1],n:nf.n,p:+nf.p,h:200,img:nf.img},...prods]);setNf({n:'',p:'',cat:'burger',img:''});say('✓')};
const sold={};orders.forEach(o=>o.items.forEach(i=>sold[i.cat]=(sold[i.cat]||0)+i.q));const mx=Math.max(1,...Object.values(sold));
const rev=orders.reduce((s,o)=>s+o.total,0);
return <div className="w"><h2>⚙️ {t('admin')}</h2><div className="row">{[['p','🍔 CRUD'],['s','📊 '+t('stats')]].map(([k,l])=><button key={k} className={'ghost'+(tab===k?' on':'')} onClick={()=>setTab(k)}>{l}</button>)}</div>
{tab==='s'?<div className="box"><p>📦 {orders.length} · 💰 {rev} сом · 👤 {L('users',[]).length+1}</p><div style={{overflowX:'auto'}}><svg viewBox="0 0 600 200" width="600" height="200">
{D.map((d,i)=>{const h=(sold[d[0]]||0)/mx*140;return <g key={d[0]}><rect x={i*48+10} y={160-h} width="34" height={h} rx="5" fill="#e8452c"/><text x={i*48+27} y="180" textAnchor="middle" fontSize="16">{d[1]}</text><text x={i*48+27} y={154-h} textAnchor="middle" fontSize="11" fill="currentColor">{sold[d[0]]||0}</text></g>})}</svg></div></div>
:<><div className="box"><h4>{t('add2')}</h4><div className="row"><input placeholder={t('name')} value={nf.n} onChange={e=>setNf({...nf,n:e.target.value})}/><input type="number" placeholder={t('price')} value={nf.p} onChange={e=>setNf({...nf,p:e.target.value})}/><select value={nf.cat} onChange={e=>setNf({...nf,cat:e.target.value})}>{D.map(d=><option key={d[0]} value={d[0]}>{CAT[d[0]][LI]}</option>)}</select></div>
<div className="row"><input type="file" accept="image/*" onChange={up}/><button className="btn" onClick={create}>{t('add2')}</button></div></div>
<input style={{margin:'10px 0'}} placeholder={t('search')} value={q} onChange={e=>setQ(e.target.value)}/>
{prods.filter(p=>p.n.toLowerCase().includes(q.toLowerCase())).slice(0,30).map(p=><div key={p.id} className="li"><span>{p.e}</span><input style={{flex:'2 1 140px'}} defaultValue={p.n} onBlur={e=>upd(p.id,'n',e.target.value)}/><input style={{width:90,flex:'0 0 90px'}} type="number" defaultValue={p.p} onBlur={e=>upd(p.id,'p',+e.target.value)}/><button className="ghost" onClick={()=>savP(prods.filter(x=>x.id!==p.id))}>🗑</button></div>)}</>}</div>}

function Bot(){
const{t,prods}=useContext(Ctx);
const[o,setO]=useState(false);const[ms,setMs]=useState([{b:1,x:'👋 Hi! / Салам!'}]);const[v,setV]=useState('');
const send=()=>{if(!v.trim())return;const s=v.toLowerCase();const a=/баа|цен|price|сом/.test(s)?'60 – 500 сом':/бронь|book|стол/.test(s)?'📅 '+t('book'):/достав|deliver|жеткир/.test(s)?'🚚 30–40 min':'🍔 '+(prods?.length||120)+' '+t('dishes');setMs(m=>[...m,{x:v},{b:1,x:a}]);setV('')};
return <div className="bot">{o&&<div className="box chat"><div style={{maxHeight:180,overflow:'auto'}}>{ms.map((x,i)=><p key={i} style={{textAlign:x.b?'left':'right',margin:'4px 0'}}>{x.x}</p>)}</div><div className="row"><input value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}/></div></div>}
<button className="btn" style={{borderRadius:'50%',width:48,height:48}} onClick={()=>setO(!o)}>💬</button></div>}

/* ===== APP ===== */
function App(){
useEffect(()=>{document.title='FastBite';document.documentElement.lang='ky';
let m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m)}
m.content='width=device-width, initial-scale=1, viewport-fit=cover'},[]);
const[lang,setLang]=useState(L('lang','kg'));const LI=['kg','ru','en'].indexOf(lang);
const t=k=>I[k]?I[k][LI]:k;
const[dark,setDark]=useState(L('dark',null));
useEffect(()=>{if(dark!==null)document.documentElement.dataset.theme=dark?'dark':'light';S('dark',dark)},[dark]);
useEffect(()=>S('lang',lang),[lang]);
const[user,setUser]=useState(L('user',null));const ok=valid(user);const isAdmin=ok&&user.role==='admin';
const[prods,setProds]=useState(null);useEffect(()=>{api.products().then(setProds)},[]);
const savP=a=>{setProds(a);S('prods2',a)};
const[cart,setCart]=useState(L('cart',{}));useEffect(()=>S('cart',cart),[cart]);
const[favs,setFavs]=useState(L('favs',[]));useEffect(()=>S('favs',favs),[favs]);
const[orders,setOrders]=useState(L('orders',[]));
const[revs,setRevs]=useState(L('revs',{}));
const[books,setBooks]=useState(L('books',[]));
const[mf,setMfS]=useState({cat:'all',q:'',sort:'',fo:false,pg:1});const setMf=o=>setMfS(x=>({...x,...o}));
const[r,setR]=useState(location.hash.slice(1)||'home');
useEffect(()=>{const f=()=>setR(location.hash.slice(1)||'home');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
const[open,setOpen]=useState(false);const[toast,setToast]=useState('');const[m,setM]=useState(null);
const go=x=>{location.hash=x;setOpen(false);scrollTo(0,0)};
const say=s=>{setToast(s);setTimeout(()=>setToast(''),2200)};
const add=(p,n=1)=>{setCart(c=>({...c,[p.id]:Math.max(0,(c[p.id]||0)+n)}));say('✓ '+p.n)};
const items=(prods||[]).filter(p=>cart[p.id]>0);
const total=items.reduce((s,p)=>s+p.p*cart[p.id],0);
const count=Object.values(cart).reduce((a,b)=>a+b,0);
const avg=id=>{const a=revs[id]||[];return a.length?(a.reduce((s,x)=>s+x.s,0)/a.length).toFixed(1):'–'};
const P={home:Home,menu:Menu,book:Book,about:About,cart:Cart,orders:Orders,admin:Admin,login:Auth};
let page=P[r]?r:'home';
if(page==='admin'&&!isAdmin)page='login';
if((page==='orders'||page==='book')&&!ok)page='login';
const Page=P[page];
const X={t,LI,user,setUser,ok,isAdmin,prods,savP,cart,setCart,favs,setFavs,orders,setOrders,revs,setRevs,books,setBooks,go,say,add,items,total,avg,m,setM,mf,setMf};
const nb=(k,l)=><button className={'ghost'+(page===k?' on':'')} onClick={()=>go(k)}>{l}</button>;
return <Ctx.Provider value={X}>
<div className="nav"><span className="logo" onClick={()=>go('home')}>🍔 FastBite</span>
<button className="ghost burger" onClick={()=>setOpen(!open)}>☰</button>
<div className={'links'+(open?' open':'')}>
{nb('home',t('home'))}{nb('menu',t('menu'))}{nb('book',t('book'))}{nb('about',t('about'))}{nb('cart','🛒 '+t('cart')+' '+count)}
{ok&&nb('orders',t('orders'))}{isAdmin&&nb('admin',t('admin'))}
<select style={{width:'auto'}} value={lang} onChange={e=>setLang(e.target.value)}><option value="kg">KG</option><option value="ru">RU</option><option value="en">EN</option></select>
<button className="ghost" onClick={()=>setDark(!(dark??matchMedia('(prefers-color-scheme: dark)').matches))}>🌓</button>
{ok?<button className="ghost" onClick={()=>{setUser(null);S('user',null);go('home')}}>{t('out')} ({user.name})</button>:<button className="btn" onClick={()=>go('login')}>{t('login')}</button>}
</div></div>
<EB><Page/></EB>
<footer className="foot">© FastBite · 📞 +996 700 000 000</footer>
{m&&<Detail/>}{toast&&<div className="toast">{toast}</div>}<Bot/>
</Ctx.Provider>}
export default App;
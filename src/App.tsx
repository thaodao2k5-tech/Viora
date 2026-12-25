import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { PRODUCTS } from './data/products';
import { RECIPES } from './data/recipes';
import { COMBOS } from './data/combos';
import { ARTICLES } from './data/articles';
import { FAQS } from './data/faqs';
import { emptySettings } from './data/config';
import type { CurrentPage } from './types';
import { api, money, type StoreData } from './store';
import { href, resolvePage } from './routes';
import { getSavedRecipeIds, saveRecipeIds } from './utils/savedRecipes';
import { initAnalytics, track } from './utils/analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NoticeToast, type ToastMessage } from './components/NoticeToast';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ChatbotAssistant } from './components/ChatbotAssistant';
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { ProductDetailView } from './views/ProductDetailView';
import { RecipesView } from './views/RecipesView';
import { RecipeDetailView } from './views/RecipeDetailView';
import { CombosView } from './views/CombosView';
import { ArticlesView } from './views/ArticlesView';
import { ArticleDetailView } from './views/ArticleDetailView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FaqView } from './views/FaqView';
import { PolicyView } from './views/PolicyView';

const AdminView = lazy(()=>import('./admin/AdminView'));
type Prompt = {text:string; recipeId?:string; productId?:string};
const getLocation = () => new URL(window.location.href);

export default function App() {
  const [url,setUrl] = useState(getLocation);
  const route = resolvePage(url.pathname);
  const {page,id} = route;
  const [store,setStore] = useState<StoreData>();
  const [offline,setOffline] = useState(false);
  const [saved,setSaved] = useState(getSavedRecipeIds);
  const [toast,setToast] = useState<ToastMessage|null>(null);
  const [search,setSearch] = useState(false);
  const [chat,setChat] = useState(false);
  const [prompt,setPrompt] = useState<Prompt|null>(null);
  const main = useRef<HTMLElement>(null);
  const clearToast = useCallback(()=>setToast(null),[]);
  const refresh = useCallback(()=>{
    api<StoreData>('/store').then(result=>{setStore(result);setOffline(false)}).catch(()=>setOffline(true));
  },[]);

  useEffect(()=>{
    refresh();
    const pop = ()=>setUrl(getLocation());
    const syncSaved = ()=>setSaved(getSavedRecipeIds());
    const shortcut = (e:KeyboardEvent)=>{
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k' && location.pathname!=='/admin' && !document.querySelector('dialog[open]')){
        e.preventDefault();setSearch(true);
      }
    };
    window.addEventListener('popstate',pop);
    window.addEventListener('focus',refresh);
    window.addEventListener('online',refresh);
    window.addEventListener('storage',syncSaved);
    window.addEventListener('keydown',shortcut);
    return ()=>{
      window.removeEventListener('popstate',pop);
      window.removeEventListener('focus',refresh);
      window.removeEventListener('online',refresh);
      window.removeEventListener('storage',syncSaved);
      window.removeEventListener('keydown',shortcut);
    };
  },[refresh]);

  // Số liệu ẩn danh: mỗi lần đổi trang ghi một lượt xem, riêng trang tư vấn ghi thêm lượt mở biểu mẫu.
  const offerParam = url.searchParams.get('san-pham') ?? undefined;
  useEffect(()=>{
    initAnalytics();
    if(route.page==='admin') return;
    track('page_view',route.path);
    if(route.page==='contact') track('open_consult',route.path,offerParam);
  },[route.path]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(()=>{
    document.title = route.title;
    document.querySelector('meta[name=description]')?.setAttribute('content',route.description);
    document.querySelector('link[rel=canonical]')?.setAttribute('href',location.origin + route.path);
    setSearch(false);setChat(false);setToast(null);
    const anchor = url.hash ? document.getElementById(url.hash.slice(1)) : null;
    if(anchor) anchor.scrollIntoView();
    else if(!(route.page==='combos' && route.id)) {
      window.scrollTo(0,0);
      main.current?.focus({preventScroll:true});
    }
  },[url,route]);

  function visit(path:string,replace=false){
    if(location.pathname + location.search + location.hash !== path) {
      if(replace) history.replaceState(null,'',path);
      else history.pushState(null,'',path);
    }
    setUrl(getLocation());
  }
  function follow(e:React.MouseEvent) {
    const a = (e.target as Element).closest('a');
    if (!a || a.target || a.hasAttribute('download') || a.origin!==location.origin || e.defaultPrevented ||
        e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();visit(a.pathname+a.search+a.hash);
  }
  const go = (page:CurrentPage)=>visit(href(page));
  const selectProduct = (item:string)=>visit(href('product-detail',item));
  const selectRecipe = (item:string)=>visit(href('recipe-detail',item));
  const selectArticle = (item:string)=>visit(href('article-detail',item));
  const selectCombo = (item?:string)=>visit(href('combos',item), !!id && !item && page==='combos');
  const consult = (item?:string)=>visit(href('contact',item));
  const openChat = ()=>{track('chat_open',route.path);setChat(true)};
  const ask = (value:Prompt)=>{setPrompt(value);openChat()};
  const toggle = (item:string,e:React.MouseEvent)=>{
    e.stopPropagation();
    const removing = saved.includes(item);
    const next = removing ? saved.filter(x=>x!==item) : [...saved,item];
    setSaved(next);
    const ok = saveRecipeIds(next);
    const message = !ok ? 'Trình duyệt không cho lưu. Thay đổi chỉ giữ trong lần xem này.' :
      removing ? 'Đã bỏ lưu công thức.' : 'Đã lưu món vào sổ tay công thức.';
    setToast({id:String(Date.now()),message,type:ok?'success':'warning'});
  };

  if(page==='admin') return <Suspense fallback={<p role="status">Đang mở trang quản trị…</p>}><AdminView/></Suspense>;

  const settings = store?.settings ?? emptySettings;
  const prices = new Map(store?.offers.map(o=>[o.id,o]));
  const sellable = (id:string)=>prices.get(id)?.active!==false;
  const products = PRODUCTS.filter(p=>sellable(p.id)).map(p=>{
    const offer = prices.get(p.id);
    return offer ? {...p,stock:offer.stock,expectedPrice:offer.price,expectedPriceFormatted:money(offer.price)} : p;
  });
  const combos = COMBOS.filter(c=>sellable(c.id)).map(c=>{
    const offer = prices.get(c.id);
    return offer ? {...c,...offer,priceFormatted:money(offer.price)} : c;
  });
  const selected = offerParam;
  const interest = [...products,...combos].find(p=>p.id===selected)?.id;
  const product = products.find(p=>p.id===id);
  const recipe = RECIPES.find(r=>r.id===id);
  const article = ARTICLES.find(a=>a.id===id);
  const content = {products,combos,recipes:RECIPES,articles:ARTICLES};
  const actions = {onSelectProduct:selectProduct,onSelectRecipe:selectRecipe,onSelectArticle:selectArticle,onSelectCombo:selectCombo};
  const favorites = {savedRecipeIds:saved,onToggleSaveRecipe:toggle};

  return <div className="min-h-dvh flex flex-col" onClick={follow}>
    <a className="skip-link" href="#main">Đến nội dung chính</a>
    <Navbar currentPage={page} onOpenSearch={()=>setSearch(true)} savedCount={saved.length}/>
    {offline && <div role="status" className="text-center bg-amber-50 p-3 text-sm">Chưa cập nhật được giá và tình trạng hàng. <button className="underline" onClick={refresh}>Thử lại</button></div>}
    <main id="main" ref={main} tabIndex={-1} className="flex-1 outline-none">
      {page==='home' && <HomeView {...content} {...actions} {...favorites} onConsultCombo={c=>consult(c.id)}/>}
      {page==='products' && <ProductsView products={products} onSelectProduct={selectProduct}/>}
      {product && page==='product-detail' && <ProductDetailView key={product.id} product={product} allProducts={products}
        relatedRecipes={RECIPES.filter(r=>product.relatedRecipeIds.includes(r.id))} {...favorites}
        onSelectProduct={selectProduct} onSelectRecipe={selectRecipe} onBackToProducts={()=>go('products')}
        onConsultProduct={consult} onNavigateToAboutMoocos={()=>visit('/ve-viora#minh-bach-nguon-goc')}
        onAskAiForRecipe={p=>ask({text:'Gợi ý món ăn với '+p.name,productId:p.id})}/>}
      {(page==='recipes'||page==='saved') && <RecipesView key={page} recipes={RECIPES} {...favorites} onSelectRecipe={selectRecipe}
        initialShowSaved={page==='saved'} onShowSavedChange={value=>go(value?'saved':'recipes')}/>}
      {recipe && page==='recipe-detail' && <RecipeDetailView key={id} recipe={recipe} product={products.find(p=>p.id===recipe.productId)}
        isSaved={saved.includes(recipe.id)} onToggleSave={toggle} onSelectProduct={selectProduct}
        onBackToRecipes={()=>go('recipes')} onAskAiAboutDish={r=>ask({text:'Mẹo nấu món '+r.title,recipeId:r.id})}
        allRecipes={RECIPES} onSelectRecipe={selectRecipe}/>}
      {page==='combos' && <CombosView combos={combos} selectedComboId={id} onConsultCombo={c=>consult(c.id)} onSelectCombo={selectCombo}/>}
      {page==='articles' && <ArticlesView articles={ARTICLES} onSelectArticle={selectArticle}/>}
      {article && page==='article-detail' && <ArticleDetailView article={article}
        relatedProducts={products.filter(p=>article.relatedProductIds.includes(p.id))} otherArticles={ARTICLES.filter(a=>a.id!==id)}
        onBackToArticles={()=>go('articles')} onSelectArticle={selectArticle} onSelectProduct={selectProduct}/>}
      {page==='about' && <AboutView onNavigate={go}/>}
      {page==='faq' && <FaqView faqs={FAQS} onNavigate={go}/>}
      {page==='policies' && <PolicyView/>}
      {page==='contact' && <ContactView key={interest || 'general'} products={products} combos={combos} initialId={interest} settings={settings}/>}
      {(page==='not-found' || (page==='product-detail' && !product)) && <section className="shop-container collection text-center"><h1 className="text-4xl font-serif">Không tìm thấy trang</h1><a href="/" className="text-link mt-6">Quay về trang chủ</a></section>}
    </main>
    <Footer settings={settings}/>
    <GlobalSearchModal isOpen={search} onClose={()=>setSearch(false)} {...content} {...actions}/>
    <ChatbotAssistant isOpen={chat} onToggle={()=>chat ? setChat(false) : openChat()} products={products} combos={combos}
      onNavigateToRecipe={selectRecipe} onNavigateToProduct={selectProduct} onNavigateToContact={consult}
      onNavigateToProducts={()=>go('products')} onNavigateToCombos={()=>go('combos')}
      pendingExternalPrompt={prompt} onClearPendingPrompt={()=>setPrompt(null)}/>
    <NoticeToast toast={toast} onClose={clearToast}/>
  </div>;
}

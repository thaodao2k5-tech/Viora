import { ArrowRight, BookOpen, MoveRight, Sprout } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { RecipeCard } from '../components/RecipeCard';
import { ComboCard } from '../components/ComboCard';
import { href } from '../routes';
import type { Product, Combo, Recipe, Article } from '../types';

interface HomeProps {
  products: Product[];
  recipes: Recipe[];
  combos: Combo[];
  articles: Article[];
  savedRecipeIds: string[];
  onToggleSaveRecipe: (recipeId:string,e:React.MouseEvent)=>void;
  onSelectProduct: (id:string)=>void;
  onSelectRecipe: (id:string)=>void;
  onSelectCombo: (id:string)=>void;
  onConsultCombo: (combo:Combo)=>void;
}

function Heading({title,link,label}:{title:string;link:string;label:string}) {
  return <div className="collection-heading">
    <h2>{title}</h2>
    <a className="text-link" href={link}>{label}<MoveRight size={21}/></a>
  </div>;
}

export function HomeView(props:HomeProps) {
  const {products,recipes,combos,articles}=props;
  const favorites = ['xoi-gac-nuoc-cot-dua','canh-ga-nuong-tuong-gac','soda-gac-chanh-tuoi','chao-ga-bi-do-dau-gac'];
  return <>
    <section className="hero">
      <h1 className="sr-only">VIORA – Sắc đỏ Gấc Việt</h1>
      <img alt="Người phụ nữ bên quả gấc chín và bản làng miền núi, VIORA – Sắc đỏ Gấc Việt"
        fetchPriority="high" width="2056" height="765" src="/assets/viora/viora-hero-cover.png"/>
      <div className="hero-actions">
        <a href="/san-pham"><Sprout size={18}/>Xem sản phẩm</a>
        <a href="/cong-thuc"><BookOpen size={18}/>Xem công thức</a>
      </div>
    </section>
    <section className="shop-container collection">
      <Heading title="Sản phẩm từ gấc" label="Xem tất cả" link="/san-pham"/>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map(p=><ProductCard key={p.id} product={p} onSelect={props.onSelectProduct}/>)}
      </div>
    </section>
    <section className="kitchen">
      <div className="shop-container collection">
        <Heading title="Hôm nay nấu gì?" label="Cả 20 công thức" link="/cong-thuc"/>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favorites.map(id=>recipes.find(r=>r.id===id)!).map(r=><RecipeCard key={r.id} recipe={r}
            isSaved={props.savedRecipeIds.includes(r.id)} onToggleSave={props.onToggleSaveRecipe} onSelect={props.onSelectRecipe}/>)}
        </div>
      </div>
    </section>
    <section className="shop-container collection">
      <Heading title="Hộp quà Tết 2027" label="Cả 6 hộp quà" link="/hop-qua"/>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {combos.slice(0,3).map(c=><ComboCard key={c.id} combo={c} onSelect={props.onSelectCombo} onConsult={props.onConsultCombo}/>)}
      </div>
    </section>
    <section className="shop-container collection reading">
      <Heading title="Góc bếp VIORA" label="Tất cả bài viết" link="/bai-viet"/>
      <div className="reading-grid">{articles.slice(0,3).map(a=>
        <a key={a.id} href={href('article-detail',a.id)}>
          <img alt="" loading="lazy" src={a.image}/>
          <div><span className="eyebrow">{a.categoryLabel}</span><h3>{a.title}</h3><span>{a.readTime} đọc <ArrowRight size={16}/></span></div>
        </a>)}</div>
    </section>
  </>;
}

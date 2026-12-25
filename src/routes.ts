import { PRODUCTS } from './data/products';
import { RECIPES } from './data/recipes';
import { ARTICLES } from './data/articles';
import { COMBOS } from './data/combos';
import type { CurrentPage } from './types';

export const paths: Record<CurrentPage, string> = {
  home:'/', products:'/san-pham', 'product-detail':'/san-pham', recipes:'/cong-thuc',
  'recipe-detail':'/cong-thuc', saved:'/da-luu', combos:'/hop-qua',
  articles:'/bai-viet', 'article-detail':'/bai-viet', about:'/ve-viora',
  contact:'/lien-he', faq:'/hoi-dap',
  policies:'/chinh-sach', admin:'/admin', 'not-found':'/404',
};
export interface Route {
  page: CurrentPage;
  id?: string;
  path: string;
  title: string;
  description: string;
  image: string;
  private: boolean;
}

function pageInfo(page: CurrentPage, title: string, description: string, image = '/assets/viora/viora-hero-cover.png', id?:string, slug = id): Route {
  return {
    page, id, path: paths[page] + (slug ? '/' + slug : ''), title: title + ' | VIORA', description, image,
    private: ['saved','admin','not-found'].includes(page),
  };
}

const missing = pageInfo('not-found', 'Không tìm thấy trang','Kiểm tra đường dẫn hoặc quay về trang chủ VIORA.');
export const routes = [
  pageInfo('home','Sắc đỏ Gấc Việt','Khám phá dầu gấc ép lạnh, tương gấc cay, thịt gấc và gấc cô đặc VIORA. Tìm món ngon cho bữa cơm gia đình.'),
  pageInfo('products','Sản phẩm từ gấc','Chọn sản phẩm gấc cho món mặn, món ngọt và đồ uống.'),
  pageInfo('recipes','Công thức từ gấc','20 cách chế biến món ngon cùng gấc, từ xôi nước cốt dừa đến trà cam sả.'),
  pageInfo('saved','Công thức đã lưu','Sổ tay món ngon của bạn.'),
  pageInfo('combos','Combo và hộp quà Tết 2027','Chọn một trong sáu hộp quà VIORA dành tặng gia đình, bạn bè và đối tác.'),
  pageInfo('articles','Góc bếp VIORA','Kiến thức, câu chuyện và cách sử dụng gấc trong bếp Việt.'),
  pageInfo('about','Về VIORA','Câu chuyện thương hiệu VIORA và nguồn nguyên liệu.'),
  pageInfo('contact','Liên hệ và tư vấn','Nhận tư vấn về sản phẩm, quà tặng và đơn hàng.'),
  pageInfo('admin','Quản trị','Khu vực quản lý cửa hàng.'),
  pageInfo('policies','Chính sách cửa hàng','Tìm hiểu quy trình tư vấn qua tin nhắn và cách VIORA sử dụng thông tin liên hệ.'),
  pageInfo('faq','Câu hỏi thường gặp','Giải đáp về cách đặt hàng, sản phẩm và công thức.'),
  ...PRODUCTS.map(p => pageInfo('product-detail',p.name,p.shortDescription,p.image,p.id,p.slug)),
  ...RECIPES.map(r => pageInfo('recipe-detail',r.title,r.description,r.image,r.id)),
  ...ARTICLES.map(a => pageInfo('article-detail',a.title,a.summary,a.image,a.id,a.slug)),
  ...COMBOS.map(c => pageInfo('combos',c.name,c.description,c.image,c.id)),
];

export function resolvePage(path: string) {
  return routes.find(r => r.path === (path.replace(/\/+$/, '') || '/')) ?? missing;
}

export function href(page: CurrentPage, id?: string) {
  if(page === 'contact' && id) return '/lien-he?san-pham=' + encodeURIComponent(id);
  return routes.find(r=>r.page === page && r.id === id)?.path ?? paths[page];
}

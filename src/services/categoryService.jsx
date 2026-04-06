import axiosClient from "./interceptor";

/**
 * GET /Category/GetListCategory
 * Trả về dữ liệu đã qua interceptor (response.data.result).
 */
export async function getListCategory(lang = "en") {
  return axiosClient.get("/Category/GetListCategory", {
    params: { lang },
    silentGlobalError: true,
  });
}

/** GET /Category/GetCategoryByUrl — chi tiết cây danh mục theo slug/url */
export async function getCategoryByUrl(url, lang = "en") {
  return axiosClient.get("/Category/GetCategoryByUrl", {
    params: { url, lang },
    silentGlobalError: true,
  });
}

export function unwrapCategoryPayload(res) {
  if (!res) return null;
  if (res.id != null || res.categoryId != null) return res;
  return (
    res.category ??
    res.data ??
    res.result ??
    (Array.isArray(res) ? res[0] : null)
  );
}

/** Gom id danh mục hiện tại + toàn bộ danh mục con (cho GetProductByCategory). */
export function collectCategoryIdsForProducts(tree) {
  if (!tree || typeof tree !== "object") return [];
  const set = new Set();
  const walk = (node) => {
    if (!node || typeof node !== "object") return;
    const id = node.id ?? node.categoryId;
    if (id != null && id !== "") set.add(id);
    const kids =
      node.children ?? node.childCategories ?? node.childs ?? node.items ?? [];
    if (Array.isArray(kids)) {
      kids.forEach(walk);
    }
  };
  walk(tree);
  return Array.from(set);
}


export function normalizeCategoryList(result) {
  if (!result) return [];
  if (Array.isArray(result)) return result;
  if (Array.isArray(result.items)) return result.items;
  if (Array.isArray(result.categories)) return result.categories;
  if (Array.isArray(result.data)) return result.data;
  return [];
}

function isParentNode(item) {
  if (item == null) return false;
  if (item.isParent === true) return true;
  const pid = item.parentId;
  if (pid === undefined || pid === null || pid === "") return true;
  if (item.level === 0 || item.level === "0") return true;
  return false;
}

function fileBaseUrl() {
  const custom = import.meta.env.VITE_FILE_BASE_URL;
  if (custom) return custom.replace(/\/$/, "");
  const api = import.meta.env.VITE_BASE_URL || "";
  return api.replace(/\/api\/?$/i, "").replace(/\/$/, "") || "";
}

export function resolveCategoryImage(src) {
  if (!src || typeof src !== "string") return "";
  const s = src.trim();
  if (!s) return "";
  if (s.startsWith("http://") || s.startsWith("https://")) return s;
  if (s.startsWith("/")) return s;
  const base = fileBaseUrl();
  return base ? `${base}/${s.replace(/^\//, "")}` : `/${s.replace(/^\//, "")}`;
}

/**
 * Lọc danh mục cha và map sang dạng dùng cho UI (ảnh / tiêu đề / url).
 */
export function mapCategoriesToParentMarkets(rawResult, fallbackTiles) {
  const list = normalizeCategoryList(rawResult);
  if (!list.length) {
    return fallbackTiles.map((fb) => ({ ...fb }));
  }

  let useList = list.filter((item) => isParentNode(item));
  if (!useList.length) {
    useList = list;
  }

  return useList.map((item, index) => {
    const fb = fallbackTiles[index % fallbackTiles.length];
    const title =
      item.name ??
      item.title ??
      item.categoryName ??
      item.displayName ??
      fb.title;

    const url =
      item.url ??
      item.slug ??
      item.seoUrl ??
      item.categoryUrl ??
      (item.id != null ? String(item.id) : fb.url);

    const rawImg =
      item.imageUrl ??
      item.thumbnailUrl ??
      item.image ??
      item.pictureUrl ??
      item.avatarUrl;

    const img = rawImg ? resolveCategoryImage(String(rawImg)) : fb.img;

    return {
      title,
      url: url || "#",
      img,
    };
  });
}

import axiosClient from "./interceptor";
import { resolveCategoryImage } from "./categoryService";

/** GET /Product/GetProductByUrl — lấy chi tiết 1 sản phẩm theo slug/url */
export async function getProductByUrl(url, lang = "en") {
  return axiosClient.get("/Product/GetProductByUrl", {
    params: { url, lang },
    silentGlobalError: true,
  });
}

export function unwrapProductPayload(res) {
  if (!res) return null;
  if (res.id != null || res.productId != null) return res;
  return (
    res.product ??
    res.data ??
    res.result ??
    (Array.isArray(res) ? res[0] : null)
  );
}

export function mapProductDetail(p) {
  if (!p || typeof p !== "object") return null;
  const name =
    p.name ?? p.title ?? p.productName ?? p.productTitle ?? "Product";
  const sku = p.sku ?? p.code ?? p.productCode ?? "—";
  const url = p.url ?? p.slug ?? p.seoUrl ?? (p.id != null ? String(p.id) : "");

  const rawImgs = p.images ?? p.productImages ?? p.gallery ?? [];
  const imgArr = Array.isArray(rawImgs) ? rawImgs : [];

  const images = imgArr.length
    ? imgArr.map((img) => {
        const src =
          img?.imageUrl ?? img?.url ?? img?.src ?? img ?? "";
        return src ? resolveCategoryImage(String(src)) : "";
      }).filter(Boolean)
    : ["/images/website/product_1.png", "/images/website/product_2.png", "/images/website/product_3.png"];

  const description =
    p.description ??
    p.shortDescription ??
    p.summary ??
    p.productDescription ??
    "";
  const categoryName =
    p.categoryName ?? p.categoryTitle ?? p.parentCategory ?? "";
  const categoryUrl =
    p.categoryUrl ?? p.categorySlug ?? p.category ?? "";

  return {
    name,
    sku,
    url,
    description,
    images,
    categoryName,
    categoryUrl,
    specs: p.specifications ?? p.specs ?? p.attributes ?? [],
  };
}

export async function getProductByCategory({
  ids,
  page = 1,
  pageSize = 12,
  lang = "en",
}) {
  const idsParam = Array.isArray(ids)
    ? ids.filter((id) => id != null && id !== "").join(",")
    : String(ids ?? "");

  return axiosClient.get("/Product/GetProductByCategory", {
    params: {
      ids: idsParam,
      page,
      pageSize,
      lang,
    },
    silentGlobalError: true,
  });
}

export function normalizeProductListResponse(result) {
  if (result == null) return { items: [], total: 0 };
  if (Array.isArray(result)) {
    return { items: result, total: result.length };
  }
  const items =
    result.items ??
    result.data ??
    result.products ??
    result.result?.items ??
    [];
  const arr = Array.isArray(items) ? items : [];
  const total =
    result.total ??
    result.totalCount ??
    result.count ??
    result.result?.totalCount ??
    arr.length;
  return { items: arr, total: Number(total) || 0 };
}

export function mapProductListItem(p) {
  if (!p || typeof p !== "object") {
    return {
      key: "empty",
      title: "—",
      sku: "—",
      productUrl: "#",
      image: "/images/website/product-list_1.png",
    };
  }
  const title =
    p.name ?? p.title ?? p.productName ?? p.productTitle ?? "Product";
  const sku = p.sku ?? p.code ?? p.productCode ?? "—";
  const url =
    p.url ?? p.slug ?? p.seoUrl ?? (p.id != null ? String(p.id) : "");
  const rawImg =
    p.imageUrl ?? p.thumbnailUrl ?? p.thumbnail ?? p.image ?? p.pictureUrl;
  const image = rawImg
    ? resolveCategoryImage(String(rawImg))
    : "/images/website/product-list_1.png";
  const key = String(p.id ?? p.productId ?? url ?? title);
  return {
    key,
    title,
    sku,
    productUrl: url ? `/product/${encodeURIComponent(url)}` : "#",
    image,
  };
}

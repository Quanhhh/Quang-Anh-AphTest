import { SearchOutlined } from "@ant-design/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Breadcrumb,
  Button,
  Checkbox,
  Col,
  Empty,
  Form,
  Input,
  Pagination,
  Row,
  Slider,
  Spin,
} from "antd";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  collectCategoryIdsForProducts,
  getCategoryByUrl,
  unwrapCategoryPayload,
} from "../services/categoryService";
import {
  getProductByCategory,
  mapProductListItem,
  normalizeProductListResponse,
} from "../services/productService";

const PAGE_SIZE = 9;

const DEMO_FALLBACK_PRODUCTS = [
  {
    key: "d1",
    title: "Food Wrap",
    sku: "036897488221-2",
    productUrl: "/product/food-wrap",
    image: "/images/website/product-list_1.png",
  },
  {
    key: "d2",
    title: "Overlock Jumbo bag",
    sku: "036897488221-3",
    productUrl: "/product/overlock-jumbo-bag",
    image: "/images/website/product-list_2.png",
  },
  {
    key: "d3",
    title: "Food Wrap",
    sku: "036897488221-4",
    productUrl: "/product/food-wrap",
    image: "/images/website/product-list_1.png",
  },
  {
    key: "d4",
    title: "Overlock Jumbo bag",
    sku: "036897488221-5",
    productUrl: "/product/overlock-jumbo-bag",
    image: "/images/website/product-list_2.png",
  },
  {
    key: "d5",
    title: "Food Wrap",
    sku: "036897488221-6",
    productUrl: "/product/food-wrap",
    image: "/images/website/product-list_1.png",
  },
  {
    key: "d6",
    title: "Overlock Jumbo bag",
    sku: "036897488221-7",
    productUrl: "/product/overlock-jumbo-bag",
    image: "/images/website/product-list_2.png",
  },
];

function titleFromSlug(slug) {
  if (!slug) return "Category";
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function Category() {
  const { url: categoryUrlParam } = useParams();

  const slug = useMemo(() => {
    if (!categoryUrlParam) return "";
    try {
      return decodeURIComponent(categoryUrlParam);
    } catch {
      return categoryUrlParam;
    }
  }, [categoryUrlParam]);

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [categoryTitle, setCategoryTitle] = useState("");
  const slugRef = useRef(slug);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setProducts([]);
      setTotal(0);
      setCategoryTitle("");
      slugRef.current = slug;
      return;
    }

    const slugChanged = slugRef.current !== slug;
    slugRef.current = slug;
    if (slugChanged) {
      setPage(1);
    }
    const pageToFetch = slugChanged ? 1 : page;

    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const catRaw = await getCategoryByUrl(slug, "en");
        if (cancelled) return;
        const cat = unwrapCategoryPayload(catRaw);
        let ids = collectCategoryIdsForProducts(cat);
        const singleId = cat?.id ?? cat?.categoryId;
        if (!ids.length && singleId != null) {
          ids = [singleId];
        }

        const name =
          cat?.name ??
          cat?.title ??
          cat?.categoryName ??
          titleFromSlug(slug);
        setCategoryTitle(name);

        const prodRaw = await getProductByCategory({
          ids,
          page: pageToFetch,
          pageSize: PAGE_SIZE,
          lang: "en",
        });
        if (cancelled) return;
        const { items, total: t } = normalizeProductListResponse(prodRaw);
        const rows = items.map(mapProductListItem);
        setProducts(rows);
        setTotal(t);
      } catch {
        if (!cancelled) {
          setCategoryTitle(titleFromSlug(slug));
          setProducts(DEMO_FALLBACK_PRODUCTS);
          setTotal(DEMO_FALLBACK_PRODUCTS.length);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug, page]);

  const displayTitle = categoryTitle || titleFromSlug(slug);
  const breadcrumbLabel = displayTitle;
  // Bỏ cmt nếu bạn sử dụng phần này
  // const { productCategory } = useSelector((state) => state.category);

  const [form] = Form.useForm();

  // const [filterList, setFilterList] = useState([]);
  const [filterData, setFilterData] = useState();
  const [isSubmitDisabled, setSubmitDisabled] = useState(true);

  const onValuesChange = (changedValues, allValues) => {
    const hasValue = Object.values(allValues).some((value) => value);
    setSubmitDisabled(!hasValue);
  };

  /*  Hàm nối children và filterList được trả về từ API GetCategoryByUrl phục vụ cho chức năng lọc.
      Hãy bỏ comment nếu bạn sử dụng.
  */
  // const mergeFilterLists = (tree) => {
  //   // Lấy FilterList của node hiện tại
  //   let mergedList = [...(tree.filterList || [])];

  //   // Duyệt qua từng Children và hợp nhất FilterList
  //   if (tree.children && tree.children.length > 0) {
  //     tree.children.forEach((child) => {
  //       mergedList = mergedList.concat(mergeFilterLists(child));
  //     });
  //   }

  //   return mergedList;
  // };

  const onFilter = async (values) => {
    const hasValue = Object.values(values).some((value) => value);
    if (!hasValue) {
      return;
    }

    let filters;
    Object.keys(values).forEach((key) => {
      if (
        values[key] &&
        values[key].length > 0 &&
        key !== "categories" &&
        key !== "textSearch"
      ) {
        filters = { ...filters, [key]: values[key] };
      }
    });

    /* VIẾT CODE CỦA BẠN VÀO ĐÂY */
  };

  const clearFilters = () => {
    form.resetFields();
    setFilterData();
    setSubmitDisabled(true);
  };

  return (
    <div id="content" className="content-area">
      <section className="heath-lek section">
        <div className="section-bg fill">
          <div className="video-overlay no-click fill"></div>
          <video
            className="video-bg fill"
            preload="true"
            playsInline
            autoPlay
            muted
            loop
          >
            <source
              src="images/website/video_category_product.mp4"
              type="video/mp4"
            />
          </video>
          <div className="section-bg-overlay absolute fill"></div>
        </div>
        <div className="section-content relative">
          <div className="_4csl">
            <Row gutter={30}>
              <Col span={12} className="_9trw RemovePaddingBottom">
                <div className="_4yvp">
                  <Breadcrumb
                    items={[
                      {
                        title: (
                          <a href="/" className="item-bread">
                            Home
                          </a>
                        ),
                      },
                      {
                        title: (
                          <Link to="/all-product" className="item-bread">
                            All Products
                          </Link>
                        ),
                      },
                      {
                        title: (
                          <span className="active-bread">
                            {slug ? breadcrumbLabel : "Category"}
                          </span>
                        ),
                      },
                    ]}
                    id="breadcrumb"
                  />

                  <h2 className="_5xfq _1kly">
                    {slug ? displayTitle : "Products by category"}
                  </h2>
                  <div className="_7vyg">
                    <p>
                      All our products are under absolute supervision, from raw
                      materials to finished products.
                    </p>
                    <p>
                      We apply an international quality management system to all
                      of our products.
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
      <section className="penury-gym section">
        <div className="section-content relative">
          <div className="category-page-row">
            <Row gutter={30}>
              <Col span={6}>
                <div className="product_sidebar_cate">
                  <Form
                    layout="vertical"
                    form={form}
                    onValuesChange={onValuesChange}
                    onFinish={onFilter}
                  >
                    <div className="_4get">
                      <div className="_4yee">
                        <div className="_5tyu">Filters</div>
                        <div className="_2wzq">
                          <Button
                            type="link"
                            size="small"
                            id="clear-filter"
                            onClick={clearFilters}
                            disabled={!filterData}
                          >
                            Clear Filters
                          </Button>
                        </div>
                      </div>
                      <Form.Item name="textSearch" className="_7pia">
                        <Input
                          placeholder="Search Products"
                          className="_8jji"
                          suffix={<SearchOutlined />}
                        />
                      </Form.Item>
                    </div>

                    <Form.Item
                      label="Categories"
                      name="categories"
                      className="widget_product_categories"
                    >
                      <Checkbox.Group className="form-group">
                        <Checkbox value={1}>Consumer Packaging</Checkbox>
                        <Checkbox value={2}>Industrial Packaging</Checkbox>
                      </Checkbox.Group>
                    </Form.Item>

                    <Form.Item
                      label="Type of"
                      className="widget_product_categories"
                    >
                      <Checkbox.Group className="form-group">
                        <Checkbox value={3}>Food Storage</Checkbox>
                        <Checkbox value={4}>Trash Bags</Checkbox>
                        <Checkbox value={5}>
                          Knife – Case – Storage Box
                        </Checkbox>
                        <Checkbox value={6}>Containers</Checkbox>
                        <Checkbox value={7}>Gloves</Checkbox>
                      </Checkbox.Group>
                    </Form.Item>

                    <Form.Item
                      label="Width (cm)"
                      className="widget_product_categories"
                    >
                      <Slider min={10} max={60} range />
                    </Form.Item>

                    <Form.Item
                      label="Length (cm)"
                      className="widget_product_categories"
                    >
                      <Slider min={20} max={120} range />
                    </Form.Item>

                    <Form.Item
                      label="Recycle"
                      className="widget_product_categories"
                    >
                      <Checkbox.Group className="form-group">
                        <Checkbox value="Yes">Yes</Checkbox>
                        <Checkbox value="No">No</Checkbox>
                      </Checkbox.Group>
                    </Form.Item>

                    {!isSubmitDisabled && (
                      <Button type="link" htmlType="submit" className="filter">
                        Filter
                      </Button>
                    )}
                  </Form>
                </div>
              </Col>

              <Col span={18}>
                {!slug ? (
                  <Empty
                    description="Chọn danh mục từ trang All Products để xem sản phẩm."
                    style={{ marginTop: 48 }}
                  >
                    <Link to="/all-product">All Products</Link>
                  </Empty>
                ) : (
                  <>
                    <div className="_7mkr">
                      <h2 className="_3rac">{displayTitle}</h2>
                    </div>
                    {loading ? (
                      <div
                        style={{
                          textAlign: "center",
                          padding: "64px 0",
                        }}
                      >
                        <Spin size="large" />
                      </div>
                    ) : products.length === 0 ? (
                      <Empty description="Không có sản phẩm trong danh mục này." />
                    ) : (
                      <>
                        <div className="category-product-grid">
                          <Row gutter={[20, 20]}>
                            {products.map((p) => {
                              const hasProductLink =
                                p.productUrl && p.productUrl !== "#";
                              return (
                                <Col
                                  key={p.key}
                                  xs={24}
                                  sm={12}
                                  md={8}
                                  lg={8}
                                >
                                  <div className="product-grid-card">
                                    <div className="product-grid-card__image-wrap image-zoom has-hover">
                                      {hasProductLink ? (
                                        <Link
                                          to={p.productUrl}
                                          className="product-grid-card__image-link block"
                                        >
                                          <img
                                            src={p.image}
                                            alt={p.title}
                                            className="product-grid-card__img"
                                          />
                                        </Link>
                                      ) : (
                                        <img
                                          src={p.image}
                                          alt={p.title}
                                          className="product-grid-card__img"
                                        />
                                      )}
                                    </div>
                                    <div className="product-grid-card__body">
                                      <div className="product-grid-card__title">
                                        {hasProductLink ? (
                                          <Link to={p.productUrl}>
                                            {p.title}
                                          </Link>
                                        ) : (
                                          <span>{p.title}</span>
                                        )}
                                      </div>
                                      <div className="product-grid-card__sku">
                                        SKU: {p.sku}
                                      </div>
                                    </div>
                                  </div>
                                </Col>
                              );
                            })}
                          </Row>
                        </div>
                        <Pagination
                          current={page}
                          total={total}
                          pageSize={PAGE_SIZE}
                          onChange={setPage}
                          className="pagination-cntt"
                          hideOnSinglePage={total <= PAGE_SIZE}
                        />
                      </>
                    )}
                  </>
                )}
              </Col>
            </Row>
          </div>
        </div>
      </section>

      <section className="lichen-gel section">
        <div className="section-content relative">
          <div className="_2gia">
            <Row gutter={60}>
              <Col span={12}>
                <div className="text-box_image">
                  <p className="_0kce">Our catalog</p>
                  <h3 className="_8mak">Explore Our Catalogs</h3>
                  <p className="_8fet">
                    Through a journey of establishment and continuous
                    development, An Phat Holdings has emerged as the leading
                    high-tech, environmentally friendly plastics group in
                    Southeast Asia. With over 20 years of experience, we are
                    dedicated to delivering high-quality, sustainable products
                    across a wide range of industries. As the region’s foremost
                    innovator in eco-friendly plastic solutions, we have built a
                    strong reputation and successfully expanded our presence
                    into key global markets, including Europe, the Americas, the
                    UAE, Japan, Korea, Singapore, Taiwan, and the Philippines.
                    Driven by ongoing research, innovation, and creativity, we
                    are committed to creating enduring value for our customers,
                    investors, and employees.
                  </p>
                  <div className="_3qdw">
                    <a className="button button-outline-green" href="/catalog">
                      <span>Our Catalogs</span>
                      <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
                    </a>
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div className="image-box_image">
                  <img src="/images/website/explore.png" className="_6ikc" />
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Category;

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { Breadcrumb, Button, Col, Image, Row, Skeleton } from "antd";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Pagination, Thumbs } from "swiper/modules";
import defaultImage from "../assets/images/defaultImage.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  getProductByUrl,
  mapProductDetail,
  unwrapProductPayload,
} from "../services/productService";

function titleFromSlug(slug) {
  if (!slug) return "Product";
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function ProductDetail() {
  const { url: rawUrl } = useParams();

  const slug = useMemo(() => {
    if (!rawUrl) return "";
    try {
      return decodeURIComponent(rawUrl);
    } catch {
      return rawUrl;
    }
  }, [rawUrl]);

  const swiperRef = useRef(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [direction, setDirection] = useState("vertical");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateDirection = () => {
    setDirection(window.innerWidth < 768 ? "horizontal" : "vertical");
  };

  useEffect(() => {
    updateDirection();
    window.addEventListener("resize", updateDirection);
    return () => window.removeEventListener("resize", updateDirection);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    if (!slug) return;

    let cancelled = false;
    setProduct(null);
    setLoading(true);

    (async () => {
      try {
        const raw = await getProductByUrl(slug, "en");
        if (cancelled) return;
        const p = mapProductDetail(unwrapProductPayload(raw));
        setProduct(p);
      } catch {
        if (!cancelled) setProduct(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleNext = () => swiperRef.current?.slideNext();
  const handlePrev = () => swiperRef.current?.slidePrev();

  const displayProduct = product;
  const productName = displayProduct?.name ?? titleFromSlug(slug);
  const productSku = displayProduct?.sku ?? "—";
  const productDesc = displayProduct?.description ?? "";
  const productImages = displayProduct?.images?.length
    ? displayProduct.images
    : [
        "/images/website/product_1.png",
        "/images/website/product_2.png",
        "/images/website/product_3.png",
      ];

  const breadcrumbItems = [
    { title: <a href="/">Home</a> },
    { title: <Link to="/all-product">All Products</Link> },
    {
      title: displayProduct?.categoryUrl ? (
        <Link to={`/category/${encodeURIComponent(displayProduct.categoryUrl)}`}>
          {displayProduct.categoryName || "Category"}
        </Link>
      ) : (
        <Link to="/category">Category</Link>
      ),
    },
    { title: <span className="active-bread">{productName}</span> },
  ];

  const frequentlyBought = [
    { img: "/images/website/product-list_1.png", title: "Food Wrap", sku: "036897488221-2", url: "/product/food-wrap" },
    { img: "/images/website/product-list_2.png", title: "Overlock Jumbo bag", sku: "036897488221-2", url: "/product/overlock-jumbo-bag" },
    { img: "/images/website/product-list_3.png", title: "Food Wrap", sku: "036897488221-2", url: "/product/food-wrap" },
    { img: "/images/website/product-list_4.png", title: "Overlock Jumbo bag", sku: "036897488221-2", url: "/product/overlock-jumbo-bag" },
    { img: "/images/website/product-list_5.png", title: "Food Wrap", sku: "036897488221-2", url: "/product/food-wrap" },
    { img: "/images/website/product-list_6.png", title: "Overlock Jumbo bag", sku: "036897488221-2", url: "/product/overlock-jumbo-bag" },
  ];

  return (
    <div id="content" className="content-area">
      <section className="coach-pug section">
        <div className="section-content relative">
          <div className="_0vqs">
            <Row gutter={30}>
              <Col span={24}>
                <Breadcrumb items={breadcrumbItems} id="breadcrumb" />
              </Col>
            </Row>
          </div>
        </div>
      </section>

      <section className="snouting-daw section">
        <div className="section-content relative">
          <div className="_1ghu">
            <div className="_6tdv">
              <div className="product-vertical-thumbnails">
                {!loading && productImages.length > 0 ? (
                  <>
                    <Swiper
                      modules={[Mousewheel, Pagination, Thumbs]}
                      direction={direction}
                      slidesPerView="auto"
                      spaceBetween={20}
                      mousewheel={true}
                      pagination={{ clickable: true }}
                      watchSlidesProgress={true}
                      onSwiper={(swiper) => {
                        setThumbsSwiper(swiper);
                      }}
                      className="ThumbGallery GalleryArea"
                    >
                      {productImages.map((src, i) => (
                        <SwiperSlide key={i}>
                          <Image
                            src={src}
                            alt={productName}
                            fallback={defaultImage}
                            preview={false}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                    <Image.PreviewGroup>
                      {thumbsSwiper ? (
                        <Swiper
                          modules={[Thumbs]}
                          thumbs={{ swiper: thumbsSwiper }}
                          className="ProductGallery GalleryArea"
                        >
                          {productImages.map((src, i) => (
                            <SwiperSlide key={i}>
                              <Image
                                src={src}
                                alt={productName}
                                fallback={defaultImage}
                                preview={false}
                              />
                            </SwiperSlide>
                          ))}
                        </Swiper>
                      ) : (
                        <Image
                          src={productImages[0]}
                          alt={productName}
                          fallback={defaultImage}
                          preview={false}
                          style={{
                            width: "100%",
                            height: 400,
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </Image.PreviewGroup>
                  </>
                ) : loading ? (
                  <Skeleton.Image
                    active
                    style={{ width: 80, height: 400 }}
                  />
                ) : (
                  <Image
                    src={defaultImage}
                    alt={productName}
                    fallback={defaultImage}
                    preview={false}
                    style={{ width: 80, height: 400, objectFit: "cover" }}
                  />
                )}
              </div>
              <div className="_6hoq">
                <Button
                  style={{ textTransform: "none" }}
                  type="link"
                  className="_7lpb"
                >
                  <span>Download data sheet</span>
                  <i className="fa-regular fa-arrow-right"></i>
                </Button>
              </div>
            </div>

            <div className="_5enz">
              {loading ? (
                <div style={{ padding: "0 16px" }}>
                  <Skeleton active paragraph={{ rows: 3 }} />
                </div>
              ) : (
                <div className="product-info">
                  <h1 className="product-title product_title entry-title">
                    {productName}
                  </h1>
                  <div className="sku">
                    <strong>SKU: </strong>
                    <span>{productSku}</span>
                  </div>
                  {productDesc && (
                    <div className="description">{productDesc}</div>
                  )}
                  <div className="_6zrw">
                    <Link to="/contact-us" className="button button-gradient">
                      <span>Request Quote</span>
                    </Link>
                    <a href="#" className="button button-outline-green">
                      <span>Add to Basket</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="xylomas-goad section">
        <div className="section-content relative">
          <div className="_0qkm">
            <Row gutter={30}>
              <Col span={24}>
                <div className="blocks_title_nav">
                  <h2 className="title_prj">Frequently Bought Together</h2>
                  <div className="nav_swpier_prj">
                    <div className="swpier_prj-prev" onClick={handlePrev}>
                      <FontAwesomeIcon icon="fa-solid fa-arrow-left" />
                    </div>
                    <div className="swpier_prj-next" onClick={handleNext}>
                      <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
          <div className="_8sxd">
            <Row gutter={20}>
              <Col span={24} className="_0lfn">
                <Swiper
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  modules={[Autoplay]}
                  spaceBetween={0}
                  slidesPerView={1}
                  autoplay={{ delay: 2500, disableOnInteraction: false }}
                  loop={true}
                  className="SliderProduct"
                  breakpoints={{
                    320: { slidesPerView: 2, spaceBetween: 12 },
                    768: { slidesPerView: 2, spaceBetween: 12 },
                    1024: { slidesPerView: 4, spaceBetween: 30 },
                  }}
                >
                  {frequentlyBought.map((item, i) => (
                    <SwiperSlide key={i}>
                      <Link className="box_project block has-hover" to={item.url}>
                        <div className="media_prj image-zoom">
                          <Image
                            src={item.img}
                            alt={item.title}
                            fallback={defaultImage}
                            preview={false}
                            className="_7omy"
                          />
                        </div>
                        <div className="text_prj">
                          <h4 className="textLine-2">{item.title}</h4>
                          <div className="_7yax">
                            <strong>SKU&nbsp;</strong>
                            <span>{item.sku}</span>
                          </div>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Col>
            </Row>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;

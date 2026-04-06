import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Breadcrumb, Col, Flex, Input, Row } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setProductCategory } from "../redux/category";
import {
  getListCategory,
  mapCategoriesToParentMarkets,
  normalizeCategoryList,
} from "../services/categoryService";

/** Danh mục cha — fallback khi API lỗi / chưa có backend */
const PARENT_MARKET_FALLBACK = [
  {
    img: "/images/website/market_1.png",
    title: "Sustainable Products",
    url: "sustainable-products",
  },
  {
    img: "/images/website/market_2.png",
    title: "Consumer Goods",
    url: "consumer-goods",
  },
  {
    img: "/images/website/market_3.png",
    title: "Packaging",
    url: "packaging",
  },
  {
    img: "/images/website/market_4.png",
    title: "Engineering Plastics",
    url: "engineering-plastics",
  },
  {
    img: "/images/website/market_5.png",
    title: "Building Materials",
    url: "building-materials",
  },
  {
    img: "/images/website/market_6.png",
    title: "Raw Materials",
    url: "raw-materials",
  },
];

function AllProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSearch = async (e) => {
    if (e) {
      navigate(`/search?query=${e}`);
    }
  };

  const sustainableProducts = [
    {
      img: "/images/website/vertical_1.png",
      title: "Compostable Products",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "compostable-products",
    },
    {
      img: "/images/website/vertical_2.png",
      title: "Compostable Materials",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "compostable-materials",
    },
  ];

  const consumerGoods = [
    {
      img: "/images/website/consummer_1.png",
      title: "Cutlery/Straws",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "cutlery-straws",
    },
    {
      img: "/images/website/consummer_2.png",
      title: "Cups/Lids",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "cups-lids",
    },
    {
      img: "/images/website/consummer_3.png",
      title: "Food Containers",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "food-containers",
    },
    {
      img: "/images/website/consummer_4.png",
      title: "Gloves",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "gloves",
    },
  ];

  const packaging = [
    {
      img: "/images/website/Packaging_1.png",
      title: "Consumer Packaging",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "consumer-packaging",
    },
    {
      img: "/images/website/Packaging_2.png",
      title: "Industrial Packaging",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "industrial-packaging",
    },
  ];

  const engineeringPlastics = [
    {
      img: "/images/website/Engineering_1.png",
      title: "Automotive/Motorbike Parts",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "automotive-motorbike-parts",
    },
    {
      img: "/images/website/Engineering_2.png",
      title: "Molds",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "molds",
    },
    {
      img: "/images/website/Engineering_3.png",
      title: "Household Appliances Parts",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "household-appliances-parts",
    },
    {
      img: "/images/website/Engineering_4.png",
      title: "Electronics Parts",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "electronics-parts",
    },
    {
      img: "/images/website/Engineering_5.png",
      title: "Pallets/Cargo Containers",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "pallets-cargo-containers",
    },
  ];

  const buildingMaterials = [
    {
      img: "/images/website/Building_1.png",
      title: "Interior",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "interior-building",
    },
    {
      img: "/images/website/Building_2.png",
      title: "Exterior",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      categoryUrl: "exterior-building",
    },
  ];

  const [parentMarkets, setParentMarkets] = useState(PARENT_MARKET_FALLBACK);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getListCategory("en");
        if (cancelled) return;
        const mapped = mapCategoriesToParentMarkets(
          res,
          PARENT_MARKET_FALLBACK
        );
        setParentMarkets(mapped);
        dispatch(setProductCategory(normalizeCategoryList(res)));
      } catch {
        if (!cancelled) {
          setParentMarkets(PARENT_MARKET_FALLBACK);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  const rawMaterials = [
    {
      img: "/images/website/Raw_1.png",
      title: "Plastic Resins",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "plastic-resins",
    },
    {
      img: "/images/website/Raw_2.png",
      title: "Masterbatch/Compound",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "masterbatch-compound",
    },
    {
      img: "/images/website/Raw_3.png",
      title: "CaCO3 Powder",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure odit, cumque fuga labore corrupti dolor.",
      categoryUrl: "caco3-powder",
    },
  ];

  const renderProductHorizontalRow = (items) => (
    <Row gutter={[30, 30]} className="product-split-row">
      {items.map((item, index) => (
        <Col key={item.categoryUrl || index} xs={24} lg={12}>
          <Link
            to={`/category/${encodeURIComponent(item.categoryUrl)}`}
            className="product-split-card has-hover block"
          >
            <div className="product-split-card__media image-zoom">
              <div className="block">
                <img
                  src={item.img}
                  alt={item.title}
                  className="product-split-card__img"
                />
              </div>
            </div>
            <div className="product-split-card__body">
              <div className="product-split-card__text">
                <div className="product-split-card__title">
                  <span>{item.title}</span>
                </div>
                <div className="product-split-card__desc textLine-5">
                  {item.desc}
                </div>
              </div>
              <div className="product-split-card__action">
                <span className="button product-split-card__btn product-split-card__btn--gradient">
                  <span>View product</span>
                  <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
                </span>
              </div>
            </div>
          </Link>
        </Col>
      ))}
    </Row>
  );

  const renderProductGrid = (items, showButton = true) => (
    <Row gutter={[24, 24]}>
      {items.map((item, index) => (
        <Col key={item.categoryUrl || index} xs={24} sm={12} md={8} lg={6}>
          <Link
            to={`/category/${encodeURIComponent(item.categoryUrl)}`}
            className="product-grid-card-link block"
          >
            <div className="product-grid-card">
              <div className="product-grid-card__image-wrap image-zoom has-hover">
                <img
                  src={item.img}
                  alt={item.title}
                  className="product-grid-card__img"
                />
              </div>
              <div className="product-grid-card__body">
                <div className="product-grid-card__title">
                  <span className="textLine-1">{item.title}</span>
                </div>
                <div className="product-grid-card__desc textLine-2">
                  {item.desc}
                </div>
                {showButton && (
                  <div className="product-grid-card__action">
                    <span className="button button-outline-green">
                      <span>View products</span>
                      <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Link>
        </Col>
      ))}
    </Row>
  );

  return (
    <div id="content" className="content-area">
      <section className="heath-lek section">
        <div className="section-bg fill">
          <video
            className="video-bg fill"
            preload="true"
            playsInline
            autoPlay
            muted
            loop
          >
            <source
              src="images/website/video_all_product.mp4"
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
                          <span className="active-bread">All Products</span>
                        ),
                      },
                    ]}
                    id="breadcrumb"
                  />
                  <h2 className="_5xfq _1kly">All Products</h2>
                  <p className="_7vyg">
                    Discover our full range of eco-friendly and high-tech
                    plastic products designed for diverse industries. Engineered
                    with precision, tailored for your needs, and committed to a
                    greener future.
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
      <section className="seamy-sod section">
        <div className="section-content relative">
          <div className="_4zut">
            <Row gutter={30}>
              <Col span={24} className="_9msw">
                <h2 className="title-home">Find What You're Looking For</h2>
              </Col>
            </Row>
          </div>
          <div className="_9jvd">
            <Row gutter={30}>
              <Col span={24} className="_5czu RemovePaddingBottom">
                <Input.Search
                  placeholder="Input search text"
                  className="_8wts"
                  enterButton={
                    <div className="button-gradient">
                      <FontAwesomeIcon icon="fa-solid fa-magnifying-glass" />
                      <span className="uppercase">Search</span>
                    </div>
                  }
                  onSearch={onSearch}
                />
              </Col>
            </Row>
          </div>
          <div className="_5kgp">
            <Row gutter={30}>
              <Col span={24} className="_5pqy RemovePaddingBottom">
                <Flex vertical gap={14}>
                  <div className="_4tma">KEYWORD SUGGESTION</div>
                  <Flex align="center" justify="center" gap={12} wrap="wrap">
                    <div className="_1hmm">
                      <Link to="/search?query=Food Packaging" className="_6dut">
                        Food Packaging
                      </Link>
                    </div>
                    <div className="_1hmm">
                      <Link to="#" className="_6dut">
                        Consumer Packaging
                      </Link>
                    </div>
                    <div className="_1hmm">
                      <Link to="#" className="_6dut">
                        Eco-Friendly Bags
                      </Link>
                    </div>
                    <div className="_1hmm">
                      <Link to="#" className="_6dut">
                        Masterbatch Compounds
                      </Link>
                    </div>
                    <div className="_1hmm">
                      <Link to="#" className="_6dut">
                        Plastic Resins
                      </Link>
                    </div>
                    <div className="_1hmm">
                      <Link to="#" className="_6dut">
                        Cutlery
                      </Link>
                    </div>
                  </Flex>
                </Flex>
              </Col>
            </Row>
          </div>
        </div>
      </section>

      <section className="dynamism-nib section">
        <div className="section-content relative">
          <div className="market-choose-heading">
            <h2 className="title-home">Choose a Market</h2>
          </div>
          <div className="market-choose-grid">
            {parentMarkets.map((m, i) => {
              const to =
                m.url && m.url !== "#"
                  ? `/category/${encodeURIComponent(m.url)}`
                  : "/category";
              return (
                <Link
                  key={`${m.url}-${i}`}
                  to={to}
                  className="market-choose-card block has-hover"
                  aria-label={m.title}
                >
                  <div className="market-choose-card__media image-zoom">
                    <img
                      src={m.img}
                      alt=""
                      className="market-choose-card__img"
                    />
                  </div>
                  <div className="market-choose-card__overlay">
                    <div className="market-choose-card__title">{m.title}</div>
                    <div className="market-choose-card__arrow" aria-hidden>
                      <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainable Products */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu">Our products</p>
                <h3 className="_7kra">Sustainable Products</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductHorizontalRow(sustainableProducts)}
          </div>
        </div>
      </section>

      {/* Consumer Goods */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu">Our products</p>
                <h3 className="_7kra">Consumer Goods</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductGrid(consumerGoods, false)}
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu">Our products</p>
                <h3 className="_7kra">Packaging</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductHorizontalRow(packaging)}
          </div>
        </div>
      </section>

      {/* Engineering Plastics */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu">Our products</p>
                <h3 className="_7kra">Engineering Plastics</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductGrid(engineeringPlastics, false)}
          </div>
        </div>
      </section>

      {/* Building Materials */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu">Our products</p>
                <h3 className="_7kra">Building Materials</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductHorizontalRow(buildingMaterials)}
          </div>
        </div>
      </section>

      {/* Raw Materials */}
      <section className="product-grid-section section">
        <div className="section-content relative">
          <div className="_1nvi">
            <Row gutter={30}>
              <Col span={24} className="_5xem">
                <p className="_5bmu uppercase">Our products</p>
                <h3 className="_7kra">Raw Materials</h3>
              </Col>
            </Row>
          </div>
          <div className="product-grid-wrapper">
            {renderProductGrid(rawMaterials, false)}
          </div>
        </div>
      </section>

      <section className="pitched-nap section">
        <div className="section-content relative">
          <div className="_4zut">
            <Row gutter={30}>
              <Col span={24} className="_9msw">
                <h2 className="title-home">
                  Explore Our Comprehensive Catalogs
                </h2>
              </Col>
            </Row>
          </div>
          <div className="_7tfg">
            <Row gutter={30}>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_1.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 01</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_2.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 02</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_3.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 03</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_4.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 04</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_5.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 05</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
              <Col span={4} className="_5zla">
                <a className="_2rff block" href="#">
                  <div className="_4jot">
                    <img src="/images/website/pdf_6.png" className="_8opl" />
                  </div>
                  <div className="_9xqi">
                    <div className="_5vsn">
                      <div className="_5mdp textLine-1">Catalog name 06</div>
                      <div className="_2mjl textLine-1">
                        Item no: 0142711100
                      </div>
                    </div>
                    <div className="_3hml">
                      <img src="/images/icon_pdf.png" className="_4vua" />
                    </div>
                  </div>
                </a>
              </Col>
            </Row>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AllProduct;

'use client';

import React, { useState } from 'react';
import { Row, Col, Tag, Button, Modal, Tabs, Descriptions, Image as AntImage } from 'antd';
import { CheckCircleFilled, ArrowRightOutlined, CloseOutlined } from '@ant-design/icons';
import Image from 'next/image';
import Link from 'next/link';
import { products, productCategories, type Product } from '@/data/products';
import styles from './products.module.css';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className="page-hero__label">Product Catalog</div>
          <h1 className="page-hero__title" data-aos="fade-up">
            Continental
            <br />
            <span style={{ color: '#0B65B5' }}>Product Range</span>
          </h1>
          <p className="page-hero__subtitle" data-aos="fade-up" data-aos-delay="100">
            8 engineered construction solutions for every application — from residential flooring to
            industrial cladding. All C-grade certified and ISO quality assured.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className={styles.filterSection}>
        <div className="container">
          <div className={styles.filterTabs} data-aos="fade-in">
            {productCategories.map((cat) => (
              <button
                key={cat.key}
                className={[styles.filterTab, activeCategory === cat.key ? styles.filterTabActive : ''].join(' ')}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className={styles.productsSection}>
        <div className="container">
          <Row gutter={[24, 24]}>
            {filteredProducts.map((product) => (
              <Col xs={24} sm={12} lg={8} xl={6} key={product.id} data-aos="fade-up">
                <div className={styles.productCard} onClick={() => setSelectedProduct(product)}>
                  <div className={styles.productImageWrap}>
                    <Image
                      src={product.imageFront}
                      alt={product.name}
                      fill
                      style={{ objectFit: 'contain', padding: '16px' }}
                    />
                    <div className={styles.productImageOverlay} />
                    <Tag color={product.tagColor} className={styles.productGradeTag}>
                      {product.grade}
                    </Tag>
                  </div>
                  <div className={styles.productCardBody}>
                    <div className={styles.productType}>{product.type}</div>
                    <h2 className={styles.productName}>{product.shortName}</h2>
                    <p className={styles.productDesc}>{product.description.slice(0, 90)}...</p>
                    <div className={styles.productFeatures}>
                      {product.features.slice(0, 2).map((f) => (
                        <div key={f} className={styles.productFeature}>
                          <CheckCircleFilled className={styles.featureIcon} />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                    <div className={styles.productMeta}>
                      <div className={styles.metaItem}>
                        <span className={styles.metaLabel}>Pack</span>
                        <span className={styles.metaValue}>{product.packSize}</span>
                      </div>
                      <div className={styles.metaItem}>
                        <span className={styles.metaLabel}>Shelf Life</span>
                        <span className={styles.metaValue}>{product.shelfLife}</span>
                      </div>
                    </div>
                    <button className={styles.viewBtn}>
                      View Details <ArrowRightOutlined />
                    </button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Product Detail Modal */}
      <Modal
        open={!!selectedProduct}
        onCancel={() => setSelectedProduct(null)}
        footer={null}
        width={800}
        centered
        closeIcon={<CloseOutlined />}
        className={styles.productModal}
        styles={{ body: { padding: 0 } }}
      >
        {selectedProduct && (
          <div className={styles.modalContent}>
            <div className={styles.modalImageSection}>
              <div className={styles.modalImageMain}>
                <Image
                  src={selectedProduct.imageFront}
                  alt={selectedProduct.name}
                  fill
                  style={{ objectFit: 'contain', padding: '16px' }}
                />
              </div>
              <div className={styles.modalImageBack}>
                <Image
                  src={selectedProduct.imageBack}
                  alt={`${selectedProduct.name} back`}
                  fill
                  style={{ objectFit: 'contain', padding: '16px' }}
                />
              </div>
            </div>
            <div className={styles.modalBody}>
              <Tag color={selectedProduct.tagColor} style={{ marginBottom: 10 }}>
                {selectedProduct.grade}
              </Tag>
              <h2 className={styles.modalTitle}>{selectedProduct.name}</h2>
              <p className={styles.modalDesc}>{selectedProduct.description}</p>

              <Tabs
                defaultActiveKey="applications"
                items={[
                  {
                    key: 'applications',
                    label: 'Applications',
                    children: (
                      <div className={styles.tabGrid}>
                        {selectedProduct.applications.map((app) => (
                          <div key={app} className={styles.tabItem}>
                            <CheckCircleFilled style={{ color: '#0B65B5', marginRight: 6 }} />
                            {app}
                          </div>
                        ))}
                      </div>
                    ),
                  },
                  {
                    key: 'features',
                    label: 'Features',
                    children: (
                      <div className={styles.tabGrid}>
                        {selectedProduct.features.map((f) => (
                          <div key={f} className={styles.tabItem}>
                            <CheckCircleFilled style={{ color: '#0B65B5', marginRight: 6 }} />
                            {f}
                          </div>
                        ))}
                      </div>
                    ),
                  },
                  {
                    key: 'specs',
                    label: 'Specifications',
                    children: (
                      <Descriptions column={1} size="small" bordered>
                        <Descriptions.Item label="Coverage">{selectedProduct.coverage}</Descriptions.Item>
                        <Descriptions.Item label="Pack Size">{selectedProduct.packSize}</Descriptions.Item>
                        <Descriptions.Item label="Shelf Life">{selectedProduct.shelfLife}</Descriptions.Item>
                        {selectedProduct.standards && (
                          <Descriptions.Item label="Standard">{selectedProduct.standards}</Descriptions.Item>
                        )}
                        {selectedProduct.color && (
                          <Descriptions.Item label="Color">{selectedProduct.color}</Descriptions.Item>
                        )}
                      </Descriptions>
                    ),
                  },
                ]}
              />

              <div className={styles.modalActions}>
                <Link href="/request-quote">
                  <Button type="primary" size="large" style={{ background: '#0B65B5', borderColor: '#0B65B5', color: '#000', fontWeight: 600 }}>
                    Request Quote
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="large">Enquire Now</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

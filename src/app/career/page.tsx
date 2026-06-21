'use client';

import React, { useState } from 'react';
import { Form, Input, Select, Upload, Button, Table, Tag, message, Row, Col } from 'antd';
import { UploadOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { openPositions } from '@/data/company';
import styles from './career.module.css';

const { TextArea } = Input;

export default function CareerPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState('');

  const onFinish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    message.success('Application submitted! We will review and get back to you soon.');
    form.resetFields();
  };

  const columns = [
    { title: 'Position', dataIndex: 'title', key: 'title', render: (text: string) => <strong>{text}</strong> },
    { title: 'Department', dataIndex: 'department', key: 'department' },
    { title: 'Location', dataIndex: 'location', key: 'location' },
    { title: 'Experience', dataIndex: 'experience', key: 'experience' },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (t: string) => <Tag color="green">{t}</Tag>,
    },
    {
      title: '',
      key: 'action',
      render: (_: any, record: any) => (
        <Button
          size="small"
          type="primary"
          style={{ background: '#0B65B5', borderColor: '#0B65B5', color: '#000', fontWeight: 600 }}
          onClick={() => {
            setSelectedPosition(record.title);
            document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Apply
        </Button>
      ),
    },
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className="page-hero__label">Careers</div>
          <h1 className="page-hero__title">
            Grow with
            <br />
            <span style={{ color: '#0B65B5' }}>Kiran Industries</span>
          </h1>
          <p className="page-hero__subtitle">
            Join a fast-growing manufacturing company with a commitment to excellence, innovation, and
            employee development. Be part of building South India&apos;s future.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Culture</div>
            <h2 className="section-title">Why Work With Us?</h2>
          </div>
          <Row gutter={[24, 24]}>
            {[
              { title: 'Growth Opportunities', desc: 'Rapid company growth means fast career advancement for high performers.' },
              { title: 'Competitive Compensation', desc: 'Market-leading salaries, incentives, and performance bonuses.' },
              { title: 'Training & Development', desc: 'Regular technical and soft-skills training programs.' },
              { title: 'Inclusive Culture', desc: 'Diverse, collaborative, and inclusive work environment.' },
              { title: 'Innovation First', desc: 'Work with cutting-edge manufacturing technology and processes.' },
              { title: 'Social Impact', desc: 'Contribute to building South India\'s infrastructure and homes.' },
            ].map((item) => (
              <Col xs={24} sm={12} lg={8} key={item.title}>
                <div className={styles.cultureCard}>
                  <h3 className={styles.cultureTitle}>{item.title}</h3>
                  <p className={styles.cultureDesc}>{item.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section section--warm">
        <div className="container">
          <div className="section-label">Open Positions</div>
          <h2 className="section-title">Current Openings</h2>
          <div className={styles.tableWrap}>
            <Table
              dataSource={openPositions}
              columns={columns}
              rowKey="id"
              pagination={false}
              scroll={{ x: 700 }}
              expandable={{
                expandedRowRender: (record) => (
                  <p style={{ margin: '12px 0', color: '#595959', fontSize: 14 }}>{record.description}</p>
                ),
              }}
            />
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section" id="apply-form">
        <div className="container">
          <Row gutter={[64, 48]}>
            <Col xs={24} lg={10}>
              <div className="section-label">Apply Now</div>
              <h2 className="section-title">Submit Your Application</h2>
              <p className={styles.formIntro}>
                Don&apos;t see your role? Apply with your resume and we&apos;ll reach out when a suitable
                opportunity arises. We&apos;re always looking for talented people.
              </p>
              <a href="mailto:kiranindustries2024@gmail.com" className={styles.emailLink}>
                kiranindustries2024@gmail.com
              </a>
            </Col>
            <Col xs={24} lg={14}>
              <div className={styles.formCard}>
                <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}
                  initialValues={{ position: selectedPosition }}>
                  <Row gutter={16}>
                    <Col xs={24} sm={12}>
                      <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
                        <Input placeholder="Your full name" size="large" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
                        <Input placeholder="+91 XXXXXXXXXX" size="large" />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
                    <Input placeholder="email@example.com" size="large" />
                  </Form.Item>
                  <Row gutter={16}>
                    <Col xs={24} sm={12}>
                      <Form.Item name="position" label="Position Applying For" rules={[{ required: true }]}>
                        <Select placeholder="Select position" size="large">
                          {openPositions.map((p) => (
                            <Select.Option key={p.id} value={p.title}>{p.title}</Select.Option>
                          ))}
                          <Select.Option value="other">Other / Open Application</Select.Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item name="experience" label="Total Experience" rules={[{ required: true }]}>
                        <Select placeholder="Years of experience" size="large">
                          <Select.Option value="fresher">Fresher</Select.Option>
                          <Select.Option value="1-2">1–2 years</Select.Option>
                          <Select.Option value="3-5">3–5 years</Select.Option>
                          <Select.Option value="5-10">5–10 years</Select.Option>
                          <Select.Option value="10+">10+ years</Select.Option>
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item name="resume" label="Upload Resume" rules={[{ required: true, message: 'Please upload your resume' }]}>
                    <Upload
                      accept=".pdf,.doc,.docx"
                      maxCount={1}
                      beforeUpload={() => false}
                    >
                      <Button icon={<UploadOutlined />} size="large" style={{ width: '100%' }}>
                        Upload Resume (PDF / DOC)
                      </Button>
                    </Upload>
                  </Form.Item>
                  <Form.Item name="message" label="Cover Letter / Message">
                    <TextArea rows={4} placeholder="Tell us why you want to join Kiran Industries..." />
                  </Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    size="large"
                    block
                    style={{ background: '#0B65B5', borderColor: '#0B65B5', color: '#000', fontWeight: 700, height: 48 }}
                  >
                    Submit Application
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}

// src/data/company.ts

export const company = {
  name: 'Kiran Industries',
  brand: 'Continental',
  tagline: "South India's Premier Construction Material Manufacturer",
  shortDesc:
    'Premium manufacturer of dry mix mortars, tile adhesives, ready plaster, block joint mortar, and construction chemicals. Serving builders, contractors, and dealers across South India.',
  description:
    'Kiran Industries is a premium manufacturer of dry mix mortars, tile adhesives, ready plaster, block joint mortar, and construction chemicals. The company operates a fully automated manufacturing facility with a production capacity of 20 TPH and serves builders, contractors, dealers, and distributors across South India with triple ISO certification.',
  founded: '2024',
  location: {
    address: 'Sy. #659/2, Mustor Road, Manavi – 583123',
    city: 'Manvi',
    district: 'Raichur District',
    state: 'Karnataka',
    country: 'India',
    pincode: '583123',
    mapUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3849.0!2d76.99!3d15.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDU5JzI0LjAiTiA3NsKwNTknMjQuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  },
  contact: {
    phone1: '+91 96205 27147',
    phone2: '+91 96114 59870',
    email: 'kiranindustries2024@gmail.com',
    whatsapp: '+919620527147',
  },
  social: {
    instagram: '#',
    facebook: '#',
    linkedin: '#',
    youtube: '#',
  },
};

export const stats = [
  { value: '20', suffix: ' TPH', label: 'Production Capacity', description: 'Automated production output' },
  { value: '2000', suffix: '+', label: 'Ton Warehouse', description: 'Storage capacity' },
  { value: '3', suffix: '', label: 'ISO Certifications', description: 'Quality, Environment & Safety' },
  { value: '8', suffix: '', label: 'Product Lines', description: 'Complete construction solutions' },
  { value: '5', suffix: '+', label: 'States Served', description: 'Pan South India distribution' },
  { value: '100', suffix: '+', label: 'Dealer Partners', description: 'Growing network' },
];

export const vision =
  'To become South India\'s most trusted construction material manufacturer through innovation, quality, and customer satisfaction.';

export const mission =
  'To deliver high-performance construction solutions that improve durability, efficiency, and sustainability in modern construction projects.';

export const manufacturing = {
  location: 'Sy. No. 659/2, Mustor Road, Manvi – 583123, Raichur District, Karnataka',
  infrastructure: [
    { icon: 'factory', label: '20 TPH Automated Production Plant', desc: 'State-of-the-art automated dry-mix production line' },
    { icon: 'mixer', label: 'Advanced Plough Mixer Technology', desc: 'Precision mixing for consistent product quality' },
    { icon: 'warehouse', label: '2000+ Ton Warehouse Capacity', desc: 'Climate-controlled storage for finished goods' },
    { icon: 'silo', label: '100 Ton Cement Silo', desc: 'Bulk raw material storage system' },
    { icon: 'silo2', label: '50 Ton Fly Ash Silo', desc: 'Fly ash material handling system' },
    { icon: 'lab', label: 'Quality Control Laboratory', desc: 'In-house testing and quality assurance' },
    { icon: 'package', label: 'Automated Packaging System', desc: 'Precision weighing and packaging line' },
  ],
};

export const certifications = [
  {
    id: 'iso-9001',
    name: 'ISO 9001:2015',
    title: 'Quality Management System',
    description:
      'Certifies our commitment to consistent quality in manufacturing, processes, and customer service delivery.',
    scope: 'Manufacturing of Dry Mix Mortars, Tile Adhesives, and Construction Chemicals',
    color: '#0B65B5',
  },
  {
    id: 'iso-14001',
    name: 'ISO 14001:2015',
    title: 'Environmental Management System',
    description:
      'Demonstrates our dedication to environmental responsibility, sustainability, and minimizing ecological impact.',
    scope: 'Environmental Management of Manufacturing Operations',
    color: '#52c41a',
  },
  {
    id: 'iso-45001',
    name: 'ISO 45001:2018',
    title: 'Occupational Health & Safety',
    description:
      'Ensures the highest standards of workplace safety and occupational health for all employees.',
    scope: 'Occupational Health and Safety Management in Manufacturing',
    color: '#1677ff',
  },
];

export const whyChooseUs = [
  {
    icon: 'StarFilled',
    title: 'Premium Quality',
    description:
      'Manufactured using advanced automated machinery and strict quality control processes ensuring every bag meets international standards.',
  },
  {
    icon: 'SafetyCertificateFilled',
    title: 'Triple ISO Certified',
    description:
      'ISO 9001, ISO 14001, and ISO 45001 certified manufacturing facility — guaranteeing quality, environmental responsibility, and safety.',
  },
  {
    icon: 'ThunderboltFilled',
    title: 'High Production Capacity',
    description:
      '20 TPH production ensures uninterrupted supply even during peak construction seasons across South India.',
  },
  {
    icon: 'GlobalOutlined',
    title: 'Pan South India Distribution',
    description:
      'Reliable logistics network serving Karnataka, Telangana, Andhra Pradesh, Tamil Nadu, and Kerala.',
  },
  {
    icon: 'ShopOutlined',
    title: 'Private Label Manufacturing',
    description:
      'Custom branding and OEM manufacturing solutions available for brands looking to expand their product portfolio.',
  },
  {
    icon: 'TeamOutlined',
    title: 'Technical Support',
    description:
      'Expert guidance for product selection, application methods, and site-specific construction challenges.',
  },
];

export const industries = [
  { label: 'Residential Construction', icon: 'HomeOutlined' },
  { label: 'Commercial Buildings', icon: 'BankOutlined' },
  { label: 'Industrial Projects', icon: 'ToolOutlined' },
  { label: 'Infrastructure Projects', icon: 'ApartmentOutlined' },
  { label: 'Government Projects', icon: 'FlagOutlined' },
  { label: 'Real Estate Developers', icon: 'BuildOutlined' },
  { label: 'Contractors & Builders', icon: 'TeamOutlined' },
  { label: 'Tile Dealers & Distributors', icon: 'ShopOutlined' },
];

export const solutions = [
  {
    id: 'residential',
    title: 'Residential',
    subtitle: 'Home & Apartment Projects',
    icon: 'HomeOutlined',
    description:
      'Complete adhesive and plaster solutions for kitchens, bathrooms, living areas, and exterior facades in residential construction.',
    products: ['Tile Adhesive Type 1', 'Tile Adhesive Type 2', 'Ready Plaster', 'Super Grouts'],
    color: '#0B65B5',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    subtitle: 'Offices, Malls & Hotels',
    icon: 'BankOutlined',
    description:
      'High-performance adhesives for large-format tiles, natural stone, and high-traffic commercial flooring applications.',
    products: ['Tile Adhesive Type 2', 'Tile Adhesive Type 3', 'Super Grouts', 'Block Joint Mortar'],
    color: '#1677ff',
  },
  {
    id: 'industrial',
    title: 'Industrial',
    subtitle: 'Factories & Warehouses',
    icon: 'ToolOutlined',
    description:
      'Heavy-duty, chemically resistant solutions for industrial floors and wall cladding in demanding environments.',
    products: ['Tile Adhesive Type 4', 'Tile Adhesive Type 5', 'Block Joint Mortar'],
    color: '#52c41a',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    subtitle: 'Bridges, Dams & Public Works',
    icon: 'ApartmentOutlined',
    description:
      'Ultra-durable, flexible adhesives for infrastructure projects requiring weather resistance and structural integrity.',
    products: ['Tile Adhesive Type 4', 'Tile Adhesive Type 5', 'Ready Plaster'],
    color: '#722ed1',
  },
];

export const openPositions = [
  {
    id: 1,
    title: 'Sales Executive',
    department: 'Sales & Marketing',
    location: 'Raichur, Karnataka',
    type: 'Full-time',
    experience: '1–3 years',
    description: 'Drive B2B sales of construction materials to dealers, contractors, and builders across assigned territory.',
  },
  {
    id: 2,
    title: 'Area Sales Manager',
    department: 'Sales & Marketing',
    location: 'Bangalore / Hyderabad',
    type: 'Full-time',
    experience: '3–6 years',
    description: 'Lead a sales team, manage dealer networks, and achieve revenue targets across the assigned region.',
  },
  {
    id: 3,
    title: 'Plant Operator',
    department: 'Manufacturing',
    location: 'Manvi, Karnataka',
    type: 'Full-time',
    experience: '2–4 years',
    description: 'Operate automated dry-mix mortar plant machinery and ensure production efficiency and safety compliance.',
  },
  {
    id: 4,
    title: 'Quality Engineer',
    department: 'Quality Control',
    location: 'Manvi, Karnataka',
    type: 'Full-time',
    experience: '2–5 years',
    description: 'Conduct raw material testing, in-process quality checks, and finished product quality assurance.',
  },
  {
    id: 5,
    title: 'Marketing Executive',
    department: 'Marketing',
    location: 'Raichur / Remote',
    type: 'Full-time',
    experience: '1–3 years',
    description: 'Create and manage digital marketing campaigns, social media presence, and brand communications.',
  },
];

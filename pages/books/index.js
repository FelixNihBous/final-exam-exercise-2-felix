import React, { useState } from 'react';
import { Table, Button, Input, Tag, Select, Space, Typography } from 'antd';
import { useRouter } from 'next/router';
import { useAppContext } from '../../context/AppContext';

const { Title } = Typography;

function BooksPage({ products, categories }) {
  const router = useRouter();
  const { theme, toggleTheme, selectedCategory, setSelectedCategory } = useAppContext();
  
  const [searchTerm, setSearchTerm] = useState('');

  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  const filteredProducts = products.filter(product => {
    const title = product.title ?? '';
    const category = product.category ?? '';
    
    const matchesSearch = title.toLowerCase().includes(lowerCaseSearchTerm);
    const matchesCategory = !selectedCategory || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      key: 'brand',
      render: (brand) => <Tag color="geekblue">{brand}</Tag>,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => ( 
        <Button 
          type="primary" 
          size="small"
          onClick={() => {
            router.push(`/books/${record.id}`) 
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <Title level={2} style={{ color: theme === 'dark' ? '#fff' : '#000' }}>Product Catalog</Title>
      
      <Space size="large" style={{ marginBottom: 20 }}>
        <Input
          placeholder="Search product by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: 250 }}
        />

        <Select
          placeholder="Filter by Category"
          allowClear
          style={{ width: 200 }}
          value={selectedCategory} 
          onChange={(value) => setSelectedCategory(value)}
          onClear={() => setSelectedCategory(null)}
        >
          {categories.map(cat => (
            <Select.Option 
              key={cat.slug}
              value={cat.slug}
            >
              {cat.name}
            </Select.Option>
          ))}
        </Select>
        <Button onClick={toggleTheme}>Toggle Theme (Current: {theme})</Button>
      </Space>

      <Table 
        dataSource={filteredProducts} 
        columns={columns} 
        rowKey="id" 
        pagination={{ pageSize: 10 }} 
      />
    </div>
  );
}

export default BooksPage;

export async function getServerSideProps(context) {
  try {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch('https://dummyjson.com/products?limit=100'),
      fetch('https://dummyjson.com/products/categories'),
    ]);

    const productsData = await productsRes.json();
    const categoriesData = await categoriesRes.json();

    return {
      props: {
        products: productsData.products || [],
        categories: categoriesData || [],
      },
    };
  } catch (error) {
    console.error('Data Fetching Error:', error);
    return {
      props: {
        products: [],
        categories: [],
      },
    };
  }
}
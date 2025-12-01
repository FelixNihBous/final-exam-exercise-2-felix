import React, { useState, useEffect } from 'react';
import { Card, List, Typography, Row, Col, Image, Tag, Spin } from 'antd';
import { useAppContext } from '../context/AppContext';

const { Title, Text } = Typography;

function Dashboard({ totalBooks }) {
  const { userName, theme } = useAppContext();
    
  const [randomBook, setRandomBook] = useState(null);
  const [isLoadingRandom, setIsLoadingRandom] = useState(true);
  const [hasImageError, setHasImageError] = useState(false);

  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchRandomBook = async () => {
      setHasImageError(false);
      try {
        const randomId = Math.floor(Math.random() * 100) + 1; 
        const res = await fetch(`https://dummyjson.com/products/${randomId}`);
        const data = await res.json();
        setRandomBook(data);
      } catch (error) {
        console.error("Failed to fetch random book:", error);
      } finally {
        setIsLoadingRandom(false);
      }
    };

    const fetchCategories = async () => {
        try {
            const res = await fetch('https://dummyjson.com/products/categories');
            const data = await res.json();
            setCategories(data);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        } finally {
            setIsLoadingCategories(false);
        }
    };

    fetchRandomBook();
    fetchCategories();
  }, []);

  const cardStyle = {
    background: theme === 'dark' ? '#444' : '#fff', 
    color: theme === 'dark' ? '#fff' : '#000',
    minHeight: 250,
    transition: 'background-color 0.5s ease, color 0.5s ease',
  };

  return (
    <div 
        style={{ 
            padding: '24px', 
            background: theme === 'dark' ? '#333' : '#f0f2f5',
            transition: 'background-color 0.5s ease',
        }}
    >
      <Title level={1} style={{ color: theme === 'dark' ? '#fff' : '#000' }}>
        Welcome back, {userName}!
      </Title>
      <Text style={{ color: theme === 'dark' ? '#ccc' : '#555' }}>
        This dashboard demonstrates Next.js data fetching methods (SSR and Client-side).
      </Text>
      
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        <Col xs={24} sm={8}>
          <Card style={cardStyle}>
            <Title level={4} style={{ color: theme === 'dark' ? '#fff' : '#000' }}>Total Products (SSR)</Title>
            <Title level={1} style={{ color: '#1890ff', margin: 0 }}>{totalBooks}</Title>
            <Text type="secondary" style={{ color: theme === 'dark' ? '#aaa' : '#888' }}>
                Fetched at request time.
            </Text>
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card style={cardStyle} loading={isLoadingRandom}>
            <Title level={4} style={{ color: theme === 'dark' ? '#fff' : '#000' }}>Random Product (Client-side)</Title>
            {randomBook && (
              <Row gutter={16}>
                <Col span={8}>
                  <Image
                    src={hasImageError ? '/placeholder-image.jpg' : randomBook.thumbnail}
                    alt={randomBook.title}
                    preview={false}
                    style={{ maxHeight: 80, objectFit: 'contain' }}
                    onError={() => {
                        if (!hasImageError) {
                            setHasImageError(true);
                        }
                    }}
                  />
                </Col>
                <Col span={16}>
                  <Text strong style={{ display: 'block' }}>{randomBook.title}</Text>
                  <Text style={{ display: 'block', color: theme === 'dark' ? '#ccc' : '#555' }}>${randomBook.price.toFixed(2)}</Text>
                  <Tag color="green">{randomBook.category}</Tag>
                </Col>
              </Row>
            )}
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card 
            title={<Title level={4} style={{ color: theme === 'dark' ? '#fff' : '#000', margin: 0 }}>Categories List (Client-side)</Title>}
            style={cardStyle}
            bodyStyle={{ padding: '0 24px 24px' }}
            loading={isLoadingCategories}
          >
            <List
              size="small"
              dataSource={categories.slice(0, 5)}
              renderItem={item => (
                <List.Item style={{ borderColor: theme === 'dark' ? '#555' : '#f0f0f0', transition: 'border-color 0.5s ease' }}>
                  <Tag color="cyan">{typeof item === 'object' ? (item.name || item.slug || 'N/A') : item}</Tag>
                </List.Item>
              )}
            />
            <Text type="secondary" style={{ color: theme === 'dark' ? '#aaa' : '#888' }}>
                Fetched after component mounts.
            </Text>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Dashboard;

export async function getServerSideProps(context) {
  let totalBooks = 0;
  try {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();
    totalBooks = data.total || 0;
  } catch (error) {
    console.error("SSR Error fetching total:", error);
  }

  return {
    props: {
      totalBooks,
    },
  };
}
import React, { useState } from 'react';
import { Card, Button, Row, Col, Typography, Tag, Skeleton, Image, Modal, Form, Input, InputNumber, Space } from 'antd';
import { useRouter } from 'next/router';

const { Title, Text } = Typography;

const DetailItem = ({ label, value, tagColor }) => (
    <div style={{ marginBottom: 8 }}>
        <Text strong>{label}: </Text>
        {tagColor ? <Tag color={tagColor}>{value}</Tag> : <Text>{value}</Text>}
    </div>
);

function BookDetailPage({ book }) {
    const router = useRouter();
    const [isModalVisible, setIsModalVisible] = useState(false);

    // State for image error handling
    const [imageSrc, setImageSrc] = useState(book?.thumbnail || book?.images?.[0] || '/placeholder-image.jpg');
    const [hasImageError, setHasImageError] = useState(false);

    // Handle case where book is undefined
    if (!book) {
        return (
            <div style={{ padding: '24px' }}>
                <Skeleton active paragraph={{ rows: 8 }} title={true} />
            </div>
        );
    }


    if (router.isFallback) {
        return (
            <div style={{ padding: '24px' }}>
                <Skeleton active paragraph={{ rows: 8 }} title={true} />
            </div>
        );
    }

    const handleDelete = () => {
        Modal.confirm({
            title: 'Confirm Deletion',
            content: `Are you sure you want to delete "${book.title}"? (This is a local simulation)`,
            okText: 'Delete',
            okType: 'danger',
            onOk() {
                alert(`Successfully simulated deletion of: ${book.title}`);
                router.push('/books');
            },
        });
    };

    const onFinish = (values) => {
        alert(`Simulating update for ${book.title}. New Title: ${values.title}`);
        setIsModalVisible(false);
    };

    return (
        <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
            <Button onClick={() => router.push('/books')} style={{ marginBottom: 20 }}>
                {'< Back to List'}
            </Button>

            <Card>
                <Row gutter={[32, 32]}>
                    <Col xs={24} md={10}>
                        <Image
                            src={hasImageError ? '/placeholder-image.jpg' : imageSrc} 
                            alt={book.title}
                            style={{ width: '100%', maxHeight: 400, objectFit: 'contain' }}
                            onError={() => {
                                if (!hasImageError) {
                                     setHasImageError(true);
                                }
                            }}
                        />
                    </Col>

                    <Col xs={24} md={14}>
                        <Title level={2}>{book.title}</Title>
                        <DetailItem label="Brand" value={book.brand} tagColor="blue" />
                        <DetailItem label="Category" value={book.category} tagColor="purple" />

                        <hr style={{ margin: '15px 0' }} />

                        <Title level={4}>Product Info</Title>
                        <DetailItem label="Price" value={`$${book.price.toFixed(2)}`} />
                        <DetailItem label="Discount" value={`${book.discountPercentage}%`} tagColor="green" />
                        <DetailItem label="Rating" value={`${book.rating} / 5`} tagColor="gold" />
                        <DetailItem label="Stock" value={book.stock} tagColor={book.stock > 10 ? 'success' : 'warning'} />

                        <hr style={{ margin: '15px 0' }} />

                        <Title level={4}>Description</Title>
                        <Text>{book.description}</Text>

                        <div style={{ marginTop: 30 }}>
                            <Space>
                                <Button type="primary" onClick={() => setIsModalVisible(true)}>
                                    Edit Book
                                </Button>
                                <Button type="danger" onClick={handleDelete}>
                                    Delete Book
                                </Button>
                            </Space>
                        </div>
                    </Col>
                </Row>
            </Card>

            <Modal
                title={`Edit Book: ${book.title}`}
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
            >
                <Form initialValues={book} onFinish={onFinish} layout="vertical">
                    <Form.Item name="title" label="Title" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="price" label="Price ($)" rules={[{ required: true }]}>
                        <InputNumber min={0.01} precision={2} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="description" label="Description">
                        <Input.TextArea rows={4} />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
                            Save Changes (Simulated)
                        </Button>
                        <Button onClick={() => setIsModalVisible(false)}>Cancel</Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default BookDetailPage;

export async function getStaticPaths() {
    const res = await fetch('https://dummyjson.com/products?limit=10');
    const data = await res.json();
    const products = data.products;

    const paths = products.map((product) => ({
        params: { id: product.id.toString() },
    }));

    return {
        paths,
        fallback: true,
    };
}

export async function getStaticProps({ params }) {
    const { id } = params;

    const res = await fetch(`https://dummyjson.com/products/${id}`);

    if (res.status === 404) {
        return {
            notFound: true,
        };
    }

    const book = await res.json();

    return {
        props: {
            book,
        },
        revalidate: 10,
    };
}
import React from 'react';
import { Layout, Menu, Typography, Button } from 'antd';
import { HomeOutlined, BookOutlined, UserOutlined, LoginOutlined, LogoutOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useAppContext } from '../../context/AppContext';

const { Sider } = Layout;
const { Title, Text } = Typography;

const Sidebar = () => {
  const router = useRouter();
  const { theme, isLoggedIn, userName, login, logout, toggleTheme } = useAppContext();

  const handleMenuClick = (e) => {
    if (e.key === '2') {
      router.push('/books');
    }
  };

  const menuItems = [
    {
      key: '1',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: '2',
      icon: <BookOutlined />,
      label: 'Books',
    },
  ];

  return (
    <Sider
      width={200}
      style={{
        background: theme === 'dark' ? '#001529' : '#fff',
        color: theme === 'dark' ? '#fff' : '#000',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ padding: '16px' }}>
        <Title level={4} style={{ color: theme === 'dark' ? '#fff' : '#000', marginBottom: '8px' }}>
          Navigation
        </Title>
        <Text style={{ color: theme === 'dark' ? '#ccc' : '#666' }}>
          Current Theme: {theme}
        </Text>
        <br />
        <Text style={{ color: theme === 'dark' ? '#ccc' : '#666' }}>
          User: {userName}
        </Text>
        <br />
        <Button
          type="primary"
          size="small"
          onClick={toggleTheme}
          style={{ marginTop: '8px', marginRight: '8px' }}
        >
          Toggle Theme
        </Button>
        {isLoggedIn ? (
          <Button
            type="default"
            size="small"
            icon={<LogoutOutlined />}
            onClick={logout}
            style={{ marginTop: '8px' }}
          >
            Logout
          </Button>
        ) : (
          <Button
            type="default"
            size="small"
            icon={<LoginOutlined />}
            onClick={() => login('John Doe')}
            style={{ marginTop: '8px' }}
          >
            Login
          </Button>
        )}
      </div>
      <Menu
        mode="inline"
        defaultSelectedKeys={['1']}
        onClick={handleMenuClick}
        style={{
          background: theme === 'dark' ? '#001529' : '#fff',
          color: theme === 'dark' ? '#fff' : '#000',
        }}
        items={menuItems}
      />
    </Sider>
  );
};

export default Sidebar;

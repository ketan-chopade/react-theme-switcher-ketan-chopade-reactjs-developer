import React, { useContext } from 'react';
import styled from 'styled-components';
import { ThemeContext } from '../context/themeContext';

const Container = styled.div<{ layout: string }>`
  display: flex;
  flex-direction: ${({ layout }) => (layout === 'sidebar' ? 'row' : 'column')};
`;

const Sidebar = styled.aside`
  width: 200px;
  background: #333;
  color: #fff;
  padding: 1rem;
  display: none;

  @media (min-width: 768px) {
    display: block;
  }
`;

const Content = styled.section`
  flex: 1;
  padding: 1rem;
`;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useContext(ThemeContext);
  const layoutType = theme === 'theme2' ? 'sidebar' : 'normal';

  return (
    <Container layout={layoutType}>
      {layoutType === 'sidebar' && (
        <Sidebar>
          <p>Sidebar Navigation</p>
          <ul>
            <li>🛒 Products</li>
            <li>📞 Contact</li>
          </ul>
        </Sidebar>
      )}
      <Content>{children}</Content>
    </Container>
  );
};

export default Layout;

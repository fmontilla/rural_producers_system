import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

const SidebarContainer = styled.aside`
  width: 280px;
  height: 100vh;
  background-color: ${({ theme }) => theme.colors.primary.main};
  position: fixed;
  left: 0;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.drawer};
  display: flex;
  flex-direction: column;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
`;

const Logo = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primary.dark};
`;

const LogoText = styled.h2`
  color: ${({ theme }) => theme.colors.primary.contrastText};
  font-size: ${({ theme }) => theme.typography.h6.fontSize};
  font-weight: ${({ theme }) => theme.typography.h6.fontWeight};
  margin: 0;
  text-align: center;
`;

const Navigation = styled.nav`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.md} 0;
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const NavItem = styled.li`
  margin: 0;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.primary.contrastText};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.primary.dark};
  }
  
  &.active {
    background-color: ${({ theme }) => theme.colors.primary.dark};
    border-right: 4px solid ${({ theme }) => theme.colors.secondary.main};
    font-weight: 500;
  }
`;

const Icon = styled.span`
  font-size: 1.2em;
  width: 20px;
  text-align: center;
`;

const Sidebar: React.FC = () => {
  return (
    <SidebarContainer>
      <Logo>
        <LogoText>Rural System</LogoText>
      </Logo>
      <Navigation>
        <NavList>
          <NavItem>
            <StyledNavLink to="/dashboard">
              <Icon>📊</Icon>
              Dashboard
            </StyledNavLink>
          </NavItem>
          <NavItem>
            <StyledNavLink to="/producers">
              <Icon>👨‍🌾</Icon>
              Produtores
            </StyledNavLink>
          </NavItem>
          <NavItem>
            <StyledNavLink to="/farms">
              <Icon>🏡</Icon>
              Fazendas
            </StyledNavLink>
          </NavItem>
          <NavItem>
            <StyledNavLink to="/crops">
              <Icon>🌾</Icon>
              Culturas
            </StyledNavLink>
          </NavItem>
        </NavList>
      </Navigation>
    </SidebarContainer>
  );
};

export default Sidebar;

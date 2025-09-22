import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled, { keyframes } from 'styled-components';
import { RootState, AppDispatch } from '../../../store';
import { removeNotification } from '../../../store/slices/uiSlice';

const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const NotificationsContainer = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.spacing.lg};
  right: ${({ theme }) => theme.spacing.lg};
  z-index: ${({ theme }) => theme.zIndex.snackbar};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  pointer-events: none;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    left: ${({ theme }) => theme.spacing.md};
    right: ${({ theme }) => theme.spacing.md};
    top: ${({ theme }) => theme.spacing.md};
  }
`;

const NotificationCard = styled.div<{ 
  type: 'success' | 'error' | 'warning' | 'info';
  isRemoving?: boolean;
}>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  pointer-events: auto;
  cursor: pointer;
  min-width: 300px;
  animation: ${({ isRemoving }) => (isRemoving ? slideOut : slideIn)} 0.3s ease-in-out;
  
  ${({ type, theme }) => {
    switch (type) {
      case 'success':
        return `
          background-color: ${theme.colors.success};
          color: white;
        `;
      case 'error':
        return `
          background-color: ${theme.colors.error};
          color: white;
        `;
      case 'warning':
        return `
          background-color: ${theme.colors.warning};
          color: white;
        `;
      case 'info':
        return `
          background-color: ${theme.colors.info};
          color: white;
        `;
      default:
        return `
          background-color: ${theme.colors.info};
          color: white;
        `;
    }
  }}
  
  &:hover {
    opacity: 0.9;
  }
`;

const Icon = styled.span`
  font-size: 1.2em;
  flex-shrink: 0;
`;

const Message = styled.span`
  flex: 1;
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
  line-height: 1.4;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
`;

const getIcon = (type: string) => {
  switch (type) {
    case 'success':
      return '✓';
    case 'error':
      return '✕';
    case 'warning':
      return '⚠';
    case 'info':
      return 'ℹ';
    default:
      return 'ℹ';
  }
};

const NotificationSystem: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { notifications } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    notifications.forEach(notification => {
      const timer = setTimeout(() => {
        dispatch(removeNotification(notification.id));
      }, 5000); // Auto remove after 5 seconds

      return () => clearTimeout(timer);
    });
  }, [notifications, dispatch]);

  const handleRemove = (id: string) => {
    dispatch(removeNotification(id));
  };

  return (
    <NotificationsContainer>
      {notifications.map(notification => (
        <NotificationCard
          key={notification.id}
          type={notification.type}
          onClick={() => handleRemove(notification.id)}
        >
          <Icon>{getIcon(notification.type)}</Icon>
          <Message>{notification.message}</Message>
          <CloseButton onClick={() => handleRemove(notification.id)}>
            ×
          </CloseButton>
        </NotificationCard>
      ))}
    </NotificationsContainer>
  );
};

export default NotificationSystem;

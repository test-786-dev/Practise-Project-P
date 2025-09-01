import React from 'react';
import styled from 'styled-components';

interface NavigationItem {
  id: string;
  name: string;
  href: string;
}

interface GlassNavigationProps {
  items: NavigationItem[];
  activeItem: string;
  onItemChange: (itemId: string) => void;
  isDark?: boolean;
}

const GlassNavigation: React.FC<GlassNavigationProps> = ({ 
  items, 
  activeItem, 
  onItemChange,
  isDark = true
}) => {
  const activeIndex = items.findIndex(item => item.id === activeItem);
  const gliderWidth = 100 / items.length;
  const gliderTransform = activeIndex >= 0 ? activeIndex * 100 : 0;

  return (
    <StyledWrapper $isDark={isDark}>
      <div className="glass-radio-group">
        {items.map((item) => (
          <React.Fragment key={item.id}>
            <input 
              type="radio" 
              name="navigation" 
              id={item.id} 
              checked={activeItem === item.id}
              onChange={() => onItemChange(item.id)}
            />
            <label htmlFor={item.id}>{item.name}</label>
          </React.Fragment>
        ))}
        <div 
          className="glass-glider" 
          style={{
            width: `${gliderWidth}%`,
            transform: `translateX(${gliderTransform}%)`
          }}
        />
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div<{ $isDark: boolean }>`
  .glass-radio-group {
    --bg: ${props => props.$isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'};
    --text: ${props => props.$isDark ? '#e5e5e5' : '#374151'};

    display: flex;
    position: relative;
    background: var(--bg);
    border-radius: 1rem;
    backdrop-filter: blur(12px);
    box-shadow: ${props => props.$isDark 
      ? 'inset 1px 1px 4px rgba(255, 255, 255, 0.2), inset -1px -1px 6px rgba(0, 0, 0, 0.3), 0 4px 12px rgba(0, 0, 0, 0.15)'
      : 'inset 1px 1px 4px rgba(255, 255, 255, 0.4), inset -1px -1px 6px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.1)'
    };
    overflow: hidden;
    width: fit-content;
    min-width: 500px;
    
    @media (max-width: 1024px) {
      min-width: 400px;
    }
    
    @media (max-width: 768px) {
      min-width: 320px;
    }
    
    @media (max-width: 640px) {
      min-width: 280px;
    }
    
    @media (max-width: 480px) {
      min-width: 240px;
    }
  }

  .glass-radio-group input {
    display: none;
  }

  .glass-radio-group label {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 70px;
    font-size: 13px;
    padding: 0.7rem 1.2rem;
    cursor: pointer;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: var(--text);
    position: relative;
    z-index: 2;
    transition: color 0.3s ease-in-out;
    white-space: nowrap;
    
    @media (max-width: 1024px) {
      min-width: 60px;
      font-size: 12px;
      padding: 0.6rem 1rem;
    }
    
    @media (max-width: 768px) {
      min-width: 50px;
      font-size: 11px;
      padding: 0.5rem 0.8rem;
    }
    
    @media (max-width: 640px) {
      min-width: 45px;
      font-size: 10px;
      padding: 0.4rem 0.6rem;
    }
    
    @media (max-width: 480px) {
      min-width: 40px;
      font-size: 9px;
      padding: 0.3rem 0.5rem;
    }
  }

  .glass-radio-group label:hover {
    color: ${props => props.$isDark ? 'white' : '#1e9cdb'};
  }

  .glass-radio-group input:checked + label {
    color: #fff;
  }

  .glass-glider {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 1rem;
    z-index: 1;
    transition:
      transform 0.5s cubic-bezier(0.37, 1.95, 0.66, 0.56),
      background 0.4s ease-in-out,
      box-shadow 0.4s ease-in-out;
    background: ${props => props.$isDark 
      ? 'linear-gradient(135deg, #c0c0c055, #e0e0e0)'
      : 'linear-gradient(135deg, #1e9cdb, #1e9cdb)'
    };
    box-shadow: ${props => props.$isDark 
      ? '0 0 18px rgba(192, 192, 192, 0.5), 0 0 10px rgba(255, 255, 255, 0.4) inset'
      : '0 0 18px rgba(30, 156, 219, 0.3), 0 0 10px rgba(255, 255, 255, 0.6) inset'
    };
  }
`;

export default GlassNavigation;

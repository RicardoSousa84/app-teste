import React from 'react';
import { render, screen } from '@testing-library/react-native';
import App from '../App';

// Mock mais completo para garantir que o NavigationContainer e o Stack renderizam o conteúdo
jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: () => ({
      Navigator: ({ children }: any) => <>{children}</>,
      Screen: ({ component: Component, name }: any) => <Component navigation={{ navigate: jest.fn() }} />,
    }),
  };
});

// Mock do NavigationContainer para ele não interferir no teste unitário
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    NavigationContainer: ({ children }: any) => <>{children}</>,
  };
});

describe('App Navigation', () => {
  it('deve renderizar a página inicial corretamente', async () => {
    render(<App />);
    
    // Usamos findByText (async) em vez de getByText para dar tempo de renderizar
    const textoHome = await screen.findByText('Página Inicial');
    expect(textoHome).toBeTruthy();
    
    const botao = screen.getByTestId('btn-ir-detalhes');
    expect(botao).toBeTruthy();
  });
});
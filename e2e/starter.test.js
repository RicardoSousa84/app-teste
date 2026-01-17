describe('Fluxo de Navegação', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('deve mostrar a tela inicial e navegar para detalhes', async () => {
    // Verifica se o texto da Home existe
    await expect(element(by.text('Página Inicial'))).toBeVisible();
    
    // Clica no botão usando o testID que criámos
    await element(by.id('btn-ir-detalhes')).tap();
    
    // Verifica se chegou à página de detalhes
    await expect(element(by.text('Página de Detalhes'))).toBeVisible();
  });

  it('deve conseguir voltar para a home', async () => {
    await element(by.id('btn-ir-detalhes')).tap();
    await element(by.id('btn-voltar')).tap();
    await expect(element(by.text('Página Inicial'))).toBeVisible();
  });
});
export function createButtonWithClickEvent(
  containerId: string,
  buttonText: string,
  onClick: () => void
): void {
  const container = document.getElementById(containerId);

  if (container) {
    const button = document.createElement('button');
    button.textContent = buttonText;
    button.addEventListener('click', onClick);
    container.appendChild(button);
  } else {
    console.error(`コンテナ要素が見つかりません: ${containerId}`);
  }
}

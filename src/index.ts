import { greet } from "./app";
import { createButtonWithClickEvent } from "./button_event";

const message = greet("Webpack TypeScript App");
console.log(message);

document.getElementById("app")!.textContent = message;

// debug用ボタン生成
const handleButtonClick = () => {
  alert('ボタンがクリックされました！');
};
createButtonWithClickEvent('button-container', 'test', handleButtonClick);

const container = document.getElementById('root-container') as HTMLElement;
const template = document.getElementById('node-template') as HTMLTemplateElement;

const createNode = (parentElement: HTMLElement, text: string = "") => {
    const nodeFragment = template.content.cloneNode(true) as DocumentFragment;
    const nodeElement = nodeFragment.firstElementChild as HTMLElement;

    const nodeText = nodeElement.querySelector('.node-text');
    if (nodeText instanceof HTMLInputElement) {
        nodeText.value = text;
    } else {
        console.error("node-text element not found");
    }

    const deleteButton = nodeElement.querySelector('.delete-node');
    if (deleteButton instanceof HTMLButtonElement) {
        deleteButton.addEventListener('click', () => {
            nodeElement.remove();
        });
    } else {
        console.error("delete-node button not found");
    }

    const addChildButton = nodeElement.querySelector('.add-child');
    if (addChildButton instanceof HTMLButtonElement) {
        addChildButton.addEventListener('click', () => {
            createNode(parentElement, "子ノード"); // 親ノードに子ノードを追加
        });
    } else {
        console.error("add-child button not found");
    }

    parentElement.appendChild(nodeElement);
};

// 初期ノードを追加
createNode(container, "ルートノード");

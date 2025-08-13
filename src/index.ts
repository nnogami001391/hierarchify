import { greet } from "./app";
import { createButtonWithClickEvent } from "./button_event";
import { NodeManager } from "./domain/NodeManager";
// import { NodeInfo } from "./models/NodeInfo";

const message = greet("Webpack TypeScript App");
console.log(message);

document.getElementById("app")!.textContent = message;

// // debug用ボタン生成
// const handleButtonClick = () => {
  
//   console.log("test");
// };
// createButtonWithClickEvent('button-container', 'test', handleButtonClick);

const container = document.getElementById('root-container') as HTMLElement;

// 初期ノードを追加
const nodeManager = new NodeManager();
let rootNode = nodeManager.getRootNode();
if((rootNode.rootId != undefined) && (rootNode.id != undefined)) {
    nodeManager.createNode(rootNode, container, "ルートノード");
  }

// FIXME DEBUG
{
    // debug用ボタン生成
    const handleButtonClick = () => {
    
    console.log("NodeArray: length : " + nodeManager.getNodeArray().length);
    };
    createButtonWithClickEvent('button-container', 'showlength', handleButtonClick);
}
// DEBUG
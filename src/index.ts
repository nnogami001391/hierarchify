import { NodeManager } from "./domain/NodeManager";

const container = document.getElementById("root-container") as HTMLElement;

// 初期ノードを追加
const nodeManager = new NodeManager();
nodeManager.createNode(null, container, "");

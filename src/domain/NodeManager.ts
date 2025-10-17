// import { createButtonWithClickEvent } from "../button_event"; // TODO debug
import { NodeInfo } from "../models/NodeInfo";
import { generateId } from "../utils/util";

export class NodeManager {
  // 全ての要素はArray<NodeInfo>にすべて入る。
  private nodeArray: Array<NodeInfo> = [];

  initNode() {
    // nodeArrayを初期化
    this.clearNodeArray();
    // RootNodeの作成
    this.getRootNode();
  }

  // DEBUG DBに保存していない段階でのNode初期化
  clearNodeArray() {
    this.nodeArray = [];
  }

  getNodeArray(): Array<NodeInfo> {
    return this.nodeArray;
  }

  getRootNode(): NodeInfo {
    if (this.nodeArray[0] == undefined) {
      let id: number = generateId(); // TODO DBチェックする
      let rootId = id;
      let parentId = -1;
      let depth = 0;
      this.nodeArray.push(this.getNodeOrigin(id, rootId, parentId, depth));
    }
    return this.nodeArray[0];
  }

  addNodeChild(
    rootId: number | undefined,
    parentId: number | undefined,
    depth: number
  ): NodeInfo {
    // IDを生成する
    let id: number;

    // TODO DBを見て重複していないかチェック
    {
      id = generateId();
    }
    const childNode = this.getNodeOrigin(id, rootId, parentId, depth);
    this.nodeArray.push(childNode);
    console.log("childId : ", id);
    return childNode;
  }

  getNodeOrigin(
    id: number | undefined,
    rootId: number | undefined,
    parentId: number | undefined,
    depth: number
  ): NodeInfo {
    return {
      id: id,
      rootId: rootId,
      parentId: parentId,
      depth: depth,
      text: "",
      isOpen: true,
      isDeletable: false,
      // style: "", // 省略可
      // tag: [], // 省略可
      updateTime: Date.now(),
    };
  }
 
  createNode(parentNode: NodeInfo | null, parentElement: HTMLElement, text: string = "") {

    let newNode: NodeInfo;
    if (parentNode == undefined) {
        // Rootの場合
        newNode = this.getRootNode();
    } else {
        // Rootでない場合
        newNode = this.addNodeChild(
            this.getNodeArray()[0].id, // Rootid
            parentNode.id, // parentId
            parentNode.depth + 1
        );
    }

    const template = document.getElementById(
      "node-template"
    ) as HTMLTemplateElement;
    const nodeFragment = template.content.cloneNode(true) as DocumentFragment;
    const nodeElement = nodeFragment.firstElementChild as HTMLElement;

    nodeElement.style.setProperty("--depth", newNode.depth.toString());
    nodeElement.classList.add("node");

    const nodeText = nodeElement.querySelector(".node-text");
    if (nodeText instanceof HTMLInputElement) {
      nodeText.value = text;
    } else {
      console.error("node-text element not found");
    }

    // idをエレメントに設定
    if (newNode.id != undefined) {
        nodeElement.id = newNode.id.toString(); 
    } else {
      console.error("newNode.id == undefined");
    }

// deleteButton
    const deleteButton = nodeElement.querySelector(".delete-node");
    if (deleteButton instanceof HTMLButtonElement) {
      deleteButton.addEventListener("click", () => {

        // 指定したIDの子ノードをArrayから削除
        // debug s
        if(newNode.parentId != undefined) {
        //   const targetElement = document.getElementById(.toString());
          console.log("newNode.parentId : ");
          console.log(newNode.parentId);
          const targetElement = document.getElementById(newNode.parentId.toString());
          console.log(targetElement);
        }
        // debug e

        // 指定したIDの子ノードエレメントを削除
        nodeElement.remove();
      });
    } else {
      console.error("delete-node button not found");
    }

    // createButton
    const addChildButton = nodeElement.querySelector(".add-child");
    if (addChildButton instanceof HTMLButtonElement) {
      addChildButton.addEventListener("click", () => {

        if (newNode != undefined && newNode.id != undefined) {
          const currentElement = document.getElementById(
            nodeElement.id
          );

          if (currentElement instanceof HTMLElement) {
            this.createNode(
              newNode,
              currentElement,
              text
            );
          } else {
            console.error("error : currentElement is not HTMLElement");            
          }
        } else if (newNode == undefined) {
          console.error("error : childNode == undefined");
        } else if (newNode.id == undefined) {
          console.error("error : childNode.id == undefined");
        }
      });
    } else {
      console.error("add-child button not found");
    }

    parentElement.appendChild(nodeElement);
  }
}

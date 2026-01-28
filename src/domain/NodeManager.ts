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

  setNodeArray(array: Array<NodeInfo>) {
    this.nodeArray = array;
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

  // idを指定しそのNodeIndoとそれを親に持つNodeInfoを削除する
  deleteNodeInfo(id: number) {
    let nodeArray = this.getNodeArray();
    let deleteTargetArray: Array<NodeInfo> = [];

    // 引数のidを持つNodeInfoを削除対象として取得
    let target = nodeArray.find((nodeArray) => (nodeArray.id = id));
    if (target != undefined) {
      deleteTargetArray.push(target);
    }
  }

  // 指定したidの子孫のNodeInfoを取得
  getDescendants(
    targetId: number,
    nodeArray: Array<NodeInfo>
  ): Array<NodeInfo> {
    const deleteTargetNodeArray: Array<NodeInfo> = [];
    const childCheckNodeArray: Array<NodeInfo> = [];

    // 引数のidを持つNodeInfoを削除対象として取得
    let currentTargetId: number = targetId;
    let target = nodeArray.find(
      (nodeArray) => nodeArray.id === currentTargetId
    );

    //
    while (target != undefined) {
      // 対象のidを要削除として配列に追加
      deleteTargetNodeArray.push(target);

      // 親チェック対象配列に追加
      const childCheckTargetArray = nodeArray.filter(
        (node: NodeInfo) => node.parentId === currentTargetId
      );
      childCheckNodeArray.push(...childCheckTargetArray);

      target = childCheckNodeArray.shift();
      if (target != undefined && target.id != undefined) {
        currentTargetId = target.id;
      }
    }
    return deleteTargetNodeArray;
  }

  // sourceArrayとelementsToRemoveで重複する内容をsourceArrayから除外
  removeDuplicates(sourceArray: any[], elementsToRemove: any[]): any[] {
    const setToRemove = new Set(elementsToRemove);
    return sourceArray.filter((item) => !setToRemove.has(item));
  }

  createNode(
    parentNode: NodeInfo | null,
    parentElement: HTMLElement,
    text: string = ""
  ) {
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

    // depthプロパティの設定
    nodeElement.style.setProperty("--depth", newNode.depth.toString());

    // Rootでない場合は親Nodeに対してマージンをつける
    if (newNode.depth == 0) {
      nodeElement.classList.add("node-root");
    } else {
      nodeElement.classList.add("node");
    }
    // idをエレメントに設定
    if (newNode.id != undefined) {
      nodeElement.id = newNode.id.toString();
    } else {
      console.error("newNode.id == undefined");
    }

    // textareaに文字列を挿入
    const nodeText = nodeElement.querySelector(".node-text");
    if (nodeText instanceof HTMLInputElement) {
      // TODO 値の入力

      // FIXME debug s
      // nodeText.value = text;// 本来の処理
      // 仮の処理
      nodeText.value = 'currentId: ' + nodeElement.id + ', parentId:' + parentNode?.id;

      // FIXME debug e

      // 入力フォーム更新時の処理
      nodeText.addEventListener('blur', (event) => {
        const target = event.target as HTMLInputElement;
        // 変更前の値と変更後の値を比較し、異なっている場合はArrayとDBを更新する

        // 変更後の文字列を取得
        const newText = target.value;

        // 変更前の文字列を取得
        const foundNode = this.nodeArray.find(node => node.id === Number(nodeElement.id));
        // console.log("### nodeText.value: " + nodeText.value); // 変更前のLog
        if (foundNode != undefined && foundNode.text != newText) {
          // NodeArrayを更新
          foundNode.text = newText;

          // TODO DBへ保存
        }
      });
    } else {
      console.error("node-text element not found");
    }

    // deleteButton
    const deleteButton = nodeElement.querySelector(".delete-node");
    if (deleteButton instanceof HTMLButtonElement) {
      deleteButton.addEventListener("click", () => {
        // 指定したID及びその子孫のノードをArrayから削除するため、削除対象を選別
        if (newNode.parentId != undefined) {
          if (newNode.id != undefined) {
            const deleteTargetNodeInfoArray = this.getDescendants(
              newNode.id,
              this.getNodeArray()
            );

            // 選別されたIDのNodeをNodeArrayから削除
            const duplicates = this.removeDuplicates(
              this.getNodeArray(),
              deleteTargetNodeInfoArray
            );
            this.setNodeArray(duplicates);

            // 指定したIDの子ノードエレメントを削除
            nodeElement.remove();
          }
        }
      });
    } else {
      console.error("delete-node button not found");
    }

    // createButton
    const addChildButton = nodeElement.querySelector(".add-child");
    if (addChildButton instanceof HTMLButtonElement) {
      addChildButton.addEventListener("click", () => {
        if (newNode != undefined && newNode.id != undefined) {
          const currentElement = document.getElementById(nodeElement.id);

          if (currentElement instanceof HTMLElement) {
            this.createNode(newNode, currentElement, text);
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

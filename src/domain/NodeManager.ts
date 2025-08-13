// import { createButtonWithClickEvent } from "../button_event"; // TODO debug
import { NodeInfo } from "../models/NodeInfo";
import { generateId } from "../utils/util";

export class NodeManager {
    // 全ての要素はArray<NodeInfo>にすべて入る。
    private nodeArray: Array<NodeInfo> = [];

    // DEBUG DBに保存していない段階でのNode初期化
    clearNode() {
        this.nodeArray = [];
        // TODO 全ての表示子nodeを再帰的に消す
    }

    getNodeArray(): Array<NodeInfo> {
        return this.nodeArray;
    }

    getRootNode(): NodeInfo {
        if (this.nodeArray[0] == undefined) {
            let id: number = generateId(); // TODO DBチェックする
            let rootId = id;
            let parentId = -1;
            let depth = 0
            this.nodeArray.push(this.getNodeOrigin(id, rootId, parentId, depth));
        }
        return this.nodeArray[0];
    }

    addNodeChild(rootId: number | undefined, parentId: number | undefined, depth: number): NodeInfo {
        // IDを生成する
        let id: number;

        // TODO DBを見て重複していないかチェック
        {
            id = generateId();
        }
        const childNode = this.getNodeOrigin(id, rootId, parentId, depth)
        this.nodeArray.push(childNode);
        console.log("childId : ", id);
        return childNode;
    }

    getNodeOrigin(id: number | undefined, rootId: number | undefined, parentId: number | undefined, depth: number): NodeInfo {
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
            updateTime: Date.now()
        };
    }

    // createNode(rootId: number, parentId: number, parentElement: HTMLElement, text: string = "") {
    createNode(newNode: NodeInfo, parentElement: HTMLElement, text: string = "") {
        console.log("createNode: rootId : ", newNode.rootId);
        console.log("createNode: parentId : ", newNode.parentId);
        console.log("createNode: parentElement : ", parentElement);
        const template = document.getElementById('node-template') as HTMLTemplateElement;
        const nodeFragment = template.content.cloneNode(true) as DocumentFragment;
        const nodeElement = nodeFragment.firstElementChild as HTMLElement;

        nodeElement.style.setProperty('--depth', newNode.depth.toString());
        nodeElement.classList.add('node');

        const nodeText = nodeElement.querySelector('.node-text');
        if (nodeText instanceof HTMLInputElement) {
            nodeText.value = text;
        } else {
            console.error("node-text element not found");
        }

        const deleteButton = nodeElement.querySelector('.delete-node');
        if (deleteButton instanceof HTMLButtonElement) {
            deleteButton.addEventListener('click', () => {
                // 指定したIDの子ノードを削除
                nodeElement.remove();
            });
        } else {
            console.error("delete-node button not found");
        }

        const addChildButton = nodeElement.querySelector('.add-child');
        if (addChildButton instanceof HTMLButtonElement) {
            addChildButton.addEventListener('click', () => {
                // TODO ここでNodeデータ作成 , generateIdは要修正
                // rootId, parentIdをもとに配列に追加する
                const childNode = this.addNodeChild(this.getNodeArray()[0].id, newNode.id, newNode.depth + 1);

                if(childNode.id == undefined) {
                    console.error("childNode.id is undefined");
                    // TODO エラーハンドリング
                    return;
                }

                // childNodeのエレメントにidを紐づけ
                nodeElement.id = childNode.id.toString();

                // 親ノードに子ノードを追加して描画
                // DEBUG s
                if(childNode.parentId == undefined) { childNode.parentId = -2}
                // DEBUG e

                this.createNode(
                    childNode, parentElement,
                    // DEBUG s 確認用文字列 正常は空
                    "parentId : " + childNode.parentId.toString() + ", chilId(current) : " + childNode.id
                    // DEBUG e
                );
            });
        } else {
            console.error("add-child button not found");
        }

        parentElement.appendChild(nodeElement);
    };
}

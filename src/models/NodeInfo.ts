import { NodeTag } from "./NodeTag";

export interface NodeInfo {
    id?: number | undefined;
    rootId?: number | undefined;
    // parentId?: number | undefined;
    parentId: number | undefined;
    depth: number;
    text: string;
    isOpen: boolean;
    isDeletable: boolean;
    style?: string;
    tag?: NodeTag[][]; // [][]
    updateTime: number;
}
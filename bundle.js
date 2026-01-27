/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/domain/NodeManager.ts":
/*!***********************************!*\
  !*** ./src/domain/NodeManager.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

eval("\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\nexports.NodeManager = void 0;\nconst util_1 = __webpack_require__(/*! ../utils/util */ \"./src/utils/util.ts\");\nclass NodeManager {\n    constructor() {\n        this.nodeArray = [];\n    }\n    initNode() {\n        this.clearNodeArray();\n        this.getRootNode();\n    }\n    clearNodeArray() {\n        this.nodeArray = [];\n    }\n    getNodeArray() {\n        return this.nodeArray;\n    }\n    setNodeArray(array) {\n        this.nodeArray = array;\n    }\n    getRootNode() {\n        if (this.nodeArray[0] == undefined) {\n            let id = (0, util_1.generateId)();\n            let rootId = id;\n            let parentId = -1;\n            let depth = 0;\n            this.nodeArray.push(this.getNodeOrigin(id, rootId, parentId, depth));\n        }\n        return this.nodeArray[0];\n    }\n    addNodeChild(rootId, parentId, depth) {\n        let id;\n        {\n            id = (0, util_1.generateId)();\n        }\n        const childNode = this.getNodeOrigin(id, rootId, parentId, depth);\n        this.nodeArray.push(childNode);\n        console.log(\"childId : \", id);\n        return childNode;\n    }\n    getNodeOrigin(id, rootId, parentId, depth) {\n        return {\n            id: id,\n            rootId: rootId,\n            parentId: parentId,\n            depth: depth,\n            text: \"\",\n            isOpen: true,\n            isDeletable: false,\n            updateTime: Date.now(),\n        };\n    }\n    deleteNodeInfo(id) {\n        let nodeArray = this.getNodeArray();\n        let deleteTargetArray = [];\n        let target = nodeArray.find((nodeArray) => (nodeArray.id = id));\n        if (target != undefined) {\n            deleteTargetArray.push(target);\n        }\n    }\n    getDescendants(targetId, nodeArray) {\n        const deleteTargetNodeArray = [];\n        const childCheckNodeArray = [];\n        let currentTargetId = targetId;\n        let target = nodeArray.find((nodeArray) => nodeArray.id === currentTargetId);\n        while (target != undefined) {\n            deleteTargetNodeArray.push(target);\n            const childCheckTargetArray = nodeArray.filter((node) => node.parentId === currentTargetId);\n            childCheckNodeArray.push(...childCheckTargetArray);\n            target = childCheckNodeArray.shift();\n            if (target != undefined && target.id != undefined) {\n                currentTargetId = target.id;\n            }\n        }\n        return deleteTargetNodeArray;\n    }\n    removeDuplicates(sourceArray, elementsToRemove) {\n        const setToRemove = new Set(elementsToRemove);\n        return sourceArray.filter((item) => !setToRemove.has(item));\n    }\n    createNode(parentNode, parentElement, text = \"\") {\n        let newNode;\n        if (parentNode == undefined) {\n            newNode = this.getRootNode();\n        }\n        else {\n            newNode = this.addNodeChild(this.getNodeArray()[0].id, parentNode.id, parentNode.depth + 1);\n        }\n        const template = document.getElementById(\"node-template\");\n        const nodeFragment = template.content.cloneNode(true);\n        const nodeElement = nodeFragment.firstElementChild;\n        nodeElement.style.setProperty(\"--depth\", newNode.depth.toString());\n        if (newNode.depth == 0) {\n            nodeElement.classList.add(\"node-root\");\n        }\n        else {\n            nodeElement.classList.add(\"node\");\n        }\n        if (newNode.id != undefined) {\n            nodeElement.id = newNode.id.toString();\n        }\n        else {\n            console.error(\"newNode.id == undefined\");\n        }\n        const nodeText = nodeElement.querySelector(\".node-text\");\n        if (nodeText instanceof HTMLInputElement) {\n            nodeText.value = 'currentId: ' + nodeElement.id + ', parentId:' + (parentNode === null || parentNode === void 0 ? void 0 : parentNode.id);\n        }\n        else {\n            console.error(\"node-text element not found\");\n        }\n        const deleteButton = nodeElement.querySelector(\".delete-node\");\n        if (deleteButton instanceof HTMLButtonElement) {\n            deleteButton.addEventListener(\"click\", () => {\n                if (newNode.parentId != undefined) {\n                    if (newNode.id != undefined) {\n                        const deleteTargetNodeInfoArray = this.getDescendants(newNode.id, this.getNodeArray());\n                        const duplicates = this.removeDuplicates(this.getNodeArray(), deleteTargetNodeInfoArray);\n                        this.setNodeArray(duplicates);\n                        nodeElement.remove();\n                    }\n                }\n            });\n        }\n        else {\n            console.error(\"delete-node button not found\");\n        }\n        const addChildButton = nodeElement.querySelector(\".add-child\");\n        if (addChildButton instanceof HTMLButtonElement) {\n            addChildButton.addEventListener(\"click\", () => {\n                if (newNode != undefined && newNode.id != undefined) {\n                    const currentElement = document.getElementById(nodeElement.id);\n                    if (currentElement instanceof HTMLElement) {\n                        this.createNode(newNode, currentElement, text);\n                    }\n                    else {\n                        console.error(\"error : currentElement is not HTMLElement\");\n                    }\n                }\n                else if (newNode == undefined) {\n                    console.error(\"error : childNode == undefined\");\n                }\n                else if (newNode.id == undefined) {\n                    console.error(\"error : childNode.id == undefined\");\n                }\n            });\n        }\n        else {\n            console.error(\"add-child button not found\");\n        }\n        parentElement.appendChild(nodeElement);\n    }\n}\nexports.NodeManager = NodeManager;\n\n\n//# sourceURL=webpack://1_src/./src/domain/NodeManager.ts?");

/***/ }),

/***/ "./src/index.ts":
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

eval("\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\nconst NodeManager_1 = __webpack_require__(/*! ./domain/NodeManager */ \"./src/domain/NodeManager.ts\");\nconst container = document.getElementById(\"root-container\");\nconst nodeManager = new NodeManager_1.NodeManager();\nnodeManager.createNode(null, container, \"\");\n\n\n//# sourceURL=webpack://1_src/./src/index.ts?");

/***/ }),

/***/ "./src/utils/util.ts":
/*!***************************!*\
  !*** ./src/utils/util.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, exports) => {

eval("\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\nexports.generateId = generateId;\nfunction generateId() {\n    return Math.floor(Math.random() * 1000000 + 1);\n}\n\n\n//# sourceURL=webpack://1_src/./src/utils/util.ts?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.ts");
/******/ 	
/******/ })()
;
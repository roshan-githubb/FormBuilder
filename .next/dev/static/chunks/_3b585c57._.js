(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/LinkModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LinkModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function LinkModal(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "1e1ca90a6edf11977968b7ea0c0acbae4cc18f0fa501d0975c89a586d8df9789") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1e1ca90a6edf11977968b7ea0c0acbae4cc18f0fa501d0975c89a586d8df9789";
    }
    const { isOpen, onClose, onInsert, selectedText: t1 } = t0;
    const selectedText = t1 === undefined ? "" : t1;
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(selectedText);
    const [url, setUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    if (!isOpen) {
        return null;
    }
    let t2;
    if ($[1] !== onClose || $[2] !== onInsert || $[3] !== text || $[4] !== url) {
        t2 = ({
            "LinkModal[handleInsert]": ()=>{
                if (text && url) {
                    onInsert(text, url);
                    setText("");
                    setUrl("");
                    onClose();
                }
            }
        })["LinkModal[handleInsert]"];
        $[1] = onClose;
        $[2] = onInsert;
        $[3] = text;
        $[4] = url;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    const handleInsert = t2;
    let t3;
    if ($[6] !== onClose) {
        t3 = ({
            "LinkModal[handleCancel]": ()=>{
                setText("");
                setUrl("");
                onClose();
            }
        })["LinkModal[handleCancel]"];
        $[6] = onClose;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    const handleCancel = t3;
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-lg font-semibold text-gray-800",
            children: "Insert link"
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            size: 20
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== handleCancel) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between p-4 border-b border-gray-200",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleCancel,
                    className: "p-1 text-gray-400 hover:text-gray-600 rounded",
                    children: t5
                }, void 0, false, {
                    fileName: "[project]/components/LinkModal.tsx",
                    lineNumber: 84,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 84,
            columnNumber: 10
        }, this);
        $[10] = handleCancel;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "block text-sm font-medium text-gray-700 mb-2",
            children: "Text to display"
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 92,
            columnNumber: 10
        }, this);
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "LinkModal[<input>.onChange]": (e_0)=>setText(e_0.target.value)
        })["LinkModal[<input>.onChange]"];
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== text) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    value: text,
                    onChange: t8,
                    placeholder: "Enter text",
                    className: "w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600",
                    autoFocus: true
                }, void 0, false, {
                    fileName: "[project]/components/LinkModal.tsx",
                    lineNumber: 108,
                    columnNumber: 19
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 108,
            columnNumber: 10
        }, this);
        $[14] = text;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "block text-sm font-medium text-gray-700 mb-2",
            children: "Link URL"
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    let t11;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "LinkModal[<input>.onChange]": (e_1)=>setUrl(e_1.target.value)
        })["LinkModal[<input>.onChange]"];
        $[17] = t11;
    } else {
        t11 = $[17];
    }
    let t12;
    if ($[18] !== url) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t10,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "url",
                    value: url,
                    onChange: t11,
                    placeholder: "https://example.com",
                    className: "w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                }, void 0, false, {
                    fileName: "[project]/components/LinkModal.tsx",
                    lineNumber: 132,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 132,
            columnNumber: 11
        }, this);
        $[18] = url;
        $[19] = t12;
    } else {
        t12 = $[19];
    }
    let t13;
    if ($[20] !== t12 || $[21] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6 space-y-4",
            children: [
                t9,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[20] = t12;
        $[21] = t9;
        $[22] = t13;
    } else {
        t13 = $[22];
    }
    let t14;
    if ($[23] !== handleCancel) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleCancel,
            className: "px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded",
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[23] = handleCancel;
        $[24] = t14;
    } else {
        t14 = $[24];
    }
    const t15 = !text || !url;
    let t16;
    if ($[25] !== handleInsert || $[26] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleInsert,
            disabled: t15,
            className: "px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed",
            children: "Insert"
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 158,
            columnNumber: 11
        }, this);
        $[25] = handleInsert;
        $[26] = t15;
        $[27] = t16;
    } else {
        t16 = $[27];
    }
    let t17;
    if ($[28] !== t14 || $[29] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-end gap-2 p-4 border-t border-gray-200",
            children: [
                t14,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 167,
            columnNumber: 11
        }, this);
        $[28] = t14;
        $[29] = t16;
        $[30] = t17;
    } else {
        t17 = $[30];
    }
    let t18;
    if ($[31] !== t13 || $[32] !== t17 || $[33] !== t6) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow-xl max-w-md w-full mx-4",
            onClick: _LinkModalDivOnClick,
            children: [
                t6,
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 176,
            columnNumber: 11
        }, this);
        $[31] = t13;
        $[32] = t17;
        $[33] = t6;
        $[34] = t18;
    } else {
        t18 = $[34];
    }
    let t19;
    if ($[35] !== handleCancel || $[36] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-[100]",
            onClick: handleCancel,
            children: t18
        }, void 0, false, {
            fileName: "[project]/components/LinkModal.tsx",
            lineNumber: 186,
            columnNumber: 11
        }, this);
        $[35] = handleCancel;
        $[36] = t18;
        $[37] = t19;
    } else {
        t19 = $[37];
    }
    return t19;
}
_s(LinkModal, "j4WC/eDWpzlx8YtcNvFS0eei74Y=");
_c = LinkModal;
function _LinkModalDivOnClick(e) {
    return e.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "LinkModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/QuestionCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>QuestionCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ellipsis-vertical.js [app-client] (ecmascript) <export default as MoreVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bold.js [app-client] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/italic.js [app-client] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/underline.js [app-client] (ecmascript) <export default as Underline>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/link.js [app-client] (ecmascript) <export default as Link>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LinkModal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function QuestionCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(94);
    if ($[0] !== "6c3a53bbf25020eff3888ccf431c65a029fd0a3544c270e22d642f7ae9f614f7") {
        for(let $i = 0; $i < 94; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6c3a53bbf25020eff3888ccf431c65a029fd0a3544c270e22d642f7ae9f614f7";
    }
    const { question, isActive, onActivate, onUpdate, onDuplicate, onDelete } = t0;
    const [showMenu, setShowMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingLabel, setShowFormattingLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingTitle, setShowFormattingTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingDescription, setShowFormattingDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingMediaTitle, setShowFormattingMediaTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = new Set();
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [activeFormats, setActiveFormats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [showImageModal, setShowImageModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [imageUrl, setImageUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [uploadedImage, setUploadedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isInitialized, setIsInitialized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showLinkModal, setShowLinkModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedText, setSelectedText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentField, setCurrentField] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("label");
    const labelInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const descriptionInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mediaTitleInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const showOptions = question.type === "radio" || question.type === "checkbox" || question.type === "select";
    const isTitleType = question.type === "title";
    const isMediaType = question.type === "image" || question.type === "video";
    let t2;
    let t3;
    if ($[2] !== isInitialized || $[3] !== isMediaType || $[4] !== isTitleType || $[5] !== question.description || $[6] !== question.label) {
        t2 = ({
            "QuestionCard[useEffect()]": ()=>{
                if (!isInitialized && labelInputRef.current && question.label && !isTitleType && !isMediaType) {
                    labelInputRef.current.innerHTML = question.label;
                }
                if (!isInitialized && titleInputRef.current && question.label && isTitleType) {
                    titleInputRef.current.innerHTML = question.label;
                }
                if (!isInitialized && descriptionInputRef.current && question.description) {
                    descriptionInputRef.current.innerHTML = question.description;
                }
                if (!isInitialized && mediaTitleInputRef.current && question.label && isMediaType) {
                    mediaTitleInputRef.current.innerHTML = question.label;
                }
                if (!isInitialized) {
                    setIsInitialized(true);
                }
            }
        })["QuestionCard[useEffect()]"];
        t3 = [
            isInitialized,
            question.label,
            question.description,
            isTitleType,
            isMediaType
        ];
        $[2] = isInitialized;
        $[3] = isMediaType;
        $[4] = isTitleType;
        $[5] = question.description;
        $[6] = question.label;
        $[7] = t2;
        $[8] = t3;
    } else {
        t2 = $[7];
        t3 = $[8];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t2, t3);
    let t4;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            {
                value: "text",
                label: "Short answer",
                icon: "-"
            },
            {
                value: "textarea",
                label: "Paragraph",
                icon: "\u2261"
            },
            {
                value: "number",
                label: "Number",
                icon: "#"
            },
            {
                value: "radio",
                label: "Multiple choice",
                icon: "\u25C9"
            },
            {
                value: "checkbox",
                label: "Checkboxes",
                icon: "\u2611"
            },
            {
                value: "select",
                label: "Dropdown",
                icon: "\u25BC"
            },
            {
                value: "file",
                label: "File upload",
                icon: "\uD83D\uDCCE"
            },
            {
                value: "scale",
                label: "Linear scale",
                icon: "\u2501"
            },
            {
                value: "date",
                label: "Date",
                icon: "\uD83D\uDCC5"
            },
            {
                value: "time",
                label: "Time",
                icon: "\uD83D\uDD50"
            }
        ];
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    const fieldTypes = t4;
    let t5;
    if ($[10] !== onUpdate || $[11] !== question.options) {
        t5 = ({
            "QuestionCard[handleAddOption]": ()=>{
                const newOption = {
                    label: `Option ${(question.options?.length || 0) + 1}`,
                    value: `option_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
                };
                onUpdate({
                    options: [
                        ...question.options || [],
                        newOption
                    ]
                });
            }
        })["QuestionCard[handleAddOption]"];
        $[10] = onUpdate;
        $[11] = question.options;
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    const handleAddOption = t5;
    let t6;
    if ($[13] !== onUpdate) {
        t6 = ({
            "QuestionCard[handleAddOther]": ()=>{
                onUpdate({
                    hasOtherOption: true
                });
            }
        })["QuestionCard[handleAddOther]"];
        $[13] = onUpdate;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    const handleAddOther = t6;
    let t7;
    if ($[15] !== onUpdate) {
        t7 = ({
            "QuestionCard[handleRemoveOther]": ()=>{
                onUpdate({
                    hasOtherOption: false
                });
            }
        })["QuestionCard[handleRemoveOther]"];
        $[15] = onUpdate;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    const handleRemoveOther = t7;
    let t8;
    if ($[17] !== onUpdate || $[18] !== question.options) {
        t8 = ({
            "QuestionCard[handleUpdateOption]": (index_0, label)=>{
                const updatedOptions = [
                    ...question.options || []
                ];
                updatedOptions[index_0] = {
                    label,
                    value: label.toLowerCase().replace(/\s+/g, "_")
                };
                onUpdate({
                    options: updatedOptions
                });
            }
        })["QuestionCard[handleUpdateOption]"];
        $[17] = onUpdate;
        $[18] = question.options;
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    const handleUpdateOption = t8;
    let t9;
    if ($[20] !== onUpdate || $[21] !== question.options) {
        t9 = ({
            "QuestionCard[handleRemoveOption]": (index_1)=>{
                const updatedOptions_0 = question.options?.filter({
                    "QuestionCard[handleRemoveOption > (anonymous)()]": (_, i)=>i !== index_1
                }["QuestionCard[handleRemoveOption > (anonymous)()]"]);
                onUpdate({
                    options: updatedOptions_0
                });
            }
        })["QuestionCard[handleRemoveOption]"];
        $[20] = onUpdate;
        $[21] = question.options;
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    const handleRemoveOption = t9;
    let t10;
    if ($[23] !== onUpdate || $[24] !== question.fileConfig || $[25] !== question.options) {
        t10 = ({
            "QuestionCard[handleTypeChange]": (newType)=>{
                const updates = {
                    type: newType
                };
                if ((newType === "radio" || newType === "checkbox" || newType === "select") && !question.options) {
                    updates.options = [
                        {
                            label: "Option 1",
                            value: "option_1"
                        }
                    ];
                }
                if (newType === "file" && !question.fileConfig) {
                    updates.fileConfig = {
                        allowSpecificTypes: false,
                        allowedTypes: [],
                        maxFiles: 1,
                        maxFileSize: 10
                    };
                }
                onUpdate(updates);
            }
        })["QuestionCard[handleTypeChange]"];
        $[23] = onUpdate;
        $[24] = question.fileConfig;
        $[25] = question.options;
        $[26] = t10;
    } else {
        t10 = $[26];
    }
    const handleTypeChange = t10;
    let t11;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "QuestionCard[checkActiveFormats]": ()=>{
                const selection = window.getSelection();
                if (!selection || selection.rangeCount === 0) {
                    setActiveFormats(new Set());
                    return;
                }
                const formats = new Set();
                let node = selection.anchorNode;
                while(node && node !== labelInputRef.current && node !== titleInputRef.current && node !== descriptionInputRef.current && node !== mediaTitleInputRef.current){
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node;
                        const tagName = element.tagName.toLowerCase();
                        if (tagName === "b" || tagName === "strong") {
                            formats.add("bold");
                        }
                        if (tagName === "i" || tagName === "em") {
                            formats.add("italic");
                        }
                        if (tagName === "u") {
                            formats.add("underline");
                        }
                        if (tagName === "a") {
                            formats.add("link");
                        }
                    }
                    node = node.parentNode;
                }
                setActiveFormats(formats);
            }
        })["QuestionCard[checkActiveFormats]"];
        $[27] = t11;
    } else {
        t11 = $[27];
    }
    const checkActiveFormats = t11;
    let t12;
    if ($[28] !== activeFormats || $[29] !== onUpdate) {
        t12 = ({
            "QuestionCard[applyFormatting]": (format, field)=>{
                const selection_0 = window.getSelection();
                if (!selection_0 || selection_0.rangeCount === 0) {
                    return;
                }
                const range = selection_0.getRangeAt(0);
                const isActive_0 = activeFormats.has(format);
                if (isActive_0) {
                    let node_0 = selection_0.anchorNode;
                    while(node_0 && node_0 !== labelInputRef.current && node_0 !== titleInputRef.current && node_0 !== descriptionInputRef.current && node_0 !== mediaTitleInputRef.current){
                        if (node_0.nodeType === Node.ELEMENT_NODE) {
                            const element_0 = node_0;
                            const tagName_0 = element_0.tagName.toLowerCase();
                            let shouldUnwrap = false;
                            if (format === "bold" && (tagName_0 === "b" || tagName_0 === "strong")) {
                                shouldUnwrap = true;
                            }
                            if (format === "italic" && (tagName_0 === "i" || tagName_0 === "em")) {
                                shouldUnwrap = true;
                            }
                            if (format === "underline" && tagName_0 === "u") {
                                shouldUnwrap = true;
                            }
                            if (format === "link" && tagName_0 === "a") {
                                shouldUnwrap = true;
                            }
                            if (shouldUnwrap) {
                                const parent = element_0.parentNode;
                                if (parent) {
                                    while(element_0.firstChild){
                                        parent.insertBefore(element_0.firstChild, element_0);
                                    }
                                    parent.removeChild(element_0);
                                }
                                break;
                            }
                        }
                        node_0 = node_0.parentNode;
                    }
                } else {
                    if (range.collapsed && format !== "link") {
                        return;
                    }
                    if (format === "link") {
                        const text = range.toString();
                        setSelectedText(text);
                        if (document.activeElement === labelInputRef.current || document.activeElement === titleInputRef.current) {
                            setCurrentField("label");
                        } else {
                            if (document.activeElement === descriptionInputRef.current) {
                                setCurrentField("description");
                            } else {
                                if (document.activeElement === mediaTitleInputRef.current) {
                                    setCurrentField("mediaTitle");
                                }
                            }
                        }
                        setShowLinkModal(true);
                        return;
                    }
                    let element_1;
                    bb262: switch(format){
                        case "bold":
                            {
                                element_1 = document.createElement("b");
                                break bb262;
                            }
                        case "italic":
                            {
                                element_1 = document.createElement("i");
                                break bb262;
                            }
                        case "underline":
                            {
                                element_1 = document.createElement("u");
                                break bb262;
                            }
                        default:
                            {
                                return;
                            }
                    }
                    ;
                    try {
                        range.surroundContents(element_1);
                        selection_0.removeAllRanges();
                    } catch (t13) {
                        document.execCommand(format, false);
                    }
                }
                if (labelInputRef.current && document.activeElement === labelInputRef.current) {
                    onUpdate({
                        label: labelInputRef.current.innerHTML
                    });
                }
                if (titleInputRef.current && document.activeElement === titleInputRef.current) {
                    onUpdate({
                        label: titleInputRef.current.innerHTML
                    });
                }
                if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
                    onUpdate({
                        description: descriptionInputRef.current.innerHTML
                    });
                }
                if (mediaTitleInputRef.current && document.activeElement === mediaTitleInputRef.current) {
                    onUpdate({
                        label: mediaTitleInputRef.current.innerHTML
                    });
                }
                checkActiveFormats();
            }
        })["QuestionCard[applyFormatting]"];
        $[28] = activeFormats;
        $[29] = onUpdate;
        $[30] = t12;
    } else {
        t12 = $[30];
    }
    const applyFormatting = t12;
    let t13;
    if ($[31] !== currentField || $[32] !== isTitleType || $[33] !== onUpdate) {
        t13 = ({
            "QuestionCard[handleInsertLink]": (text_0, url)=>{
                const element_2 = document.createElement("a");
                element_2.setAttribute("href", url);
                element_2.setAttribute("target", "_blank");
                element_2.setAttribute("rel", "noopener noreferrer");
                element_2.style.color = "#1a73e8";
                element_2.style.textDecoration = "underline";
                element_2.textContent = text_0;
                let ref;
                if (currentField === "label") {
                    ref = isTitleType ? titleInputRef.current : labelInputRef.current;
                } else {
                    if (currentField === "description") {
                        ref = descriptionInputRef.current;
                    } else {
                        ref = mediaTitleInputRef.current;
                    }
                }
                if (ref) {
                    ref.focus();
                    const selection_1 = window.getSelection();
                    if (selection_1 && selection_1.rangeCount > 0) {
                        const range_0 = selection_1.getRangeAt(0);
                        range_0.deleteContents();
                        range_0.insertNode(element_2);
                        range_0.setStartAfter(element_2);
                        range_0.setEndAfter(element_2);
                        selection_1.removeAllRanges();
                        selection_1.addRange(range_0);
                    } else {
                        ref.appendChild(element_2);
                    }
                    if (currentField === "label") {
                        onUpdate({
                            label: ref.innerHTML
                        });
                    } else {
                        if (currentField === "description") {
                            onUpdate({
                                description: ref.innerHTML
                            });
                        } else {
                            onUpdate({
                                label: ref.innerHTML
                            });
                        }
                    }
                }
            }
        })["QuestionCard[handleInsertLink]"];
        $[31] = currentField;
        $[32] = isTitleType;
        $[33] = onUpdate;
        $[34] = t13;
    } else {
        t13 = $[34];
    }
    const handleInsertLink = t13;
    let t14;
    if ($[35] !== uploadedImage) {
        t14 = ({
            "QuestionCard[handleImageUpload]": (e_0)=>{
                const file = e_0.target.files?.[0];
                if (file) {
                    if (uploadedImage && uploadedImage.startsWith("blob:")) {
                        URL.revokeObjectURL(uploadedImage);
                    }
                    const blobUrl = URL.createObjectURL(file);
                    setUploadedImage(blobUrl);
                }
            }
        })["QuestionCard[handleImageUpload]"];
        $[35] = uploadedImage;
        $[36] = t14;
    } else {
        t14 = $[36];
    }
    const handleImageUpload = t14;
    let t15;
    if ($[37] !== imageUrl || $[38] !== isMediaType || $[39] !== onUpdate || $[40] !== uploadedImage) {
        t15 = ({
            "QuestionCard[handleAddImage]": ()=>{
                if (imageUrl || uploadedImage) {
                    if (isMediaType) {
                        onUpdate({
                            mediaUrl: imageUrl || uploadedImage || ""
                        });
                    } else {
                        onUpdate({
                            inlineImage: imageUrl || uploadedImage || ""
                        });
                    }
                    setShowImageModal(false);
                    setImageUrl("");
                    setUploadedImage(null);
                }
            }
        })["QuestionCard[handleAddImage]"];
        $[37] = imageUrl;
        $[38] = isMediaType;
        $[39] = onUpdate;
        $[40] = uploadedImage;
        $[41] = t15;
    } else {
        t15 = $[41];
    }
    const handleAddImage = t15;
    let t16;
    let t17;
    if ($[42] !== uploadedImage) {
        t16 = ({
            "QuestionCard[useEffect()]": ()=>()=>{
                    if (uploadedImage && uploadedImage.startsWith("blob:")) {
                        URL.revokeObjectURL(uploadedImage);
                    }
                }
        })["QuestionCard[useEffect()]"];
        t17 = [
            uploadedImage
        ];
        $[42] = uploadedImage;
        $[43] = t16;
        $[44] = t17;
    } else {
        t16 = $[43];
        t17 = $[44];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t16, t17);
    const t18 = `bg-white rounded-2xl border-2 transition-all duration-300 cursor-pointer ${isActive ? "border-blue-500 shadow-xl shadow-blue-100" : "border-gray-200 hover:border-blue-300 hover:shadow-lg"}`;
    let t19;
    if ($[45] !== activeFormats || $[46] !== applyFormatting || $[47] !== handleAddOption || $[48] !== handleAddOther || $[49] !== handleRemoveOption || $[50] !== handleRemoveOther || $[51] !== handleTypeChange || $[52] !== handleUpdateOption || $[53] !== isActive || $[54] !== isMediaType || $[55] !== isTitleType || $[56] !== onDelete || $[57] !== onDuplicate || $[58] !== onUpdate || $[59] !== question.fileConfig || $[60] !== question.hasOtherOption || $[61] !== question.inlineImage || $[62] !== question.isRequired || $[63] !== question.mediaUrl || $[64] !== question.options || $[65] !== question.type || $[66] !== showFormattingDescription || $[67] !== showFormattingLabel || $[68] !== showFormattingMediaTitle || $[69] !== showFormattingTitle || $[70] !== showMenu || $[71] !== showOptions) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6",
            children: isTitleType ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: titleInputRef,
                                contentEditable: true,
                                suppressContentEditableWarning: true,
                                onInput: {
                                    "QuestionCard[<div>.onInput]": (e_1)=>onUpdate({
                                            label: e_1.currentTarget.innerHTML
                                        })
                                }["QuestionCard[<div>.onInput]"],
                                onFocus: {
                                    "QuestionCard[<div>.onFocus]": ()=>{
                                        setShowFormattingTitle(true);
                                        checkActiveFormats();
                                    }
                                }["QuestionCard[<div>.onFocus]"],
                                onBlur: {
                                    "QuestionCard[<div>.onBlur]": ()=>setTimeout({
                                            "QuestionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingTitle(false)
                                        }["QuestionCard[<div>.onBlur > setTimeout()]"], 200)
                                }["QuestionCard[<div>.onBlur]"],
                                onMouseUp: checkActiveFormats,
                                onKeyUp: checkActiveFormats,
                                className: "w-full text-2xl font-normal text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-2 min-h-[36px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
                                "data-placeholder": "Untitled Title",
                                onClick: _QuestionCardDivOnClick,
                                style: {
                                    outline: "none"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 561,
                                columnNumber: 79
                            }, this),
                            showFormattingTitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_3)=>{
                                                e_3.preventDefault();
                                                applyFormatting("bold", "label");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Bold",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 581,
                                            columnNumber: 223
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 576,
                                        columnNumber: 128
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_4)=>{
                                                e_4.preventDefault();
                                                applyFormatting("italic", "label");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Italic",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 586,
                                            columnNumber: 227
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 581,
                                        columnNumber: 250
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_5)=>{
                                                e_5.preventDefault();
                                                applyFormatting("underline", "label");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Underline",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 591,
                                            columnNumber: 233
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 586,
                                        columnNumber: 256
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_6)=>{
                                                e_6.preventDefault();
                                                applyFormatting("link", "label");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Insert link",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 596,
                                            columnNumber: 230
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 591,
                                        columnNumber: 265
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 576,
                                columnNumber: 40
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 561,
                        columnNumber: 74
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: descriptionInputRef,
                                contentEditable: true,
                                suppressContentEditableWarning: true,
                                onInput: {
                                    "QuestionCard[<div>.onInput]": (e_7)=>onUpdate({
                                            description: e_7.currentTarget.innerHTML
                                        })
                                }["QuestionCard[<div>.onInput]"],
                                onFocus: {
                                    "QuestionCard[<div>.onFocus]": ()=>{
                                        setShowFormattingDescription(true);
                                        checkActiveFormats();
                                    }
                                }["QuestionCard[<div>.onFocus]"],
                                onBlur: {
                                    "QuestionCard[<div>.onBlur]": ()=>setTimeout({
                                            "QuestionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingDescription(false)
                                        }["QuestionCard[<div>.onBlur > setTimeout()]"], 200)
                                }["QuestionCard[<div>.onBlur]"],
                                onMouseUp: checkActiveFormats,
                                onKeyUp: checkActiveFormats,
                                className: "w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[24px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
                                "data-placeholder": "Description (optional)",
                                onClick: _QuestionCardDivOnClick2,
                                style: {
                                    outline: "none"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 596,
                                columnNumber: 279
                            }, this),
                            showFormattingDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_9)=>{
                                                e_9.preventDefault();
                                                applyFormatting("bold", "description");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Bold",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 616,
                                            columnNumber: 223
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 611,
                                        columnNumber: 134
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_10)=>{
                                                e_10.preventDefault();
                                                applyFormatting("italic", "description");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Italic",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 621,
                                            columnNumber: 227
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 616,
                                        columnNumber: 250
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_11)=>{
                                                e_11.preventDefault();
                                                applyFormatting("underline", "description");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Underline",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 626,
                                            columnNumber: 233
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 621,
                                        columnNumber: 256
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onMouseDown: {
                                            "QuestionCard[<button>.onMouseDown]": (e_12)=>{
                                                e_12.preventDefault();
                                                applyFormatting("link", "description");
                                            }
                                        }["QuestionCard[<button>.onMouseDown]"],
                                        className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                        title: "Insert link",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 631,
                                            columnNumber: 230
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 626,
                                        columnNumber: 265
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 611,
                                columnNumber: 46
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 596,
                        columnNumber: 274
                    }, this),
                    isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-end pt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "QuestionCard[<button>.onClick]": (e_13)=>{
                                    e_13.stopPropagation();
                                    onDelete();
                                }
                            }["QuestionCard[<button>.onClick]"],
                            className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                            title: "Delete",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 636,
                                columnNumber: 134
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/QuestionCard.tsx",
                            lineNumber: 631,
                            columnNumber: 326
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 631,
                        columnNumber: 287
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/QuestionCard.tsx",
                lineNumber: 561,
                columnNumber: 47
            }, this) : isMediaType ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-center mb-2 -mt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-1 cursor-move",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 321
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 373
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 425
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 477
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 529
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 636,
                                    columnNumber: 581
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionCard.tsx",
                            lineNumber: 636,
                            columnNumber: 281
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 636,
                        columnNumber: 233
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: mediaTitleInputRef,
                                        contentEditable: true,
                                        suppressContentEditableWarning: true,
                                        onInput: {
                                            "QuestionCard[<div>.onInput]": (e_14)=>onUpdate({
                                                    label: e_14.currentTarget.innerHTML
                                                })
                                        }["QuestionCard[<div>.onInput]"],
                                        onFocus: {
                                            "QuestionCard[<div>.onFocus]": ()=>{
                                                setShowFormattingMediaTitle(true);
                                                checkActiveFormats();
                                            }
                                        }["QuestionCard[<div>.onFocus]"],
                                        onBlur: {
                                            "QuestionCard[<div>.onBlur]": ()=>setTimeout({
                                                    "QuestionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingMediaTitle(false)
                                                }["QuestionCard[<div>.onBlur > setTimeout()]"], 200)
                                        }["QuestionCard[<div>.onBlur]"],
                                        onMouseUp: checkActiveFormats,
                                        onKeyUp: checkActiveFormats,
                                        className: "w-full text-base text-gray-700 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[28px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
                                        "data-placeholder": question.type === "image" ? "Image title" : "Video title",
                                        onClick: _QuestionCardDivOnClick3,
                                        style: {
                                            outline: "none"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 636,
                                        columnNumber: 726
                                    }, this),
                                    showFormattingMediaTitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onMouseDown: {
                                                    "QuestionCard[<button>.onMouseDown]": (e_16)=>{
                                                        e_16.preventDefault();
                                                        applyFormatting("bold", "mediaTitle");
                                                    }
                                                }["QuestionCard[<button>.onMouseDown]"],
                                                className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                title: "Bold",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 656,
                                                    columnNumber: 225
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 651,
                                                columnNumber: 135
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onMouseDown: {
                                                    "QuestionCard[<button>.onMouseDown]": (e_17)=>{
                                                        e_17.preventDefault();
                                                        applyFormatting("italic", "mediaTitle");
                                                    }
                                                }["QuestionCard[<button>.onMouseDown]"],
                                                className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                title: "Italic",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 661,
                                                    columnNumber: 229
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 656,
                                                columnNumber: 252
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onMouseDown: {
                                                    "QuestionCard[<button>.onMouseDown]": (e_18)=>{
                                                        e_18.preventDefault();
                                                        applyFormatting("underline", "mediaTitle");
                                                    }
                                                }["QuestionCard[<button>.onMouseDown]"],
                                                className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                title: "Underline",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 666,
                                                    columnNumber: 235
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 661,
                                                columnNumber: 258
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onMouseDown: {
                                                    "QuestionCard[<button>.onMouseDown]": (e_19)=>{
                                                        e_19.preventDefault();
                                                        applyFormatting("link", "mediaTitle");
                                                    }
                                                }["QuestionCard[<button>.onMouseDown]"],
                                                className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                title: "Insert link",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 671,
                                                    columnNumber: 232
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 666,
                                                columnNumber: 267
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 651,
                                        columnNumber: 47
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 636,
                                columnNumber: 702
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 ml-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "QuestionCard[<button>.onClick]": (e_20)=>{
                                                e_20.stopPropagation();
                                                onDuplicate();
                                            }
                                        }["QuestionCard[<button>.onClick]"],
                                        className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                        title: "Duplicate",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 676,
                                            columnNumber: 139
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 671,
                                        columnNumber: 322
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "QuestionCard[<button>.onClick]": (e_21)=>{
                                                e_21.stopPropagation();
                                                onDelete();
                                            }
                                        }["QuestionCard[<button>.onClick]"],
                                        className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                        title: "Delete",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 681,
                                            columnNumber: 136
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 676,
                                        columnNumber: 166
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "QuestionCard[<button>.onClick]": (e_22)=>{
                                                e_22.stopPropagation();
                                                setShowMenu(!showMenu);
                                            }
                                        }["QuestionCard[<button>.onClick]"],
                                        className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__["MoreVertical"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 686,
                                            columnNumber: 121
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 681,
                                        columnNumber: 165
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 671,
                                columnNumber: 276
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 636,
                        columnNumber: 646
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-gray-200 pt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: question.mediaUrl || "",
                                onChange: {
                                    "QuestionCard[<input>.onChange]": (e_23)=>onUpdate({
                                            mediaUrl: e_23.target.value
                                        })
                                }["QuestionCard[<input>.onChange]"],
                                className: "w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-blue-600 focus:outline-none mb-3",
                                placeholder: question.type === "image" ? "Enter image URL or click to upload" : "Enter YouTube/video URL or click to upload",
                                onClick: {
                                    "QuestionCard[<input>.onClick]": (e_24)=>{
                                        e_24.stopPropagation();
                                        if (!question.mediaUrl) {
                                            setShowImageModal(true);
                                        }
                                    }
                                }["QuestionCard[<input>.onClick]"]
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 686,
                                columnNumber: 215
                            }, this),
                            question.mediaUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    question.type === "image" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: question.mediaUrl,
                                        alt: "Preview",
                                        className: "w-full max-h-96 object-contain rounded border border-gray-200",
                                        onError: _QuestionCardImgOnError
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 697,
                                        columnNumber: 126
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "aspect-video bg-gray-100 rounded border border-gray-200 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-500",
                                            children: [
                                                "Video: ",
                                                question.mediaUrl
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 697,
                                            columnNumber: 388
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 697,
                                        columnNumber: 282
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "QuestionCard[<button>.onClick]": (e_26)=>{
                                                e_26.stopPropagation();
                                                setShowImageModal(true);
                                            }
                                        }["QuestionCard[<button>.onClick]"],
                                        className: "absolute top-2 left-2 p-2 bg-white rounded-full shadow hover:bg-gray-100 cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__["MoreVertical"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 702,
                                            columnNumber: 150
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 697,
                                        columnNumber: 462
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 697,
                                columnNumber: 71
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 686,
                        columnNumber: 168
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/QuestionCard.tsx",
                lineNumber: 636,
                columnNumber: 193
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-center mb-2 -mt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-1 cursor-move",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 310
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 362
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 414
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 466
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 518
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 bg-gray-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 570
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionCard.tsx",
                            lineNumber: 702,
                            columnNumber: 270
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 702,
                        columnNumber: 222
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-4 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    ref: labelInputRef,
                                                    contentEditable: true,
                                                    suppressContentEditableWarning: true,
                                                    onInput: {
                                                        "QuestionCard[<div>.onInput]": (e_27)=>{
                                                            const html = e_27.currentTarget.innerHTML;
                                                            onUpdate({
                                                                label: html
                                                            });
                                                        }
                                                    }["QuestionCard[<div>.onInput]"],
                                                    onFocus: {
                                                        "QuestionCard[<div>.onFocus]": ()=>{
                                                            setShowFormattingLabel(true);
                                                            checkActiveFormats();
                                                        }
                                                    }["QuestionCard[<div>.onFocus]"],
                                                    onBlur: {
                                                        "QuestionCard[<div>.onBlur]": ()=>setTimeout({
                                                                "QuestionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingLabel(false)
                                                            }["QuestionCard[<div>.onBlur > setTimeout()]"], 200)
                                                    }["QuestionCard[<div>.onBlur]"],
                                                    onMouseUp: checkActiveFormats,
                                                    onKeyUp: checkActiveFormats,
                                                    className: "w-full text-sm bg-gray-50 border-b border-gray-300 focus:border-blue-600 focus:outline-none px-3 py-2 rounded-t min-h-[40px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
                                                    "data-placeholder": "Untitled Question",
                                                    onClick: _QuestionCardDivOnClick4,
                                                    style: {
                                                        outline: "none"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 702,
                                                    columnNumber: 756
                                                }, this),
                                                showFormattingLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onMouseDown: {
                                                                "QuestionCard[<button>.onMouseDown]": (e_29)=>{
                                                                    e_29.preventDefault();
                                                                    applyFormatting("bold", "label");
                                                                }
                                                            }["QuestionCard[<button>.onMouseDown]"],
                                                            className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                            title: "Bold",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 725,
                                                                columnNumber: 229
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 720,
                                                            columnNumber: 129
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onMouseDown: {
                                                                "QuestionCard[<button>.onMouseDown]": (e_30)=>{
                                                                    e_30.preventDefault();
                                                                    applyFormatting("italic", "label");
                                                                }
                                                            }["QuestionCard[<button>.onMouseDown]"],
                                                            className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                            title: "Italic",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 730,
                                                                columnNumber: 233
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 725,
                                                            columnNumber: 256
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onMouseDown: {
                                                                "QuestionCard[<button>.onMouseDown]": (e_31)=>{
                                                                    e_31.preventDefault();
                                                                    applyFormatting("underline", "label");
                                                                }
                                                            }["QuestionCard[<button>.onMouseDown]"],
                                                            className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                            title: "Underline",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 735,
                                                                columnNumber: 239
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 730,
                                                            columnNumber: 262
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onMouseDown: {
                                                                "QuestionCard[<button>.onMouseDown]": (e_32)=>{
                                                                    e_32.preventDefault();
                                                                    applyFormatting("link", "label");
                                                                }
                                                            }["QuestionCard[<button>.onMouseDown]"],
                                                            className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                                                            title: "Insert link",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 740,
                                                                columnNumber: 236
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 735,
                                                            columnNumber: 271
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 720,
                                                    columnNumber: 46
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 702,
                                            columnNumber: 732
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: {
                                                "QuestionCard[<button>.onClick]": (e_33)=>{
                                                    e_33.stopPropagation();
                                                    setShowImageModal(true);
                                                }
                                            }["QuestionCard[<button>.onClick]"],
                                            className: "p-2 text-gray-500 hover:bg-gray-100 rounded cursor-pointer",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 745,
                                                columnNumber: 123
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 740,
                                            columnNumber: 280
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            value: question.type,
                                            onChange: {
                                                "QuestionCard[<select>.onChange]": (e_34)=>handleTypeChange(e_34.target.value)
                                            }["QuestionCard[<select>.onChange]"],
                                            className: "text-sm text-gray-700 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white min-w-[160px] cursor-pointer",
                                            onClick: _QuestionCardSelectOnClick,
                                            children: fieldTypes.map(_QuestionCardFieldTypesMap)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 745,
                                            columnNumber: 155
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 702,
                                    columnNumber: 687
                                }, this),
                                question.inlineImage && !isMediaType && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: question.inlineImage,
                                            alt: "Question image",
                                            className: "w-full max-h-64 object-contain rounded border border-gray-200"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 747,
                                            columnNumber: 386
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: {
                                                "QuestionCard[<button>.onClick]": (e_36)=>{
                                                    e_36.stopPropagation();
                                                    onUpdate({
                                                        inlineImage: undefined
                                                    });
                                                }
                                            }["QuestionCard[<button>.onClick]"],
                                            className: "absolute top-2 right-2 p-1 bg-white rounded-full shadow hover:bg-gray-100 cursor-pointer cursor-pointer",
                                            title: "Remove image",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 754,
                                                columnNumber: 189
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 747,
                                            columnNumber: 515
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 747,
                                    columnNumber: 355
                                }, this),
                                showOptions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-3",
                                    children: [
                                        question.options?.map({
                                            "QuestionCard[(anonymous)()]": (option, index_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [
                                                        question.type === "radio" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-5 h-5 rounded-full border-2 border-gray-400 flex-shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 154
                                                        }, this),
                                                        question.type === "checkbox" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-5 h-5 rounded border-2 border-gray-400 flex-shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 267
                                                        }, this),
                                                        question.type === "select" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500 text-sm w-5 flex-shrink-0",
                                                            children: [
                                                                index_2 + 1,
                                                                "."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 373
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "text",
                                                            value: option.label,
                                                            onChange: {
                                                                "QuestionCard[(anonymous)() > <input>.onChange]": (e_37)=>handleUpdateOption(index_2, e_37.target.value)
                                                            }["QuestionCard[(anonymous)() > <input>.onChange]"],
                                                            className: "flex-1 text-sm border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none px-2 py-1",
                                                            placeholder: `Option ${index_2 + 1}`,
                                                            onClick: _QuestionCardAnonymousInputOnClick
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 453
                                                        }, this),
                                                        question.options && question.options.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: {
                                                                "QuestionCard[(anonymous)() > <button>.onClick]": (e_39)=>{
                                                                    e_39.stopPropagation();
                                                                    handleRemoveOption(index_2);
                                                                }
                                                            }["QuestionCard[(anonymous)() > <button>.onClick]"],
                                                            className: "p-1 text-gray-400 hover:text-gray-600",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "w-4 h-4",
                                                                fill: "currentColor",
                                                                viewBox: "0 0 20 20",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    fillRule: "evenodd",
                                                                    d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
                                                                    clipRule: "evenodd"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 762,
                                                                    columnNumber: 187
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 762,
                                                                columnNumber: 122
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 757,
                                                            columnNumber: 337
                                                        }, this)
                                                    ]
                                                }, index_2, true, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 755,
                                                    columnNumber: 69
                                                }, this)
                                        }["QuestionCard[(anonymous)()]"]),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                question.type === "radio" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 763,
                                                    columnNumber: 120
                                                }, this),
                                                question.type === "checkbox" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-5 h-5 rounded border-2 border-gray-300 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 763,
                                                    columnNumber: 233
                                                }, this),
                                                question.type === "select" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400 text-sm w-5 flex-shrink-0",
                                                    children: [
                                                        (question.options?.length || 0) + 1,
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 763,
                                                    columnNumber: 339
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: {
                                                        "QuestionCard[<button>.onClick]": (e_40)=>{
                                                            e_40.stopPropagation();
                                                            handleAddOption();
                                                        }
                                                    }["QuestionCard[<button>.onClick]"],
                                                    className: "text-sm text-gray-500 hover:text-gray-700 px-2 py-1",
                                                    children: "Add option"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 763,
                                                    columnNumber: 443
                                                }, this),
                                                question.type !== "select" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-400",
                                                            children: "or"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 768,
                                                            columnNumber: 170
                                                        }, this),
                                                        !question.hasOtherOption ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: {
                                                                "QuestionCard[<button>.onClick]": (e_41)=>{
                                                                    e_41.stopPropagation();
                                                                    handleAddOther();
                                                                }
                                                            }["QuestionCard[<button>.onClick]"],
                                                            className: "text-sm text-blue-600 hover:text-blue-700",
                                                            children: 'add "Other"'
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 768,
                                                            columnNumber: 239
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: {
                                                                "QuestionCard[<button>.onClick]": (e_42)=>{
                                                                    e_42.stopPropagation();
                                                                    handleRemoveOther();
                                                                }
                                                            }["QuestionCard[<button>.onClick]"],
                                                            className: "text-sm text-red-600 hover:text-red-700",
                                                            children: 'remove "Other"'
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 773,
                                                            columnNumber: 133
                                                        }, this)
                                                    ]
                                                }, void 0, true)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 763,
                                            columnNumber: 49
                                        }, this),
                                        question.hasOtherOption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 pt-2",
                                            children: [
                                                question.type === "radio" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-5 h-5 rounded-full border-2 border-gray-400 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 246
                                                }, this),
                                                question.type === "checkbox" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-5 h-5 rounded border-2 border-gray-400 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 359
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm text-gray-600",
                                                    children: "Other:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 434
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 border-b border-gray-300 pb-1",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm text-gray-400 italic",
                                                        children: "User can type their own answer"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/QuestionCard.tsx",
                                                        lineNumber: 778,
                                                        columnNumber: 541
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 487
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 170
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 754,
                                    columnNumber: 236
                                }, this),
                                !showOptions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4",
                                    children: [
                                        question.type === "text" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-gray-400 border-b border-gray-300 pb-2 w-1/2",
                                            children: "Short answer text"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 713
                                        }, this),
                                        question.type === "number" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-gray-400 border-b border-gray-300 pb-2 w-1/2",
                                            children: "Number"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 843
                                        }, this),
                                        question.type === "textarea" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-gray-400 border-b border-gray-300 pb-2",
                                            children: "Long answer text"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 964
                                        }, this),
                                        question.type === "date" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 text-sm text-gray-400",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Month, Day, Year"
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 778,
                                                columnNumber: 1148
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 1085
                                        }, this),
                                        question.type === "time" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 text-sm text-gray-400",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Time"
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 778,
                                                columnNumber: 1276
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 1213
                                        }, this),
                                        question.type === "file" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            className: "w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5",
                                                            fill: "currentColor",
                                                            viewBox: "0 0 20 20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                fillRule: "evenodd",
                                                                d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                                                                clipRule: "evenodd"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                lineNumber: 778,
                                                                columnNumber: 1545
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 778,
                                                            columnNumber: 1445
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-medium text-blue-900 mb-1",
                                                                    children: "File upload question"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 778,
                                                                    columnNumber: 1754
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-blue-700",
                                                                    children: "Users will be able to upload files when they fill out this form. Configure the upload settings below."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 778,
                                                                    columnNumber: 1832
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 778,
                                                            columnNumber: 1730
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 1356
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between py-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm text-gray-700",
                                                                    children: "Allow only specific file types"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 778,
                                                                    columnNumber: 2069
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "relative inline-block w-11 h-6 cursor-pointer",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "checkbox",
                                                                            checked: question.fileConfig?.allowSpecificTypes || false,
                                                                            onChange: {
                                                                                "QuestionCard[<input>.onChange]": (e_43)=>{
                                                                                    e_43.stopPropagation();
                                                                                    onUpdate({
                                                                                        fileConfig: {
                                                                                            ...question.fileConfig,
                                                                                            allowSpecificTypes: e_43.target.checked
                                                                                        }
                                                                                    });
                                                                                }
                                                                            }["QuestionCard[<input>.onChange]"],
                                                                            className: "sr-only peer",
                                                                            onClick: _QuestionCardInputOnClick
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 778,
                                                                            columnNumber: 2211
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 788,
                                                                            columnNumber: 123
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 788,
                                                                            columnNumber: 219
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 778,
                                                                    columnNumber: 2146
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 778,
                                                            columnNumber: 2013
                                                        }, this),
                                                        question.fileConfig?.allowSpecificTypes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-2 gap-x-8 gap-y-3",
                                                            children: [
                                                                {
                                                                    label: "Document",
                                                                    value: "document"
                                                                },
                                                                {
                                                                    label: "Presentation",
                                                                    value: "presentation"
                                                                },
                                                                {
                                                                    label: "Spreadsheet",
                                                                    value: "spreadsheet"
                                                                },
                                                                {
                                                                    label: "Drawing",
                                                                    value: "drawing"
                                                                },
                                                                {
                                                                    label: "PDF",
                                                                    value: "pdf"
                                                                },
                                                                {
                                                                    label: "Image",
                                                                    value: "image"
                                                                },
                                                                {
                                                                    label: "Video",
                                                                    value: "video"
                                                                },
                                                                {
                                                                    label: "Audio",
                                                                    value: "audio"
                                                                }
                                                            ].map({
                                                                "QuestionCard[(anonymous)()]": (type_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "flex items-center gap-2 text-sm text-gray-700 cursor-pointer",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "checkbox",
                                                                                checked: question.fileConfig?.allowedTypes?.includes(type_0.value) || false,
                                                                                onChange: {
                                                                                    "QuestionCard[(anonymous)() > <input>.onChange]": (e_45)=>{
                                                                                        e_45.stopPropagation();
                                                                                        const currentTypes = question.fileConfig?.allowedTypes || [];
                                                                                        const newTypes = e_45.target.checked ? [
                                                                                            ...currentTypes,
                                                                                            type_0.value
                                                                                        ] : currentTypes.filter({
                                                                                            "QuestionCard[(anonymous)() > <input>.onChange > currentTypes.filter()]": (t)=>t !== type_0.value
                                                                                        }["QuestionCard[(anonymous)() > <input>.onChange > currentTypes.filter()]"]);
                                                                                        onUpdate({
                                                                                            fileConfig: {
                                                                                                ...question.fileConfig,
                                                                                                allowedTypes: newTypes
                                                                                            }
                                                                                        });
                                                                                    }
                                                                                }["QuestionCard[(anonymous)() > <input>.onChange]"],
                                                                                className: "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500",
                                                                                onClick: _QuestionCardAnonymousInputOnClick2
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                                lineNumber: 813,
                                                                                columnNumber: 163
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: type_0.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/QuestionCard.tsx",
                                                                                lineNumber: 827,
                                                                                columnNumber: 217
                                                                            }, this)
                                                                        ]
                                                                    }, type_0.value, true, {
                                                                        fileName: "[project]/components/QuestionCard.tsx",
                                                                        lineNumber: 813,
                                                                        columnNumber: 64
                                                                    }, this)
                                                            }["QuestionCard[(anonymous)()]"])
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 788,
                                                            columnNumber: 407
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between pt-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm text-gray-700",
                                                                    children: "Maximum number of files"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 828,
                                                                    columnNumber: 118
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    value: question.fileConfig?.maxFiles || 1,
                                                                    onChange: {
                                                                        "QuestionCard[<select>.onChange]": (e_47)=>{
                                                                            e_47.stopPropagation();
                                                                            onUpdate({
                                                                                fileConfig: {
                                                                                    ...question.fileConfig,
                                                                                    maxFiles: parseInt(e_47.target.value)
                                                                                }
                                                                            });
                                                                        }
                                                                    }["QuestionCard[<select>.onChange]"],
                                                                    className: "px-3 py-1.5 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer",
                                                                    onClick: _QuestionCardSelectOnClick2,
                                                                    children: [
                                                                        1,
                                                                        2,
                                                                        3,
                                                                        4,
                                                                        5,
                                                                        10
                                                                    ].map(_QuestionCardAnonymous)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 828,
                                                                    columnNumber: 188
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 828,
                                                            columnNumber: 62
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm text-gray-700",
                                                                    children: "Maximum file size"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 838,
                                                                    columnNumber: 351
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    value: question.fileConfig?.maxFileSize || 10,
                                                                    onChange: {
                                                                        "QuestionCard[<select>.onChange]": (e_49)=>{
                                                                            e_49.stopPropagation();
                                                                            onUpdate({
                                                                                fileConfig: {
                                                                                    ...question.fileConfig,
                                                                                    maxFileSize: parseInt(e_49.target.value)
                                                                                }
                                                                            });
                                                                        }
                                                                    }["QuestionCard[<select>.onChange]"],
                                                                    className: "px-3 py-1.5 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer",
                                                                    onClick: _QuestionCardSelectOnClick3,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "1",
                                                                            children: "1 MB"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 848,
                                                                            columnNumber: 236
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "10",
                                                                            children: "10 MB"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 848,
                                                                            columnNumber: 267
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "100",
                                                                            children: "100 MB"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 848,
                                                                            columnNumber: 300
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "1024",
                                                                            children: "1 GB"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 848,
                                                                            columnNumber: 335
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "10240",
                                                                            children: "10 GB"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                                            lineNumber: 848,
                                                                            columnNumber: 369
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                                    lineNumber: 838,
                                                                    columnNumber: 415
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/QuestionCard.tsx",
                                                            lineNumber: 838,
                                                            columnNumber: 300
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 1986
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 778,
                                            columnNumber: 1329
                                        }, this),
                                        question.type === "scale" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-4 text-sm",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-600",
                                                        children: "1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/QuestionCard.tsx",
                                                        lineNumber: 848,
                                                        columnNumber: 553
                                                    }, this),
                                                    [
                                                        1,
                                                        2,
                                                        3,
                                                        4,
                                                        5
                                                    ].map(_QuestionCardAnonymous2),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-600",
                                                        children: "5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/QuestionCard.tsx",
                                                        lineNumber: 848,
                                                        columnNumber: 639
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 848,
                                                columnNumber: 512
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 848,
                                            columnNumber: 463
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 778,
                                    columnNumber: 662
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionCard.tsx",
                            lineNumber: 702,
                            columnNumber: 663
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 702,
                        columnNumber: 635
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 pt-4 border-t border-gray-200 flex items-center justify-between",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: {
                                        "QuestionCard[<button>.onClick]": (e_51)=>{
                                            e_51.stopPropagation();
                                            onDuplicate();
                                        }
                                    }["QuestionCard[<button>.onClick]"],
                                    className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                    title: "Duplicate",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 853,
                                        columnNumber: 139
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 848,
                                    columnNumber: 838
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: {
                                        "QuestionCard[<button>.onClick]": (e_52)=>{
                                            e_52.stopPropagation();
                                            onDelete();
                                        }
                                    }["QuestionCard[<button>.onClick]"],
                                    className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                    title: "Delete",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 858,
                                        columnNumber: 136
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 853,
                                    columnNumber: 166
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-px h-6 bg-gray-300 mx-1"
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 858,
                                    columnNumber: 165
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "flex items-center gap-2 text-sm text-gray-700 cursor-pointer px-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Required"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 858,
                                            columnNumber: 295
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "checkbox",
                                                    checked: question.isRequired,
                                                    onChange: {
                                                        "QuestionCard[<input>.onChange]": (e_53)=>{
                                                            e_53.stopPropagation();
                                                            onUpdate({
                                                                isRequired: e_53.target.checked
                                                            });
                                                        }
                                                    }["QuestionCard[<input>.onChange]"],
                                                    className: "sr-only peer"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 858,
                                                    columnNumber: 342
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-9 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 865,
                                                    columnNumber: 81
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 865,
                                                    columnNumber: 176
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 858,
                                            columnNumber: 316
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 858,
                                    columnNumber: 210
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: {
                                                "QuestionCard[<button>.onClick]": (e_54)=>{
                                                    e_54.stopPropagation();
                                                    setShowMenu(!showMenu);
                                                }
                                            }["QuestionCard[<button>.onClick]"],
                                            className: "p-2 text-gray-600 hover:bg-gray-100 rounded cursor-pointer",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreVertical$3e$__["MoreVertical"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionCard.tsx",
                                                lineNumber: 870,
                                                columnNumber: 123
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 865,
                                            columnNumber: 339
                                        }, this),
                                        showMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[150px] z-10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: {
                                                        "QuestionCard[<button>.onClick]": (e_55)=>{
                                                            e_55.stopPropagation();
                                                            setShowMenu(false);
                                                        }
                                                    }["QuestionCard[<button>.onClick]"],
                                                    className: "w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                                                    children: "Description"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 870,
                                                    columnNumber: 296
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: {
                                                        "QuestionCard[<button>.onClick]": (e_56)=>{
                                                            e_56.stopPropagation();
                                                            setShowMenu(false);
                                                            onDuplicate();
                                                        }
                                                    }["QuestionCard[<button>.onClick]"],
                                                    className: "w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                                                    children: "Duplicate"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 875,
                                                    columnNumber: 153
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: {
                                                        "QuestionCard[<button>.onClick]": (e_57)=>{
                                                            e_57.stopPropagation();
                                                            setShowMenu(false);
                                                            onDelete();
                                                        }
                                                    }["QuestionCard[<button>.onClick]"],
                                                    className: "w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50",
                                                    children: "Delete"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionCard.tsx",
                                                    lineNumber: 881,
                                                    columnNumber: 151
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 870,
                                            columnNumber: 171
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 865,
                                    columnNumber: 313
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionCard.tsx",
                            lineNumber: 848,
                            columnNumber: 797
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 848,
                        columnNumber: 711
                    }, this)
                ]
            }, void 0, true)
        }, void 0, false, {
            fileName: "[project]/components/QuestionCard.tsx",
            lineNumber: 561,
            columnNumber: 11
        }, this);
        $[45] = activeFormats;
        $[46] = applyFormatting;
        $[47] = handleAddOption;
        $[48] = handleAddOther;
        $[49] = handleRemoveOption;
        $[50] = handleRemoveOther;
        $[51] = handleTypeChange;
        $[52] = handleUpdateOption;
        $[53] = isActive;
        $[54] = isMediaType;
        $[55] = isTitleType;
        $[56] = onDelete;
        $[57] = onDuplicate;
        $[58] = onUpdate;
        $[59] = question.fileConfig;
        $[60] = question.hasOtherOption;
        $[61] = question.inlineImage;
        $[62] = question.isRequired;
        $[63] = question.mediaUrl;
        $[64] = question.options;
        $[65] = question.type;
        $[66] = showFormattingDescription;
        $[67] = showFormattingLabel;
        $[68] = showFormattingMediaTitle;
        $[69] = showFormattingTitle;
        $[70] = showMenu;
        $[71] = showOptions;
        $[72] = t19;
    } else {
        t19 = $[72];
    }
    let t20;
    if ($[73] !== handleAddImage || $[74] !== handleImageUpload || $[75] !== imageUrl || $[76] !== isMediaType || $[77] !== question.type || $[78] !== showImageModal || $[79] !== uploadedImage) {
        t20 = showImageModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50",
            onClick: {
                "QuestionCard[<div>.onClick]": (e_58)=>{
                    e_58.stopPropagation();
                    setShowImageModal(false);
                }
            }["QuestionCard[<div>.onClick]"],
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow-xl max-w-md w-full mx-4",
                onClick: _QuestionCardDivOnClick5,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between p-4 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-gray-800",
                                children: isMediaType ? `Add ${question.type === "image" ? "Image" : "Video"}` : "Add Image to Question"
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 926,
                                columnNumber: 222
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "QuestionCard[<button>.onClick]": (e_60)=>{
                                        e_60.stopPropagation();
                                        setShowImageModal(false);
                                    }
                                }["QuestionCard[<button>.onClick]"],
                                className: "p-1 text-gray-400 hover:text-gray-600 rounded",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionCard.tsx",
                                    lineNumber: 931,
                                    columnNumber: 106
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 926,
                                columnNumber: 375
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 926,
                        columnNumber: 142
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: isMediaType && question.type === "video" ? "Video URL" : "Image URL"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 931,
                                        columnNumber: 172
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: imageUrl,
                                        onChange: {
                                            "QuestionCard[<input>.onChange]": (e_61)=>setImageUrl(e_61.target.value)
                                        }["QuestionCard[<input>.onChange]"],
                                        placeholder: isMediaType && question.type === "video" ? "https://youtube.com/..." : "https://example.com/image.jpg",
                                        className: "w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 931,
                                        columnNumber: 314
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 931,
                                columnNumber: 167
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 h-px bg-gray-300"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 328
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-gray-500",
                                        children: "OR"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 371
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 h-px bg-gray-300"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 420
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 933,
                                columnNumber: 287
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: [
                                            "Upload ",
                                            isMediaType && question.type === "video" ? "Video" : "Image"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 474
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        ref: fileInputRef,
                                        type: "file",
                                        accept: isMediaType && question.type === "video" ? "video/*" : "image/*",
                                        onChange: handleImageUpload,
                                        className: "hidden"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 615
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "QuestionCard[<button>.onClick]": ()=>fileInputRef.current?.click()
                                        }["QuestionCard[<button>.onClick]"],
                                        className: "w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded hover:border-blue-600 hover:bg-blue-50 transition-colors text-sm text-gray-600",
                                        children: "Click to upload or drag and drop"
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 933,
                                        columnNumber: 777
                                    }, this),
                                    uploadedImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3",
                                        children: isMediaType && question.type === "video" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                            src: uploadedImage,
                                            controls: true,
                                            className: "w-full h-32 rounded"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 935,
                                            columnNumber: 330
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: uploadedImage,
                                            alt: "Preview",
                                            className: "w-full h-32 object-cover rounded"
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionCard.tsx",
                                            lineNumber: 935,
                                            columnNumber: 410
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionCard.tsx",
                                        lineNumber: 935,
                                        columnNumber: 264
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 933,
                                columnNumber: 469
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 931,
                        columnNumber: 136
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-end gap-2 p-4 border-t border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "QuestionCard[<button>.onClick]": (e_62)=>{
                                        e_62.stopPropagation();
                                        setShowImageModal(false);
                                        setImageUrl("");
                                        setUploadedImage(null);
                                    }
                                }["QuestionCard[<button>.onClick]"],
                                className: "px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded",
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 935,
                                columnNumber: 598
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "QuestionCard[<button>.onClick]": (e_63)=>{
                                        e_63.stopPropagation();
                                        handleAddImage();
                                    }
                                }["QuestionCard[<button>.onClick]"],
                                disabled: !imageUrl && !uploadedImage,
                                className: "px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed",
                                children: [
                                    "Add ",
                                    isMediaType && question.type === "video" ? "Video" : "Image"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionCard.tsx",
                                lineNumber: 942,
                                columnNumber: 133
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/QuestionCard.tsx",
                        lineNumber: 935,
                        columnNumber: 516
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/QuestionCard.tsx",
                lineNumber: 926,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/QuestionCard.tsx",
            lineNumber: 921,
            columnNumber: 29
        }, this);
        $[73] = handleAddImage;
        $[74] = handleImageUpload;
        $[75] = imageUrl;
        $[76] = isMediaType;
        $[77] = question.type;
        $[78] = showImageModal;
        $[79] = uploadedImage;
        $[80] = t20;
    } else {
        t20 = $[80];
    }
    let t21;
    if ($[81] !== onActivate || $[82] !== t18 || $[83] !== t19 || $[84] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            onClick: onActivate,
            className: t18,
            children: [
                t19,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/components/QuestionCard.tsx",
            lineNumber: 961,
            columnNumber: 11
        }, this);
        $[81] = onActivate;
        $[82] = t18;
        $[83] = t19;
        $[84] = t20;
        $[85] = t21;
    } else {
        t21 = $[85];
    }
    let t22;
    if ($[86] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = ({
            "QuestionCard[<LinkModal>.onClose]": ()=>setShowLinkModal(false)
        })["QuestionCard[<LinkModal>.onClose]"];
        $[86] = t22;
    } else {
        t22 = $[86];
    }
    let t23;
    if ($[87] !== handleInsertLink || $[88] !== selectedText || $[89] !== showLinkModal) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isOpen: showLinkModal,
            onClose: t22,
            onInsert: handleInsertLink,
            selectedText: selectedText
        }, void 0, false, {
            fileName: "[project]/components/QuestionCard.tsx",
            lineNumber: 981,
            columnNumber: 11
        }, this);
        $[87] = handleInsertLink;
        $[88] = selectedText;
        $[89] = showLinkModal;
        $[90] = t23;
    } else {
        t23 = $[90];
    }
    let t24;
    if ($[91] !== t21 || $[92] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t21,
                t23
            ]
        }, void 0, true);
        $[91] = t21;
        $[92] = t23;
        $[93] = t24;
    } else {
        t24 = $[93];
    }
    return t24;
}
_s(QuestionCard, "/kGzco+UKgZfwlVb65CXYUhwQE8=");
_c = QuestionCard;
function _QuestionCardDivOnClick5(e_59) {
    return e_59.stopPropagation();
}
function _QuestionCardAnonymous2(num_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-5 h-5 rounded-full border-2 border-gray-400"
    }, num_0, false, {
        fileName: "[project]/components/QuestionCard.tsx",
        lineNumber: 1004,
        columnNumber: 10
    }, this);
}
function _QuestionCardSelectOnClick3(e_50) {
    return e_50.stopPropagation();
}
function _QuestionCardAnonymous(num) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: num,
        children: num
    }, num, false, {
        fileName: "[project]/components/QuestionCard.tsx",
        lineNumber: 1010,
        columnNumber: 10
    }, this);
}
function _QuestionCardSelectOnClick2(e_48) {
    return e_48.stopPropagation();
}
function _QuestionCardAnonymousInputOnClick2(e_46) {
    return e_46.stopPropagation();
}
function _QuestionCardInputOnClick(e_44) {
    return e_44.stopPropagation();
}
function _QuestionCardAnonymousInputOnClick(e_38) {
    return e_38.stopPropagation();
}
function _QuestionCardFieldTypesMap(type) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: type.value,
        children: [
            type.icon,
            " ",
            type.label
        ]
    }, type.value, true, {
        fileName: "[project]/components/QuestionCard.tsx",
        lineNumber: 1025,
        columnNumber: 10
    }, this);
}
function _QuestionCardSelectOnClick(e_35) {
    return e_35.stopPropagation();
}
function _QuestionCardDivOnClick4(e_28) {
    return e_28.stopPropagation();
}
function _QuestionCardImgOnError(e_25) {
    e_25.target.src = "data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"%3E%3Crect fill=\"%23f0f0f0\" width=\"200\" height=\"200\"/%3E%3Ctext x=\"50%25\" y=\"50%25\" text-anchor=\"middle\" dy=\".3em\" fill=\"%23999\"%3EInvalid URL%3C/text%3E%3C/svg%3E";
}
function _QuestionCardDivOnClick3(e_15) {
    return e_15.stopPropagation();
}
function _QuestionCardDivOnClick2(e_8) {
    return e_8.stopPropagation();
}
function _QuestionCardDivOnClick(e_2) {
    return e_2.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "QuestionCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SectionCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bold.js [app-client] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/italic.js [app-client] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/underline.js [app-client] (ecmascript) <export default as Underline>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/link.js [app-client] (ecmascript) <export default as Link>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/QuestionCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LinkModal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function SectionCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(110);
    if ($[0] !== "a90219a987b908e839582bf144cad61dc3f40148802d140c014ffcd3e64df86d") {
        for(let $i = 0; $i < 110; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a90219a987b908e839582bf144cad61dc3f40148802d140c014ffcd3e64df86d";
    }
    const { group, groupIndex, totalSections, allGroups, activeQuestionKey, onUpdateGroup, onDeleteGroup, onAddQuestion, onUpdateQuestion, onDuplicateQuestion, onDeleteQuestion, onActivateQuestion } = t0;
    const [showFormattingTitle, setShowFormattingTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingDescription, setShowFormattingDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = new Set();
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [activeFormats, setActiveFormats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [isInitialized, setIsInitialized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showLinkModal, setShowLinkModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedText, setSelectedText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentField, setCurrentField] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("label");
    const titleInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const descriptionInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isLastSection = groupIndex === totalSections - 1;
    let t2;
    let t3;
    if ($[2] !== group.description || $[3] !== group.label || $[4] !== isInitialized) {
        t2 = ({
            "SectionCard[useEffect()]": ()=>{
                if (!isInitialized) {
                    if (titleInputRef.current && group.label) {
                        titleInputRef.current.innerHTML = group.label;
                    }
                    if (descriptionInputRef.current && group.description) {
                        descriptionInputRef.current.innerHTML = group.description;
                    }
                    setIsInitialized(true);
                }
            }
        })["SectionCard[useEffect()]"];
        t3 = [
            isInitialized,
            group.label,
            group.description
        ];
        $[2] = group.description;
        $[3] = group.label;
        $[4] = isInitialized;
        $[5] = t2;
        $[6] = t3;
    } else {
        t2 = $[5];
        t3 = $[6];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t2, t3);
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "SectionCard[checkActiveFormats]": ()=>{
                const selection = window.getSelection();
                if (!selection || selection.rangeCount === 0) {
                    setActiveFormats(new Set());
                    return;
                }
                const formats = new Set();
                let node = selection.anchorNode;
                while(node && node !== titleInputRef.current && node !== descriptionInputRef.current){
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node;
                        const tagName = element.tagName.toLowerCase();
                        if (tagName === "b" || tagName === "strong") {
                            formats.add("bold");
                        }
                        if (tagName === "i" || tagName === "em") {
                            formats.add("italic");
                        }
                        if (tagName === "u") {
                            formats.add("underline");
                        }
                        if (tagName === "a") {
                            formats.add("link");
                        }
                    }
                    node = node.parentNode;
                }
                setActiveFormats(formats);
            }
        })["SectionCard[checkActiveFormats]"];
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    const checkActiveFormats = t4;
    let t5;
    if ($[8] !== activeFormats || $[9] !== onUpdateGroup) {
        t5 = ({
            "SectionCard[applyFormatting]": (format)=>{
                const selection_0 = window.getSelection();
                if (!selection_0 || selection_0.rangeCount === 0) {
                    return;
                }
                const range = selection_0.getRangeAt(0);
                const isActive = activeFormats.has(format);
                if (isActive) {
                    let node_0 = selection_0.anchorNode;
                    while(node_0 && node_0 !== titleInputRef.current && node_0 !== descriptionInputRef.current){
                        if (node_0.nodeType === Node.ELEMENT_NODE) {
                            const element_0 = node_0;
                            const tagName_0 = element_0.tagName.toLowerCase();
                            let shouldUnwrap = false;
                            if (format === "bold" && (tagName_0 === "b" || tagName_0 === "strong")) {
                                shouldUnwrap = true;
                            }
                            if (format === "italic" && (tagName_0 === "i" || tagName_0 === "em")) {
                                shouldUnwrap = true;
                            }
                            if (format === "underline" && tagName_0 === "u") {
                                shouldUnwrap = true;
                            }
                            if (format === "link" && tagName_0 === "a") {
                                shouldUnwrap = true;
                            }
                            if (shouldUnwrap) {
                                const parent = element_0.parentNode;
                                if (parent) {
                                    while(element_0.firstChild){
                                        parent.insertBefore(element_0.firstChild, element_0);
                                    }
                                    parent.removeChild(element_0);
                                }
                                break;
                            }
                        }
                        node_0 = node_0.parentNode;
                    }
                } else {
                    if (range.collapsed && format !== "link") {
                        return;
                    }
                    if (format === "link") {
                        const text = range.toString();
                        setSelectedText(text);
                        setCurrentField(document.activeElement === titleInputRef.current ? "label" : "description");
                        setShowLinkModal(true);
                        return;
                    }
                    let element_1;
                    bb131: switch(format){
                        case "bold":
                            {
                                element_1 = document.createElement("b");
                                break bb131;
                            }
                        case "italic":
                            {
                                element_1 = document.createElement("i");
                                break bb131;
                            }
                        case "underline":
                            {
                                element_1 = document.createElement("u");
                                break bb131;
                            }
                        default:
                            {
                                return;
                            }
                    }
                    ;
                    try {
                        range.surroundContents(element_1);
                        selection_0.removeAllRanges();
                    } catch (t6) {
                        document.execCommand(format, false);
                    }
                }
                if (titleInputRef.current && document.activeElement === titleInputRef.current) {
                    onUpdateGroup({
                        label: titleInputRef.current.innerHTML
                    });
                }
                if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
                    onUpdateGroup({
                        description: descriptionInputRef.current.innerHTML
                    });
                }
                checkActiveFormats();
            }
        })["SectionCard[applyFormatting]"];
        $[8] = activeFormats;
        $[9] = onUpdateGroup;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const applyFormatting = t5;
    let t6;
    if ($[11] !== currentField || $[12] !== onUpdateGroup) {
        t6 = ({
            "SectionCard[handleInsertLink]": (text_0, url)=>{
                const element_2 = document.createElement("a");
                element_2.setAttribute("href", url);
                element_2.setAttribute("target", "_blank");
                element_2.setAttribute("rel", "noopener noreferrer");
                element_2.style.color = "#1a73e8";
                element_2.style.textDecoration = "underline";
                element_2.textContent = text_0;
                const ref = currentField === "label" ? titleInputRef : descriptionInputRef;
                if (ref.current) {
                    ref.current.focus();
                    const selection_1 = window.getSelection();
                    if (selection_1 && selection_1.rangeCount > 0) {
                        const range_0 = selection_1.getRangeAt(0);
                        range_0.deleteContents();
                        range_0.insertNode(element_2);
                        range_0.setStartAfter(element_2);
                        range_0.setEndAfter(element_2);
                        selection_1.removeAllRanges();
                        selection_1.addRange(range_0);
                    } else {
                        ref.current.appendChild(element_2);
                    }
                    if (currentField === "label") {
                        onUpdateGroup({
                            label: ref.current.innerHTML
                        });
                    } else {
                        onUpdateGroup({
                            description: ref.current.innerHTML
                        });
                    }
                }
            }
        })["SectionCard[handleInsertLink]"];
        $[11] = currentField;
        $[12] = onUpdateGroup;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    const handleInsertLink = t6;
    let t7;
    if ($[14] !== onUpdateGroup) {
        t7 = ({
            "SectionCard[<div>.onInput]": (e_0)=>onUpdateGroup({
                    label: e_0.currentTarget.innerHTML
                })
        })["SectionCard[<div>.onInput]"];
        $[14] = onUpdateGroup;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    let t9;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "SectionCard[<div>.onFocus]": ()=>{
                setShowFormattingTitle(true);
                checkActiveFormats();
            }
        })["SectionCard[<div>.onFocus]"];
        t9 = ({
            "SectionCard[<div>.onBlur]": ()=>setTimeout({
                    "SectionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingTitle(false)
                }["SectionCard[<div>.onBlur > setTimeout()]"], 200)
        })["SectionCard[<div>.onBlur]"];
        $[16] = t8;
        $[17] = t9;
    } else {
        t8 = $[16];
        t9 = $[17];
    }
    let t10;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            outline: "none"
        };
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: titleInputRef,
            contentEditable: true,
            suppressContentEditableWarning: true,
            onInput: t7,
            onFocus: t8,
            onBlur: t9,
            onMouseUp: checkActiveFormats,
            onKeyUp: checkActiveFormats,
            className: "w-full text-xl font-normal bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-2 mb-2 min-h-[32px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
            "data-placeholder": "Section title",
            style: t10
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        $[19] = t7;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== activeFormats || $[22] !== applyFormatting || $[23] !== showFormattingTitle) {
        t12 = showFormattingTitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm mb-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_1)=>{
                            e_1.preventDefault();
                            applyFormatting("bold");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Bold",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 332,
                        columnNumber: 216
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 327,
                    columnNumber: 122
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_2)=>{
                            e_2.preventDefault();
                            applyFormatting("italic");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Italic",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 337,
                        columnNumber: 220
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 332,
                    columnNumber: 243
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_3)=>{
                            e_3.preventDefault();
                            applyFormatting("underline");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Underline",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 342,
                        columnNumber: 226
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 337,
                    columnNumber: 249
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_4)=>{
                            e_4.preventDefault();
                            applyFormatting("link");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Insert link",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 347,
                        columnNumber: 223
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 342,
                    columnNumber: 258
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 327,
            columnNumber: 34
        }, this);
        $[21] = activeFormats;
        $[22] = applyFormatting;
        $[23] = showFormattingTitle;
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    let t13;
    if ($[25] !== t11 || $[26] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 357,
            columnNumber: 11
        }, this);
        $[25] = t11;
        $[26] = t12;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== onUpdateGroup) {
        t14 = ({
            "SectionCard[<div>.onInput]": (e_5)=>onUpdateGroup({
                    description: e_5.currentTarget.innerHTML
                })
        })["SectionCard[<div>.onInput]"];
        $[28] = onUpdateGroup;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    let t16;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = ({
            "SectionCard[<div>.onFocus]": ()=>{
                setShowFormattingDescription(true);
                checkActiveFormats();
            }
        })["SectionCard[<div>.onFocus]"];
        t16 = ({
            "SectionCard[<div>.onBlur]": ()=>setTimeout({
                    "SectionCard[<div>.onBlur > setTimeout()]": ()=>setShowFormattingDescription(false)
                }["SectionCard[<div>.onBlur > setTimeout()]"], 200)
        })["SectionCard[<div>.onBlur]"];
        $[30] = t15;
        $[31] = t16;
    } else {
        t15 = $[30];
        t16 = $[31];
    }
    let t17;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = {
            outline: "none"
        };
        $[32] = t17;
    } else {
        t17 = $[32];
    }
    let t18;
    if ($[33] !== t14) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: descriptionInputRef,
            contentEditable: true,
            suppressContentEditableWarning: true,
            onInput: t14,
            onFocus: t15,
            onBlur: t16,
            onMouseUp: checkActiveFormats,
            onKeyUp: checkActiveFormats,
            className: "w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none pb-1 min-h-[24px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 cursor-text",
            "data-placeholder": "Section description (optional)",
            style: t17
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 407,
            columnNumber: 11
        }, this);
        $[33] = t14;
        $[34] = t18;
    } else {
        t18 = $[34];
    }
    let t19;
    if ($[35] !== activeFormats || $[36] !== applyFormatting || $[37] !== showFormattingDescription) {
        t19 = showFormattingDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg shadow-sm mt-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_6)=>{
                            e_6.preventDefault();
                            applyFormatting("bold");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Bold",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 420,
                        columnNumber: 216
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 415,
                    columnNumber: 128
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_7)=>{
                            e_7.preventDefault();
                            applyFormatting("italic");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Italic",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 425,
                        columnNumber: 220
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 420,
                    columnNumber: 243
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_8)=>{
                            e_8.preventDefault();
                            applyFormatting("underline");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Underline",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 430,
                        columnNumber: 226
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 425,
                    columnNumber: 249
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "SectionCard[<button>.onMouseDown]": (e_9)=>{
                            e_9.preventDefault();
                            applyFormatting("link");
                        }
                    }["SectionCard[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Insert link",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 435,
                        columnNumber: 223
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 430,
                    columnNumber: 258
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 415,
            columnNumber: 40
        }, this);
        $[35] = activeFormats;
        $[36] = applyFormatting;
        $[37] = showFormattingDescription;
        $[38] = t19;
    } else {
        t19 = $[38];
    }
    let t20;
    if ($[39] !== t18 || $[40] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 445,
            columnNumber: 11
        }, this);
        $[39] = t18;
        $[40] = t19;
        $[41] = t20;
    } else {
        t20 = $[41];
    }
    let t21;
    if ($[42] !== t13 || $[43] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1",
            children: [
                t13,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 454,
            columnNumber: 11
        }, this);
        $[42] = t13;
        $[43] = t20;
        $[44] = t21;
    } else {
        t21 = $[44];
    }
    let t22;
    if ($[45] !== groupIndex || $[46] !== onDeleteGroup) {
        t22 = groupIndex > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onDeleteGroup,
            className: "ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                size: 20
            }, void 0, false, {
                fileName: "[project]/components/SectionCard.tsx",
                lineNumber: 463,
                columnNumber: 172
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 463,
            columnNumber: 29
        }, this);
        $[45] = groupIndex;
        $[46] = onDeleteGroup;
        $[47] = t22;
    } else {
        t22 = $[47];
    }
    let t23;
    if ($[48] !== t21 || $[49] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between mb-4",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 472,
            columnNumber: 11
        }, this);
        $[48] = t21;
        $[49] = t22;
        $[50] = t23;
    } else {
        t23 = $[50];
    }
    let t24;
    if ($[51] !== onUpdateGroup) {
        t24 = ({
            "SectionCard[<input>.onChange]": (e_10)=>onUpdateGroup({
                    isRepeatable: e_10.target.checked
                })
        })["SectionCard[<input>.onChange]"];
        $[51] = onUpdateGroup;
        $[52] = t24;
    } else {
        t24 = $[52];
    }
    let t25;
    if ($[53] !== group.isRepeatable || $[54] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "flex items-center text-sm text-gray-600 cursor-pointer",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "checkbox",
                    checked: group.isRepeatable,
                    onChange: t24,
                    className: "mr-2 w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                }, void 0, false, {
                    fileName: "[project]/components/SectionCard.tsx",
                    lineNumber: 493,
                    columnNumber: 85
                }, this),
                "Repeatable section"
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 493,
            columnNumber: 11
        }, this);
        $[53] = group.isRepeatable;
        $[54] = t24;
        $[55] = t25;
    } else {
        t25 = $[55];
    }
    const t26 = groupIndex + 1;
    let t27;
    if ($[56] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                "After section ",
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 503,
            columnNumber: 11
        }, this);
        $[56] = t26;
        $[57] = t27;
    } else {
        t27 = $[57];
    }
    const t28 = group.navigationAfter || "next";
    let t29;
    if ($[58] !== onUpdateGroup) {
        t29 = ({
            "SectionCard[<select>.onChange]": (e_11)=>onUpdateGroup({
                    navigationAfter: e_11.target.value
                })
        })["SectionCard[<select>.onChange]"];
        $[58] = onUpdateGroup;
        $[59] = t29;
    } else {
        t29 = $[59];
    }
    let t30;
    if ($[60] !== isLastSection) {
        t30 = !isLastSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "next",
            children: "Continue to next section"
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 524,
            columnNumber: 29
        }, this);
        $[60] = isLastSection;
        $[61] = t30;
    } else {
        t30 = $[61];
    }
    let t31;
    if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "submit",
            children: "Submit form"
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 532,
            columnNumber: 11
        }, this);
        $[62] = t31;
    } else {
        t31 = $[62];
    }
    let t32;
    if ($[63] !== allGroups || $[64] !== groupIndex) {
        let t33;
        if ($[66] !== groupIndex) {
            t33 = ({
                "SectionCard[allGroups.map()]": (g, idx)=>idx !== groupIndex && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: g.key,
                        children: [
                            "Go to section ",
                            idx + 1
                        ]
                    }, g.key, true, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 542,
                        columnNumber: 75
                    }, this)
            })["SectionCard[allGroups.map()]"];
            $[66] = groupIndex;
            $[67] = t33;
        } else {
            t33 = $[67];
        }
        t32 = allGroups.map(t33);
        $[63] = allGroups;
        $[64] = groupIndex;
        $[65] = t32;
    } else {
        t32 = $[65];
    }
    let t33;
    if ($[68] !== t28 || $[69] !== t29 || $[70] !== t30 || $[71] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
            value: t28,
            onChange: t29,
            className: "px-3 py-1.5 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer",
            children: [
                t30,
                t31,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 558,
            columnNumber: 11
        }, this);
        $[68] = t28;
        $[69] = t29;
        $[70] = t30;
        $[71] = t32;
        $[72] = t33;
    } else {
        t33 = $[72];
    }
    let t34;
    if ($[73] !== t27 || $[74] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-3 border-t border-gray-200",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 text-sm text-gray-600",
                children: [
                    t27,
                    t33
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCard.tsx",
                lineNumber: 569,
                columnNumber: 58
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 569,
            columnNumber: 11
        }, this);
        $[73] = t27;
        $[74] = t33;
        $[75] = t34;
    } else {
        t34 = $[75];
    }
    let t35;
    if ($[76] !== t25 || $[77] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3",
            children: [
                t25,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 578,
            columnNumber: 11
        }, this);
        $[76] = t25;
        $[77] = t34;
        $[78] = t35;
    } else {
        t35 = $[78];
    }
    let t36;
    if ($[79] !== t23 || $[80] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-br from-white to-blue-50 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6",
            children: [
                t23,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 587,
            columnNumber: 11
        }, this);
        $[79] = t23;
        $[80] = t35;
        $[81] = t36;
    } else {
        t36 = $[81];
    }
    let t37;
    if ($[82] !== activeQuestionKey || $[83] !== group.fields || $[84] !== onActivateQuestion || $[85] !== onDeleteQuestion || $[86] !== onDuplicateQuestion || $[87] !== onUpdateQuestion) {
        let t38;
        if ($[89] !== activeQuestionKey || $[90] !== onActivateQuestion || $[91] !== onDeleteQuestion || $[92] !== onDuplicateQuestion || $[93] !== onUpdateQuestion) {
            t38 = ({
                "SectionCard[group.fields.map()]": (field, fieldIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        question: field,
                        index: fieldIndex,
                        isActive: activeQuestionKey === field.key,
                        onActivate: {
                            "SectionCard[group.fields.map() > <QuestionCard>.onActivate]": ()=>onActivateQuestion(field.key)
                        }["SectionCard[group.fields.map() > <QuestionCard>.onActivate]"],
                        onDeactivate: {
                            "SectionCard[group.fields.map() > <QuestionCard>.onDeactivate]": ()=>onActivateQuestion("")
                        }["SectionCard[group.fields.map() > <QuestionCard>.onDeactivate]"],
                        onUpdate: {
                            "SectionCard[group.fields.map() > <QuestionCard>.onUpdate]": (updates)=>onUpdateQuestion(fieldIndex, updates)
                        }["SectionCard[group.fields.map() > <QuestionCard>.onUpdate]"],
                        onDuplicate: {
                            "SectionCard[group.fields.map() > <QuestionCard>.onDuplicate]": ()=>onDuplicateQuestion(fieldIndex)
                        }["SectionCard[group.fields.map() > <QuestionCard>.onDuplicate]"],
                        onDelete: {
                            "SectionCard[group.fields.map() > <QuestionCard>.onDelete]": ()=>onDeleteQuestion(fieldIndex)
                        }["SectionCard[group.fields.map() > <QuestionCard>.onDelete]"]
                    }, field.key, false, {
                        fileName: "[project]/components/SectionCard.tsx",
                        lineNumber: 599,
                        columnNumber: 67
                    }, this)
            })["SectionCard[group.fields.map()]"];
            $[89] = activeQuestionKey;
            $[90] = onActivateQuestion;
            $[91] = onDeleteQuestion;
            $[92] = onDuplicateQuestion;
            $[93] = onUpdateQuestion;
            $[94] = t38;
        } else {
            t38 = $[94];
        }
        t37 = group.fields.map(t38);
        $[82] = activeQuestionKey;
        $[83] = group.fields;
        $[84] = onActivateQuestion;
        $[85] = onDeleteQuestion;
        $[86] = onDuplicateQuestion;
        $[87] = onUpdateQuestion;
        $[88] = t37;
    } else {
        t37 = $[88];
    }
    let t38;
    if ($[95] === Symbol.for("react.memo_cache_sentinel")) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
            size: 18
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 633,
            columnNumber: 11
        }, this);
        $[95] = t38;
    } else {
        t38 = $[95];
    }
    let t39;
    if ($[96] !== onAddQuestion) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onAddQuestion,
            className: "w-full py-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all text-sm font-medium flex items-center justify-center gap-2 cursor-pointer",
            children: [
                t38,
                "Add question"
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 640,
            columnNumber: 11
        }, this);
        $[96] = onAddQuestion;
        $[97] = t39;
    } else {
        t39 = $[97];
    }
    let t40;
    if ($[98] !== t36 || $[99] !== t37 || $[100] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3",
            children: [
                t36,
                t37,
                t39
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 648,
            columnNumber: 11
        }, this);
        $[98] = t36;
        $[99] = t37;
        $[100] = t39;
        $[101] = t40;
    } else {
        t40 = $[101];
    }
    let t41;
    if ($[102] === Symbol.for("react.memo_cache_sentinel")) {
        t41 = ({
            "SectionCard[<LinkModal>.onClose]": ()=>setShowLinkModal(false)
        })["SectionCard[<LinkModal>.onClose]"];
        $[102] = t41;
    } else {
        t41 = $[102];
    }
    let t42;
    if ($[103] !== handleInsertLink || $[104] !== selectedText || $[105] !== showLinkModal) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isOpen: showLinkModal,
            onClose: t41,
            onInsert: handleInsertLink,
            selectedText: selectedText
        }, void 0, false, {
            fileName: "[project]/components/SectionCard.tsx",
            lineNumber: 667,
            columnNumber: 11
        }, this);
        $[103] = handleInsertLink;
        $[104] = selectedText;
        $[105] = showLinkModal;
        $[106] = t42;
    } else {
        t42 = $[106];
    }
    let t43;
    if ($[107] !== t40 || $[108] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t40,
                t42
            ]
        }, void 0, true);
        $[107] = t40;
        $[108] = t42;
        $[109] = t43;
    } else {
        t43 = $[109];
    }
    return t43;
}
_s(SectionCard, "Jze3PqNfauaoH5N8dYNK5pgR/Nk=");
_c = SectionCard;
var _c;
__turbopack_context__.k.register(_c, "SectionCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FormHeader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FormHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bold.js [app-client] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/italic.js [app-client] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/underline.js [app-client] (ecmascript) <export default as Underline>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/link.js [app-client] (ecmascript) <export default as Link>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LinkModal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function FormHeader(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(57);
    if ($[0] !== "fad0b5ae85b04834f9f872a78ee9c550485e17ec30613c4ab48aec62d2e29aff") {
        for(let $i = 0; $i < 57; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "fad0b5ae85b04834f9f872a78ee9c550485e17ec30613c4ab48aec62d2e29aff";
    }
    const { title, description, onUpdateTitle, onUpdateDescription } = t0;
    const [showFormattingTitle, setShowFormattingTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showFormattingDescription, setShowFormattingDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = new Set();
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [activeFormats, setActiveFormats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [showLinkModal, setShowLinkModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedText, setSelectedText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentField, setCurrentField] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("title");
    const titleInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const descriptionInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t2;
    let t3;
    if ($[2] !== title) {
        t2 = ({
            "FormHeader[useEffect()]": ()=>{
                if (titleInputRef.current && titleInputRef.current.innerHTML !== title) {
                    titleInputRef.current.innerHTML = title;
                }
            }
        })["FormHeader[useEffect()]"];
        t3 = [
            title
        ];
        $[2] = title;
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t2, t3);
    let t4;
    let t5;
    if ($[5] !== description) {
        t4 = ({
            "FormHeader[useEffect()]": ()=>{
                if (descriptionInputRef.current && descriptionInputRef.current.innerHTML !== description) {
                    descriptionInputRef.current.innerHTML = description;
                }
            }
        })["FormHeader[useEffect()]"];
        t5 = [
            description
        ];
        $[5] = description;
        $[6] = t4;
        $[7] = t5;
    } else {
        t4 = $[6];
        t5 = $[7];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t4, t5);
    let t6;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "FormHeader[checkActiveFormats]": ()=>{
                const selection = window.getSelection();
                if (!selection || selection.rangeCount === 0) {
                    setActiveFormats(new Set());
                    return;
                }
                const formats = new Set();
                let node = selection.anchorNode;
                while(node && node !== titleInputRef.current && node !== descriptionInputRef.current){
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node;
                        const tagName = element.tagName.toLowerCase();
                        if (tagName === "b" || tagName === "strong") {
                            formats.add("bold");
                        }
                        if (tagName === "i" || tagName === "em") {
                            formats.add("italic");
                        }
                        if (tagName === "u") {
                            formats.add("underline");
                        }
                        if (tagName === "a") {
                            formats.add("link");
                        }
                    }
                    node = node.parentNode;
                }
                setActiveFormats(formats);
            }
        })["FormHeader[checkActiveFormats]"];
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    const checkActiveFormats = t6;
    let t7;
    if ($[9] !== activeFormats || $[10] !== onUpdateDescription || $[11] !== onUpdateTitle) {
        t7 = ({
            "FormHeader[applyFormatting]": (format)=>{
                const selection_0 = window.getSelection();
                if (!selection_0 || selection_0.rangeCount === 0) {
                    return;
                }
                const range = selection_0.getRangeAt(0);
                const isActive = activeFormats.has(format);
                if (isActive) {
                    let node_0 = selection_0.anchorNode;
                    while(node_0 && node_0 !== titleInputRef.current && node_0 !== descriptionInputRef.current){
                        if (node_0.nodeType === Node.ELEMENT_NODE) {
                            const element_0 = node_0;
                            const tagName_0 = element_0.tagName.toLowerCase();
                            let shouldUnwrap = false;
                            if (format === "bold" && (tagName_0 === "b" || tagName_0 === "strong")) {
                                shouldUnwrap = true;
                            }
                            if (format === "italic" && (tagName_0 === "i" || tagName_0 === "em")) {
                                shouldUnwrap = true;
                            }
                            if (format === "underline" && tagName_0 === "u") {
                                shouldUnwrap = true;
                            }
                            if (format === "link" && tagName_0 === "a") {
                                shouldUnwrap = true;
                            }
                            if (shouldUnwrap) {
                                const parent = element_0.parentNode;
                                if (parent) {
                                    while(element_0.firstChild){
                                        parent.insertBefore(element_0.firstChild, element_0);
                                    }
                                    parent.removeChild(element_0);
                                }
                                break;
                            }
                        }
                        node_0 = node_0.parentNode;
                    }
                } else {
                    if (range.collapsed && format !== "link") {
                        return;
                    }
                    if (format === "link") {
                        const text = range.toString();
                        setSelectedText(text);
                        setCurrentField(document.activeElement === titleInputRef.current ? "title" : "description");
                        setShowLinkModal(true);
                        return;
                    }
                    let element_1;
                    bb130: switch(format){
                        case "bold":
                            {
                                element_1 = document.createElement("b");
                                break bb130;
                            }
                        case "italic":
                            {
                                element_1 = document.createElement("i");
                                break bb130;
                            }
                        case "underline":
                            {
                                element_1 = document.createElement("u");
                                break bb130;
                            }
                        default:
                            {
                                return;
                            }
                    }
                    ;
                    try {
                        range.surroundContents(element_1);
                        selection_0.removeAllRanges();
                    } catch (t8) {
                        document.execCommand(format, false);
                    }
                }
                if (titleInputRef.current && document.activeElement === titleInputRef.current) {
                    onUpdateTitle(titleInputRef.current.innerHTML);
                }
                if (descriptionInputRef.current && document.activeElement === descriptionInputRef.current) {
                    onUpdateDescription(descriptionInputRef.current.innerHTML);
                }
                checkActiveFormats();
            }
        })["FormHeader[applyFormatting]"];
        $[9] = activeFormats;
        $[10] = onUpdateDescription;
        $[11] = onUpdateTitle;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    const applyFormatting = t7;
    let t8;
    if ($[13] !== currentField || $[14] !== onUpdateDescription || $[15] !== onUpdateTitle) {
        t8 = ({
            "FormHeader[handleInsertLink]": (text_0, url)=>{
                const element_2 = document.createElement("a");
                element_2.setAttribute("href", url);
                element_2.setAttribute("target", "_blank");
                element_2.setAttribute("rel", "noopener noreferrer");
                element_2.style.color = "#1a73e8";
                element_2.style.textDecoration = "underline";
                element_2.textContent = text_0;
                const ref = currentField === "title" ? titleInputRef : descriptionInputRef;
                if (ref.current) {
                    ref.current.focus();
                    const selection_1 = window.getSelection();
                    if (selection_1 && selection_1.rangeCount > 0) {
                        const range_0 = selection_1.getRangeAt(0);
                        range_0.deleteContents();
                        range_0.insertNode(element_2);
                        range_0.setStartAfter(element_2);
                        range_0.setEndAfter(element_2);
                        selection_1.removeAllRanges();
                        selection_1.addRange(range_0);
                    } else {
                        ref.current.appendChild(element_2);
                    }
                    if (currentField === "title") {
                        onUpdateTitle(ref.current.innerHTML);
                    } else {
                        onUpdateDescription(ref.current.innerHTML);
                    }
                }
            }
        })["FormHeader[handleInsertLink]"];
        $[13] = currentField;
        $[14] = onUpdateDescription;
        $[15] = onUpdateTitle;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    const handleInsertLink = t8;
    let t9;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-3 bg-gradient-to-r from-blue-500 to-blue-600 relative overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"
            }, void 0, false, {
                fileName: "[project]/components/FormHeader.tsx",
                lineNumber: 263,
                columnNumber: 99
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 263,
            columnNumber: 10
        }, this);
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== onUpdateTitle) {
        t10 = ({
            "FormHeader[<div>.onInput]": (e_0)=>onUpdateTitle(e_0.currentTarget.innerHTML)
        })["FormHeader[<div>.onInput]"];
        $[18] = onUpdateTitle;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    let t12;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "FormHeader[<div>.onFocus]": ()=>{
                setShowFormattingTitle(true);
                checkActiveFormats();
            }
        })["FormHeader[<div>.onFocus]"];
        t12 = ({
            "FormHeader[<div>.onBlur]": ()=>setTimeout({
                    "FormHeader[<div>.onBlur > setTimeout()]": ()=>setShowFormattingTitle(false)
                }["FormHeader[<div>.onBlur > setTimeout()]"], 200)
        })["FormHeader[<div>.onBlur]"];
        $[20] = t11;
        $[21] = t12;
    } else {
        t11 = $[20];
        t12 = $[21];
    }
    let t13;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = {
            outline: "none"
        };
        $[22] = t13;
    } else {
        t13 = $[22];
    }
    let t14;
    if ($[23] !== t10) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: titleInputRef,
            contentEditable: true,
            suppressContentEditableWarning: true,
            onInput: t10,
            onFocus: t11,
            onBlur: t12,
            onMouseUp: checkActiveFormats,
            onKeyUp: checkActiveFormats,
            className: "w-full text-[32px] font-semibold text-gray-800 bg-transparent border-b-2 border-transparent hover:border-b-2 hover:border-gray-200 focus:border-b-2 focus:border-blue-500 focus:outline-none pb-2 mb-3 min-h-[44px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 transition-all duration-200",
            "data-placeholder": "Untitled form",
            style: t13
        }, void 0, false, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 309,
            columnNumber: 11
        }, this);
        $[23] = t10;
        $[24] = t14;
    } else {
        t14 = $[24];
    }
    let t15;
    if ($[25] !== activeFormats || $[26] !== applyFormatting || $[27] !== showFormattingTitle) {
        t15 = showFormattingTitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mb-3 shadow-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_1)=>{
                            e_1.preventDefault();
                            applyFormatting("bold");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Bold",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 322,
                        columnNumber: 215
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 317,
                    columnNumber: 122
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_2)=>{
                            e_2.preventDefault();
                            applyFormatting("italic");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Italic",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 327,
                        columnNumber: 219
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 322,
                    columnNumber: 242
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_3)=>{
                            e_3.preventDefault();
                            applyFormatting("underline");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Underline",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 332,
                        columnNumber: 225
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 327,
                    columnNumber: 248
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_4)=>{
                            e_4.preventDefault();
                            applyFormatting("link");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Insert link",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 337,
                        columnNumber: 222
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 332,
                    columnNumber: 257
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 317,
            columnNumber: 34
        }, this);
        $[25] = activeFormats;
        $[26] = applyFormatting;
        $[27] = showFormattingTitle;
        $[28] = t15;
    } else {
        t15 = $[28];
    }
    let t16;
    if ($[29] !== t14 || $[30] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t14,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 347,
            columnNumber: 11
        }, this);
        $[29] = t14;
        $[30] = t15;
        $[31] = t16;
    } else {
        t16 = $[31];
    }
    let t17;
    if ($[32] !== onUpdateDescription) {
        t17 = ({
            "FormHeader[<div>.onInput]": (e_5)=>onUpdateDescription(e_5.currentTarget.innerHTML)
        })["FormHeader[<div>.onInput]"];
        $[32] = onUpdateDescription;
        $[33] = t17;
    } else {
        t17 = $[33];
    }
    let t18;
    let t19;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = ({
            "FormHeader[<div>.onFocus]": ()=>{
                setShowFormattingDescription(true);
                checkActiveFormats();
            }
        })["FormHeader[<div>.onFocus]"];
        t19 = ({
            "FormHeader[<div>.onBlur]": ()=>setTimeout({
                    "FormHeader[<div>.onBlur > setTimeout()]": ()=>setShowFormattingDescription(false)
                }["FormHeader[<div>.onBlur > setTimeout()]"], 200)
        })["FormHeader[<div>.onBlur]"];
        $[34] = t18;
        $[35] = t19;
    } else {
        t18 = $[34];
        t19 = $[35];
    }
    let t20;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = {
            outline: "none"
        };
        $[36] = t20;
    } else {
        t20 = $[36];
    }
    let t21;
    if ($[37] !== t17) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: descriptionInputRef,
            contentEditable: true,
            suppressContentEditableWarning: true,
            onInput: t17,
            onFocus: t18,
            onBlur: t19,
            onMouseUp: checkActiveFormats,
            onKeyUp: checkActiveFormats,
            className: "w-full text-sm text-gray-600 bg-transparent border-b border-transparent hover:border-b hover:border-gray-200 focus:border-b-2 focus:border-blue-500 focus:outline-none pb-1 min-h-[28px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 transition-all duration-200",
            "data-placeholder": "Form description",
            style: t20
        }, void 0, false, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 395,
            columnNumber: 11
        }, this);
        $[37] = t17;
        $[38] = t21;
    } else {
        t21 = $[38];
    }
    let t22;
    if ($[39] !== activeFormats || $[40] !== applyFormatting || $[41] !== showFormattingDescription) {
        t22 = showFormattingDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 px-3 py-2 bg-blue-50 rounded-lg mt-2 shadow-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_6)=>{
                            e_6.preventDefault();
                            applyFormatting("bold");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("bold") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Bold",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 408,
                        columnNumber: 215
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 403,
                    columnNumber: 128
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_7)=>{
                            e_7.preventDefault();
                            applyFormatting("italic");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("italic") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Italic",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 413,
                        columnNumber: 219
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 408,
                    columnNumber: 242
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_8)=>{
                            e_8.preventDefault();
                            applyFormatting("underline");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("underline") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Underline",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 418,
                        columnNumber: 225
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 413,
                    columnNumber: 248
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onMouseDown: {
                        "FormHeader[<button>.onMouseDown]": (e_9)=>{
                            e_9.preventDefault();
                            applyFormatting("link");
                        }
                    }["FormHeader[<button>.onMouseDown]"],
                    className: `p-2 rounded-lg transition-all duration-200 ${activeFormats.has("link") ? "bg-blue-500 text-white shadow-md" : "text-gray-600 hover:bg-white"}`,
                    title: "Insert link",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/FormHeader.tsx",
                        lineNumber: 423,
                        columnNumber: 222
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 418,
                    columnNumber: 257
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 403,
            columnNumber: 40
        }, this);
        $[39] = activeFormats;
        $[40] = applyFormatting;
        $[41] = showFormattingDescription;
        $[42] = t22;
    } else {
        t22 = $[42];
    }
    let t23;
    if ($[43] !== t21 || $[44] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 433,
            columnNumber: 11
        }, this);
        $[43] = t21;
        $[44] = t22;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    let t24;
    if ($[46] !== t16 || $[47] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl border-2 border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6",
                    children: [
                        t16,
                        t23
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/FormHeader.tsx",
                    lineNumber: 442,
                    columnNumber: 151
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 442,
            columnNumber: 11
        }, this);
        $[46] = t16;
        $[47] = t23;
        $[48] = t24;
    } else {
        t24 = $[48];
    }
    let t25;
    if ($[49] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = ({
            "FormHeader[<LinkModal>.onClose]": ()=>setShowLinkModal(false)
        })["FormHeader[<LinkModal>.onClose]"];
        $[49] = t25;
    } else {
        t25 = $[49];
    }
    let t26;
    if ($[50] !== handleInsertLink || $[51] !== selectedText || $[52] !== showLinkModal) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LinkModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isOpen: showLinkModal,
            onClose: t25,
            onInsert: handleInsertLink,
            selectedText: selectedText
        }, void 0, false, {
            fileName: "[project]/components/FormHeader.tsx",
            lineNumber: 460,
            columnNumber: 11
        }, this);
        $[50] = handleInsertLink;
        $[51] = selectedText;
        $[52] = showLinkModal;
        $[53] = t26;
    } else {
        t26 = $[53];
    }
    let t27;
    if ($[54] !== t24 || $[55] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t24,
                t26
            ]
        }, void 0, true);
        $[54] = t24;
        $[55] = t26;
        $[56] = t27;
    } else {
        t27 = $[56];
    }
    return t27;
}
_s(FormHeader, "TceYe6V5qRZpIHKoig0oiSTMZOU=");
_c = FormHeader;
var _c;
__turbopack_context__.k.register(_c, "FormHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FloatingToolbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FloatingToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/type.js [app-client] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/video.js [app-client] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3x3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/grid-3x3.js [app-client] (ecmascript) <export default as Grid3x3>");
'use client';
;
;
;
function FloatingToolbar(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(44);
    if ($[0] !== "ab883f587551d01ce826a149fe297cb8d4d944c59389c8c3f4d817e25a391b33") {
        for(let $i = 0; $i < 44; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ab883f587551d01ce826a149fe297cb8d4d944c59389c8c3f4d817e25a391b33";
    }
    const { onAddQuestion, onAddSection, onImport, onAddImage, onAddVideo, onAddTitle } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            left: "calc(50% + 385px + 24px)"
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== onAddQuestion) {
        t2 = ({
            "FloatingToolbar[<button>.onClick]": (e)=>{
                e.preventDefault();
                e.stopPropagation();
                onAddQuestion();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[2] = onAddQuestion;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 54,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== t2) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t2,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Add question",
            children: t3
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[5] = t2;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-gray-200 mx-2"
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== onImport) {
        t6 = ({
            "FloatingToolbar[<button>.onClick]": (e_0)=>{
                e_0.preventDefault();
                e_0.stopPropagation();
                onImport();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[8] = onImport;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t6) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t6,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Import questions",
            children: t7
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[11] = t6;
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-gray-200 mx-2"
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 105,
            columnNumber: 10
        }, this);
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== onAddTitle) {
        t10 = ({
            "FloatingToolbar[<button>.onClick]": (e_1)=>{
                e_1.preventDefault();
                e_1.stopPropagation();
                onAddTitle();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[14] = onAddTitle;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-6 h-6",
            fill: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"
            }, void 0, false, {
                fileName: "[project]/components/FloatingToolbar.tsx",
                lineNumber: 126,
                columnNumber: 76
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        $[16] = t11;
    } else {
        t11 = $[16];
    }
    let t12;
    if ($[17] !== t10) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t10,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Add title and description",
            children: t11
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 133,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-gray-200 mx-2"
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[19] = t13;
    } else {
        t13 = $[19];
    }
    let t14;
    if ($[20] !== onAddImage) {
        t14 = ({
            "FloatingToolbar[<button>.onClick]": (e_2)=>{
                e_2.preventDefault();
                e_2.stopPropagation();
                onAddImage();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[20] = onAddImage;
        $[21] = t14;
    } else {
        t14 = $[21];
    }
    let t15;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[22] = t15;
    } else {
        t15 = $[22];
    }
    let t16;
    if ($[23] !== t14) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t14,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Add image",
            children: t15
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 169,
            columnNumber: 11
        }, this);
        $[23] = t14;
        $[24] = t16;
    } else {
        t16 = $[24];
    }
    let t17;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-gray-200 mx-2"
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[25] = t17;
    } else {
        t17 = $[25];
    }
    let t18;
    if ($[26] !== onAddVideo) {
        t18 = ({
            "FloatingToolbar[<button>.onClick]": (e_3)=>{
                e_3.preventDefault();
                e_3.stopPropagation();
                onAddVideo();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[26] = onAddVideo;
        $[27] = t18;
    } else {
        t18 = $[27];
    }
    let t19;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 198,
            columnNumber: 11
        }, this);
        $[28] = t19;
    } else {
        t19 = $[28];
    }
    let t20;
    if ($[29] !== t18) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t18,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Add video",
            children: t19
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 205,
            columnNumber: 11
        }, this);
        $[29] = t18;
        $[30] = t20;
    } else {
        t20 = $[30];
    }
    let t21;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-gray-200 mx-2"
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 213,
            columnNumber: 11
        }, this);
        $[31] = t21;
    } else {
        t21 = $[31];
    }
    let t22;
    if ($[32] !== onAddSection) {
        t22 = ({
            "FloatingToolbar[<button>.onClick]": (e_4)=>{
                e_4.preventDefault();
                e_4.stopPropagation();
                onAddSection();
            }
        })["FloatingToolbar[<button>.onClick]"];
        $[32] = onAddSection;
        $[33] = t22;
    } else {
        t22 = $[33];
    }
    let t23;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3x3$3e$__["Grid3x3"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 234,
            columnNumber: 11
        }, this);
        $[34] = t23;
    } else {
        t23 = $[34];
    }
    let t24;
    if ($[35] !== t22) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t22,
            className: "p-3 text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer",
            title: "Add section",
            children: t23
        }, void 0, false, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[35] = t22;
        $[36] = t24;
    } else {
        t24 = $[36];
    }
    let t25;
    if ($[37] !== t12 || $[38] !== t16 || $[39] !== t20 || $[40] !== t24 || $[41] !== t4 || $[42] !== t8) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg border border-gray-300 p-1 flex flex-col gap-0 z-40",
            style: t1,
            children: [
                t4,
                t5,
                t8,
                t9,
                t12,
                t13,
                t16,
                t17,
                t20,
                t21,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/components/FloatingToolbar.tsx",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[37] = t12;
        $[38] = t16;
        $[39] = t20;
        $[40] = t24;
        $[41] = t4;
        $[42] = t8;
        $[43] = t25;
    } else {
        t25 = $[43];
    }
    return t25;
}
_c = FloatingToolbar;
var _c;
__turbopack_context__.k.register(_c, "FloatingToolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/utils/storage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearFormFromStorage",
    ()=>clearFormFromStorage,
    "clearResponsesFromStorage",
    ()=>clearResponsesFromStorage,
    "deleteResponseById",
    ()=>deleteResponseById,
    "exportResponsesToCsv",
    ()=>exportResponsesToCsv,
    "exportResponsesToJson",
    ()=>exportResponsesToJson,
    "getResponseById",
    ()=>getResponseById,
    "loadFormFromStorage",
    ()=>loadFormFromStorage,
    "loadResponsesFromStorage",
    ()=>loadResponsesFromStorage,
    "saveFormToStorage",
    ()=>saveFormToStorage,
    "saveResponseToStorage",
    ()=>saveResponseToStorage
]);
const FORM_BUILDER_KEY = 'saransa_form_builder_data';
const FORM_RESPONSES_KEY = 'saransa_form_responses';
const saveFormToStorage = (formData)=>{
    try {
        localStorage.setItem(FORM_BUILDER_KEY, JSON.stringify(formData));
        return true;
    } catch (error) {
        console.error('Error saving form to localStorage:', error);
        return false;
    }
};
const loadFormFromStorage = ()=>{
    try {
        const data = localStorage.getItem(FORM_BUILDER_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading form from localStorage:', error);
        return null;
    }
};
const clearFormFromStorage = ()=>{
    try {
        localStorage.removeItem(FORM_BUILDER_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing form from localStorage:', error);
        return false;
    }
};
const saveResponseToStorage = (response)=>{
    try {
        const existingResponses = loadResponsesFromStorage();
        const updatedResponses = [
            ...existingResponses,
            response
        ];
        localStorage.setItem(FORM_RESPONSES_KEY, JSON.stringify(updatedResponses));
        return true;
    } catch (error) {
        console.error('Error saving response to localStorage:', error);
        return false;
    }
};
const loadResponsesFromStorage = ()=>{
    try {
        const data = localStorage.getItem(FORM_RESPONSES_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error loading responses from localStorage:', error);
        return [];
    }
};
const clearResponsesFromStorage = ()=>{
    try {
        localStorage.removeItem(FORM_RESPONSES_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing responses from localStorage:', error);
        return false;
    }
};
const deleteResponseById = (id)=>{
    try {
        const responses = loadResponsesFromStorage();
        const updatedResponses = responses.filter((r)=>r.id !== id);
        localStorage.setItem(FORM_RESPONSES_KEY, JSON.stringify(updatedResponses));
        return true;
    } catch (error) {
        console.error('Error deleting response from localStorage:', error);
        return false;
    }
};
const getResponseById = (id)=>{
    try {
        const responses = loadResponsesFromStorage();
        return responses.find((r)=>r.id === id) || null;
    } catch (error) {
        console.error('Error getting response from localStorage:', error);
        return null;
    }
};
const exportResponsesToJson = ()=>{
    const responses = loadResponsesFromStorage();
    return JSON.stringify(responses, null, 2);
};
const exportResponsesToCsv = ()=>{
    const responses = loadResponsesFromStorage();
    if (responses.length === 0) return '';
    const allKeys = new Set();
    responses.forEach((response)=>{
        Object.keys(response.responses).forEach((key)=>allKeys.add(key));
    });
    const headers = [
        'ID',
        'Form Title',
        'Submitted At',
        ...Array.from(allKeys)
    ];
    const rows = responses.map((response)=>{
        const row = [
            response.id,
            response.formTitle,
            response.submittedAt,
            ...Array.from(allKeys).map((key)=>{
                const value = response.responses[key];
                if (Array.isArray(value)) return value.join('; ');
                if (typeof value === 'object') return JSON.stringify(value);
                return value || '';
            })
        ];
        return row.map((cell)=>`"${String(cell).replace(/"/g, '""')}"`).join(',');
    });
    return [
        headers.join(','),
        ...rows
    ].join('\n');
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SuccessModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SuccessModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
'use client';
;
;
;
function SuccessModal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "49f85b3079b8fcc9b3391a35df88821ae2182d854bb05906ca46824c977c505d") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "49f85b3079b8fcc9b3391a35df88821ae2182d854bb05906ca46824c977c505d";
    }
    const { isOpen, onClose, responseId } = t0;
    if (!isOpen) {
        return null;
    }
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-br from-blue-500 to-blue-600 p-8 flex justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-20 h-20 bg-white rounded-full flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    size: 48,
                    className: "text-blue-600",
                    strokeWidth: 3
                }, void 0, false, {
                    fileName: "[project]/components/SuccessModal.tsx",
                    lineNumber: 28,
                    columnNumber: 177
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SuccessModal.tsx",
                lineNumber: 28,
                columnNumber: 95
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 28,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    let t3;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl font-bold text-gray-800 mb-3",
            children: "Form Submitted Successfully!"
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600 mb-6",
            children: "Your response has been saved to localStorage."
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 37,
            columnNumber: 10
        }, this);
        $[2] = t2;
        $[3] = t3;
    } else {
        t2 = $[2];
        t3 = $[3];
    }
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-gray-500 mb-1",
            children: "Response ID"
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] !== responseId) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-50 rounded-lg p-4 mb-6",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-mono text-gray-800 break-all",
                    children: responseId
                }, void 0, false, {
                    fileName: "[project]/components/SuccessModal.tsx",
                    lineNumber: 53,
                    columnNumber: 62
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 53,
            columnNumber: 10
        }, this);
        $[5] = responseId;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== onClose) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl",
            children: "Close"
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[7] = onClose;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== t5 || $[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden",
            onClick: _SuccessModalDivOnClick,
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-8 text-center",
                    children: [
                        t2,
                        t3,
                        t5,
                        t6
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SuccessModal.tsx",
                    lineNumber: 69,
                    columnNumber: 134
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[9] = t5;
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== onClose || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-[100]",
            onClick: onClose,
            children: t7
        }, void 0, false, {
            fileName: "[project]/components/SuccessModal.tsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[12] = onClose;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    return t8;
}
_c = SuccessModal;
function _SuccessModalDivOnClick(e) {
    return e.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "SuccessModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ErrorModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ErrorModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
'use client';
;
;
;
function ErrorModal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(20);
    if ($[0] !== "ce22b939d16f2d070842774969933d73e5db8eebdc281620d43e23851177c465") {
        for(let $i = 0; $i < 20; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ce22b939d16f2d070842774969933d73e5db8eebdc281620d43e23851177c465";
    }
    const { isOpen, onClose, missingFields } = t0;
    if (!isOpen) {
        return null;
    }
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-br from-red-500 to-red-600 p-8 flex justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-20 h-20 bg-white rounded-full flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    size: 48,
                    className: "text-red-600",
                    strokeWidth: 3
                }, void 0, false, {
                    fileName: "[project]/components/ErrorModal.tsx",
                    lineNumber: 28,
                    columnNumber: 175
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ErrorModal.tsx",
                lineNumber: 28,
                columnNumber: 93
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 28,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl font-bold text-gray-800",
            children: "Required Fields Missing"
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 35,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            size: 24
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 42,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] !== onClose) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between mb-4",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onClose,
                    className: "p-1 text-gray-400 hover:text-gray-600 rounded",
                    children: t3
                }, void 0, false, {
                    fileName: "[project]/components/ErrorModal.tsx",
                    lineNumber: 49,
                    columnNumber: 69
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[4] = onClose;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600 mb-4",
            children: "Please fill in the following required fields:"
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== missingFields) {
        t6 = missingFields.map(_ErrorModalMissingFieldsMap);
        $[7] = missingFields;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-red-50 rounded-lg p-4 mb-6 max-h-60 overflow-y-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "space-y-2",
                children: t6
            }, void 0, false, {
                fileName: "[project]/components/ErrorModal.tsx",
                lineNumber: 72,
                columnNumber: 82
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[9] = t6;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== onClose) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "w-full px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl",
            children: "OK, I'll fill them"
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[11] = onClose;
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] !== t4 || $[14] !== t7 || $[15] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden",
            onClick: _ErrorModalDivOnClick,
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-8",
                    children: [
                        t4,
                        t5,
                        t7,
                        t8
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ErrorModal.tsx",
                    lineNumber: 88,
                    columnNumber: 132
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 88,
            columnNumber: 10
        }, this);
        $[13] = t4;
        $[14] = t7;
        $[15] = t8;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== onClose || $[18] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-[100]",
            onClick: onClose,
            children: t9
        }, void 0, false, {
            fileName: "[project]/components/ErrorModal.tsx",
            lineNumber: 98,
            columnNumber: 11
        }, this);
        $[17] = onClose;
        $[18] = t9;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    return t10;
}
_c = ErrorModal;
function _ErrorModalMissingFieldsMap(field, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-start gap-2 text-sm text-red-800",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-red-600 mt-0.5",
                children: "•"
            }, void 0, false, {
                fileName: "[project]/components/ErrorModal.tsx",
                lineNumber: 108,
                columnNumber: 82
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: field
            }, void 0, false, {
                fileName: "[project]/components/ErrorModal.tsx",
                lineNumber: 108,
                columnNumber: 128
            }, this)
        ]
    }, index, true, {
        fileName: "[project]/components/ErrorModal.tsx",
        lineNumber: 108,
        columnNumber: 10
    }, this);
}
function _ErrorModalDivOnClick(e) {
    return e.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "ErrorModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FormPreview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FormPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SuccessModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SuccessModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ErrorModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ErrorModal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const RenderFormattedText = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "86c78813e58d77f8ed5482a81243d49a13ab8a38b45738d3039552cb74da950b") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "86c78813e58d77f8ed5482a81243d49a13ab8a38b45738d3039552cb74da950b";
    }
    const { text, className } = t0;
    let t1;
    if ($[1] !== text) {
        t1 = {
            __html: text
        };
        $[1] = text;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== className || $[4] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: className,
            dangerouslySetInnerHTML: t1
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 35,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[3] = className;
        $[4] = t1;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
};
_c = RenderFormattedText;
const getYouTubeEmbedUrl = (url)=>{
    if (!url) return url;
    if (url.includes('youtube.com/embed/')) {
        return url;
    }
    const watchMatch = url.match(/[?&]v=([^&]+)/);
    if (watchMatch) {
        return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) {
        return `https://www.youtube.com/embed/${shortMatch[1]}`;
    }
    return url;
};
function FormPreview(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(91);
    if ($[0] !== "86c78813e58d77f8ed5482a81243d49a13ab8a38b45738d3039552cb74da950b") {
        for(let $i = 0; $i < 91; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "86c78813e58d77f8ed5482a81243d49a13ab8a38b45738d3039552cb74da950b";
    }
    const { formData, onClose } = t0;
    const [currentSectionIndex, setCurrentSectionIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {};
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [responses, setResponses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {};
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const [sectionInstances, setSectionInstances] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {};
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const [currentInstanceIndex, setCurrentInstanceIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t3);
    const [formKey, setFormKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showSuccessModal, setShowSuccessModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [submittedResponseId, setSubmittedResponseId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [showErrorModal, setShowErrorModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [];
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    const [missingFields, setMissingFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t4);
    const totalSections = formData.formData.length;
    const currentSection = formData.formData[currentSectionIndex];
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [];
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(_FormPreviewUseEffect, t5);
    const instanceIndex = currentInstanceIndex[currentSection.key] || 0;
    const totalInstances = sectionInstances[currentSection.key] || 1;
    const getAcceptedFileTypes = _FormPreviewGetAcceptedFileTypes;
    let t6;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "FormPreview[handleFileUpload]": async (e, field)=>{
                const files = Array.from(e.target.files || []);
                const maxFiles = field.fileConfig?.maxFiles || 1;
                const maxFileSize = (field.fileConfig?.maxFileSize || 10) * 1024 * 1024;
                if (files.length > maxFiles) {
                    alert(`You can only upload up to ${maxFiles} file(s)`);
                    return;
                }
                const oversizedFiles = files.filter({
                    "FormPreview[handleFileUpload > files.filter()]": (file)=>file.size > maxFileSize
                }["FormPreview[handleFileUpload > files.filter()]"]);
                if (oversizedFiles.length > 0) {
                    alert(`Some files exceed the maximum size of ${field.fileConfig?.maxFileSize || 10} MB`);
                    return;
                }
                if (field.fileConfig?.allowSpecificTypes && field.fileConfig.allowedTypes) {
                    const allowedExtensions = getAcceptedFileTypes(field.fileConfig.allowedTypes)?.split(",") || [];
                    const invalidFiles = files.filter({
                        "FormPreview[handleFileUpload > files.filter()]": (file_0)=>{
                            const extension = "." + file_0.name.split(".").pop()?.toLowerCase();
                            return !allowedExtensions.some({
                                "FormPreview[handleFileUpload > files.filter() > allowedExtensions.some()]": (ext)=>ext.includes(extension) || file_0.type.startsWith(ext.replace("/*", ""))
                            }["FormPreview[handleFileUpload > files.filter() > allowedExtensions.some()]"]);
                        }
                    }["FormPreview[handleFileUpload > files.filter()]"]);
                    if (invalidFiles.length > 0) {
                        alert("Some files have invalid types");
                        return;
                    }
                }
                const fileValues = await Promise.all(files.map(_FormPreviewHandleFileUploadFilesMap));
                setResponses({
                    "FormPreview[handleFileUpload > setResponses()]": (prev)=>({
                            ...prev,
                            [field.key]: fileValues
                        })
                }["FormPreview[handleFileUpload > setResponses()]"]);
                console.log("Files uploaded:", fileValues);
            }
        })["FormPreview[handleFileUpload]"];
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const handleFileUpload = t6;
    let handleNext;
    if ($[7] !== currentSection.navigationAfter || $[8] !== currentSectionIndex || $[9] !== formData.formData || $[10] !== formData.label || $[11] !== responses || $[12] !== sectionInstances || $[13] !== totalSections) {
        handleNext = ({
            "FormPreview[handleNext]": ()=>{
                const navigationAfter = currentSection.navigationAfter || "next";
                if (navigationAfter === "submit") {
                    handleSubmit();
                    return;
                }
                if (navigationAfter === "next") {
                    if (currentSectionIndex < totalSections - 1) {
                        setCurrentSectionIndex(currentSectionIndex + 1);
                    } else {
                        handleSubmit();
                    }
                } else {
                    const targetIndex = formData.formData.findIndex({
                        "FormPreview[handleNext > formData.formData.findIndex()]": (g)=>g.key === navigationAfter
                    }["FormPreview[handleNext > formData.formData.findIndex()]"]);
                    if (targetIndex !== -1) {
                        setCurrentSectionIndex(targetIndex);
                    }
                }
            }
        })["FormPreview[handleNext]"];
        const handleSubmit = {
            "FormPreview[handleSubmit]": ()=>{
                const missingFields_0 = [];
                formData.formData.forEach({
                    "FormPreview[handleSubmit > formData.formData.forEach()]": (group, groupIndex)=>{
                        group.fields.forEach({
                            "FormPreview[handleSubmit > formData.formData.forEach() > group.fields.forEach()]": (field_0)=>{
                                if (field_0.type === "title" || field_0.type === "image" || field_0.type === "video") {
                                    return;
                                }
                                if (field_0.isRequired) {
                                    if (group.isRepeatable) {
                                        const instances = sectionInstances[group.key] || 1;
                                        for(let i = 0; i < instances; i++){
                                            const fieldKey = `${field_0.key}-instance-${i}`;
                                            const value = responses[fieldKey];
                                            if (value === undefined || value === null || value === "" || Array.isArray(value) && value.length === 0) {
                                                missingFields_0.push(`${group.label || `Section ${groupIndex + 1}`}: ${field_0.label}`);
                                            }
                                        }
                                    } else {
                                        const fieldKey_0 = `${field_0.key}-instance-0`;
                                        const value_0 = responses[fieldKey_0];
                                        if (value_0 === undefined || value_0 === null || value_0 === "" || Array.isArray(value_0) && value_0.length === 0) {
                                            missingFields_0.push(`${group.label || `Section ${groupIndex + 1}`}: ${field_0.label}`);
                                        }
                                    }
                                }
                            }
                        }["FormPreview[handleSubmit > formData.formData.forEach() > group.fields.forEach()]"]);
                    }
                }["FormPreview[handleSubmit > formData.formData.forEach()]"]);
                if (missingFields_0.length > 0) {
                    setMissingFields(missingFields_0);
                    setShowErrorModal(true);
                    return;
                }
                const groupedResponse = {
                    label: formData.label,
                    formData: formData.formData.map({
                        "FormPreview[handleSubmit > formData.formData.map()]": (group_0)=>{
                            const fieldValues = {};
                            group_0.fields.forEach({
                                "FormPreview[handleSubmit > formData.formData.map() > group_0.fields.forEach()]": (field_1)=>{
                                    if (group_0.isRepeatable) {
                                        const instances_0 = sectionInstances[group_0.key] || 1;
                                        const instanceValues = [];
                                        for(let i_0 = 0; i_0 < instances_0; i_0++){
                                            const fieldKey_1 = `${field_1.key}-instance-${i_0}`;
                                            if (responses[fieldKey_1] !== undefined) {
                                                instanceValues.push(responses[fieldKey_1]);
                                            }
                                        }
                                        fieldValues[field_1.key] = {
                                            key: field_1.key,
                                            type: field_1.type,
                                            label: field_1.label,
                                            value: instanceValues.length > 0 ? instanceValues : null,
                                            isRequired: field_1.isRequired
                                        };
                                    } else {
                                        const fieldKey_2 = `${field_1.key}-instance-0`;
                                        fieldValues[field_1.key] = {
                                            key: field_1.key,
                                            type: field_1.type,
                                            label: field_1.label,
                                            value: responses[fieldKey_2] !== undefined ? responses[fieldKey_2] : null,
                                            isRequired: field_1.isRequired
                                        };
                                    }
                                }
                            }["FormPreview[handleSubmit > formData.formData.map() > group_0.fields.forEach()]"]);
                            return {
                                key: group_0.key,
                                type: group_0.type,
                                label: group_0.label,
                                value: fieldValues,
                                isRepeatable: group_0.isRepeatable
                            };
                        }
                    }["FormPreview[handleSubmit > formData.formData.map()]"])
                };
                const response = {
                    id: `response-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    formTitle: formData.label,
                    submittedAt: new Date().toISOString(),
                    responses: groupedResponse
                };
                const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveResponseToStorage"])(response);
                console.log("Form responses (grouped):", groupedResponse);
                console.log("Form responses (flat):", responses);
                if (saved) {
                    setSubmittedResponseId(response.id);
                    setShowSuccessModal(true);
                } else {
                    alert("Form submitted! However, there was an error saving to localStorage.\n\nCheck console for response data.");
                }
                setResponses({});
                setCurrentSectionIndex(0);
                setSectionInstances({});
                setCurrentInstanceIndex({});
                setFormKey(_FormPreviewHandleSubmitSetFormKey);
            }
        }["FormPreview[handleSubmit]"];
        $[7] = currentSection.navigationAfter;
        $[8] = currentSectionIndex;
        $[9] = formData.formData;
        $[10] = formData.label;
        $[11] = responses;
        $[12] = sectionInstances;
        $[13] = totalSections;
        $[14] = handleNext;
    } else {
        handleNext = $[14];
    }
    let t7;
    if ($[15] !== currentSection.key || $[16] !== totalInstances) {
        t7 = ({
            "FormPreview[handleAddInstance]": ()=>{
                const newCount = totalInstances + 1;
                setSectionInstances({
                    "FormPreview[handleAddInstance > setSectionInstances()]": (prev_1)=>({
                            ...prev_1,
                            [currentSection.key]: newCount
                        })
                }["FormPreview[handleAddInstance > setSectionInstances()]"]);
                setCurrentInstanceIndex({
                    "FormPreview[handleAddInstance > setCurrentInstanceIndex()]": (prev_2)=>({
                            ...prev_2,
                            [currentSection.key]: newCount - 1
                        })
                }["FormPreview[handleAddInstance > setCurrentInstanceIndex()]"]);
            }
        })["FormPreview[handleAddInstance]"];
        $[15] = currentSection.key;
        $[16] = totalInstances;
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    const handleAddInstance = t7;
    let t8;
    if ($[18] !== currentSection.key || $[19] !== instanceIndex || $[20] !== totalInstances) {
        t8 = ({
            "FormPreview[handleRemoveInstance]": (indexToRemove)=>{
                if (totalInstances <= 1) {
                    return;
                }
                const newCount_0 = totalInstances - 1;
                setSectionInstances({
                    "FormPreview[handleRemoveInstance > setSectionInstances()]": (prev_3)=>({
                            ...prev_3,
                            [currentSection.key]: newCount_0
                        })
                }["FormPreview[handleRemoveInstance > setSectionInstances()]"]);
                if (instanceIndex >= newCount_0) {
                    setCurrentInstanceIndex({
                        "FormPreview[handleRemoveInstance > setCurrentInstanceIndex()]": (prev_4)=>({
                                ...prev_4,
                                [currentSection.key]: newCount_0 - 1
                            })
                    }["FormPreview[handleRemoveInstance > setCurrentInstanceIndex()]"]);
                }
            }
        })["FormPreview[handleRemoveInstance]"];
        $[18] = currentSection.key;
        $[19] = instanceIndex;
        $[20] = totalInstances;
        $[21] = t8;
    } else {
        t8 = $[21];
    }
    const handleRemoveInstance = t8;
    let t9;
    if ($[22] !== currentSectionIndex) {
        t9 = ({
            "FormPreview[handleBack]": ()=>{
                if (currentSectionIndex > 0) {
                    setCurrentSectionIndex(currentSectionIndex - 1);
                }
            }
        })["FormPreview[handleBack]"];
        $[22] = currentSectionIndex;
        $[23] = t9;
    } else {
        t9 = $[23];
    }
    const handleBack = t9;
    const isFirstSection = currentSectionIndex === 0;
    const isLastSection = currentSectionIndex === totalSections - 1;
    const navigationAfter_0 = currentSection.navigationAfter || "next";
    const showSubmit = navigationAfter_0 === "submit" || navigationAfter_0 === "next" && isLastSection;
    let t10;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            size: 20
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 392,
            columnNumber: 11
        }, this);
        $[24] = t10;
    } else {
        t10 = $[24];
    }
    let t11;
    if ($[25] !== onClose) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "absolute -top-2 -right-2 p-2.5 bg-blue-500 text-white rounded-full shadow-2xl hover:shadow-red-500/50 hover:scale-110 transition-all duration-200 z-50 cursor-pointer",
            children: t10
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 399,
            columnNumber: 11
        }, this);
        $[25] = onClose;
        $[26] = t11;
    } else {
        t11 = $[26];
    }
    let t12;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 animate-gradient"
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 407,
            columnNumber: 11
        }, this);
        $[27] = t12;
    } else {
        t12 = $[27];
    }
    let t13;
    if ($[28] !== formData.label) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-4xl font-bold text-blue-600 mb-3",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                text: formData.label
            }, void 0, false, {
                fileName: "[project]/components/FormPreview.tsx",
                lineNumber: 414,
                columnNumber: 65
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 414,
            columnNumber: 11
        }, this);
        $[28] = formData.label;
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== formData.description) {
        t14 = formData.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-base text-gray-600 leading-relaxed",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                text: formData.description
            }, void 0, false, {
                fileName: "[project]/components/FormPreview.tsx",
                lineNumber: 422,
                columnNumber: 90
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 422,
            columnNumber: 35
        }, this);
        $[30] = formData.description;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] !== t13 || $[33] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl border-2 border-blue-200 p-8 mb-4 relative overflow-hidden",
            children: [
                t12,
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 430,
            columnNumber: 11
        }, this);
        $[32] = t13;
        $[33] = t14;
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    let t16;
    if ($[35] !== totalInstances) {
        t16 = Array.from({
            length: totalInstances
        });
        $[35] = totalInstances;
        $[36] = t16;
    } else {
        t16 = $[36];
    }
    let t17;
    if ($[37] !== currentSection.description || $[38] !== currentSection.fields || $[39] !== currentSection.isRepeatable || $[40] !== currentSection.key || $[41] !== currentSection.label || $[42] !== handleRemoveInstance || $[43] !== instanceIndex || $[44] !== responses || $[45] !== t16 || $[46] !== totalInstances) {
        t17 = t16.map({
            "FormPreview[(anonymous)()]": (_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                    children: [
                        currentSection.isRepeatable && totalInstances > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-lg border border-gray-200 p-4 mb-3",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-medium text-gray-700",
                                        children: [
                                            currentSection.label,
                                            " #",
                                            idx + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 450,
                                        columnNumber: 285
                                    }, this),
                                    idx === instanceIndex && idx > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "FormPreview[(anonymous)() > <button>.onClick]": ()=>handleRemoveInstance(idx)
                                        }["FormPreview[(anonymous)() > <button>.onClick]"],
                                        className: "text-sm text-red-600 hover:text-red-700",
                                        children: "Remove"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 450,
                                        columnNumber: 410
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormPreview.tsx",
                                lineNumber: 450,
                                columnNumber: 234
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/FormPreview.tsx",
                            lineNumber: 450,
                            columnNumber: 165
                        }, this),
                        (!currentSection.isRepeatable || idx === 0) && (currentSection.label || currentSection.description) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-white to-blue-50 rounded-2xl border-l-4 border-blue-500 p-6 mb-3",
                            children: [
                                currentSection.label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold text-blue-600 mb-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                        text: currentSection.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 452,
                                        columnNumber: 434
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/FormPreview.tsx",
                                    lineNumber: 452,
                                    columnNumber: 380
                                }, this),
                                currentSection.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base text-gray-600 leading-relaxed",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                        text: currentSection.description
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 452,
                                        columnNumber: 577
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/FormPreview.tsx",
                                    lineNumber: 452,
                                    columnNumber: 522
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/FormPreview.tsx",
                            lineNumber: 452,
                            columnNumber: 250
                        }, this),
                        currentSection.fields.map({
                            "FormPreview[(anonymous)() > currentSection.fields.map()]": (field_2)=>{
                                const fieldKey_3 = `${field_2.key}-instance-${idx}`;
                                if (field_2.type === "title") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gradient-to-br from-white to-blue-50 rounded-2xl border border-blue-200 shadow-lg p-6 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-2xl font-bold text-gray-800 mb-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                                    text: field_2.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 456,
                                                    columnNumber: 204
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 456,
                                                columnNumber: 150
                                            }, this),
                                            field_2.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                                    text: field_2.description
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 456,
                                                    columnNumber: 314
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 456,
                                                columnNumber: 277
                                            }, this)
                                        ]
                                    }, fieldKey_3, true, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 456,
                                        columnNumber: 22
                                    }, this);
                                }
                                if (field_2.type === "image") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-3",
                                        children: [
                                            field_2.label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-base font-medium text-gray-700 mb-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                                    text: field_2.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 459,
                                                    columnNumber: 241
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 459,
                                                columnNumber: 184
                                            }, this),
                                            field_2.mediaUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: field_2.mediaUrl,
                                                alt: "Form image",
                                                className: "w-full max-h-96 object-contain rounded-xl"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 459,
                                                columnNumber: 312
                                            }, this)
                                        ]
                                    }, fieldKey_3, true, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 459,
                                        columnNumber: 22
                                    }, this);
                                }
                                if (field_2.type === "video") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-3",
                                        children: [
                                            field_2.label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-base font-medium text-gray-700 mb-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                                    text: field_2.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 462,
                                                    columnNumber: 241
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 462,
                                                columnNumber: 184
                                            }, this),
                                            field_2.mediaUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "aspect-video bg-gray-100 rounded-xl overflow-hidden",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                                    src: getYouTubeEmbedUrl(field_2.mediaUrl),
                                                    className: "w-full h-full",
                                                    allowFullScreen: true,
                                                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 462,
                                                    columnNumber: 381
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 462,
                                                columnNumber: 312
                                            }, this)
                                        ]
                                    }, fieldKey_3, true, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 462,
                                        columnNumber: 22
                                    }, this);
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6 mb-3 ${idx !== instanceIndex ? "opacity-50" : ""}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-base font-medium text-gray-900 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderFormattedText, {
                                                        text: field_2.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 464,
                                                        columnNumber: 279
                                                    }, this),
                                                    field_2.isRequired && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-red-500 ml-1",
                                                        children: "*"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 464,
                                                        columnNumber: 346
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 464,
                                                columnNumber: 213
                                            }, this),
                                            field_2.inlineImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: field_2.inlineImage,
                                                    alt: "Question image",
                                                    className: "w-full max-h-64 object-contain rounded"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/FormPreview.tsx",
                                                    lineNumber: 464,
                                                    columnNumber: 445
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 464,
                                                columnNumber: 423
                                            }, this),
                                            field_2.type === "text" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_0)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_6)=>({
                                                                    ...prev_6,
                                                                    [fieldKey_3]: e_0.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200",
                                                placeholder: "Your answer"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 464,
                                                columnNumber: 585
                                            }, this),
                                            field_2.type === "textarea" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <textarea>.onChange]": (e_1)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <textarea>.onChange > setResponses()]": (prev_7)=>({
                                                                    ...prev_7,
                                                                    [fieldKey_3]: e_1.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <textarea>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <textarea>.onChange]"],
                                                className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 resize-none",
                                                rows: 4,
                                                placeholder: "Your answer"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 471,
                                                columnNumber: 327
                                            }, this),
                                            field_2.type === "number" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_2)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_8)=>({
                                                                    ...prev_8,
                                                                    [fieldKey_3]: e_2.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200",
                                                placeholder: "Your answer"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 478,
                                                columnNumber: 349
                                            }, this),
                                            field_2.type === "radio" && field_2.options && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    field_2.options.map({
                                                        "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map()]": (option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        type: "radio",
                                                                        name: fieldKey_3,
                                                                        value: option.value,
                                                                        checked: responses[fieldKey_3] === option.value,
                                                                        onChange: {
                                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange]": (e_3)=>setResponses({
                                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]": (prev_9)=>({
                                                                                            ...prev_9,
                                                                                            [fieldKey_3]: e_3.target.value
                                                                                        })
                                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]"])
                                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange]"],
                                                                        className: "w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 486,
                                                                        columnNumber: 258
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-base text-gray-700 group-hover:text-blue-700 transition-colors",
                                                                        children: option.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 493,
                                                                        columnNumber: 213
                                                                    }, this)
                                                                ]
                                                            }, option.value, true, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 486,
                                                                columnNumber: 115
                                                            }, this)
                                                    }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map()]"]),
                                                    field_2.hasOtherOption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "radio",
                                                                name: fieldKey_3,
                                                                value: "other",
                                                                checked: responses[fieldKey_3]?.startsWith?.("other:"),
                                                                onChange: {
                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_4)=>{
                                                                        if (e_4.target.checked) {
                                                                            setResponses({
                                                                                "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_10)=>({
                                                                                        ...prev_10,
                                                                                        [fieldKey_3]: "other:"
                                                                                    })
                                                                            }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"]);
                                                                        }
                                                                    }
                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                                className: "w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 494,
                                                                columnNumber: 257
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-base text-gray-700 mr-2 group-hover:text-blue-700 transition-colors",
                                                                children: "Other:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 505,
                                                                columnNumber: 187
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: responses[fieldKey_3]?.startsWith?.("other:") ? responses[fieldKey_3].substring(6) : "",
                                                                onChange: {
                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_5)=>setResponses({
                                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_11)=>({
                                                                                    ...prev_11,
                                                                                    [fieldKey_3]: "other:" + e_5.target.value
                                                                                })
                                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"])
                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                                placeholder: "Your answer",
                                                                className: "flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 505,
                                                                columnNumber: 291
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 494,
                                                        columnNumber: 133
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 485,
                                                columnNumber: 343
                                            }, this),
                                            field_2.type === "checkbox" && field_2.options && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    field_2.options.map({
                                                        "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map()]": (option_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        type: "checkbox",
                                                                        value: option_0.value,
                                                                        checked: Array.isArray(responses[fieldKey_3]) && responses[fieldKey_3].includes(option_0.value),
                                                                        onChange: {
                                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange]": (e_6)=>{
                                                                                const currentValues = Array.isArray(responses[fieldKey_3]) ? responses[fieldKey_3] : [];
                                                                                if (e_6.target.checked) {
                                                                                    setResponses({
                                                                                        "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]": (prev_12)=>({
                                                                                                ...prev_12,
                                                                                                [fieldKey_3]: [
                                                                                                    ...currentValues,
                                                                                                    option_0.value
                                                                                                ]
                                                                                            })
                                                                                    }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]"]);
                                                                                } else {
                                                                                    setResponses({
                                                                                        "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]": (prev_13)=>({
                                                                                                ...prev_13,
                                                                                                [fieldKey_3]: currentValues.filter({
                                                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses() > currentValues.filter()]": (v)=>v !== option_0.value
                                                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses() > currentValues.filter()]"])
                                                                                            })
                                                                                    }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange > setResponses()]"]);
                                                                                }
                                                                            }
                                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map() > <input>.onChange]"],
                                                                        className: "w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 513,
                                                                        columnNumber: 262
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-base text-gray-700 group-hover:text-blue-700 transition-colors",
                                                                        children: option_0.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 534,
                                                                        columnNumber: 221
                                                                    }, this)
                                                                ]
                                                            }, option_0.value, true, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 513,
                                                                columnNumber: 117
                                                            }, this)
                                                    }["FormPreview[(anonymous)() > currentSection.fields.map() > field_2.options.map()]"]),
                                                    field_2.hasOtherOption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition-all duration-200 group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "checkbox",
                                                                value: "other",
                                                                checked: Array.isArray(responses[fieldKey_3]) && responses[fieldKey_3].some(_FormPreviewAnonymousCurrentSectionFieldsMapAnonymous),
                                                                onChange: {
                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_7)=>{
                                                                        const currentValues_0 = Array.isArray(responses[fieldKey_3]) ? responses[fieldKey_3] : [];
                                                                        if (e_7.target.checked) {
                                                                            setResponses({
                                                                                "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_14)=>({
                                                                                        ...prev_14,
                                                                                        [fieldKey_3]: [
                                                                                            ...currentValues_0,
                                                                                            "other:"
                                                                                        ]
                                                                                    })
                                                                            }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"]);
                                                                        } else {
                                                                            setResponses({
                                                                                "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_15)=>({
                                                                                        ...prev_15,
                                                                                        [fieldKey_3]: currentValues_0.filter(_FormPreviewAnonymousCurrentSectionFieldsMapInputOnChangeSetResponsesCurrentValues_0Filter)
                                                                                    })
                                                                            }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"]);
                                                                        }
                                                                    }
                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                                className: "w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 535,
                                                                columnNumber: 257
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-base text-gray-700 mr-2 group-hover:text-blue-700 transition-colors",
                                                                children: "Other:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 554,
                                                                columnNumber: 195
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: (()=>{
                                                                    if (!Array.isArray(responses[fieldKey_3])) {
                                                                        return "";
                                                                    }
                                                                    const otherValue = responses[fieldKey_3].find(_FormPreviewAnonymousCurrentSectionFieldsMapAnonymousAnonymous);
                                                                    return otherValue ? otherValue.substring(6) : "";
                                                                })(),
                                                                onChange: {
                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_8)=>{
                                                                        const currentValues_1 = Array.isArray(responses[fieldKey_3]) ? responses[fieldKey_3] : [];
                                                                        const withoutOther = currentValues_1.filter(_FormPreviewAnonymousCurrentSectionFieldsMapInputOnChangeCurrentValues_1Filter);
                                                                        setResponses({
                                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_16)=>({
                                                                                    ...prev_16,
                                                                                    [fieldKey_3]: [
                                                                                        ...withoutOther,
                                                                                        "other:" + e_8.target.value
                                                                                    ]
                                                                                })
                                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"]);
                                                                    }
                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                                placeholder: "Your answer",
                                                                className: "flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all duration-200"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 554,
                                                                columnNumber: 299
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 535,
                                                        columnNumber: 133
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 512,
                                                columnNumber: 365
                                            }, this),
                                            field_2.type === "select" && field_2.options && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <select>.onChange]": (e_9)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <select>.onChange > setResponses()]": (prev_17)=>({
                                                                    ...prev_17,
                                                                    [fieldKey_3]: e_9.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <select>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <select>.onChange]"],
                                                className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 bg-white text-gray-700 cursor-pointer",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Choose"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 578,
                                                        columnNumber: 305
                                                    }, this),
                                                    field_2.options.map(_FormPreviewAnonymousCurrentSectionFieldsMapField_2OptionsMap)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 571,
                                                columnNumber: 363
                                            }, this),
                                            field_2.type === "date" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "date",
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_10)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_18)=>({
                                                                    ...prev_18,
                                                                    [fieldKey_3]: e_10.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                className: "px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 cursor-pointer"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 578,
                                                columnNumber: 459
                                            }, this),
                                            field_2.type === "time" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "time",
                                                value: responses[fieldKey_3] || "",
                                                onChange: {
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_11)=>setResponses({
                                                            "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]": (prev_19)=>({
                                                                    ...prev_19,
                                                                    [fieldKey_3]: e_11.target.value
                                                                })
                                                        }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange > setResponses()]"])
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                className: "px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 cursor-pointer"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 585,
                                                columnNumber: 305
                                            }, this),
                                            field_2.type === "file" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                id: `file-${fieldKey_3}`,
                                                                type: "file",
                                                                multiple: field_2.fileConfig && field_2.fileConfig.maxFiles > 1,
                                                                accept: field_2.fileConfig?.allowSpecificTypes ? getAcceptedFileTypes(field_2.fileConfig.allowedTypes) : undefined,
                                                                onChange: {
                                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]": (e_12)=>handleFileUpload(e_12, field_2)
                                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > <input>.onChange]"],
                                                                className: "hidden"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 592,
                                                                columnNumber: 358
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: `file-${fieldKey_3}`,
                                                                className: "inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-sm hover:shadow-lg hover:scale-105 cursor-pointer transition-all duration-200 font-medium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "w-4 h-4",
                                                                        fill: "none",
                                                                        stroke: "currentColor",
                                                                        viewBox: "0 0 24 24",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            strokeLinecap: "round",
                                                                            strokeLinejoin: "round",
                                                                            strokeWidth: 2,
                                                                            d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/FormPreview.tsx",
                                                                            lineNumber: 594,
                                                                            columnNumber: 456
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 594,
                                                                        columnNumber: 377
                                                                    }, this),
                                                                    "Add file"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 594,
                                                                columnNumber: 124
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 592,
                                                        columnNumber: 332
                                                    }, this),
                                                    field_2.fileConfig && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-2 text-xs text-gray-600 bg-blue-50 p-3 rounded-xl border border-blue-100",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5",
                                                                fill: "currentColor",
                                                                viewBox: "0 0 20 20",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    fillRule: "evenodd",
                                                                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                                                                    clipRule: "evenodd"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/FormPreview.tsx",
                                                                    lineNumber: 594,
                                                                    columnNumber: 877
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 594,
                                                                columnNumber: 777
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    field_2.fileConfig.allowSpecificTypes && field_2.fileConfig.allowedTypes && field_2.fileConfig.allowedTypes.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mb-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Allowed types:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                                lineNumber: 594,
                                                                                columnNumber: 1229
                                                                            }, this),
                                                                            " ",
                                                                            field_2.fileConfig.allowedTypes.join(", ")
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 594,
                                                                        columnNumber: 1209
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Maximum:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                                lineNumber: 594,
                                                                                columnNumber: 1333
                                                                            }, this),
                                                                            " ",
                                                                            field_2.fileConfig.maxFiles,
                                                                            " file(s), up to ",
                                                                            field_2.fileConfig.maxFileSize,
                                                                            " MB each"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/FormPreview.tsx",
                                                                        lineNumber: 594,
                                                                        columnNumber: 1330
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/FormPreview.tsx",
                                                                lineNumber: 594,
                                                                columnNumber: 1062
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/FormPreview.tsx",
                                                        lineNumber: 594,
                                                        columnNumber: 666
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 592,
                                                columnNumber: 305
                                            }, this),
                                            field_2.type === "scale" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-6 py-2",
                                                children: [
                                                    1,
                                                    2,
                                                    3,
                                                    4,
                                                    5
                                                ].map({
                                                    "FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)()]": (num)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "flex flex-col items-center gap-2 cursor-pointer group",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "radio",
                                                                    name: fieldKey_3,
                                                                    value: num,
                                                                    checked: responses[fieldKey_3] === num.toString(),
                                                                    onChange: {
                                                                        "FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)() > <input>.onChange]": (e_13)=>setResponses({
                                                                                "FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)() > <input>.onChange > setResponses()]": (prev_20)=>({
                                                                                        ...prev_20,
                                                                                        [fieldKey_3]: e_13.target.value
                                                                                    })
                                                                            }["FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)() > <input>.onChange > setResponses()]"])
                                                                    }["FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)() > <input>.onChange]"],
                                                                    className: "w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/FormPreview.tsx",
                                                                    lineNumber: 595,
                                                                    columnNumber: 187
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm text-gray-600 font-medium group-hover:text-blue-600 group-hover:scale-110 transition-all duration-200",
                                                                    children: num
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/FormPreview.tsx",
                                                                    lineNumber: 602,
                                                                    columnNumber: 205
                                                                }, this)
                                                            ]
                                                        }, num, true, {
                                                            fileName: "[project]/components/FormPreview.tsx",
                                                            lineNumber: 595,
                                                            columnNumber: 104
                                                        }, this)
                                                }["FormPreview[(anonymous)() > currentSection.fields.map() > (anonymous)()]"])
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormPreview.tsx",
                                                lineNumber: 594,
                                                columnNumber: 1517
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/FormPreview.tsx",
                                        lineNumber: 464,
                                        columnNumber: 208
                                    }, this)
                                }, fieldKey_3, false, {
                                    fileName: "[project]/components/FormPreview.tsx",
                                    lineNumber: 464,
                                    columnNumber: 20
                                }, this);
                            }
                        }["FormPreview[(anonymous)() > currentSection.fields.map()]"])
                    ]
                }, `${currentSection.key}-instance-${idx}`, true, {
                    fileName: "[project]/components/FormPreview.tsx",
                    lineNumber: 450,
                    columnNumber: 49
                }, this)
        }["FormPreview[(anonymous)()]"]);
        $[37] = currentSection.description;
        $[38] = currentSection.fields;
        $[39] = currentSection.isRepeatable;
        $[40] = currentSection.key;
        $[41] = currentSection.label;
        $[42] = handleRemoveInstance;
        $[43] = instanceIndex;
        $[44] = responses;
        $[45] = t16;
        $[46] = totalInstances;
        $[47] = t17;
    } else {
        t17 = $[47];
    }
    let t18;
    if ($[48] !== currentSection.isRepeatable || $[49] !== handleAddInstance || $[50] !== instanceIndex || $[51] !== totalInstances) {
        t18 = currentSection.isRepeatable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-50 rounded-2xl border border-blue-200 p-4 mb-3 shadow-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-gray-700 font-medium",
                            children: [
                                "Viewing instance ",
                                instanceIndex + 1,
                                " of ",
                                totalInstances
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/FormPreview.tsx",
                            lineNumber: 623,
                            columnNumber: 216
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/FormPreview.tsx",
                        lineNumber: 623,
                        columnNumber: 175
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleAddInstance,
                        className: "px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium cursor-pointer",
                        children: "+ Add more"
                    }, void 0, false, {
                        fileName: "[project]/components/FormPreview.tsx",
                        lineNumber: 623,
                        columnNumber: 337
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormPreview.tsx",
                lineNumber: 623,
                columnNumber: 124
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 623,
            columnNumber: 42
        }, this);
        $[48] = currentSection.isRepeatable;
        $[49] = handleAddInstance;
        $[50] = instanceIndex;
        $[51] = totalInstances;
        $[52] = t18;
    } else {
        t18 = $[52];
    }
    const t19 = `flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isFirstSection ? "text-gray-400 cursor-not-allowed bg-gray-100" : "text-blue-600 hover:bg-blue-50 border-2 border-blue-500 hover:scale-105 cursor-pointer"}`;
    let t20;
    if ($[53] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
            size: 18
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 635,
            columnNumber: 11
        }, this);
        $[53] = t20;
    } else {
        t20 = $[53];
    }
    let t21;
    if ($[54] !== handleBack || $[55] !== isFirstSection || $[56] !== t19) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleBack,
            disabled: isFirstSection,
            className: t19,
            children: [
                t20,
                "Back"
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 642,
            columnNumber: 11
        }, this);
        $[54] = handleBack;
        $[55] = isFirstSection;
        $[56] = t19;
        $[57] = t21;
    } else {
        t21 = $[57];
    }
    const t22 = showSubmit ? "Submit" : "Next";
    let t23;
    if ($[58] !== showSubmit) {
        t23 = !showSubmit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
            size: 18
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 653,
            columnNumber: 26
        }, this);
        $[58] = showSubmit;
        $[59] = t23;
    } else {
        t23 = $[59];
    }
    let t24;
    if ($[60] !== handleNext || $[61] !== t22 || $[62] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleNext,
            className: "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer bg-gradient-to-r from-blue-500 to-blue-600 text-white",
            children: [
                t22,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 661,
            columnNumber: 11
        }, this);
        $[60] = handleNext;
        $[61] = t22;
        $[62] = t23;
        $[63] = t24;
    } else {
        t24 = $[63];
    }
    let t25;
    if ($[64] !== t21 || $[65] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3",
            children: [
                t21,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 671,
            columnNumber: 11
        }, this);
        $[64] = t21;
        $[65] = t24;
        $[66] = t25;
    } else {
        t25 = $[66];
    }
    let t26;
    if ($[67] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "FormPreview[<button>.onClick]": ()=>{
                    setResponses({});
                    setSectionInstances({});
                    setCurrentInstanceIndex({});
                    setCurrentSectionIndex(0);
                    setFormKey(_FormPreviewButtonOnClickSetFormKey);
                }
            }["FormPreview[<button>.onClick]"],
            className: "text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline transition-all duration-200 cursor-pointer",
            children: "Clear form"
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 680,
            columnNumber: 11
        }, this);
        $[67] = t26;
    } else {
        t26 = $[67];
    }
    let t27;
    if ($[68] !== t25) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl border border-gray-200 p-5 shadow-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    t25,
                    t26
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormPreview.tsx",
                lineNumber: 695,
                columnNumber: 86
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 695,
            columnNumber: 11
        }, this);
        $[68] = t25;
        $[69] = t27;
    } else {
        t27 = $[69];
    }
    let t28;
    if ($[70] !== t11 || $[71] !== t15 || $[72] !== t17 || $[73] !== t18 || $[74] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[770px] mx-auto px-3 relative",
                children: [
                    t11,
                    t15,
                    t17,
                    t18,
                    t27
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormPreview.tsx",
                lineNumber: 703,
                columnNumber: 46
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 703,
            columnNumber: 11
        }, this);
        $[70] = t11;
        $[71] = t15;
        $[72] = t17;
        $[73] = t18;
        $[74] = t27;
        $[75] = t28;
    } else {
        t28 = $[75];
    }
    let t29;
    if ($[76] !== formKey || $[77] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 bg-gray-100 z-50 overflow-auto",
            children: t28
        }, formKey, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 715,
            columnNumber: 11
        }, this);
        $[76] = formKey;
        $[77] = t28;
        $[78] = t29;
    } else {
        t29 = $[78];
    }
    let t30;
    if ($[79] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = ({
            "FormPreview[<SuccessModal>.onClose]": ()=>setShowSuccessModal(false)
        })["FormPreview[<SuccessModal>.onClose]"];
        $[79] = t30;
    } else {
        t30 = $[79];
    }
    let t31;
    if ($[80] !== showSuccessModal || $[81] !== submittedResponseId) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SuccessModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isOpen: showSuccessModal,
            onClose: t30,
            responseId: submittedResponseId
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 733,
            columnNumber: 11
        }, this);
        $[80] = showSuccessModal;
        $[81] = submittedResponseId;
        $[82] = t31;
    } else {
        t31 = $[82];
    }
    let t32;
    if ($[83] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = ({
            "FormPreview[<ErrorModal>.onClose]": ()=>setShowErrorModal(false)
        })["FormPreview[<ErrorModal>.onClose]"];
        $[83] = t32;
    } else {
        t32 = $[83];
    }
    let t33;
    if ($[84] !== missingFields || $[85] !== showErrorModal) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ErrorModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isOpen: showErrorModal,
            onClose: t32,
            missingFields: missingFields
        }, void 0, false, {
            fileName: "[project]/components/FormPreview.tsx",
            lineNumber: 751,
            columnNumber: 11
        }, this);
        $[84] = missingFields;
        $[85] = showErrorModal;
        $[86] = t33;
    } else {
        t33 = $[86];
    }
    let t34;
    if ($[87] !== t29 || $[88] !== t31 || $[89] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t29,
                t31,
                t33
            ]
        }, void 0, true);
        $[87] = t29;
        $[88] = t31;
        $[89] = t33;
        $[90] = t34;
    } else {
        t34 = $[90];
    }
    return t34;
}
_s(FormPreview, "NX+ThDnR2lPQ1ld2z8S35vf9Hxc=");
_c1 = FormPreview;
function _FormPreviewButtonOnClickSetFormKey(prev_21) {
    return prev_21 + 1;
}
function _FormPreviewAnonymousCurrentSectionFieldsMapField_2OptionsMap(option_1) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: option_1.value,
        children: option_1.label
    }, option_1.value, false, {
        fileName: "[project]/components/FormPreview.tsx",
        lineNumber: 774,
        columnNumber: 10
    }, this);
}
function _FormPreviewAnonymousCurrentSectionFieldsMapInputOnChangeCurrentValues_1Filter(v_3) {
    return !v_3.startsWith("other:");
}
function _FormPreviewAnonymousCurrentSectionFieldsMapAnonymousAnonymous(v_2) {
    return typeof v_2 === "string" && v_2.startsWith("other:");
}
function _FormPreviewAnonymousCurrentSectionFieldsMapInputOnChangeSetResponsesCurrentValues_0Filter(v_1) {
    return !v_1.startsWith("other:");
}
function _FormPreviewAnonymousCurrentSectionFieldsMapAnonymous(v_0) {
    return typeof v_0 === "string" && v_0.startsWith("other:");
}
function _FormPreviewHandleSubmitSetFormKey(prev_0) {
    return prev_0 + 1;
}
async function _FormPreviewHandleFileUploadFilesMap(file_1) {
    const fileUrl = URL.createObjectURL(file_1);
    return {
        fileName: file_1.name,
        fileUrl,
        fileSize: file_1.size,
        mimeType: file_1.type
    };
}
function _FormPreviewGetAcceptedFileTypes(allowedTypes) {
    if (!allowedTypes || allowedTypes.length === 0) {
        return;
    }
    const typeMap = {
        "document": ".doc,.docx,.txt,.rtf",
        "spreadsheet": ".xls,.xlsx,.csv",
        "pdf": ".pdf",
        "presentation": ".ppt,.pptx",
        "drawing": ".svg,.ai",
        "image": "image/*",
        "video": "video/*",
        "audio": "audio/*"
    };
    return allowedTypes.map({
        "FormPreview[getAcceptedFileTypes > allowedTypes.map()]": (type)=>typeMap[type] || ""
    }["FormPreview[getAcceptedFileTypes > allowedTypes.map()]"]).filter(Boolean).join(",");
}
function _FormPreviewUseEffect() {
    document.body.style.overflow = "hidden";
    return _temp;
}
function _temp() {
    document.body.style.overflow = "unset";
}
var _c, _c1;
__turbopack_context__.k.register(_c, "RenderFormattedText");
__turbopack_context__.k.register(_c1, "FormPreview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/JsonPreview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>JsonPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function JsonPreview(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "c75397b4dd94f262f7be4c9164e3416c655fc4ff48167187aa4054d0e7683781") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c75397b4dd94f262f7be4c9164e3416c655fc4ff48167187aa4054d0e7683781";
    }
    const { formData } = t0;
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] !== formData) {
        t1 = JSON.stringify(formData, null, 2);
        $[1] = formData;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const jsonString = t1;
    let t2;
    if ($[3] !== formData.label || $[4] !== jsonString) {
        t2 = ({
            "JsonPreview[handleDownload]": ()=>{
                const blob = new Blob([
                    jsonString
                ], {
                    type: "application/json"
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${formData.label.toLowerCase().replace(/\s+/g, "-") || "form"}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }
        })["JsonPreview[handleDownload]"];
        $[3] = formData.label;
        $[4] = jsonString;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    const handleDownload = t2;
    let t3;
    if ($[6] !== jsonString) {
        t3 = ({
            "JsonPreview[handleCopy]": async ()=>{
                await navigator.clipboard.writeText(jsonString);
                setCopied(true);
                setTimeout({
                    "JsonPreview[handleCopy > setTimeout()]": ()=>setCopied(false)
                }["JsonPreview[handleCopy > setTimeout()]"], 2000);
            }
        })["JsonPreview[handleCopy]"];
        $[6] = jsonString;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    const handleCopy = t3;
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "font-semibold text-gray-800",
            children: "Form JSON"
        }, void 0, false, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 74,
            columnNumber: 10
        }, this);
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== copied) {
        t5 = copied ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    size: 16,
                    className: "text-green-600"
                }, void 0, false, {
                    fileName: "[project]/components/JsonPreview.tsx",
                    lineNumber: 81,
                    columnNumber: 21
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-medium",
                    children: "Copied!"
                }, void 0, false, {
                    fileName: "[project]/components/JsonPreview.tsx",
                    lineNumber: 81,
                    columnNumber: 67
                }, this)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/components/JsonPreview.tsx",
                    lineNumber: 81,
                    columnNumber: 119
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-medium",
                    children: "Copy"
                }, void 0, false, {
                    fileName: "[project]/components/JsonPreview.tsx",
                    lineNumber: 81,
                    columnNumber: 137
                }, this)
            ]
        }, void 0, true);
        $[9] = copied;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== handleCopy || $[12] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleCopy,
            className: "flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors text-sm",
            children: t5
        }, void 0, false, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[11] = handleCopy;
        $[12] = t5;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    let t8;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
            size: 16
        }, void 0, false, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 99,
            columnNumber: 10
        }, this);
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-medium",
            children: "Download"
        }, void 0, false, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 100,
            columnNumber: 10
        }, this);
        $[14] = t7;
        $[15] = t8;
    } else {
        t7 = $[14];
        t8 = $[15];
    }
    let t9;
    if ($[16] !== handleDownload) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleDownload,
            className: "flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors text-sm",
            children: [
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[16] = handleDownload;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== t6 || $[19] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-2",
            children: [
                t6,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 117,
            columnNumber: 11
        }, this);
        $[18] = t6;
        $[19] = t9;
        $[20] = t10;
    } else {
        t10 = $[20];
    }
    let t11;
    if ($[21] !== jsonString) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-50 rounded border border-gray-200 p-4 max-h-96 overflow-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                className: "text-xs font-mono text-gray-700 whitespace-pre-wrap",
                children: jsonString
            }, void 0, false, {
                fileName: "[project]/components/JsonPreview.tsx",
                lineNumber: 126,
                columnNumber: 97
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        $[21] = jsonString;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] !== t10 || $[24] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3",
            children: [
                t4,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/components/JsonPreview.tsx",
            lineNumber: 134,
            columnNumber: 11
        }, this);
        $[23] = t10;
        $[24] = t11;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    return t12;
}
_s(JsonPreview, "NE86rL3vg4NVcTTWDavsT0hUBJs=");
_c = JsonPreview;
var _c;
__turbopack_context__.k.register(_c, "JsonPreview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ResponsesViewer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResponsesViewer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$braces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileJson$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-braces.js [app-client] (ecmascript) <export default as FileJson>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-client] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/storage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ResponsesViewer({ onClose }) {
    _s();
    const [responses, setResponses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedResponse, setSelectedResponse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResponsesViewer.useEffect": ()=>{
            loadResponses();
        }
    }["ResponsesViewer.useEffect"], []);
    const loadResponses = ()=>{
        const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadResponsesFromStorage"])();
        setResponses(data);
    };
    const handleDelete = (id)=>{
        if (confirm('Are you sure you want to delete this response?')) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteResponseById"])(id);
            loadResponses();
            if (selectedResponse?.id === id) {
                setSelectedResponse(null);
            }
        }
    };
    const handleClearAll = ()=>{
        if (confirm('Are you sure you want to delete ALL responses? This cannot be undone.')) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearResponsesFromStorage"])();
            loadResponses();
            setSelectedResponse(null);
        }
    };
    const handleExportJson = ()=>{
        const json = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportResponsesToJson"])();
        const blob = new Blob([
            json
        ], {
            type: 'application/json'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `form-responses-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };
    const handleExportCsv = ()=>{
        const csv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportResponsesToCsv"])();
        const blob_0 = new Blob([
            csv
        ], {
            type: 'text/csv'
        });
        const url_0 = URL.createObjectURL(blob_0);
        const a_0 = document.createElement('a');
        a_0.href = url_0;
        a_0.download = `form-responses-${Date.now()}.csv`;
        a_0.click();
        URL.revokeObjectURL(url_0);
    };
    const formatDate = (isoString)=>{
        const date = new Date(isoString);
        return date.toLocaleString();
    };
    const renderResponseValue = (value)=>{
        if (Array.isArray(value)) {
            return value.join(', ');
        }
        if (typeof value === 'object' && value !== null) {
            return JSON.stringify(value, null, 2);
        }
        return String(value);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between p-6 border-b border-gray-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-semibold text-gray-800",
                                    children: "Form Responses"
                                }, void 0, false, {
                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-600 mt-1",
                                    children: [
                                        responses.length,
                                        " ",
                                        responses.length === 1 ? 'response' : 'responses',
                                        " saved in localStorage"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResponsesViewer.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                responses.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleExportJson,
                                            className: "flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700",
                                            title: "Export as JSON",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$braces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileJson$3e$__["FileJson"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 19
                                                }, this),
                                                "JSON"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleExportCsv,
                                            className: "flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700",
                                            title: "Export as CSV",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 91,
                                                    columnNumber: 19
                                                }, this),
                                                "CSV"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                            lineNumber: 90,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleClearAll,
                                            className: "flex items-center gap-2 px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700",
                                            title: "Clear all responses",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 19
                                                }, this),
                                                "Clear All"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                            lineNumber: 94,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClose,
                                    className: "p-2 text-gray-400 hover:text-gray-600 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 24
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 100,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResponsesViewer.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResponsesViewer.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-hidden flex",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-1/3 border-r border-gray-200 overflow-y-auto",
                            children: responses.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-8 text-center text-gray-500",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg mb-2",
                                        children: "No responses yet"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 110,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: "Responses will appear here when users submit the form"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 111,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResponsesViewer.tsx",
                                lineNumber: 109,
                                columnNumber: 39
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "divide-y divide-gray-200",
                                children: responses.map((response)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>setSelectedResponse(response),
                                        className: `p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedResponse?.id === response.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "font-medium text-gray-800 truncate",
                                                            children: response.formTitle
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                                            lineNumber: 116,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-gray-500 mt-1",
                                                            children: formatDate(response.submittedAt)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                                            lineNumber: 117,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-gray-400 mt-1 truncate",
                                                            children: [
                                                                "ID: ",
                                                                response.id
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                                            lineNumber: 118,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        handleDelete(response.id);
                                                    },
                                                    className: "p-1 text-gray-400 hover:text-red-600 rounded",
                                                    title: "Delete response",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                            lineNumber: 114,
                                            columnNumber: 21
                                        }, this)
                                    }, response.id, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 113,
                                        columnNumber: 44
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/ResponsesViewer.tsx",
                                lineNumber: 112,
                                columnNumber: 24
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/ResponsesViewer.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto p-6",
                            children: selectedResponse ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-xl font-semibold text-gray-800 mb-2",
                                                children: selectedResponse.formTitle
                                            }, void 0, false, {
                                                fileName: "[project]/components/ResponsesViewer.tsx",
                                                lineNumber: 134,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: [
                                                    "Submitted: ",
                                                    formatDate(selectedResponse.submittedAt)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ResponsesViewer.tsx",
                                                lineNumber: 135,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-400 mt-1",
                                                children: [
                                                    "Response ID: ",
                                                    selectedResponse.id
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ResponsesViewer.tsx",
                                                lineNumber: 136,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 133,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: Object.entries(selectedResponse.responses).map(([key, value_0])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-gray-50 rounded-lg p-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-medium text-gray-700 mb-2",
                                                        children: key
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-sm text-gray-900 whitespace-pre-wrap break-words",
                                                        children: renderResponseValue(value_0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, key, true, {
                                                fileName: "[project]/components/ResponsesViewer.tsx",
                                                lineNumber: 140,
                                                columnNumber: 87
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 139,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 pt-6 border-t border-gray-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                const json_0 = JSON.stringify(selectedResponse, null, 2);
                                                const blob_1 = new Blob([
                                                    json_0
                                                ], {
                                                    type: 'application/json'
                                                });
                                                const url_1 = URL.createObjectURL(blob_1);
                                                const a_1 = document.createElement('a');
                                                a_1.href = url_1;
                                                a_1.download = `response-${selectedResponse.id}.json`;
                                                a_1.click();
                                                URL.revokeObjectURL(url_1);
                                            },
                                            className: "flex items-center gap-2 px-4 py-2 text-sm bg-gray-600 text-white rounded hover:bg-gray-700",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 21
                                                }, this),
                                                "Download this response"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResponsesViewer.tsx",
                                            lineNumber: 149,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResponsesViewer.tsx",
                                        lineNumber: 148,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResponsesViewer.tsx",
                                lineNumber: 132,
                                columnNumber: 33
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center h-full text-gray-400",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Select a response to view details"
                                }, void 0, false, {
                                    fileName: "[project]/components/ResponsesViewer.tsx",
                                    lineNumber: 166,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ResponsesViewer.tsx",
                                lineNumber: 165,
                                columnNumber: 24
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/ResponsesViewer.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResponsesViewer.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ResponsesViewer.tsx",
            lineNumber: 75,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ResponsesViewer.tsx",
        lineNumber: 74,
        columnNumber: 10
    }, this);
}
_s(ResponsesViewer, "QEDZvvcbdsXuoOjFxBI6hn7EPnI=");
_c = ResponsesViewer;
var _c;
__turbopack_context__.k.register(_c, "ResponsesViewer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FormBuilder.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FormBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SectionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SectionCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FormHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FloatingToolbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormPreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FormPreview.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$JsonPreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/JsonPreview.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResponsesViewer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ResponsesViewer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/storage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
function formReducer(state, action) {
    switch(action.type){
        case 'UPDATE_FORM_INFO':
            return {
                ...state,
                ...action.payload
            };
        case 'ADD_GROUP':
            {
                const newGroup = {
                    key: `group-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    type: 'group',
                    label: `Section ${state.formData.length + 1}`,
                    description: '',
                    isRepeatable: false,
                    navigationAfter: 'next',
                    fields: []
                };
                return {
                    ...state,
                    formData: [
                        ...state.formData,
                        newGroup
                    ]
                };
            }
        case 'UPDATE_GROUP':
            {
                const updatedGroups = state.formData.map((group, index)=>index === action.payload.groupIndex ? {
                        ...group,
                        ...action.payload.updates
                    } : group);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'DELETE_GROUP':
            {
                const updatedGroups = state.formData.filter((_, index)=>index !== action.payload.groupIndex);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'ADD_QUESTION':
            {
                const newField = {
                    key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    type: 'radio',
                    label: '',
                    isRequired: false,
                    options: [
                        {
                            label: 'Option 1',
                            value: 'option_1'
                        }
                    ]
                };
                const updatedGroups = state.formData.map((group, index)=>index === action.payload.groupIndex ? {
                        ...group,
                        fields: [
                            ...group.fields,
                            newField
                        ]
                    } : group);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'UPDATE_QUESTION':
            {
                const updatedGroups = state.formData.map((group, gIndex)=>gIndex === action.payload.groupIndex ? {
                        ...group,
                        fields: group.fields.map((field, fIndex)=>fIndex === action.payload.fieldIndex ? {
                                ...field,
                                ...action.payload.updates
                            } : field)
                    } : group);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'DUPLICATE_QUESTION':
            {
                const group = state.formData[action.payload.groupIndex];
                const fieldToDuplicate = group.fields[action.payload.fieldIndex];
                const duplicatedField = {
                    ...fieldToDuplicate,
                    key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    options: fieldToDuplicate.options ? [
                        ...fieldToDuplicate.options
                    ] : undefined
                };
                const updatedGroups = state.formData.map((g, gIndex)=>gIndex === action.payload.groupIndex ? {
                        ...g,
                        fields: [
                            ...g.fields.slice(0, action.payload.fieldIndex + 1),
                            duplicatedField,
                            ...g.fields.slice(action.payload.fieldIndex + 1)
                        ]
                    } : g);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'DELETE_QUESTION':
            {
                const updatedGroups = state.formData.map((group, gIndex)=>gIndex === action.payload.groupIndex ? {
                        ...group,
                        fields: group.fields.filter((_, fIndex)=>fIndex !== action.payload.fieldIndex)
                    } : group);
                return {
                    ...state,
                    formData: updatedGroups
                };
            }
        case 'IMPORT_FORM':
            return action.payload;
        default:
            return state;
    }
}
const initialState = {
    label: 'Untitled form',
    description: '',
    formData: [
        {
            key: `group-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: 'group',
            label: '',
            description: '',
            isRepeatable: false,
            navigationAfter: 'next',
            fields: []
        }
    ]
};
function FormBuilder() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(82);
    if ($[0] !== "5da013e94314dc54443b393ec07db645c6751131e5c297fe00541747f98ac6e5") {
        for(let $i = 0; $i < 82; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "5da013e94314dc54443b393ec07db645c6751131e5c297fe00541747f98ac6e5";
    }
    const [formData, dispatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducer"])(formReducer, initialState);
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeQuestionKey, setActiveQuestionKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [showPreview, setShowPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showJsonModal, setShowJsonModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showImportModal, setShowImportModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showResponsesModal, setShowResponsesModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showMediaModal, setShowMediaModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mediaType, setMediaType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("image");
    const [mediaUrl, setMediaUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [uploadedMedia, setUploadedMedia] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "FormBuilder[useEffect()]": ()=>{
                const savedForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadFormFromStorage"])();
                if (savedForm) {
                    dispatch({
                        type: "IMPORT_FORM",
                        payload: savedForm
                    });
                }
                setIsHydrated(true);
            }
        })["FormBuilder[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    let t3;
    if ($[3] !== formData || $[4] !== isHydrated) {
        t2 = ({
            "FormBuilder[useEffect()]": ()=>{
                if (isHydrated) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveFormToStorage"])(formData);
                }
            }
        })["FormBuilder[useEffect()]"];
        t3 = [
            formData,
            isHydrated
        ];
        $[3] = formData;
        $[4] = isHydrated;
        $[5] = t2;
        $[6] = t3;
    } else {
        t2 = $[5];
        t3 = $[6];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "FormBuilder[handleAddGroup]": ()=>{
                dispatch({
                    type: "ADD_GROUP"
                });
            }
        })["FormBuilder[handleAddGroup]"];
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    const handleAddGroup = t4;
    let t5;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "FormBuilder[handleUpdateGroup]": (groupIndex, updates)=>{
                dispatch({
                    type: "UPDATE_GROUP",
                    payload: {
                        groupIndex,
                        updates
                    }
                });
            }
        })["FormBuilder[handleUpdateGroup]"];
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    const handleUpdateGroup = t5;
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "FormBuilder[handleDeleteGroup]": (groupIndex_0)=>{
                dispatch({
                    type: "DELETE_GROUP",
                    payload: {
                        groupIndex: groupIndex_0
                    }
                });
                setActiveQuestionKey("");
            }
        })["FormBuilder[handleDeleteGroup]"];
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    const handleDeleteGroup = t6;
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "FormBuilder[handleAddQuestion]": (groupIndex_1)=>{
                dispatch({
                    type: "ADD_QUESTION",
                    payload: {
                        groupIndex: groupIndex_1
                    }
                });
            }
        })["FormBuilder[handleAddQuestion]"];
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    const handleAddQuestion = t7;
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "FormBuilder[handleUpdateQuestion]": (groupIndex_2, fieldIndex, updates_0)=>{
                dispatch({
                    type: "UPDATE_QUESTION",
                    payload: {
                        groupIndex: groupIndex_2,
                        fieldIndex,
                        updates: updates_0
                    }
                });
            }
        })["FormBuilder[handleUpdateQuestion]"];
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    const handleUpdateQuestion = t8;
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = ({
            "FormBuilder[handleDuplicateQuestion]": (groupIndex_3, fieldIndex_0)=>{
                dispatch({
                    type: "DUPLICATE_QUESTION",
                    payload: {
                        groupIndex: groupIndex_3,
                        fieldIndex: fieldIndex_0
                    }
                });
            }
        })["FormBuilder[handleDuplicateQuestion]"];
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    const handleDuplicateQuestion = t9;
    let t10;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = ({
            "FormBuilder[handleDeleteQuestion]": (groupIndex_4, fieldIndex_1)=>{
                dispatch({
                    type: "DELETE_QUESTION",
                    payload: {
                        groupIndex: groupIndex_4,
                        fieldIndex: fieldIndex_1
                    }
                });
                setActiveQuestionKey("");
            }
        })["FormBuilder[handleDeleteQuestion]"];
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    const handleDeleteQuestion = t10;
    let t11;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "FormBuilder[handleImport]": (data)=>{
                dispatch({
                    type: "IMPORT_FORM",
                    payload: data
                });
                setActiveQuestionKey("");
            }
        })["FormBuilder[handleImport]"];
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    const handleImport = t11;
    let t12;
    if ($[15] !== uploadedMedia) {
        t12 = ({
            "FormBuilder[handleMediaUpload]": (e)=>{
                const file = e.target.files?.[0];
                if (file) {
                    if (uploadedMedia && uploadedMedia.startsWith("blob:")) {
                        URL.revokeObjectURL(uploadedMedia);
                    }
                    const blobUrl = URL.createObjectURL(file);
                    setUploadedMedia(blobUrl);
                }
            }
        })["FormBuilder[handleMediaUpload]"];
        $[15] = uploadedMedia;
        $[16] = t12;
    } else {
        t12 = $[16];
    }
    const handleMediaUpload = t12;
    let t13;
    if ($[17] !== formData.formData || $[18] !== mediaType || $[19] !== mediaUrl || $[20] !== uploadedMedia) {
        t13 = ({
            "FormBuilder[handleAddMedia]": ()=>{
                if ((mediaUrl || uploadedMedia) && formData.formData.length > 0) {
                    const lastGroupIndex = formData.formData.length - 1;
                    const newField = {
                        key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                        type: mediaType,
                        label: "",
                        mediaUrl: mediaUrl || uploadedMedia || "",
                        isRequired: false
                    };
                    dispatch({
                        type: "UPDATE_GROUP",
                        payload: {
                            groupIndex: lastGroupIndex,
                            updates: {
                                fields: [
                                    ...formData.formData[lastGroupIndex].fields,
                                    newField
                                ]
                            }
                        }
                    });
                    setShowMediaModal(false);
                    setMediaUrl("");
                    setUploadedMedia(null);
                }
            }
        })["FormBuilder[handleAddMedia]"];
        $[17] = formData.formData;
        $[18] = mediaType;
        $[19] = mediaUrl;
        $[20] = uploadedMedia;
        $[21] = t13;
    } else {
        t13 = $[21];
    }
    const handleAddMedia = t13;
    let t14;
    let t15;
    if ($[22] !== uploadedMedia) {
        t14 = ({
            "FormBuilder[useEffect()]": ()=>()=>{
                    if (uploadedMedia && uploadedMedia.startsWith("blob:")) {
                        URL.revokeObjectURL(uploadedMedia);
                    }
                }
        })["FormBuilder[useEffect()]"];
        t15 = [
            uploadedMedia
        ];
        $[22] = uploadedMedia;
        $[23] = t14;
        $[24] = t15;
    } else {
        t14 = $[23];
        t15 = $[24];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect(t14, t15);
    let t16;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-10 h-10 bg-blue-600 rounded flex items-center justify-center flex-shrink-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "w-6 h-6 text-white",
                fill: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"
                }, void 0, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 466,
                    columnNumber: 181
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 466,
                columnNumber: 105
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 466,
            columnNumber: 11
        }, this);
        $[25] = t16;
    } else {
        t16 = $[25];
    }
    let t17;
    let t18;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm text-gray-500 whitespace-nowrap",
            children: "Saransa Form Builder"
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 474,
            columnNumber: 11
        }, this);
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-300",
            children: "|"
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 475,
            columnNumber: 11
        }, this);
        $[26] = t17;
        $[27] = t18;
    } else {
        t17 = $[26];
        t18 = $[27];
    }
    let t19;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = ({
            "FormBuilder[<input>.onChange]": (e_0)=>dispatch({
                    type: "UPDATE_FORM_INFO",
                    payload: {
                        label: e_0.target.value
                    }
                })
        })["FormBuilder[<input>.onChange]"];
        $[28] = t19;
    } else {
        t19 = $[28];
    }
    let t20;
    if ($[29] !== formData.label) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 flex-1 min-w-0",
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 min-w-0 flex-1",
                    children: [
                        t17,
                        t18,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: formData.label,
                            onChange: t19,
                            className: "text-base font-normal text-gray-800 bg-transparent border-none focus:outline-none flex-1 min-w-0 truncate",
                            placeholder: "Untitled form",
                            title: formData.label
                        }, void 0, false, {
                            fileName: "[project]/components/FormBuilder.tsx",
                            lineNumber: 498,
                            columnNumber: 138
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 498,
                    columnNumber: 72
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 498,
            columnNumber: 11
        }, this);
        $[29] = formData.label;
        $[30] = t20;
    } else {
        t20 = $[30];
    }
    let t21;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 flex-shrink-0 ml-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "FormBuilder[<button>.onClick]": ()=>setShowPreview(true)
                    }["FormBuilder[<button>.onClick]"],
                    className: "px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded font-medium",
                    children: "Preview"
                }, void 0, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 506,
                    columnNumber: 71
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "FormBuilder[<button>.onClick]": ()=>setShowResponsesModal(true)
                    }["FormBuilder[<button>.onClick]"],
                    className: "px-4 py-2 text-sm text-green-600 hover:bg-green-50 rounded font-medium",
                    children: "Responses"
                }, void 0, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 508,
                    columnNumber: 140
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "FormBuilder[<button>.onClick]": ()=>setShowJsonModal(true)
                    }["FormBuilder[<button>.onClick]"],
                    className: "px-6 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded font-medium",
                    children: "Send"
                }, void 0, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 510,
                    columnNumber: 144
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 506,
            columnNumber: 11
        }, this);
        $[31] = t21;
    } else {
        t21 = $[31];
    }
    let t22;
    if ($[32] !== t20) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white border-b border-gray-200",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[770px] mx-auto px-3 py-3 flex items-center justify-between",
                children: [
                    t20,
                    t21
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 519,
                columnNumber: 62
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 519,
            columnNumber: 11
        }, this);
        $[32] = t20;
        $[33] = t22;
    } else {
        t22 = $[33];
    }
    const t23 = formData.description || "";
    let t24;
    let t25;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = ({
            "FormBuilder[<FormHeader>.onUpdateTitle]": (label)=>dispatch({
                    type: "UPDATE_FORM_INFO",
                    payload: {
                        label
                    }
                })
        })["FormBuilder[<FormHeader>.onUpdateTitle]"];
        t25 = ({
            "FormBuilder[<FormHeader>.onUpdateDescription]": (description)=>dispatch({
                    type: "UPDATE_FORM_INFO",
                    payload: {
                        description
                    }
                })
        })["FormBuilder[<FormHeader>.onUpdateDescription]"];
        $[34] = t24;
        $[35] = t25;
    } else {
        t24 = $[34];
        t25 = $[35];
    }
    let t26;
    if ($[36] !== formData.label || $[37] !== t23) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            title: formData.label,
            description: t23,
            onUpdateTitle: t24,
            onUpdateDescription: t25
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 553,
            columnNumber: 11
        }, this);
        $[36] = formData.label;
        $[37] = t23;
        $[38] = t26;
    } else {
        t26 = $[38];
    }
    let t27;
    if ($[39] !== activeQuestionKey || $[40] !== formData.formData) {
        t27 = formData.formData.map({
            "FormBuilder[formData.formData.map()]": (group, groupIndex_5)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SectionCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    group: group,
                    groupIndex: groupIndex_5,
                    totalSections: formData.formData.length,
                    allGroups: formData.formData,
                    activeQuestionKey: activeQuestionKey,
                    onUpdateGroup: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onUpdateGroup]": (updates_1)=>handleUpdateGroup(groupIndex_5, updates_1)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onUpdateGroup]"],
                    onDeleteGroup: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onDeleteGroup]": ()=>handleDeleteGroup(groupIndex_5)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onDeleteGroup]"],
                    onAddQuestion: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onAddQuestion]": ()=>handleAddQuestion(groupIndex_5)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onAddQuestion]"],
                    onUpdateQuestion: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onUpdateQuestion]": (fieldIndex_2, updates_2)=>handleUpdateQuestion(groupIndex_5, fieldIndex_2, updates_2)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onUpdateQuestion]"],
                    onDuplicateQuestion: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onDuplicateQuestion]": (fieldIndex_3)=>handleDuplicateQuestion(groupIndex_5, fieldIndex_3)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onDuplicateQuestion]"],
                    onDeleteQuestion: {
                        "FormBuilder[formData.formData.map() > <SectionCard>.onDeleteQuestion]": (fieldIndex_4)=>handleDeleteQuestion(groupIndex_5, fieldIndex_4)
                    }["FormBuilder[formData.formData.map() > <SectionCard>.onDeleteQuestion]"],
                    onActivateQuestion: setActiveQuestionKey
                }, group.key, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 563,
                    columnNumber: 72
                }, this)
        }["FormBuilder[formData.formData.map()]"]);
        $[39] = activeQuestionKey;
        $[40] = formData.formData;
        $[41] = t27;
    } else {
        t27 = $[41];
    }
    let t28;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleAddGroup,
            className: "w-full py-4 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 font-medium",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                    size: 20
                }, void 0, false, {
                    fileName: "[project]/components/FormBuilder.tsx",
                    lineNumber: 585,
                    columnNumber: 230
                }, this),
                "Add section"
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 585,
            columnNumber: 11
        }, this);
        $[42] = t28;
    } else {
        t28 = $[42];
    }
    let t29;
    if ($[43] !== t26 || $[44] !== t27) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[770px] mx-auto py-3 px-3",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    t26,
                    t27,
                    t28
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 592,
                columnNumber: 60
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 592,
            columnNumber: 11
        }, this);
        $[43] = t26;
        $[44] = t27;
        $[45] = t29;
    } else {
        t29 = $[45];
    }
    let t30;
    if ($[46] !== formData.formData.length) {
        t30 = ({
            "FormBuilder[<FloatingToolbar>.onAddQuestion]": ()=>formData.formData.length > 0 && handleAddQuestion(formData.formData.length - 1)
        })["FormBuilder[<FloatingToolbar>.onAddQuestion]"];
        $[46] = formData.formData.length;
        $[47] = t30;
    } else {
        t30 = $[47];
    }
    let t31;
    let t32;
    let t33;
    if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = ({
            "FormBuilder[<FloatingToolbar>.onImport]": ()=>setShowImportModal(true)
        })["FormBuilder[<FloatingToolbar>.onImport]"];
        t32 = ({
            "FormBuilder[<FloatingToolbar>.onAddImage]": ()=>{
                setMediaType("image");
                setShowMediaModal(true);
            }
        })["FormBuilder[<FloatingToolbar>.onAddImage]"];
        t33 = ({
            "FormBuilder[<FloatingToolbar>.onAddVideo]": ()=>{
                setMediaType("video");
                setShowMediaModal(true);
            }
        })["FormBuilder[<FloatingToolbar>.onAddVideo]"];
        $[48] = t31;
        $[49] = t32;
        $[50] = t33;
    } else {
        t31 = $[48];
        t32 = $[49];
        t33 = $[50];
    }
    let t34;
    if ($[51] !== formData.formData) {
        t34 = ({
            "FormBuilder[<FloatingToolbar>.onAddTitle]": ()=>{
                if (formData.formData.length > 0) {
                    const lastGroupIndex_0 = formData.formData.length - 1;
                    const newField_0 = {
                        key: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                        type: "title",
                        label: "Untitled Title",
                        description: "Description (optional)",
                        isRequired: false
                    };
                    dispatch({
                        type: "UPDATE_GROUP",
                        payload: {
                            groupIndex: lastGroupIndex_0,
                            updates: {
                                fields: [
                                    ...formData.formData[lastGroupIndex_0].fields,
                                    newField_0
                                ]
                            }
                        }
                    });
                }
            }
        })["FormBuilder[<FloatingToolbar>.onAddTitle]"];
        $[51] = formData.formData;
        $[52] = t34;
    } else {
        t34 = $[52];
    }
    let t35;
    if ($[53] !== t30 || $[54] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onAddQuestion: t30,
            onAddSection: handleAddGroup,
            onImport: t31,
            onAddImage: t32,
            onAddVideo: t33,
            onAddTitle: t34
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 668,
            columnNumber: 11
        }, this);
        $[53] = t30;
        $[54] = t34;
        $[55] = t35;
    } else {
        t35 = $[55];
    }
    let t36;
    if ($[56] !== formData || $[57] !== showPreview) {
        t36 = showPreview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormPreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            formData: formData,
            onClose: {
                "FormBuilder[<FormPreview>.onClose]": ()=>setShowPreview(false)
            }["FormBuilder[<FormPreview>.onClose]"]
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 677,
            columnNumber: 26
        }, this);
        $[56] = formData;
        $[57] = showPreview;
        $[58] = t36;
    } else {
        t36 = $[58];
    }
    let t37;
    if ($[59] !== showResponsesModal) {
        t37 = showResponsesModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResponsesViewer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onClose: {
                "FormBuilder[<ResponsesViewer>.onClose]": ()=>setShowResponsesModal(false)
            }["FormBuilder[<ResponsesViewer>.onClose]"]
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 688,
            columnNumber: 33
        }, this);
        $[59] = showResponsesModal;
        $[60] = t37;
    } else {
        t37 = $[60];
    }
    let t38;
    if ($[61] !== formData || $[62] !== showJsonModal) {
        t38 = showJsonModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-semibold text-gray-800",
                                children: "Export Form"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 698,
                                columnNumber: 267
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-600 mt-1",
                                children: "Copy or download your form configuration"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 698,
                                columnNumber: 335
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 698,
                        columnNumber: 221
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-auto p-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$JsonPreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            formData: formData
                        }, void 0, false, {
                            fileName: "[project]/components/FormBuilder.tsx",
                            lineNumber: 698,
                            columnNumber: 469
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 698,
                        columnNumber: 427
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-t border-gray-200 flex justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "FormBuilder[<button>.onClick]": ()=>setShowJsonModal(false)
                            }["FormBuilder[<button>.onClick]"],
                            className: "px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/components/FormBuilder.tsx",
                            lineNumber: 698,
                            columnNumber: 573
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 698,
                        columnNumber: 510
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 698,
                columnNumber: 130
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 698,
            columnNumber: 28
        }, this);
        $[61] = formData;
        $[62] = showJsonModal;
        $[63] = t38;
    } else {
        t38 = $[63];
    }
    let t39;
    if ($[64] !== showImportModal) {
        t39 = showImportModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-semibold text-gray-800",
                                children: "Import Form"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 709,
                                columnNumber: 269
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-600 mt-1",
                                children: "Paste your form JSON to import"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 709,
                                columnNumber: 337
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 709,
                        columnNumber: 223
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-auto p-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            id: "import-json-textarea",
                            className: "w-full h-64 p-3 border border-gray-300 rounded font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600",
                            placeholder: "Paste your JSON here..."
                        }, void 0, false, {
                            fileName: "[project]/components/FormBuilder.tsx",
                            lineNumber: 709,
                            columnNumber: 461
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 709,
                        columnNumber: 419
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-t border-gray-200 flex justify-end gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "FormBuilder[<button>.onClick]": ()=>setShowImportModal(false)
                                }["FormBuilder[<button>.onClick]"],
                                className: "px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors",
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 709,
                                columnNumber: 741
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "FormBuilder[<button>.onClick]": ()=>{
                                        ;
                                        try {
                                            const textarea = document.getElementById("import-json-textarea");
                                            const json = JSON.parse(textarea.value);
                                            handleImport(json);
                                            setShowImportModal(false);
                                            textarea.value = "";
                                        } catch (t40) {
                                            alert("Invalid JSON format. Please check your input.");
                                        }
                                    }
                                }["FormBuilder[<button>.onClick]"],
                                className: "px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors",
                                children: "Import"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 711,
                                columnNumber: 154
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 709,
                        columnNumber: 672
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 709,
                columnNumber: 132
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 709,
            columnNumber: 30
        }, this);
        $[64] = showImportModal;
        $[65] = t39;
    } else {
        t39 = $[65];
    }
    let t40;
    if ($[66] !== handleAddMedia || $[67] !== handleMediaUpload || $[68] !== mediaType || $[69] !== mediaUrl || $[70] !== showMediaModal || $[71] !== uploadedMedia) {
        t40 = showMediaModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow-xl max-w-md w-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between p-4 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-gray-800",
                                children: [
                                    "Add ",
                                    mediaType === "image" ? "Image" : "Video"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 732,
                                columnNumber: 274
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "FormBuilder[<button>.onClick]": ()=>{
                                        setShowMediaModal(false);
                                        setMediaUrl("");
                                        setUploadedMedia(null);
                                    }
                                }["FormBuilder[<button>.onClick]"],
                                className: "p-1 text-gray-400 hover:text-gray-600 rounded",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-5 h-5",
                                    fill: "currentColor",
                                    viewBox: "0 0 20 20",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        fillRule: "evenodd",
                                        d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
                                        clipRule: "evenodd"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 738,
                                        columnNumber: 170
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/FormBuilder.tsx",
                                    lineNumber: 738,
                                    columnNumber: 105
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 732,
                                columnNumber: 378
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 732,
                        columnNumber: 194
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: mediaType === "video" ? "Video URL" : "Image URL"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 738,
                                        columnNumber: 472
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: mediaUrl,
                                        onChange: {
                                            "FormBuilder[<input>.onChange]": (e_2)=>setMediaUrl(e_2.target.value)
                                        }["FormBuilder[<input>.onChange]"],
                                        placeholder: mediaType === "video" ? "https://youtube.com/..." : "https://example.com/image.jpg",
                                        className: "w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 738,
                                        columnNumber: 595
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 738,
                                columnNumber: 467
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 h-px bg-gray-300"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 308
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-gray-500",
                                        children: "OR"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 351
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 h-px bg-gray-300"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 400
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 740,
                                columnNumber: 267
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: [
                                            "Upload ",
                                            mediaType === "video" ? "Video" : "Image"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 454
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "media-upload",
                                        type: "file",
                                        accept: mediaType === "video" ? "video/*" : "image/*",
                                        onChange: handleMediaUpload,
                                        className: "hidden"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 576
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: _FormBuilderButtonOnClick,
                                        className: "w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded hover:border-blue-600 hover:bg-blue-50 transition-colors text-sm text-gray-600",
                                        children: "Click to upload or drag and drop"
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 718
                                    }, this),
                                    uploadedMedia && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3",
                                        children: mediaType === "video" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                            src: uploadedMedia,
                                            controls: true,
                                            className: "w-full h-32 rounded"
                                        }, void 0, false, {
                                            fileName: "[project]/components/FormBuilder.tsx",
                                            lineNumber: 740,
                                            columnNumber: 1023
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: uploadedMedia,
                                            alt: "Preview",
                                            className: "w-full h-32 object-cover rounded"
                                        }, void 0, false, {
                                            fileName: "[project]/components/FormBuilder.tsx",
                                            lineNumber: 740,
                                            columnNumber: 1103
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormBuilder.tsx",
                                        lineNumber: 740,
                                        columnNumber: 976
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 740,
                                columnNumber: 449
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 738,
                        columnNumber: 436
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-end gap-2 p-4 border-t border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "FormBuilder[<button>.onClick]": ()=>{
                                        setShowMediaModal(false);
                                        setMediaUrl("");
                                        setUploadedMedia(null);
                                    }
                                }["FormBuilder[<button>.onClick]"],
                                className: "px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded",
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 740,
                                columnNumber: 1291
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleAddMedia,
                                disabled: !mediaUrl && !uploadedMedia,
                                className: "px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed",
                                children: [
                                    "Add ",
                                    mediaType === "video" ? "Video" : "Image"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormBuilder.tsx",
                                lineNumber: 746,
                                columnNumber: 132
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormBuilder.tsx",
                        lineNumber: 740,
                        columnNumber: 1209
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormBuilder.tsx",
                lineNumber: 732,
                columnNumber: 131
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 732,
            columnNumber: 29
        }, this);
        $[66] = handleAddMedia;
        $[67] = handleMediaUpload;
        $[68] = mediaType;
        $[69] = mediaUrl;
        $[70] = showMediaModal;
        $[71] = uploadedMedia;
        $[72] = t40;
    } else {
        t40 = $[72];
    }
    let t41;
    if ($[73] !== t22 || $[74] !== t29 || $[75] !== t35 || $[76] !== t36 || $[77] !== t37 || $[78] !== t38 || $[79] !== t39 || $[80] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-[#f0ebf8]",
            children: [
                t22,
                t29,
                t35,
                t36,
                t37,
                t38,
                t39,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/components/FormBuilder.tsx",
            lineNumber: 759,
            columnNumber: 11
        }, this);
        $[73] = t22;
        $[74] = t29;
        $[75] = t35;
        $[76] = t36;
        $[77] = t37;
        $[78] = t38;
        $[79] = t39;
        $[80] = t40;
        $[81] = t41;
    } else {
        t41 = $[81];
    }
    return t41;
}
_s(FormBuilder, "FgE5Fm0G4Jl7FEHtKfzHePWrDhQ=");
_c = FormBuilder;
function _FormBuilderButtonOnClick() {
    return document.getElementById("media-upload")?.click();
}
var _c;
__turbopack_context__.k.register(_c, "FormBuilder");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_3b585c57._.js.map
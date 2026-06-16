"use client";
import {memo, useRef, useEffect, useState} from "react";
import type {PortableTextBlock} from "@/types/queryTypes";
import styles from "./DescriptionEditor.module.css";

interface DescriptionEditorProps {
  value: PortableTextBlock[];
  onChange: (blocks: PortableTextBlock[]) => void;
}

const DescriptionEditor = ({value, onChange}: DescriptionEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady || !editorRef.current) return;
    const html = blocksToHtml(value);
    if (editorRef.current.innerHTML !== html) {
      editorRef.current.innerHTML = html;
    }
  }, [value, isReady]);

  const exec = (command: string, val?: string) => {
    document.execCommand(command, false, val);
    editorRef.current?.focus();
    emitChange();
  };

  const emitChange = () => {
    if (!editorRef.current) return;
    const blocks = htmlToBlocks(editorRef.current.innerHTML);
    onChange(blocks);
  };

  return (
    <div className={styles.field}>
      <label className={styles.label}>Descripción</label>
      <div className={styles.toolbar}>
        <button type="button" className={styles.toolBtn} onClick={() => exec('bold')} title="Negrita">
          <strong>B</strong>
        </button>
        <button type="button" className={styles.toolBtn} onClick={() => exec('italic')} title="Cursiva">
          <em>I</em>
        </button>
        <button type="button" className={styles.toolBtn} onClick={() => exec('underline')} title="Subrayado">
          <u>U</u>
        </button>
        <span className={styles.separator} />
        <button type="button" className={styles.toolBtn} onClick={() => exec('formatBlock', '<h3>')} title="Título">
          H3
        </button>
        <span className={styles.separator} />
        <button type="button" className={styles.toolBtn} onClick={() => exec('insertUnorderedList')} title="Lista">
          • Lista
        </button>
        <button type="button" className={styles.toolBtn} onClick={() => exec('insertOrderedList')} title="Lista numerada">
          1. Lista
        </button>
      </div>
      <div
        ref={editorRef}
        className={styles.editor}
        contentEditable
        suppressContentEditableWarning
        onInput={emitChange}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            exec('insertHTML', '  ');
          }
        }}
        data-placeholder="Escribe la descripción del producto..."
      />
    </div>
  );
};

function blocksToHtml(blocks: PortableTextBlock[]): string {
  if (!blocks?.length) return "";
  return blocks.map(blockToHtml).join("");
}

function blockToHtml(block: PortableTextBlock): string {
  const text = block.children?.map((c) => {
    let t = c.text || "";
    if (c.marks?.includes("strong")) t = `<strong>${t}</strong>`;
    if (c.marks?.includes("em")) t = `<em>${t}</em>`;
    if (c.marks?.includes("underline")) t = `<u>${t}</u>`;
    return t;
  }).join("") || "";

  if (block.listItem === "bullet") return `<ul><li>${text}</li></ul>`;
  if (block.listItem === "number") return `<ol><li>${text}</li></ol>`;
  const tag = block.style === "normal" ? "p" : block.style;
  return `<${tag}>${text}</${tag}>`;
}

function htmlToBlocks(html: string): PortableTextBlock[] {
  if (!html || html === "<br>") return [];

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${html}</div>`, "text/html");
  const container = doc.body.firstElementChild;
  if (!container) return [];

  const blocks: PortableTextBlock[] = [];
  let keyCounter = 0;
  const key = () => `k_${++keyCounter}_${Math.random().toString(36).slice(2, 6)}`;

  for (const node of container.childNodes) {
    if (node.nodeType === 3) {
      const t = node.textContent?.trim();
      if (!t) continue;
      blocks.push({_key: key(), _type: "block", children: [{_key: key(), _type: "span", marks: [], text: t}], markDefs: [], style: "normal"});
      continue;
    }
    if (!(node instanceof HTMLElement)) continue;

    const tag = node.tagName.toLowerCase();
    if (tag === "p" || tag === "h1" || tag === "h2" || tag === "h3" || tag === "h4") {
      blocks.push(makeBlock(node, tag === "p" ? "normal" : tag));
    }
    if (tag === "ul" || tag === "ol") {
      const lt = tag === "ul" ? "bullet" as const : "number" as const;
      for (const li of node.children) {
        if (li instanceof HTMLElement) blocks.push(makeBlock(li, "normal", lt));
      }
    }
  }

  return blocks;

  function makeBlock(el: HTMLElement, style: string, listItem?: "bullet" | "number"): PortableTextBlock {
    const children: PortableTextBlock["children"] = [];
    for (const n of el.childNodes) {
      if (n.nodeType === 3) {
        const t = n.textContent?.trim();
        if (t) children.push({_key: key(), _type: "span", marks: [], text: t});
      } else if (n instanceof HTMLElement) {
        const marks: string[] = [];
        if (n.tagName === "STRONG" || n.tagName === "B") marks.push("strong");
        if (n.tagName === "EM" || n.tagName === "I") marks.push("em");
        if (n.tagName === "U") marks.push("underline");
        const t = n.textContent?.trim();
        if (t) children.push({_key: key(), _type: "span", marks, text: t});
      }
    }
    return {_key: key(), _type: "block", children, markDefs: [], style: style as PortableTextBlock["style"], ...(listItem ? {listItem} : {})};
  }
}

export default memo(DescriptionEditor);

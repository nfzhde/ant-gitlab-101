"use client";

import { useState } from "react";
import { SearchFindElement } from "@/lib/types";

interface Props {
  elements: SearchFindElement[];
  correctAnswer: string | string[];
  onSolved: () => void;
  onWrongAttempt: () => void;
}

function TreeNode({
  node,
  depth,
  onFileClick,
}: {
  node: SearchFindElement;
  depth: number;
  onFileClick: (node: SearchFindElement) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (node.type === "folder") {
    return (
      <div>
        <button
          aria-label={`Folder: ${node.name}`}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-white/80 hover:bg-white/5 transition-colors"
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
        >
          <span className="text-xs text-white/50">{expanded ? "\u25BC" : "\u25B6"}</span>
          <span>{"\uD83D\uDCC1"}</span>
          <span>{node.name}</span>
        </button>
        {expanded && node.children && (
          <div>
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                onFileClick={onFileClick}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      aria-label={`File: ${node.name}`}
      onClick={() => onFileClick(node)}
      className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-white/80 hover:bg-white/5 transition-colors"
      style={{ paddingLeft: `${depth * 16 + 8}px` }}
    >
      <span className="text-xs text-transparent">{"\u25B6"}</span>
      <span>{"\uD83D\uDCC4"}</span>
      <span>{node.name}</span>
    </button>
  );
}

export default function SearchFind({ elements, correctAnswer, onSolved, onWrongAttempt }: Props) {
  const [selectedFile, setSelectedFile] = useState<SearchFindElement | null>(null);

  const isCorrect = (id: string) => {
    if (Array.isArray(correctAnswer)) return correctAnswer.includes(id);
    return id === correctAnswer;
  };

  function handleFileClick(node: SearchFindElement) {
    setSelectedFile(node);
    if (isCorrect(node.id)) {
      onSolved();
    } else {
      onWrongAttempt();
    }
  }

  return (
    <div className="space-y-4">
      {/* File tree */}
      <div
        className="rounded-lg bg-navy-800 border border-white/10 p-2 max-h-64 overflow-y-auto"
        role="tree"
        aria-label="File tree"
      >
        {elements.map((node) => (
          <TreeNode key={node.id} node={node} depth={0} onFileClick={handleFileClick} />
        ))}
      </div>

      {/* File content panel */}
      {selectedFile && selectedFile.content && (
        <div className="rounded-lg bg-navy-800 border border-white/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs text-white/50">
            <span>{"\uD83D\uDCC4"}</span>
            <span>{selectedFile.name}</span>
          </div>
          <div className="whitespace-pre-wrap text-sm text-white/80 leading-relaxed">
            {selectedFile.content}
          </div>
        </div>
      )}
    </div>
  );
}

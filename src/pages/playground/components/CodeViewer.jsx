import { useEffect, useRef } from "react";
import SyntaxHighlighter from 'react-syntax-highlighter';
import { stackoverflowDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import shiftOrSearch from "../assets/shiftOrSearch.txt?raw"
export default function CodeViewer({
  step = null
}) {
  const lineRef = useRef();

  function scrollToLine() {
    const { current } = lineRef;
    if (current) {
      const scroll = window.scrollY;
      current.scrollIntoView({ behavior: "smooth", block: "start" })
      window.scroll(0, scroll)
    }
  }

  function highlightLine(lineNumber) {
    let className = "block ";
    let shouldHighlight = step && step.line === lineNumber

    if (shouldHighlight) {
      className += "bg-emerald-900"
    }

    return {
      class: className,
      ref: shouldHighlight ? lineRef : null
    }
  }

  useEffect(() => {
    scrollToLine()
  }, [step])



  return (
    <div>
      <h2 className="font-bold mb-2">Ejecución</h2>
      <div className="bg-zinc-900 rounded-md">
        {
          step
            ? <div className="bg-emerald-900 p-4 rounded-md">{step.explanation}</div>
            : ""
        }
        <div className={`my-4 max-h-96 overflow-auto ${!step ? "pt-4" : ""}`}>
          <SyntaxHighlighter
            language="javascript"
            style={stackoverflowDark}
            showLineNumbers={true}
            wrapLines
            lineProps={highlightLine}
            className="bg-zinc-900 rounded w-fit">
            {shiftOrSearch}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  )
}
type BlogContentProps = {
  content: string;
};

type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "p"; text: string };

function parseBlocks(raw: string): Block[] {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let listBuffer: string[] = [];
  let paraBuffer: string[] = [];

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: "ul", items: listBuffer });
      listBuffer = [];
    }
  };

  const flushPara = () => {
    if (paraBuffer.length > 0) {
      blocks.push({ type: "p", text: paraBuffer.join(" ") });
      paraBuffer = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      flushPara();
      continue;
    }

    if (trimmed.startsWith("### ")) {
      flushList();
      flushPara();
      blocks.push({ type: "h3", text: trimmed.slice(4).trim() });
    } else if (trimmed.startsWith("## ")) {
      flushList();
      flushPara();
      blocks.push({ type: "h2", text: trimmed.slice(3).trim() });
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      flushPara();
      listBuffer.push(trimmed.slice(2).trim());
    } else {
      flushList();
      paraBuffer.push(trimmed);
    }
  }

  flushList();
  flushPara();
  return blocks;
}

export function BlogContent({ content }: BlogContentProps) {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-5 text-gray-800 leading-relaxed md:text-lg">
      {blocks.map((block, idx) => {
        if (block.type === "h2") {
          return (
            <h2
              key={idx}
              className="text-2xl md:text-3xl font-bold text-gray-900 pt-3"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3
              key={idx}
              className="text-xl md:text-2xl font-bold text-gray-900 pt-2"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === "ul") {
          return (
            <ul
              key={idx}
              className="list-disc list-inside space-y-2 pl-2 text-gray-800"
            >
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{block.text}</p>;
      })}
    </div>
  );
}

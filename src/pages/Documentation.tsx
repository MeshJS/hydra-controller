import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Navbar } from "@/components/Navbar";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const Documentation = () => {
  const [markdownContent, setMarkdownContent] = useState("");
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);

  useEffect(() => {
    fetch("/HYDRA_FRONTEND_CONTROLLER.md")
      .then((res) => res.text())
      .then((text) => {
        setMarkdownContent(text);
      })
      .catch((err) => {
        console.error("Error loading documentation:", err);
        setMarkdownContent("# Documentation\n\nError loading documentation file.");
      });
  }, []);

  const renderMarkdown = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeBlockContent = "";
    let inList = false;
    let listItems: JSX.Element[] = [];

    lines.forEach((line, index) => {
      // Handle code blocks
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${index}`} className="bg-muted p-4 rounded-md overflow-x-auto my-4 border border-border">
              <code className="text-sm font-mono">{codeBlockContent.trim()}</code>
            </pre>
          );
          codeBlockContent = "";
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent += line + "\n";
        return;
      }

      // Close list if needed
      if (inList && !line.trim().startsWith("- ") && !line.trim().startsWith("* ") && !/^\d+\.\s/.test(line.trim()) && line.trim() !== "") {
        elements.push(
          <ul key={`list-${index}`} className="list-disc ml-6 mb-4 space-y-1">
            {listItems}
          </ul>
        );
        listItems = [];
        inList = false;
      }

      // Handle headers
      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={index} className="text-4xl font-bold mt-8 mb-4 text-foreground">
            {line.replace("# ", "")}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={index} className="text-3xl font-semibold mt-8 mb-4 text-foreground border-b border-border pb-2">
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={index} className="text-2xl font-semibold mt-6 mb-3 text-foreground">
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("#### ")) {
        elements.push(
          <h4 key={index} className="text-xl font-medium mt-4 mb-2 text-foreground">
            {line.replace("#### ", "")}
          </h4>
        );
      }
      // Handle horizontal rules
      else if (line.startsWith("---")) {
        elements.push(<hr key={index} className="my-6 border-border" />);
      }
      // Handle list items
      else if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        inList = true;
        const listItem = line.trim().substring(2);
        listItems.push(
          <li key={index} className="text-foreground">
            {listItem}
          </li>
        );
      }
      // Handle numbered list items
      else if (/^\d+\.\s/.test(line.trim())) {
        inList = true;
        const listItem = line.trim().replace(/^\d+\.\s/, "");
        listItems.push(
          <li key={index} className="text-foreground">
            {listItem}
          </li>
        );
      }
      // Handle bold text
      else if (line.includes("**")) {
        const parts = line.split("**");
        const formatted = parts.map((part, i) => {
          if (i % 2 === 1) {
            return <strong key={i} className="font-semibold">{part}</strong>;
          }
          return part;
        });
        elements.push(
          <p key={index} className="mb-3 text-foreground leading-relaxed">
            {formatted}
          </p>
        );
      }
      // Handle regular paragraphs
      else if (line.trim() !== "") {
        elements.push(
          <p key={index} className="mb-3 text-foreground leading-relaxed">
            {line}
          </p>
        );
      }
    });

    // Close any remaining list
    if (inList && listItems.length > 0) {
      elements.push(
        <ul key="list-final" className="list-disc ml-6 mb-4 space-y-1">
          {listItems}
        </ul>
      );
    }

    return elements;
  };

  return (
    <SidebarProvider open={leftSidebarOpen} onOpenChange={setLeftSidebarOpen}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar 
            onToggleSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)}
            onToggleRightSidebar={() => {}}
            rightSidebarOpen={false}
          />
          <main className="flex-1 overflow-auto">
            <div className="container mx-auto px-6 py-8 max-w-4xl">
              <Card className="p-8 bg-card border-border">
                <ScrollArea className="h-[calc(100vh-12rem)]">
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    {markdownContent ? (
                      renderMarkdown(markdownContent)
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-muted-foreground">Loading documentation...</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Documentation;

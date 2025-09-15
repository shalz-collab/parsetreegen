import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { ScrollArea } from "./ui/scroll-area";
import { Copy, Play, RotateCcw, AlertTriangle } from "lucide-react";
import { CompilerPipeline, ASTNode, TACInstruction, Token } from "../lib/parser";
import { toast } from "sonner";

const CompilerDemo = () => {
  const [input, setInput] = useState("3 + 4 * 5");
  const [tokens, setTokens] = useState<Token[]>([]);
  const [ast, setAst] = useState<ASTNode | null>(null);
  const [tac, setTac] = useState<TACInstruction[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const sampleExpressions = [
    { label: "Easy", expr: "3 + 4" },
    { label: "Normal", expr: "3 + 4 * 5" },
    { label: "Hard", expr: "a = (b + c) * d - e / f" }
  ];

  const handleCompile = async () => {
    if (!input.trim()) {
      toast.error("Please enter an expression");
      return;
    }

    setIsProcessing(true);
    setError("");
    
    try {
      // Small delay for visual feedback
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const compiler = new CompilerPipeline();
      const result = compiler.compile(input);
      
      setTokens(result.tokens);
      setAst(result.ast);
      setTac(result.tac);
      setLogs(result.logs);
      
      toast.success("Compilation completed successfully!");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
      setTokens([]);
      setAst(null);
      setTac([]);
      setLogs([]);
      toast.error(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setInput("");
    setTokens([]);
    setAst(null);
    setTac([]);
    setLogs([]);
    setError("");
    toast.info("Demo cleared");
  };

  const handleCopyTAC = () => {
    const tacText = tac.map(instruction => {
      if (instruction.type === 'assignment') {
        return `${instruction.result} = ${instruction.arg1}`;
      } else if (instruction.type === 'binary') {
        return `${instruction.result} = ${instruction.arg1} ${instruction.op} ${instruction.arg2}`;
      }
      return `${instruction.result} = ${instruction.arg1}`;
    }).join('\n');
    
    navigator.clipboard.writeText(tacText);
    toast.success("TAC copied to clipboard!");
  };

  const renderASTNode = (node: ASTNode, depth: number = 0): JSX.Element => {
    const indent = "  ".repeat(depth);
    
    // Use grammar notation for display
    const getDisplayName = (node: ASTNode) => {
      if (node.grammarType) {
        return node.grammarType;
      }
      return node.type;
    };
    
    const getNodeValue = (node: ASTNode) => {
      if (node.type === 'Literal') {
        return `Digit (${node.value})`;
      }
      if (node.type === 'Identifier') {
        return `${node.value}`;
      }
      if ((node as any).operator) {
        return (node as any).operator;
      }
      if ((node as any).identifier) {
        return `${(node as any).identifier}`;
      }
      return '';
    };
    
    return (
      <div key={node.id || Math.random()} className="font-mono text-sm">
        <div className="flex items-center gap-2 py-1">
          <span className="text-muted-foreground">{indent}</span>
          <div className="flex items-center gap-2">
            {node.grammarType && (
              <div className="w-8 h-8 rounded-full border-2 border-accent bg-accent/10 flex items-center justify-center">
                <span className="text-accent font-bold text-xs">{node.grammarType}</span>
              </div>
            )}
            {!node.grammarType && (
              <Badge variant="outline" className="text-xs">
                {node.type}
              </Badge>
            )}
            {getNodeValue(node) && (
              <span className="text-primary font-medium">{getNodeValue(node)}</span>
            )}
          </div>
        </div>
        
        {node.left && (
          <div className="ml-4">
            <div className="text-muted-foreground text-xs">├─ left:</div>
            {renderASTNode(node.left, depth + 1)}
          </div>
        )}
        
        {node.right && (
          <div className="ml-4">
            <div className="text-muted-foreground text-xs">└─ right:</div>
            {renderASTNode(node.right, depth + 1)}
          </div>
        )}
        
        {(node as any).expression && (
          <div className="ml-4">
            <div className="text-muted-foreground text-xs">└─ expression:</div>
            {renderASTNode((node as any).expression, depth + 1)}
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="demo" className="py-[var(--section-padding)] px-6 bg-secondary/30">
      <div className="max-w-[var(--content-max-width)] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Interactive Live Demo</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience the complete compiler pipeline in real-time - from expression input to AST visualization and TAC generation
          </p>
        </div>

        {/* Input Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Expression Input</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter arithmetic/assignment expression (e.g., 3 + 4 * 5)"
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleCompile()}
                />
                <Button 
                  onClick={handleCompile} 
                  disabled={isProcessing}
                  className="bg-primary hover:bg-primary-dark text-primary-foreground"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {isProcessing ? "Processing..." : "Generate"}
                </Button>
                <Button onClick={handleClear} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground">Quick examples:</span>
                {sampleExpressions.map((sample, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setInput(sample.expr)}
                    className="text-xs"
                  >
                    <Badge variant="secondary" className="mr-2">{sample.label}</Badge>
                    {sample.expr}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Alert className="mb-8 border-destructive bg-destructive/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-destructive">
              <strong>Parse Error:</strong> {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Results Section */}
        {(tokens.length > 0 || ast || tac.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - AST Visualization */}
            <div className="space-y-6">
              {/* Tokens */}
              {tokens.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tokens</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {tokens.filter(t => t.type !== 'EOF').map((token, index) => (
                        <Badge key={index} variant="secondary">
                          {token.type}: "{token.value}"
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* AST Visualization */}
              {ast && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Parse Tree</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64 w-full">
                      <div className="bg-code-bg border border-code-border rounded p-4">
                        {renderASTNode(ast)}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - TAC and CLI */}
            <div className="space-y-6">
              {/* Three Address Code */}
              {tac.length > 0 && (
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg">Three-Address Code</CardTitle>
                    <Button onClick={handleCopyTAC} variant="outline" size="sm">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-code-bg border border-code-border rounded p-4 font-mono text-sm">
                        {tac.map((instruction, index) => (
                        <div key={index} className="py-1">
                          <span className="text-syntax-number">{(index + 1).toString().padStart(2, ' ')}:</span>
                          <span className="ml-2">
                            <span className="text-accent">{instruction.result}</span>
                            <span className="text-muted-foreground"> = </span>
                            <span className="text-primary">{instruction.arg1}</span>
                            {instruction.arg2 && (
                              <>
                                <span className="text-syntax-keyword"> {instruction.op} </span>
                                <span className="text-primary">{instruction.arg2}</span>
                              </>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CLI Simulation */}
              {logs.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">CLI Simulation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64 w-full">
                      <div className="bg-code-bg border border-code-border rounded p-4 font-mono text-sm">
                        {logs.map((log, index) => (
                          <div key={index} className="py-1 text-syntax-comment">
                            <span className="text-muted-foreground">{(index + 1).toString().padStart(2, ' ')}:</span>
                            <span className="ml-2">{log}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CompilerDemo;
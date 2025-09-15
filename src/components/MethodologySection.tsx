import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  Code2, 
  Database, 
  Layers, 
  Users, 
  ArrowRight, 
  GitBranch,
  Settings,
  Monitor
} from "lucide-react";

const MethodologySection = () => {
  const tools = [
    { name: "React.js", icon: "⚛️", description: "Frontend framework for interactive UI" },
    { name: "TypeScript", icon: "📘", description: "Type-safe JavaScript for robust development" },
    { name: "Tailwind CSS", icon: "🎨", description: "Utility-first CSS framework for styling" },
    { name: "Node.js", icon: "🟢", description: "JavaScript runtime for development tools" },
    { name: "Vercel", icon: "▲", description: "Deployment platform for static sites" }
  ];

  return (
    <section id="methodology" className="py-[var(--section-padding)] px-6">
      <div className="max-w-[var(--content-max-width)] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Methodology</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive approach to building a modular, web-based compiler frontend
          </p>
        </div>

        {/* Tools Used */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Settings className="h-6 w-6 text-primary" />
              Tools & Technologies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                  <div className="text-2xl">{tool.icon}</div>
                  <div>
                    <h4 className="font-semibold">{tool.name}</h4>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Module Responsibilities */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Users className="h-6 w-6 text-accent" />
              Module Responsibilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="border border-border rounded-lg p-6 bg-accent/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Code2 className="h-6 w-6 text-accent" />
                    <h3 className="text-xl font-semibold">Project Lead & Intermediate Code Generator</h3>
                  </div>
                  <Badge variant="secondary" className="mb-3">Project Lead</Badge>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Complete project architecture and coordination</li>
                    <li>• Traverses Parse Tree using post-order algorithm</li>
                    <li>• Generates Three-Address Code instructions</li>
                    <li>• Manages temporary variable allocation</li>
                    <li>• Implements CLI simulation interface</li>
                    <li>• Provides step-by-step execution logging</li>
                    <li>• Overall system integration and testing</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="border border-border rounded-lg p-6 bg-primary/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Database className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">Syntax Tree Builder</h3>
                  </div>
                  <Badge className="mb-3">Module Developer</Badge>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Implements recursive descent parser</li>
                    <li>• Constructs Parse Trees from tokens</li>
                    <li>• Handles operator precedence and associativity</li>
                    <li>• Provides real-time tree visualization</li>
                    <li>• Manages error detection and reporting</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Architecture Overview */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Layers className="h-6 w-6 text-primary" />
              System Architecture
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-code-bg border border-code-border rounded-lg p-8">
              <div className="text-center mb-8">
                <h4 className="text-lg font-semibold mb-4">Modular Compiler Pipeline</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <Monitor className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h5 className="font-semibold">Input</h5>
                  <p className="text-sm text-muted-foreground">Expression</p>
                </div>
                
                <ArrowRight className="h-6 w-6 text-muted-foreground mx-auto" />
                
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Code2 className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h5 className="font-semibold">Lexer</h5>
                  <p className="text-sm text-muted-foreground">Tokenization</p>
                </div>
                
                <ArrowRight className="h-6 w-6 text-muted-foreground mx-auto" />
                
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <GitBranch className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h5 className="font-semibold">Parser</h5>
                  <p className="text-sm text-muted-foreground">AST Build</p>
                </div>
              </div>
              
              <div className="flex justify-center my-6">
                <ArrowRight className="h-6 w-6 text-muted-foreground rotate-90" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Database className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h5 className="font-semibold">AST Visual</h5>
                  <p className="text-sm text-muted-foreground">Tree Display</p>
                </div>
                
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <Code2 className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h5 className="font-semibold">TAC Gen</h5>
                  <p className="text-sm text-muted-foreground">Code Output</p>
                </div>
                
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Monitor className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h5 className="font-semibold">CLI Sim</h5>
                  <p className="text-sm text-muted-foreground">Step Logs</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Process Flow */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Implementation Process Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Badge className="mt-1">1</Badge>
                <div>
                  <h4 className="font-semibold mb-2">Input Processing</h4>
                  <p className="text-muted-foreground">User inputs arithmetic/assignment expressions through the web interface</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-start gap-4">
                <Badge className="mt-1">2</Badge>
                <div>
                  <h4 className="font-semibold mb-2">Lexical Analysis</h4>
                  <p className="text-muted-foreground">Tokenize input using regex-based lexer, generating tokens for identifiers, operators, and literals</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-start gap-4">
                <Badge className="mt-1">3</Badge>
                <div>
                  <h4 className="font-semibold mb-2">Syntax Analysis</h4>
                  <p className="text-muted-foreground">Build AST using recursive descent parser with proper precedence handling</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-start gap-4">
                <Badge className="mt-1">4</Badge>
                <div>
                  <h4 className="font-semibold mb-2">Visualization</h4>
                  <p className="text-muted-foreground">Render AST as interactive tree structure with expandable/collapsible nodes</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-start gap-4">
                <Badge className="mt-1">5</Badge>
                <div>
                  <h4 className="font-semibold mb-2">Code Generation</h4>
                  <p className="text-muted-foreground">Traverse AST to generate Three-Address Code with temporary variable management</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MethodologySection;
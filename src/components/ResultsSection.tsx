import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, TrendingUp, Users2, Award } from "lucide-react";

const ResultsSection = () => {
  const achievements = [
    {
      icon: <CheckCircle2 className="h-6 w-6 text-accent" />,
      title: "Successful Implementation",
      description: "Complete compiler frontend with all phases working seamlessly"
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      title: "Real-time Processing",
      description: "Instant compilation and visualization in the browser"
    },
    {
      icon: <Users2 className="h-6 w-6 text-accent" />,
      title: "Educational Impact",
      description: "Interactive learning tool for compiler design concepts"
    },
    {
      icon: <Award className="h-6 w-6 text-primary" />,
      title: "Modular Architecture",
      description: "Clean separation of concerns across compilation phases"
    }
  ];

  const features = [
    "✅ Recursive descent parser with proper error handling",
    "✅ Interactive Parse Tree visualization with expandable nodes",
    "✅ Three-Address Code generation with temporary variables",
    "✅ Real-time CLI simulation showing compilation steps",
    "✅ Support for arithmetic expressions with operator precedence",
    "✅ Assignment statement processing and validation",
    "✅ Browser-based execution with no server dependencies",
    "✅ Responsive design for desktop and mobile devices"
  ];

  return (
    <section id="results" className="py-[var(--section-padding)] px-6">
      <div className="max-w-[var(--content-max-width)] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Results & Discussion</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Demonstrating successful implementation of core compiler concepts through interactive visualization
          </p>
        </div>

        {/* Key Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <Card key={index} className="text-center border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  {achievement.icon}
                </div>
                <h3 className="font-semibold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Implementation Summary */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Key Findings & Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Successfully Implemented Features</h4>
                <div className="space-y-2">
                  {features.map((feature, index) => (
                    <div key={index} className="text-muted-foreground">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Technical Accomplishments</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">Parser</Badge>
                    <div>
                      <p className="text-muted-foreground">
                        Implemented a complete recursive descent parser supporting operator 
                        precedence, parentheses, and proper error recovery mechanisms.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1">Parse Tree</Badge>
                    <div>
                      <p className="text-muted-foreground">
                        Created dynamic tree visualization that updates in real-time, allowing 
                        users to understand the hierarchical structure of expressions.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">TAC Generation</Badge>
                    <div>
                      <p className="text-muted-foreground">
                        Developed efficient Three-Address Code generation using post-order 
                        traversal with optimized temporary variable management.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sample Output Screenshots */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Example Output Demonstrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Sample Expression: "result = ((x + y) * z - w / 2) + (a * b - c)"</h4>
                <div className="bg-code-bg border border-code-border rounded-lg p-4 mb-4">
                  <h5 className="font-semibold mb-2">Generated Parse Tree Structure:</h5>
                  <div className="font-mono text-sm text-muted-foreground">
                    <div>Assignment</div>
                    <div>├─ identifier: "result"</div>
                    <div>└─ expression: BinaryExpr (+)</div>
                    <div>   ├─ left: BinaryExpr (-)</div>
                    <div>   │  ├─ left: BinaryExpr (*)</div>
                    <div>   │  │  ├─ left: BinaryExpr (+)</div>
                    <div>   │  │  │  ├─ left: Identifier "x"</div>
                    <div>   │  │  │  └─ right: Identifier "y"</div>
                    <div>   │  │  └─ right: Identifier "z"</div>
                    <div>   │  └─ right: BinaryExpr (/)</div>
                    <div>   │     ├─ left: Identifier "w"</div>
                    <div>   │     └─ right: Literal 2</div>
                    <div>   └─ right: BinaryExpr (-)</div>
                    <div>      ├─ left: BinaryExpr (*)</div>
                    <div>      │  ├─ left: Identifier "a"</div>
                    <div>      │  └─ right: Identifier "b"</div>
                    <div>      └─ right: Identifier "c"</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Generated Three-Address Code:</h4>
                <div className="bg-code-bg border border-code-border rounded-lg p-4">
                  <div className="font-mono text-sm">
                    <div className="text-syntax-comment">1: <span className="text-accent">t1</span> <span className="text-muted-foreground">=</span> <span className="text-primary">x</span> <span className="text-syntax-keyword">+</span> <span className="text-primary">y</span></div>
                    <div className="text-syntax-comment">2: <span className="text-accent">t2</span> <span className="text-muted-foreground">=</span> <span className="text-primary">t1</span> <span className="text-syntax-keyword">*</span> <span className="text-primary">z</span></div>
                    <div className="text-syntax-comment">3: <span className="text-accent">t3</span> <span className="text-muted-foreground">=</span> <span className="text-primary">w</span> <span className="text-syntax-keyword">/</span> <span className="text-primary">2</span></div>
                    <div className="text-syntax-comment">4: <span className="text-accent">t4</span> <span className="text-muted-foreground">=</span> <span className="text-primary">t2</span> <span className="text-syntax-keyword">-</span> <span className="text-primary">t3</span></div>
                    <div className="text-syntax-comment">5: <span className="text-accent">t5</span> <span className="text-muted-foreground">=</span> <span className="text-primary">a</span> <span className="text-syntax-keyword">*</span> <span className="text-primary">b</span></div>
                    <div className="text-syntax-comment">6: <span className="text-accent">t6</span> <span className="text-muted-foreground">=</span> <span className="text-primary">t5</span> <span className="text-syntax-keyword">-</span> <span className="text-primary">c</span></div>
                    <div className="text-syntax-comment">7: <span className="text-accent">t7</span> <span className="text-muted-foreground">=</span> <span className="text-primary">t4</span> <span className="text-syntax-keyword">+</span> <span className="text-primary">t6</span></div>
                    <div className="text-syntax-comment">8: <span className="text-accent">result</span> <span className="text-muted-foreground">=</span> <span className="text-primary">t7</span></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Future Scope */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Future Scope & Planned Enhancements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Short-term Improvements</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Semantic analysis phase for type checking</li>
                  <li>• Support for control flow structures (if-else, loops)</li>
                  <li>• Function declaration and call handling</li>
                  <li>• Enhanced error messages with suggestions</li>
                  <li>• Export functionality for Parse Tree and TAC (PDF/JSON)</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Long-term Vision</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• WebAssembly backend integration for execution</li>
                  <li>• Advanced optimization techniques visualization</li>
                  <li>• Multi-language support (C-like syntax, Python)</li>
                  <li>• Collaborative editing and sharing features</li>
                  <li>• Integration with educational platforms (LMS)</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="text-lg font-semibold mb-3">Project Conclusion</h4>
              <p className="text-muted-foreground leading-relaxed">
                This project successfully demonstrates the core concepts of compiler design through 
                an interactive, web-based implementation. The modular architecture allows for easy 
                extension and maintenance, while the real-time visualization capabilities make complex 
                compiler concepts accessible to students and educators. The browser-based approach 
                eliminates setup barriers, making it an ideal educational tool for understanding 
                compilation processes.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ResultsSection;
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Target, BookOpen, Lightbulb } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-[var(--section-padding)] px-6 bg-secondary/30">
      <div className="max-w-[var(--content-max-width)] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About the Project</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Understanding the fundamental principles of compiler design through practical implementation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center gap-3">
                <BookOpen className="h-6 w-6 text-primary" />
                <CardTitle>Introduction</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                This project demonstrates the implementation of a modular compiler frontend 
                that constructs Parse Trees and generates Three-Address Code 
                (TAC) from arithmetic and assignment expressions. The system showcases the 
                fundamental phases of compilation in an interactive web environment.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-accent" />
                <CardTitle>Problem Statement</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Traditional compiler design concepts are often taught theoretically without 
                hands-on implementation. This project bridges that gap by providing an 
                interactive platform where users can input expressions and observe the 
                complete compilation pipeline from lexical analysis to code generation.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary-light">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lightbulb className="h-6 w-6 text-primary-light" />
                <CardTitle>Purpose</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                To create an educational tool that makes compiler concepts accessible and 
                interactive, enabling students and developers to understand AST construction 
                and intermediate code generation through visual feedback and real-time 
                processing of user input.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Project Objectives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="mt-1">1</Badge>
                  <div>
                    <h4 className="font-semibold mb-2">Grammar Design</h4>
                    <p className="text-muted-foreground">
                      Implement a context-free grammar for arithmetic and assignment expressions 
                      with proper operator precedence and associativity rules.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="mt-1">2</Badge>
                  <div>
                    <h4 className="font-semibold mb-2">Parse Tree Construction</h4>
                    <p className="text-muted-foreground">
                      Build Parse Trees through recursive descent parsing with 
                      real-time visualization of the tree structure.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="mt-1">3</Badge>
                  <div>
                    <h4 className="font-semibold mb-2">TAC Generation</h4>
                    <p className="text-muted-foreground">
                      Generate Three-Address Code through post-order traversal of the Parse Tree, 
                      producing optimized intermediate representations.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="mt-1">4</Badge>
                  <div>
                    <h4 className="font-semibold mb-2">Modular Frontend</h4>
                    <p className="text-muted-foreground">
                      Create a clean, modular architecture separating lexical analysis, 
                      parsing, and code generation phases.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Literature Review Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Existing compiler design frameworks primarily focus on traditional desktop implementations 
              using tools like Lex/Yacc or ANTLR. While these are powerful, they lack the interactive 
              visualization capabilities needed for educational purposes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Research Gap:</strong> There's a significant gap in web-based, interactive compiler 
              design tools that provide real-time feedback and visualization. This project addresses that 
              gap by leveraging modern web technologies to create an accessible, browser-based compiler 
              frontend that demonstrates core concepts without requiring complex development environment setup.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AboutSection;
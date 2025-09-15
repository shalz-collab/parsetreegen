import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Mail, Github, Linkedin, User, GraduationCap } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-[var(--section-padding)] px-6 bg-secondary/30">
      <div className="max-w-[var(--content-max-width)] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact Information</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get in touch with the project team for questions, collaborations, or feedback
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Team Member 1 */}
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Project Lead</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-accent/10 text-accent border-accent">
                      Intermediate Code Generator
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-primary">
                    Available on request
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Specialization:</span>
                  <span>Complete Project Leadership & TAC Generation</span>
                </div>
                
                <div className="pt-4">
                  <h4 className="font-semibold mb-2">Key Contributions:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Complete project architecture and design</li>
                    <li>• Three-Address Code generation algorithm</li>
                    <li>• Post-order Parse Tree traversal implementation</li>
                    <li>• Temporary variable management system</li>
                    <li>• CLI simulation and logging interface</li>
                    <li>• Full system integration and testing</li>
                    <li>• Project coordination and team leadership</li>
                  </ul>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" size="sm">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Member 2 */}
          <Card className="border-l-4 border-l-accent">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Module Developer</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-primary/10 text-primary border-primary">
                      Syntax Tree Builder
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-primary">
                    Available on request
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Specialization:</span>
                  <span>Parse Tree Construction & Visualization</span>
                </div>
                
                <div className="pt-4">
                  <h4 className="font-semibold mb-2">Key Contributions:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Recursive descent parser implementation</li>
                    <li>• Parse Tree construction logic</li>
                    <li>• Interactive tree visualization system</li>
                    <li>• Error handling and recovery mechanisms</li>
                  </ul>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" size="sm">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Information */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Project Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Academic Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Institution:</span>
                    <span>Saveetha School of Engineering</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Course:</span>
                    <span>Compiler Design</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Project Type:</span>
                    <span>Final Year Project</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Development:</span>
                    <span>2024</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">React.js</Badge>
                  <Badge variant="outline">TypeScript</Badge>
                  <Badge variant="outline">Tailwind CSS</Badge>
                  <Badge variant="outline">Node.js</Badge>
                  <Badge variant="outline">Vercel</Badge>
                  <Badge variant="outline">Recursive Descent Parsing</Badge>
                  <Badge variant="outline">AST Visualization</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Collaboration Call-to-Action */}
        <Card className="text-center">
          <CardContent className="pt-8">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Interested in Collaboration?</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We welcome discussions about compiler design, educational technology, and 
                opportunities to extend this project. Whether you're a student, educator, 
                or industry professional, we'd love to hear from you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary-dark text-primary-foreground"
                  onClick={() => window.location.href = 'mailto:contact@example.com?subject=Syntax Tree Builder Project Inquiry'}
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Send Email
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.open('https://github.com', '_blank')}
                >
                  <Github className="h-5 w-5 mr-2" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
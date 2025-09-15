import { Button } from "./ui/button";
import { ArrowRight, Code, TreePine } from "lucide-react";

const HeroSection = () => {
  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/20 px-6 pt-20">
      <div className="max-w-[var(--content-max-width)] mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-full">
            <TreePine className="h-8 w-8 text-primary" />
            <Code className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-dark to-accent bg-clip-text text-transparent leading-tight">
          Design and Implementation of a 
          <br />
          <span className="text-primary">Syntax Tree Builder</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
          A modular compiler frontend that builds parse trees and generates intermediate code
          for arithmetic and assignment expressions
        </p>
        
        <div className="mb-12 p-6 bg-card border border-border rounded-lg max-w-2xl mx-auto">
          <p className="text-lg text-card-foreground">
            This project demonstrates the fundamental concepts of compiler design through an
            interactive web-based implementation featuring real-time Parse Tree visualization and 
            Three-Address Code generation.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={scrollToDemo}
            size="lg"
            className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-4 text-lg"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline"
            size="lg"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg"
          >
            Learn More
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-card border border-border rounded-lg">
            <TreePine className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Parse Tree Construction</h3>
            <p className="text-muted-foreground">
              Interactive syntax tree building with real-time visualization
            </p>
          </div>
          
          <div className="text-center p-6 bg-card border border-border rounded-lg">
            <Code className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">TAC Generation</h3>
            <p className="text-muted-foreground">
              Three-Address Code generation from abstract syntax trees
            </p>
          </div>
          
          <div className="text-center p-6 bg-card border border-border rounded-lg">
            <div className="h-12 w-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold">JS</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Browser-Based</h3>
            <p className="text-muted-foreground">
              Complete compiler pipeline running entirely in your browser
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
// Lexer Token Types
export interface Token {
  type: 'IDENTIFIER' | 'NUMBER' | 'OPERATOR' | 'ASSIGNMENT' | 'LPAREN' | 'RPAREN' | 'EOF' | 'SEMICOLON';
  value: string;
  position: number;
}

// AST Node Types
export interface ASTNode {
  type: string;
  value?: string | number;
  left?: ASTNode;
  right?: ASTNode;
  id?: string;
  grammarType?: 'E' | 'T' | 'F' | 'Assignment';  // Grammar production type
}

export interface AssignmentNode extends ASTNode {
  type: 'Assignment';
  grammarType: 'Assignment';
  identifier: string;
  expression: ASTNode;
}

export interface BinaryExprNode extends ASTNode {
  type: 'BinaryExpr';
  grammarType: 'E' | 'T';  // E for +,- operations, T for *,/ operations
  operator: string;
  left: ASTNode;
  right: ASTNode;
}

export interface IdentifierNode extends ASTNode {
  type: 'Identifier';
  grammarType: 'F';
  value: string;
}

export interface LiteralNode extends ASTNode {
  type: 'Literal';
  grammarType: 'F';
  value: number;
}

// Three Address Code Instruction
export interface TACInstruction {
  op: string;
  arg1?: string;
  arg2?: string;
  result: string;
  type: 'binary' | 'assignment' | 'copy';
}

// Lexer Class
export class Lexer {
  private input: string;
  private position: number = 0;
  private current: string;

  constructor(input: string) {
    this.input = input.trim();
    this.current = this.input[0] || '';
  }

  private advance(): void {
    this.position++;
    this.current = this.position < this.input.length ? this.input[this.position] : '';
  }

  private skipWhitespace(): void {
    while (this.current && /\s/.test(this.current)) {
      this.advance();
    }
  }

  private readNumber(): string {
    let num = '';
    while (this.current && /\d/.test(this.current)) {
      num += this.current;
      this.advance();
    }
    return num;
  }

  private readIdentifier(): string {
    let id = '';
    while (this.current && /[a-zA-Z_][a-zA-Z0-9_]*/.test(this.current)) {
      id += this.current;
      this.advance();
    }
    return id;
  }

  getNextToken(): Token {
    this.skipWhitespace();
    
    if (!this.current) {
      return { type: 'EOF', value: '', position: this.position };
    }

    const pos = this.position;

    if (/\d/.test(this.current)) {
      return { type: 'NUMBER', value: this.readNumber(), position: pos };
    }

    if (/[a-zA-Z_]/.test(this.current)) {
      return { type: 'IDENTIFIER', value: this.readIdentifier(), position: pos };
    }

    if (this.current === '=') {
      this.advance();
      return { type: 'ASSIGNMENT', value: '=', position: pos };
    }

    if (this.current === '(') {
      this.advance();
      return { type: 'LPAREN', value: '(', position: pos };
    }

    if (this.current === ')') {
      this.advance();
      return { type: 'RPAREN', value: ')', position: pos };
    }

    if (this.current === ';') {
      this.advance();
      return { type: 'SEMICOLON', value: ';', position: pos };
    }

    if (['+', '-', '*', '/'].includes(this.current)) {
      const op = this.current;
      this.advance();
      return { type: 'OPERATOR', value: op, position: pos };
    }

    throw new Error(`Unexpected character '${this.current}' at position ${this.position}`);
  }

  getAllTokens(): Token[] {
    const tokens: Token[] = [];
    let token = this.getNextToken();
    
    while (token.type !== 'EOF') {
      tokens.push(token);
      token = this.getNextToken();
    }
    
    tokens.push(token);
    return tokens;
  }
}

// Parser Class
export class Parser {
  private tokens: Token[];
  private position: number = 0;
  private current: Token;
  public logs: string[] = [];

  constructor(tokens: Token[]) {
    this.tokens = tokens;
    this.current = this.tokens[0];
  }

  private log(message: string): void {
    this.logs.push(`[Parser] ${message}`);
  }

  private advance(): void {
    this.position++;
    this.current = this.position < this.tokens.length ? this.tokens[this.position] : this.tokens[this.tokens.length - 1];
  }

  private eat(tokenType: string): void {
    if (this.current.type === tokenType) {
      this.log(`Consumed token: ${tokenType} (${this.current.value})`);
      this.advance();
    } else {
      throw new Error(`Expected ${tokenType}, got ${this.current.type}`);
    }
  }

  parse(): ASTNode {
    this.log('Starting parse...');
    return this.assignment();
  }

  private assignment(): ASTNode {
    this.log('Parsing assignment...');
    
    if (this.current.type === 'IDENTIFIER' && this.tokens[this.position + 1]?.type === 'ASSIGNMENT') {
      const identifier = this.current.value;
      this.eat('IDENTIFIER');
      this.eat('ASSIGNMENT');
      const expression = this.expression();
      
      this.log(`Created assignment: ${identifier} = expression`);
      return {
        type: 'Assignment',
        grammarType: 'Assignment',
        identifier,
        expression,
        id: `assign_${Math.random().toString(36).substr(2, 9)}`
      } as AssignmentNode;
    }
    
    return this.expression();
  }

  private expression(): ASTNode {
    this.log('Parsing expression...');
    let node = this.term();

    while (this.current.type === 'OPERATOR' && ['+', '-'].includes(this.current.value)) {
      const operator = this.current.value;
      this.eat('OPERATOR');
      const right = this.term();
      
      this.log(`Created binary expression: ${operator}`);
      node = {
        type: 'BinaryExpr',
        grammarType: 'E',  // Expression level (+ -)
        operator,
        left: node,
        right,
        id: `binop_${Math.random().toString(36).substr(2, 9)}`
      } as BinaryExprNode;
    }

    return node;
  }

  private term(): ASTNode {
    this.log('Parsing term...');
    let node = this.factor();

    while (this.current.type === 'OPERATOR' && ['*', '/'].includes(this.current.value)) {
      const operator = this.current.value;
      this.eat('OPERATOR');
      const right = this.factor();
      
      this.log(`Created binary term: ${operator}`);
      node = {
        type: 'BinaryExpr',
        grammarType: 'T',  // Term level (* /)
        operator,
        left: node,
        right,
        id: `binop_${Math.random().toString(36).substr(2, 9)}`
      } as BinaryExprNode;
    }

    return node;
  }

  private factor(): ASTNode {
    this.log('Parsing factor...');
    
    if (this.current.type === 'LPAREN') {
      this.eat('LPAREN');
      const node = this.expression();
      this.eat('RPAREN');
      this.log('Parsed parenthesized expression');
      return node;
    }

    if (this.current.type === 'NUMBER') {
      const value = parseInt(this.current.value);
      this.eat('NUMBER');
      this.log(`Created literal: ${value}`);
      return {
        type: 'Literal',
        grammarType: 'F',
        value,
        id: `lit_${Math.random().toString(36).substr(2, 9)}`
      } as LiteralNode;
    }

    if (this.current.type === 'IDENTIFIER') {
      const value = this.current.value;
      this.eat('IDENTIFIER');
      this.log(`Created identifier: ${value}`);
      return {
        type: 'Identifier',
        grammarType: 'F',
        value,
        id: `id_${Math.random().toString(36).substr(2, 9)}`
      } as IdentifierNode;
    }

    throw new Error(`Unexpected token: ${this.current.type}`);
  }
}

// Three Address Code Generator
export class TACGenerator {
  private tempCounter: number = 1;
  private instructions: TACInstruction[] = [];
  public logs: string[] = [];

  private log(message: string): void {
    this.logs.push(`[TAC Gen] ${message}`);
  }

  private getNewTemp(): string {
    return `t${this.tempCounter++}`;
  }

  generate(ast: ASTNode): TACInstruction[] {
    this.log('Starting TAC generation...');
    this.instructions = [];
    this.tempCounter = 1;
    
    this.visit(ast);
    
    this.log(`Generated ${this.instructions.length} TAC instructions`);
    return this.instructions;
  }

  private visit(node: ASTNode): string {
    switch (node.type) {
      case 'Assignment':
        return this.visitAssignment(node as AssignmentNode);
      case 'BinaryExpr':
        return this.visitBinaryExpr(node as BinaryExprNode);
      case 'Identifier':
        return this.visitIdentifier(node as IdentifierNode);
      case 'Literal':
        return this.visitLiteral(node as LiteralNode);
      default:
        throw new Error(`Unknown AST node type: ${node.type}`);
    }
  }

  private visitAssignment(node: AssignmentNode): string {
    this.log(`Processing assignment to ${node.identifier}`);
    const exprResult = this.visit(node.expression);
    
    this.instructions.push({
      op: '=',
      arg1: exprResult,
      result: node.identifier,
      type: 'assignment'
    });
    
    this.log(`Generated: ${node.identifier} = ${exprResult}`);
    return node.identifier;
  }

  private visitBinaryExpr(node: BinaryExprNode): string {
    this.log(`Processing binary expression: ${node.operator}`);
    
    const leftResult = this.visit(node.left);
    const rightResult = this.visit(node.right);
    const temp = this.getNewTemp();
    
    this.instructions.push({
      op: node.operator,
      arg1: leftResult,
      arg2: rightResult,
      result: temp,
      type: 'binary'
    });
    
    this.log(`Generated: ${temp} = ${leftResult} ${node.operator} ${rightResult}`);
    return temp;
  }

  private visitIdentifier(node: IdentifierNode): string {
    this.log(`Using identifier: ${node.value}`);
    return node.value;
  }

  private visitLiteral(node: LiteralNode): string {
    this.log(`Using literal: ${node.value}`);
    return node.value.toString();
  }

  getInstructions(): TACInstruction[] {
    return this.instructions;
  }
}

// Main Compiler Pipeline
export class CompilerPipeline {
  public lexerLogs: string[] = [];
  public parserLogs: string[] = [];
  public tacLogs: string[] = [];

  compile(input: string): { 
    tokens: Token[], 
    ast: ASTNode, 
    tac: TACInstruction[],
    logs: string[]
  } {
    const logs: string[] = [];
    
    try {
      // Lexical Analysis
      logs.push(`[Lexer] Analyzing input: "${input}"`);
      const lexer = new Lexer(input);
      const tokens = lexer.getAllTokens();
      logs.push(`[Lexer] Generated ${tokens.length} tokens`);
      this.lexerLogs = logs.slice();
      
      // Syntax Analysis
      const parser = new Parser(tokens);
      const ast = parser.parse();
      logs.push(...parser.logs);
      this.parserLogs = parser.logs;
      
      // Code Generation
      const tacGen = new TACGenerator();
      const tac = tacGen.generate(ast);
      logs.push(...tacGen.logs);
      this.tacLogs = tacGen.logs;
      
      logs.push(`[Compiler] Compilation completed successfully`);
      
      return { tokens, ast, tac, logs };
    } catch (error) {
      logs.push(`[Error] ${error.message}`);
      throw error;
    }
  }
}
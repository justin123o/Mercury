import { Token, TokenType } from "./token.ts";
import { Statement, Program, Expression, VariableDeclaration, LearnStatement, NumericLiteral, Identifier, AssignmentExpression, CallExpression } from "./ast.ts";

export class Parser {
  private tokens: Token[];
  private cursor: number = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  private at(): Token {
    return this.tokens[this.cursor];
  }

  private consume(type: TokenType, errMessage: string): Token {
    const prev = this.tokens[this.cursor++];
    if (!prev || prev.type !== type) {
      throw new Error(`[💥 PARSER FAULT]: ${errMessage} - Found: '${prev?.value}' instead.`);
    }
    return prev;
  }

  public parse(): Program {
    const program: Program = { kind: "Program", body: [] };
    while (this.at().type !== TokenType.EOF) {
      if (this.at().type === TokenType.Newline) {
        this.cursor++;
        continue;
      }
      program.body.push(this.parseStatement());
    }
    return program;
  }

  private parseStatement(): Statement {
    switch (this.at().type) {
      case TokenType.State:
        return this.parseVariableDeclaration();
      case TokenType.Learn:
        return this.parseLearnStatement();
      default:
        return this.parseExpression();
    }
  }

  private parseVariableDeclaration(): Statement {
    this.consume(TokenType.State, "Expected 'state' keyword.");
    const identToken = this.consume(TokenType.Identifier, "Expected valid variable name.");
    this.consume(TokenType.Equals, "Expected '=' assignment operator.");
    const valExpr = this.parseExpression();
    
    return {
      kind: "VariableDeclaration",
      identifier: identToken.value,
      value: valExpr,
      isPersistent: true
    } as VariableDeclaration;
  }

  private parseLearnStatement(): Statement {
    this.consume(TokenType.Learn, "Expected 'learn' command token.");
    const identToken = this.consume(TokenType.Identifier, "Expected identifier.");
    return { kind: "LearnStatement", identifier: identToken.value } as LearnStatement;
  }

  private parseExpression(): Expression {
    return this.parseAssignmentExpression();
  }

  // Handle value mutations over established labels
  private parseAssignmentExpression(): Expression {
    const left = this.parseCallExpression();

    if (this.at().type === TokenType.Equals) {
      this.cursor++; // Consume assignment operators
      const right = this.parseAssignmentExpression();
      return {
        kind: "AssignmentExpression",
        assignee: left,
        value: right
      } as AssignmentExpression;
    }

    return left;
  }

  // Handle execution targets (Function calls)
  private parseCallExpression(): Expression {
    let expr = this.parsePrimaryExpression();

    if (this.at().type === TokenType.OpenParen) {
      this.cursor++; // Consume '('
      const args: Expression[] = [];

      if (this.at().type !== TokenType.CloseParen) {
        args.push(this.parseAssignmentExpression());
        while (this.at().type === TokenType.Comma) {
          this.cursor++; // Consume ','
          args.push(this.parseAssignmentExpression());
        }
      }

      this.consume(TokenType.CloseParen, "Expected closing parenthesis inside call execution.");
      expr = {
        kind: "CallExpression",
        caller: expr,
        args: args
      } as CallExpression;
    }

    return expr;
  }

  private parsePrimaryExpression(): Expression {
    const token = this.at();
    
    if (token.type === TokenType.Numeric) {
      this.cursor++;
      return { kind: "NumericLiteral", value: Number(token.value) } as NumericLiteral;
    }
    
    if (token.type === TokenType.Identifier) {
      this.cursor++;
      return { kind: "Identifier", symbol: token.value } as Identifier;
    }

    throw new Error(`[💥 PARSER FAULT]: Unexpected execution path on token type: ${token.type}`);
  }
}
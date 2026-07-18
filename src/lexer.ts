import { Token, TokenType, KEYWORDS, makeToken } from "./token.ts";

export class Lexer {
  private source: string;
  private cursor: number = 0;

  constructor(source: string) {
    this.source = source;
  }

  private at(): string {
    return this.source[this.cursor] || "";
  }

  private next(): string {
    return this.source[this.cursor++];
  }

  public tokenize(): Token[] {
    const tokens: Token[] = [];

    while (this.cursor < this.source.length) {
      const char = this.at();

      if (char === " " || char === "\t" || char === "\r") {
        this.next();
        continue;
      }

      if (char === "\n") {
        tokens.push(makeToken(TokenType.Newline, this.next()));
        continue;
      }

      if (char === "=") {
        tokens.push(makeToken(TokenType.Equals, this.next()));
        continue;
      }

      // New Hardware Function Symbol Tokens
      if (char === "(") {
        tokens.push(makeToken(TokenType.OpenParen, this.next()));
        continue;
      }
      if (char === ")") {
        tokens.push(makeToken(TokenType.CloseParen, this.next()));
        continue;
      }
      if (char === ",") {
        tokens.push(makeToken(TokenType.Comma, this.next()));
        continue;
      }

      if (/[0-9]/.test(char)) {
        let numStr = "";
        while (/[0-9]/.test(this.at())) {
          numStr += this.next();
        }
        tokens.push(makeToken(TokenType.Numeric, numStr));
        continue;
      }

      if (/[a-zA-Z_]/.test(char)) {
        let identStr = "";
        while (/[a-zA-Z0-9_]/.test(this.at())) {
          identStr += this.next();
        }
        
        const reservedType = KEYWORDS[identStr];
        if (reservedType !== undefined) {
          tokens.push(makeToken(reservedType, identStr));
        } else {
          tokens.push(makeToken(TokenType.Identifier, identStr));
        }
        continue;
      }

      throw new Error(`[💥 LEXER FAULT]: Unauthorized character breach: '${char}' at index ${this.cursor}`);
    }

    tokens.push(makeToken(TokenType.EOF, "EOF"));
    return tokens;
  }
}
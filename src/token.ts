export enum TokenType {
    Numeric = "Numeric",
    Identifier = "Identifier",
    State = "State",   
    Learn = "Learn",   
    Equals = "Equals",
    OpenParen = "OpenParen",   // New: (
    CloseParen = "CloseParen", // New: )
    Comma = "Comma",           // New: ,
    Newline = "Newline",
    EOF = "EOF"        
  }
  
  export const KEYWORDS: Record<string, TokenType> = {
    "state": TokenType.State,
    "learn": TokenType.Learn,
  };
  
  export interface Token {
    type: TokenType;
    value: string;
  }
  
  export function makeToken(type: TokenType, value: string): Token {
    return { type, value };
  }
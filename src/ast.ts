export type NodeType = 
  | "Program" 
  | "VariableDeclaration" 
  | "AssignmentExpression" // New
  | "CallExpression"       // New
  | "LearnStatement"
  | "NumericLiteral" 
  | "Identifier";

export interface Statement {
  kind: NodeType;
}

export interface Program extends Statement {
  kind: "Program";
  body: Statement[];
}

export interface Expression extends Statement {}

export interface NumericLiteral extends Expression {
  kind: "NumericLiteral";
  value: number;
}

export interface Identifier extends Expression {
  kind: "Identifier";
  symbol: string;
}

export interface VariableDeclaration extends Statement {
  kind: "VariableDeclaration";
  identifier: string;
  value: Expression;
  isPersistent: boolean; 
}

// New: Representing updating an existing variable (e.g., altitude = 140)
export interface AssignmentExpression extends Expression {
  kind: "AssignmentExpression";
  assignee: Expression;
  value: Expression;
}

// New: Calling a system or hardware command (e.g., emergency_kill())
export interface CallExpression extends Expression {
  kind: "CallExpression";
  caller: Expression;
  args: Expression[];
}

export interface LearnStatement extends Statement {
  kind: "LearnStatement";
  identifier: string; 
}
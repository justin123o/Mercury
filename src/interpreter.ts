import { Statement, Program, VariableDeclaration, LearnStatement, NumericLiteral, Identifier, AssignmentExpression, CallExpression } from "./ast.ts";
import { RuntimeVal, makeNumber, makeNull, NativeFnVal } from "../runtime-values.ts";
import { Environment } from "./environment.ts";

export function evaluate(astNode: Statement, env: Environment): RuntimeVal {
  switch (astNode.kind) {
    case "Program":
      return evalProgram(astNode as Program, env);
      
    case "VariableDeclaration":
      return evalVariableDeclaration(astNode as VariableDeclaration, env);

    case "AssignmentExpression":
      return evalAssignmentExpression(astNode as AssignmentExpression, env);

    case "CallExpression":
      return evalCallExpression(astNode as CallExpression, env);
      
    case "LearnStatement":
      return evalLearnStatement(astNode as LearnStatement, env);
      
    case "NumericLiteral":
      return makeNumber((astNode as NumericLiteral).value);
      
    case "Identifier":
      return env.lookupVar((astNode as Identifier).symbol);
      
    default:
      throw new Error(`[💥 INTERPRETER ERROR]: Unrecognized AST Node: ${astNode.kind}`);
  }
}

function evalProgram(program: Program, env: Environment): RuntimeVal {
  let lastEvaluated: RuntimeVal = makeNull();
  for (const statement of program.body) {
    lastEvaluated = evaluate(statement, env);
  }
  return lastEvaluated;
}

function evalVariableDeclaration(declaration: VariableDeclaration, env: Environment): RuntimeVal {
  const value = evaluate(declaration.value, env);
  return env.declareVar(declaration.identifier, value, declaration.isPersistent);
}

function evalAssignmentExpression(node: AssignmentExpression, env: Environment): RuntimeVal {
  if (node.assignee.kind !== "Identifier") {
    throw new Error("[💥 RUNTIME FAULT]: Invalid assignment target layout.");
  }
  const varname = (node.assignee as Identifier).symbol;
  return env.assignVar(varname, evaluate(node.value, env));
}

function evalCallExpression(node: CallExpression, env: Environment): RuntimeVal {
  const args = node.args.map((arg) => evaluate(arg, env));
  const fn = evaluate(node.caller, env) as NativeFnVal;

  if (fn.type !== "native-fn") {
    throw new Error("[💥 RUNTIME FAULT]: Target identifier is not an executable function block.");
  }

  return fn.call(args, env);
}

function evalLearnStatement(statement: LearnStatement, env: Environment): RuntimeVal {
  const currentVal = env.lookupVar(statement.identifier);
  console.log(`[🤖 LEARNING ENGINE METRIC TRACK]: Checked '${statement.identifier}' -> Value evaluated to: ${currentVal.value}`);
  return currentVal;
}
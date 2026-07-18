export type ValueType = "null" | "number" | "identifier" | "native-fn";

export interface RuntimeVal {
  type: ValueType;
  value: any;
}

export interface NumberVal extends RuntimeVal {
  type: "number";
  value: number;
}

export function makeNumber(n: number): NumberVal {
  return { type: "number", value: n };
}

export interface NullVal extends RuntimeVal {
  type: "null";
  value: null;
}

export function makeNull(): NullVal {
  return { type: "null", value: null };
}

// New: Defines execution signatures for hardware calls
export type FunctionCall = (args: RuntimeVal[], env: any) => RuntimeVal;

export interface NativeFnVal extends RuntimeVal {
  type: "native-fn";
  call: FunctionCall;
}

export function makeNativeFn(call: FunctionCall): NativeFnVal {
  return { type: "native-fn", value: null, call };
}
import { RuntimeVal, makeNull } from "../runtime-values.ts";

export class Environment {
  private parent?: Environment;
  private variables: Map<string, RuntimeVal>;
  private persistentKeys: Set<string>;

  constructor(parentENV?: Environment) {
    this.parent = parentENV;
    this.variables = new Map();
    this.persistentKeys = new Set();
  }

  // Declares a variable in the current scope
  public declareVar(varname: string, value: RuntimeVal, isPersistent: boolean = false): RuntimeVal {
    if (this.variables.has(varname)) {
      throw new Error(`[💥 RUNTIME ERROR]: Cannot declare variable '${varname}'. It already exists.`);
    }

    this.variables.set(varname, value);
    if (isPersistent) {
      this.persistentKeys.add(varname);
    }
    return value;
  }

  // Assigns a new value to an existing variable
  public assignVar(varname: string, value: RuntimeVal): RuntimeVal {
    const env = this.resolve(varname);
    env.variables.set(varname, value);
    return value;
  }

  // Looks up a variable value
  public lookupVar(varname: string): RuntimeVal {
    const env = this.resolve(varname);
    return env.variables.get(varname) as RuntimeVal;
  }

  // Scopes upward to find where a variable belongs
  private resolve(varname: string): Environment {
    if (this.variables.has(varname)) {
      return this;
    }

    if (this.parent === undefined) {
      throw new Error(`[💥 RUNTIME ERROR]: Cannot resolve variable '${varname}' as it does not exist.`);
    }

    return this.parent.resolve(varname);
  }

  // Returns all variables marked for persistent SD card storage
  public getPersistentState(): Record<string, any> {
    const stateObj: Record<string, any> = {};
    for (const key of this.persistentKeys) {
      const val = this.variables.get(key);
      if (val) {
        stateObj[key] = val.value;
      }
    }
    return stateObj;
  }
}
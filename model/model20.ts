export function Serializable<TBase extends new (...args: any[]) => any>(Base: TBase) {
  return class extends Base {
    serialize(): string {
      return JSON.stringify(this);
    }
  };
}

export function Validatable<TBase extends new (...args: any[]) => any>(Base: TBase) {
  return class extends Base {
    validate(): boolean {
      return true;
    }
  };
}

export class FormData {
  fields: any = {};

  constructor(fields?: any) {
    if (fields) {
      this.fields = fields;
    }
  }

  setField(key: string, value: any): void {
    this.fields[key] = value;
  }

  getField(key: string): any {
    return this.fields[key];
  }

  getAllFields(): any {
    return { ...this.fields };
  }
}

export const EnhancedFormData = Serializable(Validatable(FormData));
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class ProductModel extends Model {
  get headers(): Field {
    return this.field("headers", "Headers", this.initData?.headers ?? "");
  }

  get tables(): Field {
    return this.field("tables", "Tables", this.initData?.tables ?? "");
  }

  get rules(): any[] {
    return [
      [
        [ this.headers, this.tables],
        RequiredRule,
      ],
    ];
  }
}

import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class ProductModel extends Model {
  get composition(): Field {
    return this.field(
      "composition",
      "Composition",
      this.initData?.composition ?? ""
    );
  }

  get headers(): Field {
    return this.field("headers", "Headers", this.initData?.headers ?? "");
  }

  get tables(): Field {
    return this.field("tables", "Tables", this.initData?.tables ?? "");
  }

  get technicalData(): Field {
    return this.field(
      "technicalData",
      "Technical Data",
      this.initData.technicalData ?? ""
    );
  }

  get cols(): Field {
    return this.field("cols", "cols", this.initData?.cols ?? "1");
  }

  get rules(): any[] {
    return [
      [
        [this.composition, this.technicalData, this.headers, this.tables],
        RequiredRule,
      ],
    ];
  }
}

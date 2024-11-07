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

  get tables2(): Field {
    return this.field("tables2", "Tables Special", this.initData?.tables2 ?? "");
  }

  get technicalData(): Field {
    return this.field(
      "technicalData",
      "Technical Data",
      this.initData.technicalData ?? ""
    );
  }

  get rules(): any[] {
    return [
      [
        [this.composition, this.technicalData, this.headers, this.tables , this.tables2],
        RequiredRule,
      ],
    ];
  }
}

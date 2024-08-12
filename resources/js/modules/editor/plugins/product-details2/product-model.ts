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
    return this.field("headers", "Headers", this.initData?.header ?? "");
  }

  get subHeaders(): Field {
    return this.field(
      "subHeaders",
      "Sub Headers",
      this.initData?.subHeader ?? ""
    );
  }

  get rows(): Field {
    return this.field("rows", "Rows", this.initData?.rows ?? "");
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
        [
          this.composition,
          this.technicalData,
          this.headers,
          this.subHeaders,
          this.rows,
        ],
        RequiredRule,
      ],
    ];
  }
}

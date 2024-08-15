import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class ProductModel extends Model {
  get subTitle1(): Field {
    return this.field(
      "subTitle1",
      "SubTitle 1",
      this.initData?.subTitle1 ?? ""
    );
  }

  get subTitle2(): Field {
    return this.field(
      "subTitle2",
      "SubTitle 2",
      this.initData?.subTitle2 ?? ""
    );
  }

  get description1(): Field {
    return this.field(
      "description1",
      "Description 1",
      this.initData?.description1 ?? ""
    );
  }

  get description2(): Field {
    return this.field(
      "description2",
      "Description 2",
      this.initData?.description2 ?? ""
    );
  }

  get details(): Field {
    return this.field("details", "Details", this.initData?.details ?? "");
  }

  get tables(): Field {
    return this.field("tables", "Tables", this.initData?.tables ?? "");
  }

  get cols(): Field {
    return this.field("cols", "cols", this.initData?.cols ?? "1");
  }

  get supHeaders(): Field {
    return this.field(
      "supHeaders",
      "Sup Headers",
      this.initData?.supHeaders ?? ""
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

  get rules(): any[] {
    return [
      [
        [
          this.subTitle1,
          this.subTitle2,
          this.description1,
          this.description2,
          this.headers,
          this.subHeaders,
          this.subHeaders,
          this.rows,
          this.details,
        ],
        RequiredRule,
      ],
    ];
  }
}

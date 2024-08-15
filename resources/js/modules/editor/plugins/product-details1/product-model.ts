import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class ProductModel extends Model {
  get types(): Field {
    return this.field("types", "Types", this.initData?.types ?? "");
  }

  get specs(): Field {
    return this.field("specs", "Specs", this.initData?.specs ?? "");
  }

  get headers(): Field {
    return this.field("headers", "Headers", this.initData?.header ?? "");
  }

  get cols(): Field {
    return this.field("cols", "cols", this.initData?.cols ?? "1");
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

  get image(): Field {
    return this.field("image", "Image", this.initData?.image ?? null);
  }

  get height(): Field {
    return this.field("height", "Height", this.initData?.height ?? "");
  }

  get diameter(): Field {
    return this.field("diameter", "Diameter", this.initData?.diameter ?? "");
  }

  get rules(): any[] {
    return [
      [
        [
          this.types,
          this.headers,
          this.subHeaders,
          this.rows,
          this.image,
          this.height,
          this.diameter,
          this.specs,
        ],
        RequiredRule,
      ],
    ];
  }
}

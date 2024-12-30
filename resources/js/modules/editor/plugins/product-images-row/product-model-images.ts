import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class ProductModel extends Model {

  get image(): Field {
    return this.field("image", "Image", this.initData?.image ?? null);
  }

  get height(): Field {
    return this.field("height", "Height", this.initData?.height ?? "");
  }

  get image2(): Field {
    return this.field("image2", "Image 2", this.initData?.image ?? null);
  }

  get height2(): Field {
    return this.field("height2", "Height 2", this.initData?.height ?? "");
  }

  get image3(): Field {
    return this.field("image3", "Image 3", this.initData?.image ?? null);
  }

  get height3(): Field {
    return this.field("height3", "Height 3", this.initData?.height ?? "");
  }

  get rules(): any[] {
    return [
      [
        [
          this.image,
          this.height,
          this.image2,
          this.height2,
          this.image3,
          this.height3,
        ],
        RequiredRule,
      ],
    ];
  }
}

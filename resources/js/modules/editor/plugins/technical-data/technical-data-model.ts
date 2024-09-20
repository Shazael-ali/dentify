import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";

export class TechnicalDataModel extends Model {
  get technicalData(): Field {
    return this.field(
      "technicalData",
      "Technical Data",
      this.initData?.technicalData ?? ""
    );
  }

  get composition(): Field {
    return this.field(
      "composition",
      "Composition",
      this.initData?.composition ?? ""
    );
  }

  get rules(): any[] {
    return [[[this.technicalData, this.composition], RequiredRule]];
  }
}

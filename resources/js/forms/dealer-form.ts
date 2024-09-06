import { translate } from "@/lib/metadata";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { EmailRule } from "@/modules/form/rules/email";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";

export class DealerForm extends Model {
  get fullName(): Field {
    return this.field(
      "fullName",
      translate("Full Name"),
      this.initData?.fullName ?? "",
      "John David"
    );
  }

  get email(): Field {
    return this.field(
      "email",
      translate("Email"),
      this.initData?.email ?? "",
      "example@yourmail.com"
    );
  }

  get message(): Field {
    return this.field(
      "message",
      translate("How can we help you?"),
      this.initData?.message ?? "",
      "Your message..."
    );
  }

  get privacy(): Field {
    return this.field("privacy", "", this.initData?.privacy ?? false);
  }

  get rules(): any[] {
    return [
      [[this.fullName, this.email, this.message], StringRule],
      [[this.fullName, this.email, this.message, this.privacy], RequiredRule],
      [[this.email], EmailRule],
    ];
  }
}

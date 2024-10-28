import { translate } from "@/lib/metadata";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { EmailRule } from "@/modules/form/rules/email";
import { PhoneRule } from "@/modules/form/rules/phone";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";

export class ContactForm extends Model {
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

  get phone(): Field {
    return this.field(
      "phone",
      translate("Phone Number"),
      this.initData?.phone ?? "",
      translate("Your number here")
    );
  }

  get subject(): Field {
    return this.field(
      "subject",
      translate("Subject"),
      this.initData?.subject ?? "",
      translate("How we can help")
    );
  }

  get message(): Field {
    return this.field(
      "message",
      translate("How can we help you?"),
      this.initData?.message ?? "",
      translate("Your message...")
    );
  }

  get captcha(): Field {
    return this.field('captcha', 'Captcha', this.initData?.captcha ?? null);
  }

  get rules(): any[] {
    return [
      [
        [this.fullName, this.email, this.message, this.phone, this.subject],
        StringRule,
      ],
      [
        [this.fullName, this.email, this.message, this.phone, this.subject, this.captcha],
        RequiredRule,
      ],
      [[this.phone], PhoneRule],
      [[this.email], EmailRule],
    ];
  }
}

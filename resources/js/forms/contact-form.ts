import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { EmailRule } from "@/modules/form/rules/email";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";

export class ContactForm extends Model {
  get fullName(): Field {
    return this.field(
      "fullName",
      "Full Name",
      this.initData?.fullName ?? "",
      "John David"
    );
  }

  get email(): Field {
    return this.field(
      "email",
      "Email",
      this.initData?.email ?? "",
      "example@yourmail.com"
    );
  }

  get phone(): Field {
    return this.field(
      "phone",
      "Phone Number",
      this.initData?.phone ?? "",
      "Your number here"
    );
  }

  get subject(): Field {
    return this.field(
      "subject",
      "Subject",
      this.initData?.subject ?? "",
      "How we can help"
    );
  }

  get message(): Field {
    return this.field(
      "message",
      "We can help you?",
      this.initData?.message ?? "",
      "Your message..."
    );
  }

  get rules(): any[] {
    return [
      [
        [this.fullName, this.email, this.message, this.phone, this.subject],
        StringRule,
      ],
      [
        [this.fullName, this.email, this.message, this.phone, this.subject],
        RequiredRule,
      ],
      [[this.email], EmailRule],
    ];
  }
}

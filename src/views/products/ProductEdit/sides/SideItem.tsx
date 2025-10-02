import { Field } from "formik";
import { FormItem } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Switcher } from "@/components/ui/Switcher";

interface SideItemProps {
  index: number;
}

const SideItem = ({ index }: SideItemProps) => {
  return (
    <div className="space-y-4 p-3">
        <FormItem label="Nombre">
          <Field
            type="text"
            name={`sides[${index}].name`}
            placeholder="Nombre"
            autoComplete="off"
            component={Input}
          />
        </FormItem>

        <FormItem label="Descripción">
          <Field
            type="text"
            name={`sides[${index}].description`}
            placeholder="Descripción"
            autoComplete="off"
            component={Input}
          />
        </FormItem>

        <FormItem label="Límite">
          <Field
            type="number"
            name={`sides[${index}].limit`}
            placeholder="Límite"
            autoComplete="off"
            component={Input}
          />
        </FormItem>

        <FormItem label="Requerido">
          <div>
            <Field
              name={`sides[${index}].required`}
              component={Switcher}
            />
          </div>
        </FormItem>
    </div>
  );
};

export default SideItem;

import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function GridFormPage() {
    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'identifier',
                label: 'Identiicador',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'plot',
                label: 'Talhão',
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'plot/search-plot-by-name',
                optionKey: 'identifier'
            },
            {
                name: 'lat',
                label: 'Lat',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'lng',
                label: 'Lng',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'area_hectare',
                label: 'Área(ha)',
                type: FORM_FIELD_TYPES.NUMBER,
                defaultValue: 0
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Grid'} />
}

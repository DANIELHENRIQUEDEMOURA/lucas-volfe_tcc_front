import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function FarmFormPage() {
    const formMock = {
        id: 'form-test', //ID OF THE HTML ELEMENT
        name: 'form-test', //NAME OF THE HTML ELEMENT
        action: 'save-home', //SUBMIT ACTION TO THE FORM
        fields: [ //ARRAY WITH THE FIELDS TO ADD (SEE FormFieldComponent TO FIND DOC)
            {
                id: 'name',
                name: 'name',
                label: 'Nome',
                description: 'Nome da propriedade',
                required: true,
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'city',
                name: 'city',
                label: 'Cidade',
                description: 'Cidade da propriedade',
                type: FORM_FIELD_TYPES.TEXT
            },
        ],
        buttons: DEFAULT_BUTTON_SET //ARRAY WITH THE BUTTONS TO ADD (SEE FormButtonComponent TO FIND DOC)
    }

    return <FormBuilderComponent form={formMock}/>
}
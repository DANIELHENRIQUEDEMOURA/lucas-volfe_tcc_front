import React from 'react';

import FormBuilderComponent from '../../components/form-builder';
import {FORM_FIELD_TYPES} from '../../components/form-builder/fields';
import {DEFAULT_BUTTON_SET} from '../../components/form-builder/buttons';
import validators from "./validators";

export default function FormExample() {
    const formMock = {
        id: 'form-test', //ID OF THE HTML ELEMENT
        name: 'form-test', //NAME OF THE HTML ELEMENT
        action: 'save-home', //SUBMIT ACTION TO THE FORM
        fields: [ //ARRAY WITH THE FIELDS TO ADD (SEE FormFieldComponent TO FIND DOC)
            {
                id: 'field-one',
                name: 'field-one',
                label: 'Field One',
                description: 'This is the first field.',
                required: true,
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'field-two',
                name: 'field-two',
                label: 'Field Two',
                description: 'This is the second field.',
                type: FORM_FIELD_TYPES.TEXT
            },
        ],
        buttons: DEFAULT_BUTTON_SET //ARRAY WITH THE BUTTONS TO ADD (SEE FormButtonComponent TO FIND DOC)
    }

    return <FormBuilderComponent form={formMock}/>
}
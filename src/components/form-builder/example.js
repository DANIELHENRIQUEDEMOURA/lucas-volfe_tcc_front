import React from 'react';
import FormBuilderComponent from '../../components/form-builder';
import {FORM_FIELD_TYPES} from '../../components/form-builder/fields';
import {FORM_BUTTON_TYPES} from '../../components/form-builder/buttons';

export default function FormTest() {
    const formMock = {
        name: 'form-test',
        fields: [
            {
                id: 'field-one',
                name: 'field-one',
                label: 'Field One',
                description: 'This is the first field.',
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
        buttons: [
            {
                name: 'submit',
                label: 'Enviar',
                type: FORM_BUTTON_TYPES.SUBMIT,
                action: 'url-test'
            },
            {
                name: 'clear',
                label: 'Limpar',
                type: FORM_BUTTON_TYPES.CLEAR
            },
            {
                name: 'cancel',
                label: 'Cancelar',
                type: FORM_BUTTON_TYPES.CANCEL,
                action: 'url-test'
            }
        ]
    }

    return <FormBuilderComponent form={formMock}/>
}